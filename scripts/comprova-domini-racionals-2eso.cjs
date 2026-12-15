const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const vm=require('node:vm');
const root=path.join(__dirname,'..');
const read=p=>fs.readFileSync(path.join(root,p),'utf8');
const sandbox={};sandbox.window=sandbox;vm.createContext(sandbox);
for(const s of ['practica-domini-mi','numeric-racionals-domini-2eso'])vm.runInContext(read('assets/js/'+s+'.js'),sandbox,{filename:s+'.js'});
const bank=sandbox.MINumericMasteryRacionals2ESO;
const theory=read('2eso/teoria/numeric/nombres-racionals.html');
const html=read('2eso/sentit-numeric.html');
const anchors=vm.runInNewContext('('+html.match(/const RATIONAL_THEORY_ANCHORS=(\{[^\n]+\});/)[1]+')');
const catalogue=JSON.parse(read('docs/auditoria/families-validades.json')).topics.find(t=>t.id==='2eso/numeric/racionals');
assert.deepEqual(Array.from(bank.tasks,t=>t.family+':'+t.level),catalogue.families.map(t=>t.id+':'+t.level));
const count=k=>bank.tasks.filter(t=>t.level===k).length*3;
assert.deepEqual([count(1),count(2),count(3)],[21,15,9]);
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
 for(const c of t.cases)for(let i=0;i<250;i++){
   const q=c.make(),f=q.facts; assert.ok(q.guide.length&&q.solution.length);
   assert.ok(theory.includes('id="'+anchors[q.type]+'"'),anchors[q.type]);
   assert.equal(q.options.length,4);assert.equal(new Set(q.options).size,4);
   assert.ok(q.coverageOpenCheck(q.correct));
   assert.equal(q.options.filter(q.coverageOpenCheck).length,1);
   const v=n(q.correct),letter=q.correct.charCodeAt(0)-65;
   switch(f.oracle){
    case 'ratio':
      near(v,f.n/f.b);
      if(f.kind==='fraction'){const [a,b]=q.correct.split('/').map(Number);assert.ok(b>0&&ns(2,Math.min(Math.abs(a),b)).every(i=>a%i||b%i));}
      if(f.transfer){
        const {a,b,ca,cb,x,y,kind}=f.transfer;
        near(v,kind===0?(ca+x)/(a+x-y):kind===1?(ca-x)/(a-x+y):(cb-x)/(b-x+y));
        assert.ok(ca<=a&&cb<=b);
      }
      break;
    case 'chain':{
      const valid=Array.from(f.rows,row=>{const [a,b,c]=row.split(' = ').map(n);return a===b&&b===c;});
      assert.equal(valid[letter],f.mode==='true');assert.equal(valid.filter(x=>x===(f.mode==='true')).length,1);break;
    }
    case 'compare':assert.equal(letter,n(f.a)<n(f.b)?0:n(f.a)>n(f.b)?1:2);break;
    case 'order':assert.deepEqual(q.correct.split(' < ').map(n),Array.from(f.a,n).sort((a,b)=>a-b));break;
    case 'interval':assert.ok(n(f.lower)<v&&v<n(f.upper));assert.ok(!q.coverageOpenCheck(f.lower)&&!q.coverageOpenCheck(f.upper));break;
    case 'notation':assert.equal(q.correct,f.shown.includes('/')?'Fracció':f.shown.includes(',')?'Decimal':'Percentatge');break;
    case 'periodic':{
      const cycle={'1/3':'3','1/6':'6','1/11':'09'}[f.f],follow=q.correct.slice(0,-1);
      const x=Number((follow+cycle.repeat(20)).replace(',','.'));near(x,n(f.f));
      assert.ok(q.coverageOpenCheck(q.correct.replace('…','...')));assert.ok(!q.coverageOpenCheck(follow));break;
    }
    case 'threshold':{
      const hit=k=>f.kind===0?(f.C+k)/(f.T+k)>f.p/100:f.kind===1?f.C/(f.T-k)>f.p/100:f.C/(f.T+k)<f.p/100;
      assert.ok(v>0&&hit(v)&&!hit(v-1));break;
    }
    case 'constrained':{
      const good=ns(1,f.d-1).filter(a=>a%f.m===0&&n(f.l)<a/f.d&&a/f.d<n(f.h)&&ns(2,a).every(i=>a%i||f.d%i));
      assert.deepEqual(good,[Number(q.correct.split('/')[0])]);break;
    }
    default:throw Error(f.oracle);
   }
 }
}
const sess=bank.create();
const first=sess.exercise();sess.answer(false);assert.equal(sess.summary().solved,0);
for(let i=0;i<45;i++){
 const q=sess.exercise();assert.equal(q.coverageLevel,i<21?1:i<36?2:3);
 if(i===0)assert.notEqual(first.coverageTask,q.coverageTask);
 sess.answer(true);assert.equal(sess.summary().solved,i+1);
}
assert.equal(sess.summary().errors,1);assert.equal(sess.summary().finished,true);
console.log('45 casos, 15 famílies, correctors independents i ancoratges verificats.');

