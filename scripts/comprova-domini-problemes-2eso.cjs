const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const vm=require('node:vm');
const root=path.join(__dirname,'..');
const read=p=>fs.readFileSync(path.join(root,p),'utf8');
const sandbox={};sandbox.window=sandbox;vm.createContext(sandbox);
for(const s of ['practica-domini-mi','mesura-problemes-domini-2eso'])vm.runInContext(read('assets/js/'+s+'.js'),sandbox,{filename:s+'.js'});
const bank=sandbox.MIMesuraMasteryProblemes2ESO;
const theory=read('2eso/teoria/mesura/problemes-mesura.html');
const review=JSON.parse(read('assets/js/dificultat-mi.js').match(/const REVIEWED_LEVELS=freeze\((\{[^\n]*\})\);/)[1])['2eso/mesura'].problemes;
assert.equal(bank.tasks.length,16);
assert.equal(new Set(bank.tasks.map(t=>t.family)).size,16);
const count=k=>bank.tasks.filter(t=>t.level===k).length*3;
assert.deepEqual([count(1),count(2),count(3)],[15,33,0]);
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
   const {a,b,c,id}=f;
   const box=a*b*c, perimeter=2*a+2*b, lateral=pi*(2*a)*b, cylinder=pi*a**2*b;
   const checks={
     'radi-cilindre':cylinder,'diametre-cilindre':pi*(2*a/2)**2*b,'base-cilindre':(a*b)*b,
     'diferencia-errors-absoluts':Math.abs(c+b-c)-Math.abs(c-a-c),
     'relacio-errors':((2*a)/c)/(a/c),'mateix-error-costats-oposats':2*c-(c-a),
     'metres-a-centimetres':a*100**2,'centimetres-a-metres':(a*1000)/100**2,
     'area-dimensions-mixtes':a*10*b/100,
     'recollida-directa':a*b,'deduir-pluja':a*b/b,'recollida-dues-teulades':a*b+a*c,
     'paret-amb-finestra':Math.ceil((a*b-1)/a),'dues-capes-de-pintura':Math.ceil((a*b+1)*2/a),
     'superficie-coberta':b*a+2,'quadrades-paviment':(a*100/50)*(b*100/50),
     'rectangulars-orientacio':(a*100/25)*(b*100/50),'compra-caixes-rajoles':Math.ceil(4*a*b/8),
     'capacitat-mig-ple':box*0.5,'litres-que-falten':box-box*.75,'percentatge-ocupat':100*(box/5)/box,
     'volta-completa':lateral,'mitja-volta':lateral/2,'altura-etiqueta':lateral/(pi*2*a),
     'diagonal-terra':Math.hypot(3*a,4*a),'escala-llargada':Math.hypot(4*a,3*a),
     'escala-distancia-paret':Math.sqrt((5*a)**2-(4*a)**2),
     'mapa-a-realitat':a*100000/(1000*100),'realitat-a-mapa':2*a*1000*100/200000,
     'deduir-denominador':a*b*100/a,'trobar-alcada':2*b*a/b,
     'trobar-ombra':3*a*b/a,'trobar-pal-referencia':b*4*a/(4*b),
     'franja-rectangular':2*a+2*b+4,'corona-radi-i-amplada':pi*(2*a+1),
     'corona-dos-diametres':pi*(b+a)*(b-a),
     'base-i-quatre-parets':a*b+2*a*c+2*b*c,'falta-pintar-base':a*b,
     'afegir-tapa':2*(a*b+a*c+b*c),
     'socol-i-porta':perimeter-1,'pressupost-tanca':(perimeter-2)*c,'dues-obertures':perimeter-1-1.5,
     'altura-amb-radi':cylinder/(pi*a*a),'altura-amb-diametre':cylinder/(pi*(2*a/2)**2),
     'altura-nivell-aigua':cylinder/(2*pi*a*a)
   };
   const labels={'escala-alcada':0,'mida-una-pista':1,'capacitat-casso':2};
   if(Object.hasOwn(labels,id))assert.equal(letter,labels[id]);
   else {
      assert.ok(Object.hasOwn(checks,id),id);
      near(x,checks[id]);
      if(/[€%]$/.test(q.correct)){
         assert.ok(q.coverageOpenCheck(q.correct.replace(' ','')));
         assert.equal(q.coverageOpenCheck(q.correct.slice(0,-1)),false);
      }
   }
 }
}
const sess=bank.create();
const first=sess.exercise();sess.answer(false);assert.equal(sess.summary().solved,0);
for(let i=0;i<48;i++){
 const q=sess.exercise();assert.equal(q.coverageLevel,i<15?1:2);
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
      await page.evaluate(()=>selectTopic(TOPICS.findIndex(t=>t.id==='problemes')));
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
    assert.equal(await progress.getAttribute('aria-valuemax'),'48');
    for(let i=0;i<48;i++){
      let q=await quiz();assert.equal(q.l,i<15?1:2);
      assert.equal(Number(await progress.getAttribute('aria-valuenow')),i);
      assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),'La pregunta no ha de sobreeixir');
      if(i===1){
        await answer(q,false);
        assert.equal(await progress.getAttribute('aria-valuenow'),'1');
        const link=page.locator('#feedbackArea .mi-review-theory-link');
        const href=new URL(await link.getAttribute('href'),url);
        assert.ok(href.pathname.endsWith('/problemes-mesura.html'));assert.equal(href.hash,'#'+q.anchor);
        await page.locator('#btnNext').click();
        assert.notEqual((await quiz()).key,q.key);
        await page.evaluate(()=>goBack());assert.match(await page.locator('#feedbackArea').innerText(),/1 error/);
        await page.reload();await start();assert.equal(await progress.getAttribute('aria-valuenow'),'1');
        q=await quiz();assert.equal(q.l,1);
      }
      await answer(q,true);
      assert.equal(Number(await progress.getAttribute('aria-valuenow')),i+1);
      if(i<47)assert.equal(await page.evaluate(()=>state.done.includes('problemes')),false);
      await page.locator('#btnNext').click();
    }
    assert.equal(await page.locator('#feedbackArea h2').textContent(),'Has completat el tema');
    assert.equal(await page.evaluate(()=>state.done.includes('problemes')),true);
    if(level===1&&mode==='multi'){
      await page.goto(url); await page.evaluate(()=>selectTopic(TOPICS.findIndex(t=>t.id==='problemes')));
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
    console.log('problemes · '+level+' · '+mode+' ✓');await context.close();
  }
 }finally{await browser.close();}
}
if(process.argv.includes('--browser'))browserTests().catch(e=>{console.error(e);process.exitCode=1;});
