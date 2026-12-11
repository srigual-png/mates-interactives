const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const {pathToFileURL}=require('node:url');
const {chromium}=require(process.env.MI_PLAYWRIGHT||'playwright');
const root=path.join(__dirname,'..');
const origin='https://srigual-png.github.io/mates-interactives/';
const manual=new Set(['racionals','operacionsRacionals']);
const senses=[
 ['numeric','startNumericPractice',8],['mesura','startMesuraPractice',7],
 ['espacial','startEspacialPractice',7],['algebraic','startAlgebraicPractice',7],
 ['estocastic','startEstocasticPractice',7]
];
async function main(){
 const browser=await chromium.launch({executablePath:process.env.MI_BROWSER_EXECUTABLE,args:['--no-sandbox']});
 const live=process.env.MI_LIVE_LOCAL;
 try{
  let total=0;
  for(const [sense,button,expected] of senses){
   const relative='2eso/sentit-'+sense+'.html';
   const url=live?origin+relative:pathToFileURL(path.join(root,relative)).href;
   const context=await browser.newContext({viewport:{width:390,height:840}});
   await context.route(/^https?:/,async route=>{
    const href=route.request().url();
    if(!live||!href.startsWith(origin))return route.abort();
    const p=href.slice(origin.length).split(/[?#]/)[0], deployed=path.join(live,p), local=path.join(root,p);
    const file=fs.existsSync(deployed)?deployed:local;
    if(!fs.existsSync(file))return route.abort();
    await route.fulfill({body:fs.readFileSync(file),contentType:/\.html$/.test(p)?'text/html; charset=utf-8':/\.js$/.test(p)?'application/javascript':/\.css$/.test(p)?'text/css':'application/octet-stream'});
   });
   const page=await context.newPage(),errors=[];page.on('pageerror',e=>errors.push(String(e)));
   await page.goto(url);
   const topics=await page.evaluate(()=>TOPICS.filter(x=>x.course==='2n').map(x=>x.id));
   assert.equal(topics.length,expected);
   for(const id of topics){
    const fixed=manual.has(id);
    await page.goto(fixed?url:url+'?difficulty=3');
    await page.evaluate(id=>selectTopic(TOPICS.findIndex(t=>t.id===id)),id);
    if(!fixed){
      assert.equal(await page.locator('#miPracticeDifficulty').isVisible(),false,id);
      assert.equal(await page.evaluate(()=>MIDifficultyModes.getPracticeLevel()),0,id);
    }
    await page.locator('#'+button).click();
    const first=await page.evaluate(()=>currentEx&&({
      l:currentEx.coverageLevel||currentEx.taskDifficulty,
      task:currentEx.coverageCase||currentEx.coverageTask,
      i:currentEx.options.indexOf(currentEx.correct)
    }));
    assert.ok(first&&first.task,id);
    assert.equal(first.l,1,id);
    const bar=page.getByRole('progressbar',{name:/^Progrés/});
    assert.equal(await bar.getAttribute('aria-valuenow'),'0',id);
    assert.ok(Number(await bar.getAttribute('aria-valuemax'))>2,id);
    await page.locator('#optionsGrid .opt-btn').nth(first.i).click();
    assert.equal(await bar.getAttribute('aria-valuenow'),'1',id);
    assert.equal(await page.locator('#streakLabel').isVisible(),false,id);
    total++;
   }
   if(sense==='numeric'){
    for(const id of manual){
     await page.goto(url+'?difficulty=2');
     await page.evaluate(id=>selectTopic(TOPICS.findIndex(t=>t.id===id)),id);
     assert.equal(await page.evaluate(()=>MIDifficultyModes.getPracticeLevel()),2,id);
     await page.locator('#'+button).click();
     assert.ok(await page.evaluate(()=>currentEx&&!currentEx.coverageCase&&currentEx.taskDifficulty===2),id);
    }
   }
   assert.deepEqual(errors,[]);
   console.log(sense+': '+expected+'/'+expected+' recorreguts i prioritat del domini verificats.');
   await context.close();
  }
  assert.equal(total,36);
 }finally{await browser.close();}
}
main().catch(e=>{console.error(e);process.exitCode=1;});
