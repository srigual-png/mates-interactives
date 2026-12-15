const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const vm=require('node:vm');
const root=path.join(__dirname,'..');
const read=p=>fs.readFileSync(path.join(root,p),'utf8');
const sandbox={};sandbox.window=sandbox;vm.createContext(sandbox);
for(const s of ['practica-domini-mi','numeric-operacions-racionals-domini-2eso'])vm.runInContext(read('assets/js/'+s+'.js'),sandbox,{filename:s+'.js'});
const bank=sandbox.MINumericMasteryOperacionsRacionals2ESO;
const theory=read('2eso/teoria/numeric/operacions-racionals.html');
const catalogue=JSON.parse(read('docs/auditoria/families-validades.json')).topics.find(t=>t.id==='2eso/numeric/operacionsRacionals');
assert.deepEqual(Array.from(bank.tasks,t=>t.family+':'+t.level),catalogue.families.map(t=>t.id+':'+t.level));
const count=k=>bank.tasks.filter(t=>t.level===k).length*3;
assert.deepEqual([count(1),count(2),count(3)],[21,18,9]);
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
   assert.ok(theory.includes('id="'+q.familyAnchor+'"'),q.familyAnchor);
   assert.equal(q.options.length,4);assert.equal(new Set(q.options).size,4);
   assert.ok(q.coverageOpenCheck(q.correct));
   assert.equal(q.options.filter(q.coverageOpenCheck).length,1);
   const x=n(q.correct),letter=q.correct.charCodeAt(0)-65;
   const val=x=>x[0]/x[1];
   const formula=(op,a,b)=>op==='+'?a+b:op==='-'?a-b:op==='×'?a*b:a/b;
   switch(f.oracle){
    case 'binary':near(x,formula(f.op,val(f.a),val(f.b)));break;
    case 'sign':assert.equal(letter,f.A*f.B===0?2:f.A*f.B>0?0:1);break;
    case 'label':assert.equal(letter,f.i);break;
    case 'hierarchy':near(x,f.mode===1?f.a+f.b*f.c-f.d:f.a-f.b);break;
    case 'parentheses':near(x,f.mode===0?(f.a+f.b)*f.c:f.mode===1?(f.a-f.d)*(-f.c):(f.a+f.b)*(f.d-f.c));break;
    case 'missing':near(formula(f.op,val(f.A),x),val(f.R));break;
    case 'estimateProduct':{
      const prod=f.u*f.v,base=f.a*f.b;
      assert.equal(letter,f.mode<2?prod<base?0:1:prod>base&&prod<(f.a+1)*(f.b+1)?0:-1);break;
    }
    case 'boundsSum':{
      const v=val(f.A)+val(f.B);assert.equal(letter,v<0?0:v<1?1:v<2?2:3);break;
    }
    case 'undo':near(f.mode===2?x*val(f.ratio)+val(f.delta):(x+val(f.delta))*val(f.ratio),val(f.final));break;
    case 'group':{
      const {a,b,c,d,goal}=f, vals=[(a+b)*c-d,a+b*(c-d),(a+b)*(c-d)];
      const i=vals.indexOf(goal);assert.equal(letter,i<0?3:i);assert.equal(new Set(vals).size,3);break;
    }
    case 'intervals':{
      const extrema=[f.a,f.b].flatMap(a=>[f.c,f.d].map(b=>formula(['+','-','×'][f.mode],a,b)));
      assert.equal(f.opts[letter],'['+Math.min(...extrema)+'; '+Math.max(...extrema)+']');break;
    }
    default:throw Error(f.oracle);
   }
 }
}
const sess=bank.create();
const first=sess.exercise();sess.answer(false);assert.equal(sess.summary().solved,0);
for(let i=0;i<48;i++){
 const q=sess.exercise();assert.equal(q.coverageLevel,i<21?1:i<39?2:3);
 if(i===0)assert.notEqual(first.coverageTask,q.coverageTask);
 sess.answer(true);assert.equal(sess.summary().solved,i+1);
}
assert.equal(sess.summary().errors,1);assert.equal(sess.summary().finished,true);
console.log('48 casos, 16 famílies, correctors independents i ancoratges verificats.');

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
      await page.evaluate(()=>selectTopic(TOPICS.findIndex(t=>t.id==='operacionsRacionals')));
      {const opts=page.locator('.screen.active .mi-entry-options:not([open]) > summary');if(await opts.count())await opts.click();}
      await page.locator('#btnLvl'+level).click();
      await page.locator(mode==='open'?'#btnModeB':'#btnModeA').click();
      await page.locator('#startNumericPractice').click();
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
    assert.equal(await progress.getAttribute('aria-valuemax'),'48');
    for(let i=0;i<48;i++){
      let q=await quiz();assert.equal(q.l,i<21?1:i<39?2:3);
      assert.equal(Number(await progress.getAttribute('aria-valuenow')),i);
      assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),'La pregunta no ha de sobreeixir');
      if(i===1){
        await answer(q,false);
        assert.equal(await progress.getAttribute('aria-valuenow'),'1');
        const link=page.locator('#feedbackArea .mi-review-theory-link');
        const href=new URL(await link.getAttribute('href'),url);
        assert.ok(href.pathname.endsWith('/operacions-racionals.html'));assert.equal(href.hash,'#'+q.anchor);
        await page.locator('#btnNext').click();
        assert.notEqual((await quiz()).key,q.key);
        await page.evaluate(()=>goBack());assert.match(await page.locator('#feedbackArea').innerText(),/1 error/);
        await page.reload();await start();assert.equal(await progress.getAttribute('aria-valuenow'),'1');
        q=await quiz();assert.equal(q.l,1);
      }
      await answer(q,true);
      assert.equal(Number(await progress.getAttribute('aria-valuenow')),i+1);
      if(i<47)assert.equal(await page.evaluate(()=>state.done.includes('operacionsRacionals')),false);
      await page.locator('#btnNext').click();
    }
    assert.equal(await page.locator('#feedbackArea h2').textContent(),'Has completat el tema');
    assert.equal(await page.evaluate(()=>state.done.includes('operacionsRacionals')),true);
    if(level===1&&mode==='multi'){
      await page.goto(url); await page.evaluate(()=>selectTopic(TOPICS.findIndex(t=>t.id==='operacionsRacionals')));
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
    console.log('operacions amb racionals · '+level+' · '+mode+' ✓');await context.close();
  }
 }finally{await browser.close();}
}
if(process.argv.includes('--browser'))browserTests().catch(e=>{console.error(e);process.exitCode=1;});
