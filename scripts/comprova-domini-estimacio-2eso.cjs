const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const vm=require('node:vm');
const root=path.join(__dirname,'..');
const read=p=>fs.readFileSync(path.join(root,p),'utf8');
const sandbox={};sandbox.window=sandbox;vm.createContext(sandbox);
for(const s of ['practica-domini-mi','mesura-estimacio-domini-2eso'])vm.runInContext(read('assets/js/'+s+'.js'),sandbox,{filename:s+'.js'});
const bank=sandbox.MIMesuraMasteryEstimacio2ESO;
const theory=read('2eso/teoria/mesura/estimacio-precisio-error.html');
const review=JSON.parse(read('assets/js/dificultat-mi.js').match(/const REVIEWED_LEVELS=freeze\((\{[^\n]*\})\);/)[1])['2eso/mesura'].estimacio;
assert.equal(bank.tasks.length,11);
assert.equal(new Set(bank.tasks.map(t=>t.family)).size,11);
const count=k=>bank.tasks.filter(t=>t.level===k).length*3;
assert.deepEqual([count(1),count(2),count(3)],[21,12,0]);
function n(s){
 s=String(s).replace(',','.');
 if(s.includes('/')){const [a,b]=s.split('/').map(Number);return a/b;}
 if(s.endsWith('%'))return Number(s.slice(0,-1))/100;
 return Number(s);
}
const near=(x,y)=>assert.ok(Math.abs(x-y)<1e-10,JSON.stringify({x,y}));
const ns=(a,b)=>Array.from({length:b-a+1},(_,i)=>a+i);
for(const t of bank.tasks){
 assert.equal(t.cases.length,3);assert.equal(new Set(t.cases.map(c=>c.id)).size,3);
 for(const variant of t.cases)for(let i=0;i<250;i++){
   const q=variant.make(),f=q.facts; assert.ok(q.guide.length&&q.solution.length);
   assert.ok(theory.includes('id="'+q.familyAnchor+'"'),q.familyAnchor);
   const level=review.findIndex(a=>a.includes(q.type))+1;
   assert.equal(level,t.level,JSON.stringify({type:q.type,level,family:t.family}));
   assert.equal(q.options.length,4);assert.equal(new Set(q.options).size,4);
   assert.ok(q.coverageOpenCheck(q.correct));
   assert.equal(q.options.filter(q.coverageOpenCheck).length,1);
   const x=n(q.correct.split(' ')[0]),letter=q.correct.charCodeAt(0)-65,pi=3.14;
   const {a,b,d,id}=f;
   const checks={
      'a-decimes':Math.round(Number(a+'.'+d+'7')*10)/10,
      'a-unitats':Math.round(Number(b+'.'+d)),
      'a-centesimes':Math.round(Number(a+'.2'+d+'3')*100)/100,
      'lectura-per-sobre':Math.abs(b-(b+a)),'lectura-per-sota':Math.abs(b-(b-a)),
      'corregir-suma':Math.abs((b+a)-b),'pas-deu':10/2,'pas-decima':0.1/2,'pas-determinant':2/2,
      'dues-lectures':((b-a)+(b+a+2))/2,'tres-lectures':((b-a)+b+(b+a+3))/3,
      'lectura-perduda':3*b-((b-a)+(b+2)),
      'referencia-menor-lectura':Math.abs((50+2*a)-50)/50,
      'referencia-major-lectura':Math.abs((200-2*a)-200)/200,
      'deduir-referencia-relativa':Math.abs((50+a)-0.5*100)/(0.5*100),
      'lectura-i-referencia':Math.abs((250+5*a)-250)*100/250,
      'error-absolut-donat':a*100/50,'unitats-diferents':2*a*100/(2*100)
   };
   const labels={
     'llargada-boli':0,'ordre-de-magnitud':1,'capacitat-ampolla':2,
     'eina-taula':1,'eina-liquid':2,'precisio-regle':0,
     'coherencia-unitats':1,'entre-dos-costats':2,'errors-iguals':3,
     'mateix-error-absolut':1,'error-absolut-enganyos':2,'proporcions-iguals':3,
     'interval-unitat':0,'extrem-superior-decima':3,'extrem-inferior-desena':1
   };
   if(Object.hasOwn(labels,id))assert.equal(letter,labels[id]);
   else {
      assert.ok(Object.hasOwn(checks,id),id);
      near(x,checks[id]);
      if(q.correct.endsWith('%')){
         assert.ok(q.coverageOpenCheck(q.correct.replace(' ','')));
         assert.equal(q.coverageOpenCheck(q.correct.replace('%','')),false);
      }
   }
 }
}
const sess=bank.create();
const first=sess.exercise();sess.answer(false);assert.equal(sess.summary().solved,0);
for(let i=0;i<33;i++){
 const q=sess.exercise();assert.equal(q.coverageLevel,i<21?1:2);
 if(i===0)assert.notEqual(first.coverageTask,q.coverageTask);
 sess.answer(true);assert.equal(sess.summary().solved,i+1);
}
assert.equal(sess.summary().errors,1);assert.equal(sess.summary().finished,true);
console.log('33 casos, 11 famílies, correctors independents i ancoratges verificats.');

