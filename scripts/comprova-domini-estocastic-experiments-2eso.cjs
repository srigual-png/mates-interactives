const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const vm=require('node:vm');
const root=path.join(__dirname,'..');
const read=p=>fs.readFileSync(path.join(root,p),'utf8');
const sandbox={};sandbox.window=sandbox;vm.createContext(sandbox);
for(const s of ['practica-domini-mi','estocastic-experiments-domini-2eso'])vm.runInContext(read('assets/js/'+s+'.js'),sandbox,{filename:s+'.js'});
const bank=sandbox.MIEstocasticMasteryExperiments2ESO;
const theory=read('2eso/teoria/estocastic/experiments-compostos.html');
const review=JSON.parse(read('assets/js/dificultat-mi.js').match(/const REVIEWED_LEVELS=freeze\((\{[^\n]*\})\);/)[1])['2eso/estocastic'].experiments;
assert.equal(bank.tasks.length,7);
assert.equal(new Set(bank.tasks.map(t=>t.family)).size,7);
const count=k=>bank.tasks.filter(t=>t.level===k).length*3;
assert.deepEqual([count(1),count(2),count(3)],[12,9,0]);
function asNumber(s){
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
   const x=asNumber(q.correct.split(' ')[0]),letter=q.correct.charCodeAt(0)-65,pi=3.14;
   const {id,n,a,b,target}=f;
   const pair=(x,y)=>Array.from({length:x},(_,i)=>Array.from({length:y},(_,j)=>[i+1,j+1])).flat();
   const dice=pair(6,6),coins=pair(2,6);
   const coinCount=[...Array(2**(n||0)).keys()].map(x=>x.toString(2).padStart(n||0,'0').replace(/0/g,'').length);
   const labels={'reconeixer-experiment-compost':0,'enumerar-dues-monedes':1,'distingir-resultat-dun-cami':2};
   const checks={'tres-etapes':2*n*3,'comptar-fulles':pair(2,n).length,
    'comptar-parelles-amb-suma':dice.filter(([x,y])=>x+y===target).length,
    'llegir-cami-marca':1/pair(2,n).length,'cami-amb-dues-etapes-descrites':1/pair(2,n).length,
    'cami-llegir-pesos':1/pair(2,n).length,'esperanca-de-dues-cares':4*n*.25,
    'proves-per-obtenir-valors-esperats':n/(.5/6),'esperanca-dau-amb-monedes':4*n*.25,
    'probabilitat-suma-en-daus':dice.filter(([x,y])=>x+y===target).length/dice.length,
    'cara-i-parell':coins.filter(([m,d])=>m===1&&d%2===0).length/coins.length,
    'creu-i-mes-gran-que-quatre':coins.filter(([m,d])=>m===2&&d>4).length/coins.length,
    'almenys-una-cara':coinCount.filter(v=>v>=1).length/coinCount.length,
    'exactament-una-cara':coinCount.filter(v=>v===1).length/coinCount.length,
    'cap-cara':coinCount.filter(v=>v===0).length/coinCount.length,
    'cara-o-parell':coins.filter(([m,d])=>m===1||d%2===0).length/coins.length,
    'creu-o-dau-gran':coins.filter(([m,d])=>m===2||d>4).length/coins.length,
    'cara-o-multiple-de-tres':coins.filter(([m,d])=>m===1||d%3===0).length/coins.length};
   if(Object.hasOwn(labels,id))assert.equal(q.correct.charCodeAt(0)-65,labels[id]);
   else{
      assert.ok(Object.hasOwn(checks,id),id);near(x,checks[id]);
      if(b){
        assert.ok(q.coverageOpenCheck(2*a+'/'+(2*b)));
        assert.equal(q.coverageOpenCheck('1/0'),false);
      }
   }
 }
}
const sess=bank.create();
const first=sess.exercise();sess.answer(false);assert.equal(sess.summary().solved,0);
for(let i=0;i<21;i++){
 const q=sess.exercise();assert.equal(q.coverageLevel,i<12?1:2);
 if(i===0)assert.notEqual(first.coverageTask,q.coverageTask);
 sess.answer(true);assert.equal(sess.summary().solved,i+1);
}
assert.equal(sess.summary().errors,1);assert.equal(sess.summary().finished,true);
console.log('21 casos, 7 famílies, correctors independents i ancoratges verificats.');

