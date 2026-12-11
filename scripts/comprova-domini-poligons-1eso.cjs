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
    await page.locator('.topic-card').filter({hasText:'Polígons'}).first().click();
    await page.locator('#startSpatialPractice').click();
    assert.equal(await page.locator('#streakBar').getAttribute('aria-valuemax'),'27');
    const result=await page.evaluate(()=>{
      const check=(ok,message)=>{if(!ok)throw Error(message);};
      const index=TOPICS.findIndex(t=>t.id==='poligons');
      const bank=MIPoligonsMastery.tasks,refs=new Set();
      check(bank.length===9&&bank.every(t=>t.cases.length===3),'9 famílies de 3 casos');
      check(bank.filter(t=>t.level===1).length===6&&bank.filter(t=>t.level===2).length===3,'repartiment N1 i N2');
      let visual=0;
      for(const task of bank)for(const slot of task.cases){
        for(let i=0;i<200;i++){
          const ex=slot.make();
          check(ex.options.length===4&&ex.options.filter(x=>x===ex.correct).length===1,task.id+'/'+slot.id+' quatre opcions');
          check(ex.masteryOpenCheck(ex.correct)&&!ex.masteryOpenCheck('incorrecte'),task.id+'/'+slot.id+' validador');
          check(ex.options.filter(x=>ex.masteryOpenCheck(x)).length===1,task.id+'/'+slot.id+' distractor admès');
          if(/°$/.test(ex.correct)){
            const n=ex.correct.slice(0,-1);
            check(ex.masteryOpenCheck(n+' graus')&&ex.masteryOpenCheck(n+',0')&&!ex.masteryOpenCheck(n+' cm'),'unitats');
          }
          if(['recuperar-costats','recuperar-costats-dels-triangles','invertir-la-suma','costats-des-de-langle-central','costats-des-del-nom'].includes(slot.id))check(ex.masteryOpenCheck(ex.correct+' costats')&&!ex.masteryOpenCheck(ex.correct+'°'),'compta costats sense graus');
          const q=ex.question.replace(/<[^>]*>/g,''),nums=(q.match(/\d+/g)||[]).map(Number);
          const oracle={
            'comptar-amb-n':()=>nums[0]-3,
            'recuperar-costats':()=>nums[0]+3,
            'partir-des-dun-vertex':()=>nums[0]-2,
            'recuperar-costats-dels-triangles':()=>nums[0]+2,
            'sumar-des-del-nombre-de-costats':()=>180*(nums[0]-2),
            'invertir-la-suma':()=>nums[0]/180+2,
            'angle-desconegut-irregular':()=>540-nums.reduce((a,b)=>a+b,0),
            'reconstruir-des-del-gir-exterior':()=>180-nums[0]/2,
            'angle-central-entre-consecutius':()=>360/nums[0],
            'costats-des-de-langle-central':()=>360/nums[0],
            'saltar-sectors':()=>nums[1]*360/nums[0]
          }[slot.id];
          if(oracle)check(parseFloat(ex.correct)===oracle(),slot.id+' resultat calculat independentment');
          if(i===0&&ex.svg)visual++;
        }
        const fixture={...slot.make(),familyId:task.family,coverageCase:slot.id};
        const href=miTheoryLinkHtml('poligons',undefined,fixture).match(/href="([^"]+)"/)[1];
        check(href.includes('#'),'teoria contextual');
        refs.add(href);
      }
      const where=document.getElementById('streakBar');
      for(const mode of ['open','multi'])for(const support of [1,2]){
        selectTopic(index);selectMode(mode);selectLevel(support);
        state.done=state.done.filter(t=>t!=='poligons');
        startPractice(true);
        const map=new Map();
        let mistakes=0,previous=null;
        for(let n=0;n<28;n++){
          const ex=currentEx,id=ex.coverageTask+'/'+ex.coverageCase;
          check(ex.coverageLevel===(map.size<18?1:2),'N2 no obert abans de temps');
          check(!map.has(id),'cas acreditat repetit');
          if(previous===ex.coverageTask){
            check(MIPoligonsMastery.tasks.filter(t=>t.level===ex.coverageLevel&&t.cases.some(c=>!map.has(t.id+'/'+c.id))).length===1,'no repeteix amb alternatives');
          }
          check(where.getAttribute('aria-valuenow')===String(map.size)&&where.getAttribute('aria-valuemax')==='27','barra de progrés');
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
          check(state.done.includes('poligons')===(map.size===27),'només marca el tema en acabar');
          previous=ex.coverageTask;
          if(n===4){
            goBack();check(document.querySelector('#feedbackArea h2').textContent==='Resum de la pràctica','resum parcial');
            document.querySelector('#feedbackArea button').click();
          }else nextExercise();
        }
        check(mistakes===1&&map.size===27,'completa 27 casos únics');
        check(document.querySelector('#feedbackArea h2').textContent==='Has completat el tema','resum final');
      }
      selectTopic(index);startPractice(true);
      document.querySelectorAll('#optionsGrid .opt-btn')[currentEx.options.indexOf(currentEx.correct)].click();
      selectTopic(TOPICS.findIndex(t=>t.id==='elements'));startPractice();
      check(where.getAttribute('aria-valuemax')==='30'&&where.getAttribute('aria-valuenow')==='0','Elements independent');
      selectTopic(TOPICS.findIndex(t=>t.id==='angles'));startPractice();
      check(where.getAttribute('aria-valuemax')==='18'&&where.getAttribute('aria-valuenow')==='0','Angles independent');
      selectTopic(TOPICS.findIndex(t=>t.id==='quadrilaters'));startPractice();
      check(!where.hasAttribute('role')&&!currentEx.coverageTask,'altres temes no modificats');
      return {visual,refs:[...refs]};
    });
    await page.reload();
    assert.deepEqual(await page.evaluate(()=>{
      selectTopic(TOPICS.findIndex(t=>t.id==='poligons'));
      const label=document.getElementById('startSpatialPractice').textContent;
      selectMode('open');startPractice();
      return {label,solved:activeSpatialMastery().summary().solved};
    }),{label:'Continua practicant →',solved:1});
    for(const ref of result.refs){
      const target=new URL(ref,url);
      await page.goto(target.href);
      assert.equal(await page.locator(target.hash).count(),1);
    }
    await page.goto(url+'?examen=tema&tema=poligons&nivell=1');
    assert.deepEqual(await page.evaluate(()=>{
      const s=miTopicExam.getSession();return {size:s?.questions.length,level:s?.level,pilot:s?.questions.some(q=>q.coverageCase)};
    }),{size:12,level:1,pilot:false});
    await page.goto(url+'?examen=selector');
    await page.locator('#miExamStartBtn').click();
    assert.deepEqual(await page.evaluate(()=>[state.examQs.length,state.examQs.some(q=>q.coverageCase)]),[20,false]);
    assert.deepEqual(errors,[]);
    console.log('Polígons: 4 modes, 27 casos únics, '+result.visual+' visuals, '+result.refs.length+' apartats de teoria, represa i exàmens de 12 i 20 sense canvis.');
  }finally{await browser.close();}
})().catch(err=>{console.error(err);process.exit(1);});
