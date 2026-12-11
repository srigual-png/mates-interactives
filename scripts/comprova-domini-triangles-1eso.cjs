const assert=require('node:assert/strict');
const path=require('node:path');
const {pathToFileURL}=require('node:url');
const {playwright,launchOptions}=require('./genera-examens-cerca.cjs');
const url=pathToFileURL(path.resolve(__dirname,'../1eso/sentit-espacial.html')).href;
(async()=>{
  const browser=await playwright().chromium.launch(launchOptions());
  try{
    const page=await browser.newPage({viewport:{width:390,height:844}}),errors=[];
    page.on('pageerror',err=>errors.push(err.message));
    await page.route(/^https?:/,r=>r.abort());
    await page.goto(url);
    await page.locator('.topic-card').filter({hasText:'Triangles'}).first().click();
    await page.locator('#startSpatialPractice').click();
    assert.equal(await page.locator('#streakBar').getAttribute('aria-valuemax'),'30');
    const result=await page.evaluate(()=>{
      const check=(ok,message)=>{if(!ok)throw Error(message);};
      const index=TOPICS.findIndex(t=>t.id==='triangles');
      const bank=MITrianglesMastery.tasks,refs=new Set();
      check(bank.length===10&&bank.every(t=>t.cases.length===3),'10 famílies de 3 casos');
      check(bank.filter(t=>t.level===1).length===8&&bank.filter(t=>t.level===2).length===2,'repartiment N1 i N2');
      let visual=0;
      for(const task of bank)for(const slot of task.cases){
        for(let i=0;i<200;i++){
          const ex=slot.make();
          check(ex.options.length===4&&ex.options.filter(x=>x===ex.correct).length===1,task.id+'/'+slot.id+' quatre opcions');
          check(ex.masteryOpenCheck(ex.correct)&&!ex.masteryOpenCheck('incorrecte'),task.id+'/'+slot.id+' validador');
          check(ex.options.filter(x=>ex.masteryOpenCheck(x)).length===1,task.id+'/'+slot.id+' distractor admès');
          if(/^\d+°$/.test(ex.correct)){
            const n=ex.correct.slice(0,-1);
            check(ex.masteryOpenCheck(n+' graus')&&ex.masteryOpenCheck(n+',0')&&!ex.masteryOpenCheck(n+' cm'),'unitats');
          }
          if(/ cm$/.test(ex.correct)){
            const x=ex.correct.replace(/ cm$/,'');
            check(ex.masteryOpenCheck(x)&&!ex.masteryOpenCheck(x+'°'),'expressió de longitud');
          }
          if(slot.id==='dues-interseccions'){
            check(ex.masteryOpenCheck('baricentre, ortocentre')&&!ex.masteryOpenCheck('ortocentre i baricentre'),'ordre dels centres');
          }
          const q=ex.question.replace(/<[^>]*>/g,''),nums=(q.match(/\d+/g)||[]).map(Number);
          const oracle={
            'dos-angles-coneguts':()=>180-nums[0]-nums[1],
            'mesura-amb-una-meitat':()=>2*nums[0],
            'deduir-mida-de-la-base':()=>2*nums[0],
            'longitud-entera-minima':()=>nums[0]-nums[1]+1,
            'escollir-longitud-possible':()=>nums.slice(2).filter(x=>x>Math.abs(nums[0]-nums[1])&&x<nums[0]+nums[1])[0],
            'repartir-angles-de-la-base':()=>(180-nums[0])/2,
            'reconstruir-langle-del-vertex':()=>180-2*nums[0],
            'relacio-vertex-base':()=>(180+2*nums[0])/3
          }[slot.id];
          if(oracle)check(parseFloat(ex.correct)===oracle(),slot.id+' resultat calculat independentment');
          if(i===0&&ex.svg)visual++;
        }
        const fixture={...slot.make(),familyId:task.family,coverageCase:slot.id};
        const href=miTheoryLinkHtml('triangles',undefined,fixture).match(/href="([^"]+)"/)[1];
        check(href.includes('#'),'teoria contextual');
        refs.add(href);
      }
      const where=document.getElementById('streakBar');
      for(const mode of ['open','multi'])for(const support of [1,2]){
        selectTopic(index);selectMode(mode);selectLevel(support);
        state.done=state.done.filter(t=>t!=='triangles');
        startPractice(true);
        const map=new Map();
        let mistakes=0,previous=null;
        for(let n=0;n<31;n++){
          const ex=currentEx,id=ex.coverageTask+'/'+ex.coverageCase;
          check(ex.coverageLevel===(map.size<24?1:2),'N2 no obert abans de temps');
          check(!map.has(id),'cas acreditat repetit');
          if(previous===ex.coverageTask){
            check(MITrianglesMastery.tasks.filter(t=>t.level===ex.coverageLevel&&t.cases.some(c=>!map.has(t.id+'/'+c.id))).length===1,'no repeteix amb alternatives');
          }
          check(where.getAttribute('aria-valuenow')===String(map.size)&&where.getAttribute('aria-valuemax')==='30','barra de progrés');
          check(getComputedStyle(document.getElementById('streakLabel')).display==='none','cap comptador visible');
          check(getComputedStyle(document.getElementById('guideSteps')).display===(support===1?'block':'none'),'mode guiat o autònom');
          check(document.documentElement.scrollWidth===document.documentElement.clientWidth,'sense desbordament horitzontal');
          const wrong=n===1;
          if(mode==='open'){
            document.getElementById('openInput').value=wrong?'resposta errònia':ex.correct;checkOpen();
          }else{
            const choose=ex.options.findIndex(x=>(x===ex.correct)!==wrong);
            document.querySelectorAll('#optionsGrid .opt-btn')[choose].click();
          }
          check(document.querySelector('#feedbackArea .'+(wrong?'ko':'ok')),'correcció correcta');
          if(wrong){mistakes++;check(!!document.querySelector('#feedbackArea .mi-review-theory-link[href*="#"]'),'teoria contextual');}
          else map.set(id,ex.coverageLevel);
          check(where.getAttribute('aria-valuenow')===String(map.size),'un error no resta');
          check(state.done.includes('triangles')===(map.size===30),'només marca el tema en acabar');
          previous=ex.coverageTask;
          if(n===4){
            goBack();check(document.querySelector('#feedbackArea h2').textContent==='Resum de la pràctica','resum parcial');
            document.querySelector('#feedbackArea button').click();
          }else nextExercise();
        }
        check(mistakes===1&&map.size===30,'completa 30 casos únics');
        check(document.querySelector('#feedbackArea h2').textContent==='Has completat el tema','resum final');
      }
      selectTopic(index);startPractice(true);
      document.querySelectorAll('#optionsGrid .opt-btn')[currentEx.options.indexOf(currentEx.correct)].click();
      selectTopic(TOPICS.findIndex(t=>t.id==='elements'));startPractice();
      check(where.getAttribute('aria-valuemax')==='30'&&where.getAttribute('aria-valuenow')==='0','Elements independent');
      selectTopic(TOPICS.findIndex(t=>t.id==='angles'));startPractice();
      check(where.getAttribute('aria-valuemax')==='18'&&where.getAttribute('aria-valuenow')==='0','Angles independent');
      selectTopic(TOPICS.findIndex(t=>t.id==='poligons'));startPractice();
      check(where.getAttribute('aria-valuemax')==='27'&&where.getAttribute('aria-valuenow')==='0','Polígons independent');
      selectTopic(TOPICS.findIndex(t=>t.id==='quadrilaters'));startPractice();
      check(!where.hasAttribute('role')&&!currentEx.coverageTask,'altres temes no modificats');
      return {visual,refs:[...refs]};
    });
    await page.reload();
    assert.deepEqual(await page.evaluate(()=>{
      selectTopic(TOPICS.findIndex(t=>t.id==='triangles'));
      const label=document.getElementById('startSpatialPractice').textContent;
      selectMode('open');startPractice();
      return {label,solved:activeSpatialMastery().summary().solved};
    }),{label:'Continua practicant →',solved:1});
    for(const ref of result.refs){
      const target=new URL(ref,url);
      await page.goto(target.href);
      assert.equal(await page.locator(target.hash).count(),1);
    }
    await page.goto(url+'?examen=tema&tema=triangles&nivell=1');
    assert.deepEqual(await page.evaluate(()=>{
      const s=miTopicExam.getSession();return {size:s?.questions.length,level:s?.level,pilot:s?.questions.some(q=>q.coverageCase)};
    }),{size:12,level:1,pilot:false});
    await page.goto(url+'?examen=selector');
    await page.locator('#miExamStartBtn').click();
    assert.deepEqual(await page.evaluate(()=>[state.examQs.length,state.examQs.some(q=>q.coverageCase)]),[20,false]);
    assert.deepEqual(errors,[]);
    console.log('Triangles: 4 modes, 30 casos únics, '+result.visual+' visuals, '+result.refs.length+' apartats de teoria, represa i exàmens de 12 i 20 sense canvis.');
  }finally{await browser.close();}
})().catch(err=>{console.error(err);process.exit(1);});
