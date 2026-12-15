const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const vm=require('node:vm');
const root=path.join(__dirname,'..');
const read=p=>fs.readFileSync(path.join(root,p),'utf8');
const sandbox={};sandbox.window=sandbox;vm.createContext(sandbox);
for(const s of ['practica-domini-mi','algebraic-expressions-domini-2eso'])vm.runInContext(read('assets/js/'+s+'.js'),sandbox,{filename:s+'.js'});
const bank=sandbox.MIAlgebraicMasteryExpressions2ESO;
const theory=read('2eso/teoria/algebraic/expressions-algebraiques.html');
const review=JSON.parse(read('assets/js/dificultat-mi.js').match(/const REVIEWED_LEVELS=freeze\((\{[^\n]*\})\);/)[1])['2eso/algebraic'].expressions;
assert.equal(bank.tasks.length,8);
assert.equal(new Set(bank.tasks.map(t=>t.family)).size,8);
const count=k=>bank.tasks.filter(t=>t.level===k).length*3;
assert.deepEqual([count(1),count(2),count(3)],[21,3,0]);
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
   const {a,b,c,id}=f;
   const expressions={
    'sumar-coeficients':[[a+b,'x']],'restar-amb-resultat-negatiu':[[a-b,'x']],
    'cancel-lar-una-parella':[[-b,'x']],'ajuntar-quadratics':[[a+c,'x^2'],[b,'x']],
    'cancel-lar-linear':[[a,'x^2'],[c,'']],'agrupar-tres-graus':[[a-1,'x^2'],[b-1,'x'],[c-1,'']],
    'conservar-dos-tipus':[[a-1,'x'],[b+1,'y']],'cancel-lar-una-variable':[[b-c,'y']],
    'conservar-constant':[[a+1,'x'],[-b+1,'y'],[c,'']],
    'producte-potencies':[[a*b,'x^3']],'producte-un-signe':[[-a*b,'yx']],
    'producte-amb-dues-lletres':[[a*b,'yx^2']],'factor-positiu':[[a,'x'],[a*b,'']],
    'factor-negatiu':[[-a,'x'],[-a*b,'']],'factor-negatiu-i-resta':[[-a,'x'],[a*b,'']],
    'detectar-potencia-falsa':[[a+b,'x']],'detectar-distributiva-incompleta':[[a,'x'],[a*b,'']],
    'detectar-signes-distributiva':[[-1,'x'],[b,'']],
    'distributiva-mes-monomi':[[a-c,'x'],[a*b,'']],'dues-distributives':[[a-c,'x'],[a*b+c*b,'']],
    'equivalent-amb-cancel-lacio':[[a*b+a*c,'']]
   };
   const labels={'termes-amb-mateix-grau':1,'termes-amb-dues-lletres':2,'constants-sense-lletres':3};
   if(Object.hasOwn(labels,id))assert.equal(q.correct.charCodeAt(0)-65,labels[id]);
   else{
     const terms=expressions[id]; assert.ok(terms,id);
     const alternative=terms.slice().reverse().filter(([n])=>n!==0).map(([n,term])=>(n>=0?'+':'')+n+term).join('')||'0';
     assert.ok(q.coverageOpenCheck(alternative),JSON.stringify({id,alternative,correct:q.correct}));
     assert.equal(q.coverageOpenCheck(alternative+'+123'),false);
   }
 }
}
const sess=bank.create();
const first=sess.exercise();sess.answer(false);assert.equal(sess.summary().solved,0);
for(let i=0;i<24;i++){
 const q=sess.exercise();assert.equal(q.coverageLevel,i<21?1:2);
 if(i===0)assert.notEqual(first.coverageTask,q.coverageTask);
 sess.answer(true);assert.equal(sess.summary().solved,i+1);
}
assert.equal(sess.summary().errors,1);assert.equal(sess.summary().finished,true);
console.log('24 casos, 8 famílies, correctors independents i ancoratges verificats.');

