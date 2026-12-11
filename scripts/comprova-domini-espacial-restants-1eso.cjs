const assert=require('node:assert/strict');
const path=require('node:path');
const {pathToFileURL}=require('node:url');
const {playwright,launchOptions}=require('./genera-examens-cerca.cjs');
const url=pathToFileURL(path.resolve(__dirname,'../1eso/sentit-espacial.html')).href;
const pilots=[
  {id:'quadrilaters',title:'Quadrilàters',bank:'MIQuadrilatersMastery',n1:9,total:15},
  {id:'cercle',title:'Circumferència i cercle',bank:'MICercleMastery',n1:9,total:15},
  {id:'visualitzacio',title:'Visualització i modelització',bank:'MIVisualitzacioMastery',n1:12,total:21}
];
(async()=>{
  const browser=await playwright().chromium.launch(launchOptions());
  try{
    const page=await browser.newPage({viewport:{width:390,height:844}}),errors=[];
    page.on('pageerror',err=>errors.push(err.message));
    await page.route(/^https?:/,r=>r.abort());
    await page.goto(url);
    const allRefs=new Set();
    for(const pilot of pilots){
      const reopen=await page.evaluate(({id,title,bank:b,n1,total})=>{
        const check=(ok,message)=>{if(!ok)throw Error(id+' / '+message);};
        const index=TOPICS.findIndex(x=>x.id===id);
        check(TOPICS[index].name===title,'tema disponible');
        const bank=window[b].tasks, refs=new Set();
        const expected=MIFirstSpatialFamilies.topicSpecs(id);
        check(bank.length===expected.length&&new Set(bank.map(t=>t.family)).size===expected.length,'famílies úniques');
        check(bank.reduce((sum,t)=>sum+t.cases.length,0)===total&&bank.filter(t=>t.level===1).reduce((sum,t)=>sum+t.cases.length,0)===n1,'recompte de nivells');
        const sorted=x=>JSON.stringify([...x].map(t=>[t.id,t.level]).sort());
        check(sorted(bank.map(t=>({id:t.family,level:t.level})))===sorted(expected),'famílies i nivells de l’inventari');
        let visuals=0;
        for(const t of bank){
          check(t.cases.length===3&&new Set(t.cases.map(c=>c.id)).size===3,'tres casos diferents '+t.id);
          for(const c of t.cases){
            for(let draw=0;draw<160;draw++){
              const ex=c.make();
              const tag=t.family+'/'+c.id;
              check(ex.topicId===id,tag+' tema correcte');
              check(typeof ex.question==='string'&&ex.question.trim().length>0,tag+' enunciat');
              check(ex.options?.length===4&&new Set(ex.options).size===4,tag+' quatre opcions');
              check(ex.options.includes(ex.correct)&&ex.options.filter(x=>ex.masteryOpenCheck(x)).length===1,tag+' una resposta vàlida');
              check(ex.masteryOpenCheck(ex.correct)&&!ex.masteryOpenCheck('xxx resposta errònia zzz'),tag+' corrector coherent');
              check(ex.guide?.length>0&&ex.solution?.length>0,tag+' pistes i solució');
              if(draw===0){
                if(ex.svg){
                  visuals++;
                  const page=new DOMParser().parseFromString(ex.svg,'image/svg+xml');
                  check(!page.querySelector('parsererror')&&page.documentElement.localName==='svg',tag+' SVG vàlid');
                }
                const a=miTheoryLinkHtml(id,'Teoria',{...ex,familyId:t.family,coverageCase:c.id});
                const href=a.match(/href="([^"]+)"/)?.[1];
                check(href?.includes('#'),tag+' enllaç específic');
                refs.add(href);
              }
            }
          }
        }
        check(visuals>=2,'més d’un cas visual');
        const bar=document.getElementById('streakBar');
        const restore=()=>{
          selectTopic(index);
          const btn=document.getElementById('startSpatialPractice');
          check(!btn.hidden,'pràctica disponible');
        };
        for(const support of [1,2])for(const mode of ['open','multi']){
          restore();selectLevel(support);selectMode(mode);
          state.done=state.done.filter(t=>t!==id);
          const before=state.done.filter(x=>x!==id);
          startPractice(true);
          const seen=new Set(), failed=new Set();
          let prev=null,errors=0;
          for(let n=0;n<total+2;n++){
            const ex=currentEx,cid=ex.coverageTask+'/'+ex.coverageCase;
            const level=seen.size<n1?1:2;
            check(!seen.has(cid),'no repeteix un cas superat');
            check(ex.coverageLevel===level,'nivell del cas: '+seen.size);
            if(prev===ex.coverageTask){
              const remaining=bank.filter(t=>t.level===level&&t.cases.some(c=>!seen.has(t.id+'/'+c.id)));
              check(remaining.length===1,'alterna les famílies');
            }
            check(bar.getAttribute('aria-valuenow')===String(seen.size)&&bar.getAttribute('aria-valuemax')===String(total),'barra segons crèdits');
            check(getComputedStyle(document.getElementById('streakLabel')).display==='none','cap comptador durant la pràctica');
            check((getComputedStyle(document.getElementById('guideSteps')).display!=='none')===(support===1),'suport independent del nivell');
            check(document.documentElement.scrollWidth===document.documentElement.clientWidth,'vista mòbil sense desbordament');
            const wrong=n===1||(seen.size===n1&&errors===1);
            if(mode==='open'){
              document.getElementById('openInput').value=wrong?'xxx resposta errònia zzz':ex.correct;checkOpen();
            }else{
              const choice=ex.options.findIndex(x=>(x===ex.correct)!==wrong);
              document.querySelectorAll('#optionsGrid .opt-btn')[choice].click();
            }
            check(document.querySelector('#feedbackArea .'+(wrong?'ko':'ok')),'correcció');
            if(wrong){
              errors++;failed.add(cid);
              const href=document.querySelector('#feedbackArea .mi-review-theory-link')?.getAttribute('href');
              check(href?.includes('#'),'teoria després d’error');
              if(ex.familyId==='propietats-diagonals-quadrilaters')check(href.endsWith('#diagonals'),'repàs de diagonals');
            }else{seen.add(cid);failed.delete(cid);}
            check(bar.getAttribute('aria-valuenow')===String(seen.size),'no perd crèdits en fallar');
            check(state.done.includes(id)===(seen.size===total),'només es completa en acabar');
            check(JSON.stringify(before)===JSON.stringify(state.done.filter(x=>x!==id)),'no canvia la resta de temes');
            prev=ex.coverageTask;
            if(n===4){
              goBack();
              check(document.querySelector('#feedbackArea h2').textContent==='Resum de la pràctica','resum parcial');
              document.querySelector('#feedbackArea button').click();
            }else nextExercise();
          }
          check(errors===2&&seen.size===total&&!failed.size,'tanca tots els casos, també els fallats');
          check(document.querySelector('#feedbackArea h2').textContent==='Has completat el tema','resum final');
        }
        restore();startPractice(true);
        document.querySelectorAll('#optionsGrid .opt-btn')[currentEx.options.indexOf(currentEx.correct)].click();
        return {visuals,refs:[...refs]};
      },pilot);
      for(const ref of reopen.refs)allRefs.add(ref);
      await page.reload();
      assert.deepEqual(await page.evaluate(id=>{
        selectTopic(TOPICS.findIndex(t=>t.id===id));
        const label=document.getElementById('startSpatialPractice').textContent;
        selectLevel(2);selectMode('open');startPractice();
        return {label,solved:activeSpatialMastery().summary().solved};
      },pilot.id),{label:'Continua practicant →',solved:1});
      await page.goto(url+'?examen=tema&tema='+pilot.id+'&nivell=1');
      assert.deepEqual(await page.evaluate(()=>{
        const s=miTopicExam.getSession();return {size:s?.questions.length,level:s?.level,pilot:s?.questions.some(q=>q.coverageCase)};
      }),{size:12,level:1,pilot:false});
      console.log(pilot.title+': 4 modes, '+pilot.total+' casos, '+reopen.visuals+' visuals; represa i examen del tema correctes.');
      await page.goto(url);
    }
    await page.goto(url+'?examen=selector');
    await page.locator('#miExamStartBtn').click();
    assert.deepEqual(await page.evaluate(()=>[state.examQs.length,state.examQs.some(q=>q.coverageCase)]),[20,false]);
    for(const ref of allRefs){
      const target=new URL(ref,url);
      await page.goto(target.href);
      assert.equal(await page.locator(target.hash).count(),1,target.href);
    }
    assert.deepEqual(errors,[]);
    console.log('Mode Examen de 20 sense canvis; '+allRefs.size+' ancoratges verificats.');
  }finally{await browser.close();}
})().catch(err=>{console.error(err);process.exit(1);});
