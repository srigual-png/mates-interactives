const assert=require('node:assert/strict');
const path=require('node:path');
const {pathToFileURL}=require('node:url');
const {playwright,launchOptions}=require('./genera-examens-cerca.cjs');
const records=require('../docs/auditoria/families-validades.json').topics.filter(t=>t.id.startsWith('1eso/mesura/'));
const url=pathToFileURL(path.resolve(__dirname,'../1eso/sentit-mesura.html')).href;
(async()=>{
  const browser=await playwright().chromium.launch(launchOptions());
  try{
    const page=await browser.newPage({viewport:{width:390,height:844}}),errors=[];
    page.on('pageerror',e=>errors.push(e.message));
    await page.route(/^https?:/,r=>r.abort());
    await page.goto(url);
    const report=await page.evaluate(records=>{
      const check=(ok,message)=>{if(!ok)throw Error(message);};
      const rows=[];
      for(const row of records){
        const idx=TOPICS.findIndex(t=>t.id===row.code_topic_id),t=TOPICS[idx];
        const inventory=setupMesuraCoverage(t).inventory();
        check(inventory.length===new Set(inventory.map(x=>x.id)).size,t.id+' tasques diferents');
        const types=new Set(inventory.flatMap(item=>item.sources.map(s=>String(Array.isArray(s)?s[0]:s))));
        for(const family of row.families){
          check(inventory.some(x=>x.family===family.id&&x.level===family.level),t.id+' no consta '+family.id);
          for(const generator of family.generators){
            const alias=t.id==='estimacio'&&generator==='estimacio-comparada'?'1002':t.id==='problemes'&&generator==='compra-pintura-combinada'?'R08':generator;
            check(types.has(alias),t.id+' no consta el generador '+generator);
          }
        }
        if(t.id==='problemes'){
          const live=MEASURE_PROBLEM_CONTEXT_PATTERNS.map(make=>String(make().type));
          check(live.every(type=>types.has(type))&&types.size===live.length,'tots els patrons de context');
        }
        for(const mode of ['multi','open'])for(const support of [1,2]){
          selectTopic(idx);selectLevel(support);selectMode(mode);
          localStorage.removeItem('mi.1eso.mesura.domini.v1.'+t.id);
          mesuraSessions.delete(t.id);
          ST.done=ST.done.filter(x=>x!==t.id);startPractice();
          const solved=new Map(inventory.map(x=>[x.id,new Set()]));
          const first=curEx.coverageTask;
          let lastLevel=0,lastQuestion=null,retried=false,credits=0;
          const bar=document.getElementById('streakBar');
          check(bar.getAttribute('aria-valuemax')===String(inventory.length*3),t.id+' total dinàmic');
          for(let n=0;n<inventory.length*3+1;n++){
            const q=curEx,level=q.coverageLevel;
            const key=MIMesuraCoverage1ESO.variantKey(q);
            const pendingLevel=Math.min(...inventory.filter(x=>solved.get(x.id).size<3).map(x=>x.level));
            const fail=n===0;
            check(level===pendingLevel&&level>=lastLevel,t.id+' canvi de nivell prematur');
            check(miTaskDifficulty.getDifficulty(t,q)===level,t.id+' nivell assignat erroni '+q.type);
            check(solved.get(q.coverageTask).size<3,t.id+' tasca superada repetida');
            check(!solved.get(q.coverageTask).has(key),t.id+' variant ja acreditada repetida');
            check(q.options.filter(x=>x===q.correct).length===1,t.id+' opció correcta no única');
            if(n===1&&inventory.filter(x=>x.level===level).length>1)check(q.coverageTask!==first,t.id+' no alterna després d’un error');
            if(n>0&&q.coverageTask===first&&!retried){
              check(key!==lastQuestion,t.id+' primer reintent amb el mateix enunciat');
              retried=true;
            }
            if(fail)lastQuestion=key;
            check(bar.getAttribute('aria-valuenow')===String(credits),t.id+' barra abans de respondre');
            if(mode==='open'&&!q.coverageOptions){
              check(document.getElementById('openWrap').style.display==='block',t.id+' camp obert');
              document.getElementById('openInput').value=fail?'incorrecte':q.correct;
              checkOpen();
            }else{
              const i=q.options.findIndex(x=>(x===q.correct)!==fail);
              document.querySelectorAll('#optionsGrid .opt-btn')[i].click();
            }
            check(document.querySelector('#feedbackArea .'+(fail?'ko':'ok')),t.id+' corrector '+q.type+' resposta '+q.correct);
            if(!fail){solved.get(q.coverageTask).add(key);credits++;}
            check(bar.getAttribute('aria-valuenow')===String(credits),t.id+' barra després de respondre');
            if(credits<inventory.length*3)check(!ST.done.includes(t.id),t.id+' ha marcat complet abans d’hora');
            if(n===1){
              document.getElementById('btnChangeTopic').click();
              check(document.querySelector('#feedbackArea h2')?.textContent==='Resum de la pràctica',t.id+' resum parcial');
              document.querySelector('#feedbackArea button').click();
            }else nextExercise();
            lastLevel=level;
          }
          check(retried&&credits===inventory.length*3&&ST.done.includes(t.id),t.id+' cobertura completa');
          check([...solved.values()].every(s=>s.size===3),t.id+' tres variants diferents de cada tasca');
          check(document.querySelector('#feedbackArea h2')?.textContent==='Has completat el tema',t.id+' resum final');
          check(document.querySelector('#feedbackArea').textContent.includes(credits+' de '+credits+' encerts · 1 error'),t.id+' resum coherent');
        }
        rows.push([t.id,inventory.length,[1,2,3].map(l=>inventory.filter(t=>t.level===l).length)]);
      }
      const extension=TOPICS.findIndex(t=>t.id==='volum');
      selectTopic(extension);startPractice();
      check(!mesuraCoverage&&!document.querySelector('#streakBar[role="progressbar"]'),'l’ampliació queda intacta');
      return rows;
    },records);
    await page.goto(url);
    const persisted=await page.evaluate(()=>{
      const i=TOPICS.findIndex(t=>t.id==='estimacio'),j=TOPICS.findIndex(t=>t.id==='arees');
      selectTopic(i);startPractice();
      const completed=document.querySelector('#feedbackArea h2').textContent;
      startPractice(true);
      const start=mesuraCoverage.summary().solved;
      processPracticeAnswer(true,curEx.correct);
      selectTopic(j);startPractice();
      const areas=mesuraCoverage.summary().solved;
      return {completed,start,areas};
    });
    assert.deepEqual(persisted,{completed:'Has completat el tema',start:0,areas:48});
    await page.reload();
    assert.deepEqual(await page.evaluate(()=>{
      selectTopic(TOPICS.findIndex(t=>t.id==='estimacio'));
      const label=document.getElementById('startMesuraPractice').textContent;
      selectMode('open');startPractice();
      return {label,solved:mesuraCoverage.summary().solved,level:curEx.coverageLevel};
    }),{label:'Continua practicant →',solved:1,level:1});
    await page.goto(url+'?examen=tema&tema=arees&nivell=1');
    const exam=await page.evaluate(()=>{const s=miTopicExam.getSession();return {size:s?.questions.length,level:s?.level,pilot:s?.questions.some(q=>q.coverageTask)}});
    assert.deepEqual(exam,{size:12,level:1,pilot:false});
    await page.goto(url+'?examen=selector');
    await page.locator('#miExamStartBtn').click();
    assert.equal(await page.evaluate(()=>ST.examQs.length),20);
    assert.equal(await page.evaluate(()=>ST.examQs.some(q=>q.coverageTask)),false);
    assert.deepEqual(errors,[]);
    console.log(JSON.stringify(report));
    console.log('Mesura: vuit temes × quatre modes; tres encerts per tasca, reintents, represa i exàmens verificats.');
  }finally{await browser.close();}
})().catch(error=>{console.error(error);process.exitCode=1;});
