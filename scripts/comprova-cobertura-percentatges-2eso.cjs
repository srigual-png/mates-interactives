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
      const failAll = mode==='open'&&guided;
      await page.goto(pageUrl+'?topic=percentatges');
      assert(!await page.locator('#miPracticeDifficulty').isVisible());
      if(mode==='open')await page.locator('#btnModeB').click();
      if(!guided)await page.locator('#btnLvl2').click();
      await page.getByRole('button',{name:'Comença a practicar'}).click();
      const progress=page.getByRole('progressbar',{name:'Exercicis diferents practicats'});
      assert.equal(await progress.getAttribute('aria-valuemax'),String(pilot.length));
      assert(!await page.locator('#streakLabel').isVisible());
      assert(!await page.locator('#miTaskContext').isVisible());
      const ids=[],levels=[];
      for(let i=0;i<pilot.length;i++){
        const question=await page.evaluate(()=>{
          const q=currentEx,parts=String(q.correct).split(' = ');
          const open=q.type===2?parts.slice(1).join('; '):q.type===14?'per sota':q.type===15?q.correct.slice(-1):q.correct;
          return {id:q.coverageTask,level:q.taskDifficulty,correct:open,index:q.options.indexOf(q.correct),wrong:q.options.findIndex(x=>x!==q.correct)};
        });
        ids.push(question.id);levels.push(question.level);
        assert.equal(await progress.getAttribute('aria-valuenow'),String(i));
        if(mode==='open'){
          await page.locator('#openInput').fill(failAll?'incorrecte':question.correct);
          await page.locator('#openWrap .btn-check').click();
        }else await page.locator('.opt-btn').nth(question.index).click();
        await page.locator(failAll?'#feedbackArea .ko':'#feedbackArea .ok').waitFor();
        assert.equal(await progress.getAttribute('aria-valuenow'),String(i+1));
        if(i===2){
          await page.getByRole('button',{name:'Veure el resum',exact:true}).click();
          assert(!await page.getByRole('heading',{name:'Has practicat tot el tema'}).isVisible());
          await page.getByRole('button',{name:'Continua practicant'}).click();
        }else await page.locator('#btnNext').click();
      }
      assert.equal(new Set(ids).size,pilot.length);
      assert.deepEqual(ids.slice().sort(),pilot.map(t=>t.id).sort());
      const firstN2=levels.indexOf(2);
      assert.equal(firstN2,failAll?pilot.filter(t=>t.level===1).length:guided?3:4);
      if(!failAll)assert(levels.slice(firstN2+1).includes(1),'pujar no dona per fets els N1 restants');
      await page.getByRole('heading',{name:'Has practicat tot el tema'}).waitFor();
      if(failAll){
        await page.getByRole('button',{name:'Repassa els errors'}).click();
        const correct=await page.evaluate(()=>currentEx.type===2?currentEx.correct.split(' = ').slice(1).join('; '):currentEx.type===14?'per sota':currentEx.correct);
        await page.locator('#openInput').fill(correct);
        await page.locator('#openWrap .btn-check').click();
        await page.locator('#feedbackArea .ok').waitFor();
        assert.equal(await progress.getAttribute('aria-valuenow'),String(pilot.length),'el repàs no torna a comptar un exercici');
        assert.equal(await page.evaluate(()=>activePercentCoverage().summary().solved),1);
      }
    }

    const fallBack=await page.evaluate(()=>{
      const s=MIPercentCoverage2ESO.create(true,()=>0.5),level=()=>s.exercise(type=>({type,question:String(type),allowOpen:true}),false).taskDifficulty;
      const sequence=[];
      for(let i=0;i<3;i++){sequence.push(level());s.answer(true);}
      sequence.push(level());s.answer(false);sequence.push(level());
      return sequence;
    });
    assert.deepEqual(fallBack,[1,1,1,2,1],'un error pot reordenar els exercicis pendents sense perdre cobertura');
    await page.goto(pageUrl+'?examen=tema&topic=percentatges&nivell=2');
    const exam=await page.evaluate(()=>{const s=miTopicExam.getSession();return {size:s.questions.length,level:s.level,pilot:s.questions.some(q=>q.coverageTask)}});
    assert.deepEqual(exam,{size:12,level:2,pilot:false});
    await page.goto(pageUrl+'?topic=racionals&practice=1');
    assert(await page.locator('#streakLabel').isVisible());
    assert(!await page.getByRole('progressbar',{name:'Exercicis diferents practicats'}).isVisible());
    assert.deepEqual(errors,[]);
    console.log(`Percentatges: ${pilot.length} tasques; cobertura completa en els 4 modes, repàs sense duplicats i examen intacte.`);
  }finally{await browser.close();}
}
module.exports={run};
if(require.main===module)run().catch(error=>{console.error(error);process.exitCode=1;});
