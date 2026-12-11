const assert = require('node:assert/strict');
const path = require('node:path');
const {pathToFileURL} = require('node:url');
const {playwright, launchOptions} = require('./genera-examens-cerca.cjs');

const pageUrl = pathToFileURL(path.resolve(__dirname, '../2eso/sentit-numeric.html')).href;
const catalogueTopic = require('../docs/auditoria/families-validades.json').topics.find(t => t.id === '2eso/numeric/percentatges');

async function run(){
  const browser = await playwright().chromium.launch(launchOptions());
  try {
    const page = await browser.newPage({viewport:{width:390,height:844}});
    const errors=[];
    page.on('pageerror', error => errors.push(error.message));
    await page.route(/^https?:/, route => route.abort());
    await page.goto(pageUrl+'?topic=percentatges');
    const pilot = await page.evaluate(() => MIPercentCoverage2ESO.tasks);
    assert.equal(new Set(pilot.map(t => t.id)).size,pilot.length);
    assert.equal(new Set(pilot.map(t => t.family)).size,catalogueTopic.families.length);
    const generatorMap = pilot.flatMap(t => t.types.map(n => [n,t.family,t.level])).sort((a,b) => a[0]-b[0]);
    const verifiedMap = catalogueTopic.families.flatMap(f => f.generators.map(g => [Number(g.split(':')[1]),f.id,f.level])).sort((a,b) => a[0]-b[0]);
    assert.deepEqual(generatorMap,verifiedMap,'tots els generadors i nivells coincideixen amb el registre validat');

    for(const mode of ['multi','open'])for(const guided of [true,false]){
      await page.evaluate(()=>localStorage.removeItem('mi.2eso.percentatges.domini.v1'));
      await page.goto(pageUrl+'?topic=percentatges');
      assert(!await page.locator('#miPracticeDifficulty').isVisible());
      async function start(){
        if(mode==='open')await page.locator('#btnModeB').click();
        if(!guided)await page.locator('#btnLvl2').click();
        await page.locator('#startNumericPractice').click();
      }
      await start();
      const progress=page.getByRole('progressbar',{name:'Progrés de Percentatges'});
      assert.equal(await progress.getAttribute('aria-valuemax'),'36');
      assert(!await page.locator('#streakLabel').isVisible());
      assert(!await page.locator('#miTaskContext').isVisible());
      const credits=new Map(pilot.map(t=>[t.id,new Set()]));
      const n1=pilot.filter(task=>task.level===1);
      const target=n1.length*3;
      const outcomes=new Set();
      let first=null, previous=null, solved=0, errorsInRun=0, retries=0;
      for(let turn=0;turn<39;turn++){
        const question=await page.evaluate(()=>{
          const q=currentEx,parts=String(q.correct).split(' = ');
          const open=q.type===2?parts.slice(1).join('; '):q.type===15?q.correct.slice(-1):q.correct;
          return {id:q.coverageTask,level:q.taskDifficulty,type:q.type,correct:open,index:q.options.indexOf(q.correct),wrong:q.options.findIndex(x=>x!==q.correct),prompt:q.question};
        });
        if(!first)first=question;
        if(turn===1)assert.notEqual(question.id,first.id,'un error deixa pas a una altra tasca del nivell');
        assert.equal(question.level,solved<target?1:2,'no es passa de nivell fins que totes les tasques de l’actual estan superades');
        assert(credits.get(question.id).size<3,'una tasca superada no torna a sortir');
        assert(!credits.get(question.id).has(question.prompt),'una variant encertada no es torna a mostrar');
        if(question.id===previous?.id){
          assert.notEqual(question.prompt,previous.prompt,'l’última tasca pendent canvia de variant');
          assert(n1.filter(t=>credits.get(t.id).size<3).length===1,'no repeteix tasca si n’hi ha d’altres');
        }
        // Es deixa incompleta la primera tasca fins que sigui l’única pendent d’N1.
        const ok=question.id!==first.id||retries>=3||solved===target-1;
        const now=String(solved);
        assert.equal(await progress.getAttribute('aria-valuenow'),now);
        if(mode==='open'){
          await page.locator('#openInput').fill(ok?question.correct:'incorrecte');
          await page.locator('#openWrap .btn-check').click();
        }else{
          assert.notEqual(question.index,-1);
          await page.locator('.opt-btn').nth(ok?question.index:question.wrong).click();
        }
        await page.locator(ok?'#feedbackArea .ok':'#feedbackArea .ko').waitFor();
        if(ok){
          solved++;
          credits.get(question.id).add(question.prompt);
          if(question.type===14)outcomes.add(question.correct);
        }else{errorsInRun++;retries++;}
        assert.equal(await progress.getAttribute('aria-valuenow'),String(solved),'un error ni avança ni esborra els encerts');
        assert.equal(await page.evaluate(()=>state.done.includes('percentatges')),solved===36);
        if(turn===2){
          await page.getByRole('button',{name:'Veure el resum',exact:true}).click();
          assert(!await page.getByRole('heading',{name:'Has completat el tema'}).isVisible());
          await page.getByRole('button',{name:'Surt de la pràctica'}).click();
          await page.reload();
          assert.match(await page.locator('#startNumericPractice').innerText(),/Continua/);
          await start();
          assert.equal(await progress.getAttribute('aria-valuenow'),String(solved),'manté els encerts després de recarregar');
        }else if(turn===4){
          await page.locator('#navBack').click();
          await page.getByRole('button',{name:'Continua practicant'}).click();
        }else await page.locator('#btnNext').click();
        previous=question;
      }
      assert.equal(errorsInRun,3);
      assert.equal(solved,36);
      for(const variants of credits.values())assert.equal(variants.size,3);
      assert.deepEqual([...outcomes].sort(),['Igual','Per sobre','Per sota']);
      await page.getByRole('heading',{name:'Has completat el tema'}).waitFor();
      assert.match(await page.locator('#feedbackArea').innerText(),/12 de 12 tasques superades.*36 de 36 encerts · 3 errors/s);
      await page.reload();
      await start();
      assert(await page.getByRole('heading',{name:'Has completat el tema'}).isVisible());
      await page.getByRole('button',{name:'Torna a practicar'}).click();
      assert.equal(await progress.getAttribute('aria-valuenow'),'0');
      await page.evaluate(()=>localStorage.removeItem('sn2eso_v1'));
    }

    await page.goto(pageUrl+'?examen=tema&topic=percentatges&nivell=2');
    const exam=await page.evaluate(()=>{const s=miTopicExam.getSession();return {size:s.questions.length,level:s.level,pilot:s.questions.some(q=>q.coverageTask)}});
    assert.deepEqual(exam,{size:12,level:2,pilot:false});
    await page.goto(pageUrl+'?topic=racionals&practice=1');
    assert(!await page.locator('#streakLabel').isVisible());
    assert.equal(await page.getByRole('progressbar',{name:'Progrés del tema'}).getAttribute('aria-valuemax'),'45');
    assert(!await page.getByRole('progressbar',{name:'Progrés de Percentatges'}).isVisible());
    assert.deepEqual(errors,[]);
    console.log(`Percentatges: ${pilot.length} tasques i 36 encerts; reintents, represa i canvi de nivell en els 4 modes; examen intacte.`);
  }finally{await browser.close();}
}
module.exports={run};
if(require.main===module)run().catch(error=>{console.error(error);process.exitCode=1;});
