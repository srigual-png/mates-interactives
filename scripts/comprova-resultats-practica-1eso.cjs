const assert = require('node:assert/strict');
const {resolve} = require('node:path');
const {pathToFileURL} = require('node:url');
const {chromium} = require(process.env.MI_PLAYWRIGHT || 'C:/Users/srigu/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/node_modules/playwright');

async function main() {
  const browser = await chromium.launch({
    executablePath: process.env.MI_BROWSER || 'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe'
  });
  try {
    const page = await browser.newPage({viewport:{width:900,height:920}});
    const errors = [];
    page.on('pageerror', error => errors.push(error.message));
    await page.route(/^https?:/, route => route.abort());
    await page.addInitScript(() => {
      let seed=42;
      Math.random=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296);
      localStorage.setItem('sn1eso_v4',JSON.stringify({done:[],errors:{naturals:[
        {id:'prova-historica',topicId:'naturals',question:'Error anterior',correct:'4',answer:'3'}
      ]}}));
    });
    await page.goto(pathToFileURL(resolve('1eso/sentit-numeric.html')).href);
    const cases = await page.evaluate(() => {
      const check=(value,message)=>{if(!value)throw Error(message);};
      const element=id=>document.getElementById(id);
      const topics=TOPICS.filter(t=>t.course==='1r'&&t.adaptivePractice&&!Object.hasOwn(numericMasteryBanks,t.id)).map(t=>t.id);
      const repeat=(n,value)=>Array(n).fill(value);
      const historical=JSON.stringify(state.errors.naturals[0]);
      function start(id,level){
        selTopic(TOPICS.findIndex(t=>t.id===id));
        selLv(level);selMode('open');startP();
        const session=adaptivePracticeSessions[id];
        check(session.correct===0&&session.incorrect===0&&session.points===0,'Reinici de '+id);
        check(element('bChg').style.display==='block','Sortida disponible');
        // N1 starts with an ordinary input, so an empty attempt is testable through the UI.
        element('openInput').value=' ';
        checkOpen();
        check(!state.answered&&session.correct+session.incorrect===0,'Entrada buida');
        return session;
      }
      function run(id,level,answers,complete,expectedPoints){
        const session=start(id,level);
        let points=0;
        answers.forEach((correct,index)=>{
          check(!element('sDecimalResult').classList.contains('active'),'Final prematur');
          processPracticeAnswer(correct,correct?currentEx.correct:'Resposta de prova');
          points=Math.max(0,Math.min(NEEDED[level],points+(correct?1:-1)));
          check(session.points===points,'Punts adaptatius');
          check(element('sb').style.width===Math.round(100*points/NEEDED[level])+'%','Barra de dificultat');
          processPracticeAnswer(correct,'Intent duplicat');
          check(session.correct+session.incorrect===index+1,'Una resposta per pregunta');
          if(index+1<answers.length)nextEx();
        });
        check(expectedPoints===undefined||session.points===expectedPoints,'Punts finals');
        if(!element('sDecimalResult').classList.contains('active')){
          if(complete)nextEx();
          else{
            if(answers.length)nextEx();
            goBack();
          }
        }
        return session;
      }
      function result(correct,incorrect,percent,objective=''){
        const total=correct+incorrect;
        check(element('sDecimalResult').classList.contains('active'),'Pantalla comuna');
        check(element('decimalResultScore').textContent===correct+'/'+total,'Resultat principal');
        check(element('practiceResultMetric').textContent===(total?percent+'% d’encerts':'Encara no hi ha respostes.'),'Percentatge');
        check(element('decimalResultCount').textContent===String(total)&&element('decimalResultCorrect').textContent===String(correct)&&
          element('decimalResultIncorrect').textContent===String(incorrect),'Tres comptadors');
        const progress=element('decimalResultProgress');
        check(progress.max===100&&Math.abs(progress.value-(total?100*correct/total:0))<1e-9&&
          (progress.style.display==='none')===!total,'Barra del resultat');
        check(element('decimalResultTitle').textContent===(objective?'Objectiu assolit!':'Pràctica finalitzada')&&
          element('decimalResultIcon').hidden===!objective&&element('decimalResultStatus').textContent===objective,'Objectiu i trofeu');
      }
      for(const id of topics){
        run(id,2,[...repeat(6,false),...repeat(14,true)],true);
        result(14,6,'70','Objectiu completat: 20 preguntes contestades.');
        check(state.done.includes(id),'Distintiu persistent');
        run(id,1,[],false);
        result(0,0,'');
      }
      for(const id of topics.filter(id=>!['naturals','decimal_sys'].includes(id))){
        run(id,1,[true,true,false,false,...repeat(8,true)],true,8);
        result(10,2,'83,3','Objectiu completat: 10 encerts acumulats.');
      }
      function startNaturalMastery(restart=false){
        selTopic(TOPICS.findIndex(t=>t.id==='naturals'));
        selLv(1);selMode('open');startP(restart);
        return activeNumericMastery();
      }
      const naturalSession=startNaturalMastery();
      check(naturalSession.summary().total===33&&naturalSession.summary().solved===0,'Inventari real de Naturals');
      let lastLevel=0;
      for(let i=0;i<33;i++){
        const expected=i<12?1:i<27?2:3;
        check(currentEx.coverageLevel===expected&&currentEx.coverageLevel>=lastLevel,'Progressió de Naturals');
        lastLevel=currentEx.coverageLevel;
        if(i===1){
          processPracticeAnswer(false,'Resposta de prova');
          check(naturalSession.summary().solved===1&&naturalSession.summary().errors===1,'Un error no esborra els encerts');
          nextEx();
          check(currentEx.coverageLevel===expected,'Un error no obre el nivell següent');
        }
        processPracticeAnswer(true,currentEx.correct);
        processPracticeAnswer(true,'Resposta duplicada');
        check(naturalSession.summary().solved===i+1,'Un cas només compta una vegada');
        nextEx();
      }
      check(naturalSession.summary().finished&&state.done.includes('naturals')&&element('sEx').classList.contains('mi-numeric-summary'),'Resum i compleció de Naturals');
      selTopic(TOPICS.findIndex(t=>t.id==='decimal_sys'));
      selLv(1);selMode('multi');startP();
      const decimalSession=activeNumericMastery();
      check(decimalSession.summary().total===21&&decimalSession.summary().solved===0,'Inventari real del sistema decimal');
      for(let i=0;i<21;i++){
        const expected=i<12?1:i<18?2:3;
        check(currentEx.coverageLevel===expected,'Progressió del sistema decimal');
        if(i===1){
          processPracticeAnswer(false,'Resposta de prova');
          check(decimalSession.summary().solved===1&&decimalSession.summary().errors===1,'Un error no esborra els encerts de Decimal');
          nextEx();
          check(currentEx.coverageLevel===expected,'Un error no obre el nivell següent a Decimal');
        }
        processPracticeAnswer(true,currentEx.correct);nextEx();
      }
      check(decimalSession.summary().finished&&state.done.includes('decimal_sys'),'Compleció del sistema decimal');
      selTopic(TOPICS.findIndex(t=>t.id==='ops'));
      selLv(1);selMode('multi');startP();
      const opsSession=activeNumericMastery();
      check(opsSession.summary().total===30&&opsSession.summary().solved===0,'Inventari real d’Operacions bàsiques');
      for(let i=0;i<30;i++){
        const expected=i<12?1:i<24?2:3;
        check(currentEx.coverageLevel===expected,'Progressió d’Operacions bàsiques');
        processPracticeAnswer(true,currentEx.correct);nextEx();
      }
      check(opsSession.summary().finished&&state.done.includes('ops'),'Compleció d’Operacions bàsiques');
      selTopic(TOPICS.findIndex(t=>t.id==='potencies'));
      selLv(1);selMode('multi');startP();
      const powersSession=activeNumericMastery();
      check(powersSession.summary().total===30&&powersSession.summary().solved===0,'Inventari real de Potències i arrels');
      for(let i=0;i<30;i++){
        const expected=i<12?1:i<24?2:3;
        check(currentEx.coverageLevel===expected,'Progressió de Potències i arrels');
        processPracticeAnswer(true,currentEx.correct);nextEx();
      }
      check(powersSession.summary().finished&&state.done.includes('potencies'),'Compleció de Potències i arrels');
      selTopic(TOPICS.findIndex(t=>t.id==='divis'));
      selLv(2);selMode('multi');startP();
      const divisSession=activeNumericMastery();
      check(divisSession.summary().total===36,'Inventari de Divisibilitat');
      for(let i=0;i<36;i++){
        const expected=i<6?1:i<27?2:3;
        check(currentEx.coverageLevel===expected,'Progressió de Divisibilitat');
        processPracticeAnswer(true,currentEx.correct);nextEx();
      }
      check(divisSession.summary().finished&&state.done.includes('divis'),'Compleció de Divisibilitat');
      check(JSON.stringify(state.errors.naturals.find(e=>e.id==='prova-historica'))===historical,'Error anterior conservat');
      showHome();
      const card=[...document.querySelectorAll('.tc')].find(el=>el.querySelector('h3')?.textContent.includes('Nombres naturals'));
      check(card.querySelector('.tbadge').textContent.includes('Fet')&&
        card.querySelector('.errtag').textContent===state.errors.naturals.length+' errors','Distintiu i errors a la portada');
      selTopic(TOPICS.findIndex(t=>t.id==='jerarquia'));
      selLv(1);selMode('multi');startP();
      const hierarchySession=activeNumericMastery();
      check(hierarchySession.summary().total===33&&hierarchySession.summary().solved===0,'Inventari de Jerarquia');
      for(let i=0;i<33;i++){
        const expected=i<9?1:i<24?2:3;
        check(currentEx.coverageLevel===expected,'Progressió de Jerarquia');
        processPracticeAnswer(true,currentEx.correct);nextEx();
      }
      check(hierarchySession.summary().finished&&state.done.includes('jerarquia'),'Compleció de Jerarquia');

      selTopic(TOPICS.findIndex(t=>t.id==='mcmmcd'));
      selLv(1);selMode('multi');startP();
      const mcdSession=activeNumericMastery();
      check(mcdSession.summary().total===33,'Inventari de MCD i mcm');
      for(let i=0;i<33;i++){
        const expected=i<9?1:i<27?2:3;
        check(currentEx.coverageLevel===expected,'Progressió de MCD i mcm');
        processPracticeAnswer(true,currentEx.correct);nextEx();
      }
      check(mcdSession.summary().finished&&state.done.includes('mcmmcd'),'Compleció de MCD i mcm');

      selTopic(TOPICS.findIndex(t=>t.id==='enters'));
      selLv(1);selMode('multi');startP();
      const integersSession=activeNumericMastery();
      check(integersSession.summary().total===45,'Inventari de Nombres enters');
      for(let i=0;i<45;i++){
        const expected=i<24?1:i<42?2:3;
        check(currentEx.coverageLevel===expected,'Progressió de Nombres enters');
        processPracticeAnswer(true,currentEx.correct);nextEx();
      }
      check(integersSession.summary().finished&&state.done.includes('enters'),'Compleció de Nombres enters');

      selTopic(TOPICS.findIndex(t=>t.id==='decimals'));
      selLv(1);selMode('multi');startP();
      const decimalsSession=activeNumericMastery();
      check(decimalsSession.summary().total===60,'Inventari de Nombres decimals');
      for(let i=0;i<60;i++){
        const expected=i<24?1:i<54?2:3;
        check(currentEx.coverageLevel===expected,'Progressió de Nombres decimals');
        processPracticeAnswer(true,currentEx.correct);nextEx();
      }
      check(decimalsSession.summary().finished&&state.done.includes('decimals'),'Compleció de Nombres decimals');

      selTopic(TOPICS.findIndex(t=>t.id==='fraccions'));
      selLv(1);selMode('multi');startP();
      const fractionsSession=activeNumericMastery();
      check(fractionsSession.summary().total===57,'Inventari de Fraccions');
      for(let i=0;i<57;i++){
        const expected=i<27?1:i<54?2:3;
        check(currentEx.coverageLevel===expected,'Progressió de Fraccions');
        processPracticeAnswer(true,currentEx.correct);nextEx();
      }
      check(fractionsSession.summary().finished&&state.done.includes('fraccions'),'Compleció de Fraccions');

      selTopic(TOPICS.findIndex(t=>t.id==='proporcionalitat'));
      selLv(1);selMode('multi');startP();
      const propSession=activeNumericMastery();
      check(propSession.summary().total===27,'Inventari de Proporcionalitat directa');
      for(let i=0;i<27;i++){
        const expected=i<9?1:i<18?2:3;
        check(currentEx.coverageLevel===expected,'Progressió de Proporcionalitat directa');
        processPracticeAnswer(true,currentEx.correct);nextEx();
      }
      check(propSession.summary().finished&&state.done.includes('proporcionalitat'),'Compleció de Proporcionalitat directa');

      selTopic(TOPICS.findIndex(t=>t.id==='percentatges'));
      selLv(1);selMode('multi');startP();
      const pctsSession=activeNumericMastery();
      check(pctsSession.summary().total===39,'Inventari de Percentatges');
      for(let i=0;i<39;i++){
        const expected=i<6?1:i<30?2:3;
        check(currentEx.coverageLevel===expected,'Progressió de Percentatges');
        processPracticeAnswer(true,currentEx.correct);nextEx();
      }
      check(pctsSession.summary().finished&&state.done.includes('percentatges'),'Compleció de Percentatges');
      check(topics.length===0&&Object.keys(numericMasteryBanks).length===12,'Tots els temes principals de Numèric tenen domini');

      // Cas determinista: una resposta oberta real entra pel camp i pel corrector de la interfície.
      const openSession=startNaturalMastery(true);
      check(element('openWrap').style.display==='block','Camp de resposta oberta visible');
      element('openInput').value=String(currentEx.correct);
      checkOpen();
      check(state.answered&&element('openInput').classList.contains('ok'),'Resposta oberta correcta via interfície');
      check(openSession.summary().solved===1&&openSession.summary().errors===0,'Registre de resposta oberta correcta');
      return {legacyTopics:topics.length,modalities:topics.length*2,masteryTopics:12,openAnswerUi:true};
    });
    if(process.env.MI_RESULT_SCREENSHOTS){
      await page.screenshot({fullPage:true,path:resolve(process.env.MI_RESULT_SCREENSHOTS,'resultat-10-de-12.png')});
      await page.setViewportSize({width:390,height:844});
      await page.screenshot({fullPage:true,path:resolve(process.env.MI_RESULT_SCREENSHOTS,'resultat-mobil.png')});
      await page.evaluate(()=>{startP();leavePractice();});
      await page.screenshot({fullPage:true,path:resolve(process.env.MI_RESULT_SCREENSHOTS,'resultat-sense-respostes.png')});
    }
    assert.deepEqual(errors,[]);
    console.log(JSON.stringify(cases));
  } finally {
    await browser.close();
  }
}
main().catch(error=>{console.error(error);process.exitCode=1;});
