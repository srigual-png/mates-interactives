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
          ST.done=ST.done.filter(x=>x!==t.id);startPractice();
          const solved=new Set();
          const first=curEx.coverageTask;
          let lastLevel=0,lastQuestion=null,retried=false;
          const bar=document.getElementById('streakBar');
          check(bar.getAttribute('aria-valuemax')===String(inventory.length),t.id+' total dinàmic');
          for(let n=0;n<inventory.length+1;n++){
            const q=curEx,level=q.coverageLevel;
            const pendingLevel=Math.min(...inventory.filter(x=>!solved.has(x.id)).map(x=>x.level));
            const fail=n===0;
            check(level===pendingLevel&&level>=lastLevel,t.id+' canvi de nivell prematur');
            check(miTaskDifficulty.getDifficulty(t,q)===level,t.id+' nivell assignat erroni '+q.type);
            check(!solved.has(q.coverageTask),t.id+' tasca resolta repetida');
            check(q.options.filter(x=>x===q.correct).length===1,t.id+' opció correcta no única');
            if(n===1&&inventory.filter(x=>x.level===level).length>1)check(q.coverageTask!==first,t.id+' no alterna després d’un error');
            if(n>0&&q.coverageTask===first){
              check(q.question!==lastQuestion,t.id+' reintenta amb el mateix enunciat');
              retried=true;
            }
            if(fail)lastQuestion=q.question;
            check(bar.getAttribute('aria-valuenow')===String(solved.size),t.id+' barra abans de respondre');
            if(mode==='open'&&!q.coverageOptions){
              check(document.getElementById('openWrap').style.display==='block',t.id+' camp obert');
              document.getElementById('openInput').value=fail?'incorrecte':q.correct;
              checkOpen();
            }else{
              const i=q.options.findIndex(x=>(x===q.correct)!==fail);
              document.querySelectorAll('#optionsGrid .opt-btn')[i].click();
            }
            check(document.querySelector('#feedbackArea .'+(fail?'ko':'ok')),t.id+' corrector '+q.type+' resposta '+q.correct);
            if(!fail)solved.add(q.coverageTask);
            check(bar.getAttribute('aria-valuenow')===String(solved.size),t.id+' barra després de respondre');
            if(solved.size<inventory.length)check(!ST.done.includes(t.id),t.id+' ha marcat complet abans d’hora');
            if(n===1){
              document.getElementById('btnChangeTopic').click();
              check(document.querySelector('#feedbackArea h2')?.textContent==='Resum de la pràctica',t.id+' resum parcial');
              document.querySelector('#feedbackArea button').click();
            }else nextExercise();
            lastLevel=level;
          }
          check(retried&&solved.size===inventory.length&&ST.done.includes(t.id),t.id+' cobertura completa');
          check(document.querySelector('#feedbackArea h2')?.textContent==='Has completat el tema',t.id+' resum final');
        }
        rows.push([t.id,inventory.length,[1,2,3].map(l=>inventory.filter(t=>t.level===l).length)]);
      }
      const extension=TOPICS.findIndex(t=>t.id==='volum');
      selectTopic(extension);startPractice();
      check(!mesuraCoverage&&!document.querySelector('#streakBar[role="progressbar"]'),'l’ampliació queda intacta');
      return rows;
    },records);
    await page.goto(url+'?examen=tema&tema=arees&nivell=1');
    const exam=await page.evaluate(()=>{const s=miTopicExam.getSession();return {size:s?.questions.length,level:s?.level,pilot:s?.questions.some(q=>q.coverageTask)}});
    assert.deepEqual(exam,{size:12,level:1,pilot:false});
    await page.goto(url+'?examen=selector');
    await page.locator('#miExamStartBtn').click();
    assert.equal(await page.evaluate(()=>ST.examQs.length),20);
    assert.equal(await page.evaluate(()=>ST.examQs.some(q=>q.coverageTask)),false);
    assert.deepEqual(errors,[]);
    console.log(JSON.stringify(report));
    console.log('Mesura: vuit temes × quatre modes; reintents, barra, resum i exàmens verificats.');
  }finally{await browser.close();}
})().catch(error=>{console.error(error);process.exitCode=1;});