async function browserTests(){
 const pw=require(process.env.MI_PLAYWRIGHT||'playwright');
 const browser=await pw.chromium.launch({executablePath:process.env.MI_BROWSER_EXECUTABLE,args:['--no-sandbox']});
 const origin='https://srigual-png.github.io/mates-interactives/';
 const live=process.env.MI_LIVE_LOCAL;
 const url=live?origin+'2eso/sentit-algebraic.html':require('node:url').pathToFileURL(path.join(root,'2eso/sentit-algebraic.html')).href;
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
      await page.evaluate(()=>selectTopic(TOPICS.findIndex(t=>t.id==='expressions')));
      {const opts=page.locator('.screen.active .mi-entry-options:not([open]) > summary');if(await opts.count())await opts.click();}
      await page.locator('#btnLvl'+level).click();
      await page.locator(mode==='open'?'#btnModeB':'#btnModeA').click();
      await page.locator('#startAlgebraicPractice').click();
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
    assert.equal(await progress.getAttribute('aria-valuemax'),'24');
    for(let i=0;i<24;i++){
      let q=await quiz();assert.equal(q.l,i<21?1:2);assert.equal(q.assigned,q.l);
      assert.equal(Number(await progress.getAttribute('aria-valuenow')),i);
      assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),'La pregunta no ha de sobreeixir');
      if(i===1){
        await answer(q,false);
        assert.equal(await progress.getAttribute('aria-valuenow'),'1');
        const link=page.locator('#feedbackArea .mi-review-theory-link');
        const href=new URL(await link.getAttribute('href'),url);
        assert.ok(href.pathname.endsWith('/expressions-algebraiques.html'));assert.equal(href.hash,'#'+q.anchor);
        await page.locator('#btnNext').click();
        assert.notEqual((await quiz()).key,q.key);
        await page.evaluate(()=>goBack());assert.match(await page.locator('#feedbackArea').innerText(),/1 error/);
        await page.reload();await start();assert.equal(await progress.getAttribute('aria-valuenow'),'1');
        q=await quiz();assert.equal(q.l,1);
      }
      await answer(q,true);
      assert.equal(Number(await progress.getAttribute('aria-valuenow')),i+1);
      if(i<23)assert.equal(await page.evaluate(()=>state.done.includes('expressions')),false);
      await page.locator('#btnNext').click();
    }
    assert.equal(await page.locator('#feedbackArea h2').textContent(),'Has completat el tema');
    assert.equal(await page.evaluate(()=>state.done.includes('expressions')),true);
    if(level===1&&mode==='multi'){
      await page.goto(url); await page.evaluate(()=>selectTopic(TOPICS.findIndex(t=>t.id==='expressions')));
      await page.locator('#miTopicExamLaunch').click();
      await page.waitForFunction(()=>window.miTopicExam?.getSession()?.questions?.length===12);
      await page.goto(url);await page.evaluate(()=>miOpenExamConfig());
      await page.locator('#miExamStartBtn').click();
      assert.equal(await page.evaluate(()=>state.examQs.length),20);
      assert.ok(await page.evaluate(()=>state.examQs.every(q=>!q.coverageCase)));
      await page.goto(url);await page.evaluate(()=>selectTopic(TOPICS.findIndex(t=>t.id==='productes3r')));
      assert.ok(await page.locator('#miPracticeDifficulty').isVisible());
      await page.locator('#startAlgebraicPractice').click();
      assert.ok(await page.locator('#streakLabel').isVisible());
      assert.equal(await page.getByRole('progressbar',{name:'Progrés del tema'}).count(),0);
    }
    assert.deepEqual(errors,[]);
    console.log('expressions · '+level+' · '+mode+' ✓');await context.close();
  }
 }finally{await browser.close();}
}
if(process.argv.includes('--browser'))browserTests().catch(e=>{console.error(e);process.exitCode=1;});
