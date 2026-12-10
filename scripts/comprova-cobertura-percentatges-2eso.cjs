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
      await page.goto(pageUrl+'?topic=percentatges');
      assert(!await page.locator('#miPracticeDifficulty').isVisible());
      if(mode==='open')await page.locator('#btnModeB').click();
      if(!guided)await page.locator('#btnLvl2').click();
      await page.getByRole('button',{name:'Comença a practicar'}).click();
      const progress=page.getByRole('progressbar',{name:'Exercicis diferents resolts'});
      assert.equal(await progress.getAttribute('aria-valuemax'),String(pilot.length));
      assert(!await page.locator('#streakLabel').isVisible());
      assert(!await page.locator('#miTaskContext').isVisible());
      const solved=new Set(), tried=new Set();
      const n1=pilot.filter(task=>task.level===1).length;
      let first=null, previous=null, retries=0, errorsInRun=0;
      for(let turn=0;turn<pilot.length+3;turn++){
        const question=await page.evaluate(()=>{
          const q=currentEx,parts=String(q.correct).split(' = ');
          const open=q.type===2?parts.slice(1).join('; '):q.type===14?'per sota':q.type===15?q.correct.slice(-1):q.correct;
          return {id:q.coverageTask,level:q.taskDifficulty,correct:open,index:q.options.indexOf(q.correct),wrong:q.options.findIndex(x=>x!==q.correct),prompt:q.question};
        });
        if(!first)first=question;
        if(turn===1)assert.notEqual(question.id,first.id,'després d’errar, ofereix una altra tasca del nivell');
        assert.equal(question.level,solved.size<n1?1:2,'no puja fins que tot N1 està resolt');
        assert(!solved.has(question.id),'una tasca resolta no torna a sortir');
        if(question.id===first.id&&turn>0){
          assert.equal(solved.size,n1-1,'només queda la tasca fallada');
          assert.notEqual(question.prompt,previous?.id===first.id?previous.prompt:first.prompt,'repeteix amb una variant');
          retries++;
        }
        const ok=question.id!==first.id||retries>=3;
        assert.equal(await progress.getAttribute('aria-valuenow'),String(solved.size));
        if(mode==='open'){
          await page.locator('#openInput').fill(ok?question.correct:'incorrecte');
          await page.locator('#openWrap .btn-check').click();
        }else await page.locator('.opt-btn').nth(ok?question.index:question.wrong).click();
        tried.add(question.id);
        await page.locator(ok?'#feedbackArea .ok':'#feedbackArea .ko').waitFor();
        if(ok)solved.add(question.id);else errorsInRun++;
        assert.equal(await progress.getAttribute('aria-valuenow'),String(solved.size),'un error no avança ni esborra els encerts');
        if(turn===2){
          await page.getByRole('button',{name:'Veure el resum',exact:true}).click();
          assert(!await page.getByRole('heading',{name:'Has completat el tema'}).isVisible());
          await page.getByRole('button',{name:'Continua practicant'}).click();
        }else await page.locator('#btnNext').click();
        previous=question;
      }
      assert.equal(retries,3);
      assert.equal(errorsInRun,3);
      assert.equal(tried.size,pilot.length);
      assert.deepEqual([...solved].sort(),pilot.map(t=>t.id).sort());
      await page.getByRole('heading',{name:'Has completat el tema'}).waitFor();
      assert(await page.locator('#feedbackArea').innerText().then(s=>s.includes('3 errors')));
    }

    await page.goto(pageUrl+'?examen=tema&topic=percentatges&nivell=2');
    const exam=await page.evaluate(()=>{const s=miTopicExam.getSession();return {size:s.questions.length,level:s.level,pilot:s.questions.some(q=>q.coverageTask)}});
    assert.deepEqual(exam,{size:12,level:2,pilot:false});
    await page.goto(pageUrl+'?topic=racionals&practice=1');
    assert(await page.locator('#streakLabel').isVisible());
    assert(!await page.getByRole('progressbar',{name:'Exercicis diferents resolts'}).isVisible());
    assert.deepEqual(errors,[]);
    console.log(`Percentatges: ${pilot.length} tasques; reintents i canvi de nivell en els 4 modes, examen intacte.`);
  }finally{await browser.close();}
}
module.exports={run};
if(require.main===module)run().catch(error=>{console.error(error);process.exitCode=1;});