async function browserTests(){
 const pw=require(process.env.MI_PLAYWRIGHT||'playwright');
 const browser=await pw.chromium.launch({executablePath:process.env.MI_BROWSER_EXECUTABLE,args:['--no-sandbox']});
 const origin='https://srigual-png.github.io/mates-interactives/';
 const live=process.env.MI_LIVE_LOCAL;
 const url=live?origin+'2eso/sentit-estocastic.html':require('node:url').pathToFileURL(path.join(root,'2eso/sentit-estocastic.html')).href;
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
      await page.evaluate(()=>selectTopic(TOPICS.findIndex(t=>t.id==='experiments')));
      {const opts=page.locator('.screen.active .mi-entry-options:not([open]) > summary');if(await opts.count())await opts.click();}
      await page.locator('#btnLvl'+level).click();
      await page.locator(mode==='open'?'#btnModeB':'#btnModeA').click();
      await page.locator('#startEstocasticPractice').click();
      assert.equal(await page.locator('#streakLabel').isVisible(),false);
      assert.equal(await page.locator('#miPracticeDifficulty').isVisible(),false);
      assert.equal(await page.locator('#guideSteps').isVisible(),level===1);
    };
    const quiz=()=>page.evaluate(()=>({l:currentEx.coverageLevel,assigned:currentEx.taskDifficulty,key:currentEx.coverageCase,type:currentEx.type,
      correct:currentEx.correct,index:currentEx.options.indexOf(currentEx.correct),option:currentEx.options,anchor:currentEx.familyAnchor}));
    const progress=page.getByRole('progressbar',{name:'Progrés del tema'});
    const answer=async(q,ok)=>{
      const i=ok?q.index:(q.index+1)%q.option.length;
      if(mode==='multi')await page.locator('#optionsGrid .opt-btn').nth(i).click();
      else{const input=page.locator('#openInput');await input.fill(q.option[i]);await page.locator('#openWrap button.btn-check').click();}
      await page.locator('#feedbackArea .feedback-box.'+(ok?'ok':'ko')).waitFor({state:'visible',timeout:3300});
    };
    await page.goto(url+'?difficulty=3');await start();
    assert.ok(await page.evaluate(()=>MIEstocasticMasteryExperiments2ESO.tasks[0].cases[2].make().question.includes('<svg')));
    assert.equal(await progress.getAttribute('aria-valuemax'),'21');
    for(let i=0;i<21;i++){
      let q=await quiz();assert.equal(q.l,i<12?1:2);assert.equal(q.assigned,q.l);
      assert.equal(Number(await progress.getAttribute('aria-valuenow')),i);
      assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),'La pregunta no ha de sobreeixir');
      if(i===1){
        await answer(q,false);
        assert.equal(await progress.getAttribute('aria-valuenow'),'1');
        const link=page.locator('#feedbackArea .mi-review-theory-link');
        const href=new URL(await link.getAttribute('href'),url);
        assert.ok(href.pathname.endsWith('/experiments-compostos.html'));assert.equal(href.hash,'#'+q.anchor);
        await page.locator('#btnNext').click();
        assert.notEqual((await quiz()).key,q.key);
        await page.evaluate(()=>goBack());assert.match(await page.locator('#feedbackArea').innerText(),/1 error/);
        await page.reload();await start();assert.equal(await progress.getAttribute('aria-valuenow'),'1');
        q=await quiz();assert.equal(q.l,1);
      }
      await answer(q,true);
      assert.equal(Number(await progress.getAttribute('aria-valuenow')),i+1);
      if(i<20)assert.equal(await page.evaluate(()=>state.done.includes('experiments')),false);
      await page.locator('#btnNext').click();
    }
    assert.equal(await page.locator('#feedbackArea h2').textContent(),'Has completat el tema');
    assert.equal(await page.evaluate(()=>state.done.includes('experiments')),true);
    if(level===1&&mode==='multi'){
      await page.goto(url); await page.evaluate(()=>selectTopic(TOPICS.findIndex(t=>t.id==='experiments')));
      await page.locator('#miTopicExamLaunch').click();
      await page.waitForFunction(()=>window.miTopicExam?.getSession()?.questions?.length===12);
      await page.goto(url);await page.evaluate(()=>miOpenExamConfig());
      await page.locator('#miExamStartBtn').click();
      assert.equal(await page.evaluate(()=>state.examQs.length),20);
      assert.ok(await page.evaluate(()=>state.examQs.every(q=>!q.coverageCase)));
      await page.goto(url);await page.evaluate(()=>selectTopic(TOPICS.findIndex(t=>t.id==='intervals3r')));
      assert.ok(await page.locator('#miPracticeDifficulty').isVisible());
      await page.locator('#startEstocasticPractice').click();
      assert.ok(await page.locator('#streakLabel').isVisible());
      assert.equal(await page.getByRole('progressbar',{name:'Progrés del tema'}).count(),0);
    }
    assert.deepEqual(errors,[]);
    console.log('experiments · '+level+' · '+mode+' ✓');await context.close();
  }
 }finally{await browser.close();}
}
if(process.argv.includes('--browser'))browserTests().catch(e=>{console.error(e);process.exitCode=1;});