async function browserTests(){
 const pw=require(process.env.MI_PLAYWRIGHT||'playwright');
 const browser=await pw.chromium.launch({executablePath:process.env.MI_BROWSER_EXECUTABLE,args:['--no-sandbox']});
 const origin='https://srigual-png.github.io/mates-interactives/';
 const live=process.env.MI_LIVE_LOCAL;
 const url=live?origin+'2eso/sentit-numeric.html':require('node:url').pathToFileURL(path.join(root,'2eso/sentit-numeric.html')).href;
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
      await page.evaluate(()=>selectTopic(TOPICS.findIndex(t=>t.id==='racionals')));
      {const opts=page.locator('.screen.active .mi-entry-options:not([open]) > summary');if(await opts.count())await opts.click();}
      await page.locator('#btnLvl'+level).click();
      await page.locator(mode==='open'?'#btnModeB':'#btnModeA').click();
      await page.locator('#startNumericPractice').click();
      assert.equal(await page.locator('#streakLabel').isVisible(),false);
      assert.equal(await page.locator('#guideSteps').isVisible(),level===1);
    };
    const quiz=()=>page.evaluate(()=>({l:currentEx.coverageLevel,key:currentEx.coverageCase,type:currentEx.type,
      correct:currentEx.correct,index:currentEx.options.indexOf(currentEx.correct),option:currentEx.options,anchor:RATIONAL_THEORY_ANCHORS[currentEx.type]}));
    const progress=page.getByRole('progressbar',{name:'Progrés del tema'});
    const answer=async(q,ok)=>{
      const i=ok?q.index:(q.index+1)%q.option.length;
      if(mode==='multi')await page.locator('#optionsGrid .opt-btn').nth(i).click();
      else{const input=page.locator('#openInput');await input.fill(q.option[i]);await page.locator('#openWrap button.btn-check').click();}
      await page.locator('#feedbackArea .feedback-box.'+(ok?'ok':'ko')).waitFor({state:'visible',timeout:3300});
    };
    await page.goto(url);await start();
    assert.equal(await progress.getAttribute('aria-valuemax'),'45');
    for(let i=0;i<45;i++){
      let q=await quiz();assert.equal(q.l,i<21?1:i<36?2:3);
      assert.equal(Number(await progress.getAttribute('aria-valuenow')),i);
      assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),'La pregunta no ha de sobreeixir');
      if(i===1){
        await answer(q,false);
        assert.equal(await progress.getAttribute('aria-valuenow'),'1');
        const link=page.locator('#feedbackArea .mi-review-theory-link');
        assert.ok((await link.getAttribute('href')).endsWith('nombres-racionals.html#'+q.anchor));
        await page.locator('#btnNext').click();
        assert.notEqual((await quiz()).key,q.key);
        await page.evaluate(()=>goBack());assert.match(await page.locator('#feedbackArea').innerText(),/1 error/);
        await page.reload();await start();assert.equal(await progress.getAttribute('aria-valuenow'),'1');
        q=await quiz();assert.equal(q.l,1);
      }
      await answer(q,true);
      assert.equal(Number(await progress.getAttribute('aria-valuenow')),i+1);
      if(i<44)assert.equal(await page.evaluate(()=>state.done.includes('racionals')),false);
      await page.locator('#btnNext').click();
    }
    assert.equal(await page.locator('#feedbackArea h2').textContent(),'Has completat el tema');
    assert.equal(await page.evaluate(()=>state.done.includes('racionals')),true);
    if(level===1&&mode==='multi'){
      await page.goto(url); await page.evaluate(()=>selectTopic(TOPICS.findIndex(t=>t.id==='racionals')));
      await page.locator('#miTopicExamLaunch').click();
      const link=page.getByRole('link',{name:/Examen individual · N[123]/}).first();
      await link.click();
      await page.waitForFunction(()=>window.miTopicExam?.getSession()?.questions?.length===12);
      await page.goto(url);await page.evaluate(()=>miOpenExamConfig());
      await page.locator('#miExamStartBtn').click();
      assert.equal(await page.evaluate(()=>state.examQs.length),20);
      assert.ok(await page.evaluate(()=>state.examQs.every(q=>!q.coverageCase)));
      await page.goto(url);await page.evaluate(()=>selectTopic(TOPICS.findIndex(t=>t.id==='percentatges')));
      await page.locator('#startNumericPractice').click();
      const percent=page.getByRole('progressbar',{name:'Progrés de Percentatges'});
      assert.equal(await percent.getAttribute('aria-valuemax'),'36');
    }
    assert.deepEqual(errors,[]);
    console.log('racionals · '+level+' · '+mode+' ✓');await context.close();
  }
 }finally{await browser.close();}
}
if(process.argv.includes('--browser'))browserTests().catch(e=>{console.error(e);process.exitCode=1;});