async function browserTests(){
 const pw=require(process.env.MI_PLAYWRIGHT||'playwright');
 const browser=await pw.chromium.launch({executablePath:process.env.MI_BROWSER_EXECUTABLE,args:['--no-sandbox']});
 const origin='https://srigual-png.github.io/mates-interactives/';
 const live=process.env.MI_LIVE_LOCAL;
 const url=live?origin+'2eso/sentit-mesura.html':require('node:url').pathToFileURL(path.join(root,'2eso/sentit-mesura.html')).href;
 try{
  for(const [level,mode] of [[1,'multi'],[1,'open'],[2,'multi'],[2,'open']]){
    const context=await browser.newContext({viewport:{width:mode==='multi'?390:1260,height:840}});
    const page=await context.newPage(),errors=[];page.on('pageerror',e=>errors.push(String(e)));
    await context.route(/^https?:/,async route=>{
      const target=route.request().url();
      if(!live||!target.startsWith(origin))return route.abort();
      const p=target.slice(origin.length).split(/[?#]/)[0], deployed=path.join(live,p), original=path.join(root,p);
      const file=fs.existsSync(deployed)?deployed:original;
      if(!fs.existsSync(file))return route.abort();
      await route.fulfill({body:fs.readFileSync(file),contentType:p.endsWith('.html')?'text/html; charset=utf-8':p.endsWith('.js')?'application/javascript':p.endsWith('.css')?'text/css':'application/octet-stream'});
    });
    const start=async()=>{
      await page.evaluate(()=>selectTopic(TOPICS.findIndex(t=>t.id==='estimacio')));
      {const opts=page.locator('.screen.active .mi-entry-options:not([open]) > summary');if(await opts.count())await opts.click();}
      await page.locator('#btnLvl'+level).click();
      await page.locator(mode==='open'?'#btnModeB':'#btnModeA').click();
      await page.locator('#startMesuraPractice').click();
      assert.equal(await page.locator('#streakLabel').isVisible(),false);
      assert.equal(await page.locator('#guideSteps').isVisible(),level===1);
    };
    const quiz=()=>page.evaluate(()=>({l:currentEx.coverageLevel,key:currentEx.coverageCase,type:currentEx.type,
      correct:currentEx.correct,index:currentEx.options.indexOf(currentEx.correct),option:currentEx.options,anchor:currentEx.familyAnchor}));
    const progress=page.getByRole('progressbar',{name:'Progrés del tema'});
    const answer=async(q,ok)=>{
      const i=ok?q.index:(q.index+1)%q.option.length;
      if(mode==='multi')await page.locator('#optionsGrid .opt-btn').nth(i).click();
      else{const input=page.locator('#openInput');await input.fill(q.option[i]);await page.locator('#openWrap button.btn-check').click();}
      await page.locator('#feedbackArea .feedback-box.'+(ok?'ok':'ko')).waitFor({state:'visible',timeout:3300});
    };
    await page.goto(url);await start();
    assert.equal(await progress.getAttribute('aria-valuemax'),'33');
    for(let i=0;i<33;i++){
      let q=await quiz();assert.equal(q.l,i<21?1:2);
      assert.equal(Number(await progress.getAttribute('aria-valuenow')),i);
      assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),'La pregunta no ha de sobreeixir');
      if(i===1){
        await answer(q,false);
        assert.equal(await progress.getAttribute('aria-valuenow'),'1');
        const link=page.locator('#feedbackArea .mi-review-theory-link');
        const href=new URL(await link.getAttribute('href'),url);
        assert.ok(href.pathname.endsWith('/estimacio-precisio-error.html'));assert.equal(href.hash,'#'+q.anchor);
        await page.locator('#btnNext').click();
        assert.notEqual((await quiz()).key,q.key);
        await page.evaluate(()=>goBack());assert.match(await page.locator('#feedbackArea').innerText(),/1 error/);
        await page.reload();await start();assert.equal(await progress.getAttribute('aria-valuenow'),'1');
        q=await quiz();assert.equal(q.l,1);
      }
      await answer(q,true);
      assert.equal(Number(await progress.getAttribute('aria-valuenow')),i+1);
      if(i<32)assert.equal(await page.evaluate(()=>state.done.includes('estimacio')),false);
      await page.locator('#btnNext').click();
    }
    assert.equal(await page.locator('#feedbackArea h2').textContent(),'Has completat el tema');
    assert.equal(await page.evaluate(()=>state.done.includes('estimacio')),true);
    if(level===1&&mode==='multi'){
      await page.goto(url); await page.evaluate(()=>selectTopic(TOPICS.findIndex(t=>t.id==='estimacio')));
      await page.locator('#miTopicExamLaunch').click();
      await page.waitForFunction(()=>window.miTopicExam?.getSession()?.questions?.length===12);
      await page.goto(url);await page.evaluate(()=>miOpenExamConfig());
      await page.locator('#miExamStartBtn').click();
      assert.equal(await page.evaluate(()=>state.examQs.length),20);
      assert.ok(await page.evaluate(()=>state.examQs.every(q=>!q.coverageCase)));
      await page.goto(url);await page.evaluate(()=>selectTopic(TOPICS.findIndex(t=>t.id==='semblanca3r')));
      await page.locator('#startMesuraPractice').click();
      assert.ok(await page.locator('#streakLabel').isVisible());
      assert.equal(await page.getByRole('progressbar',{name:'Progrés del tema'}).count(),0);
    }
    assert.deepEqual(errors,[]);
    console.log('estimacio · '+level+' · '+mode+' ✓');await context.close();
  }
 }finally{await browser.close();}
}
if(process.argv.includes('--browser'))browserTests().catch(e=>{console.error(e);process.exitCode=1;});
