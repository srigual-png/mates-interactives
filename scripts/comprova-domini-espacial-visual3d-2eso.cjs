const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const vm=require('node:vm');
const root=path.join(__dirname,'..');
const read=p=>fs.readFileSync(path.join(root,p),'utf8');
const sandbox={};sandbox.window=sandbox;vm.createContext(sandbox);
for(const s of ['practica-domini-mi','espacial-visual3d-domini-2eso'])vm.runInContext(read('assets/js/'+s+'.js'),sandbox,{filename:s+'.js'});
const bank=sandbox.MIEspacialMasteryVisual3d2ESO;
const theory=read('2eso/teoria/espacial/desenvolupaments-visualitzacio-3d.html');
const review=JSON.parse(read('assets/js/dificultat-mi.js').match(/const REVIEWED_LEVELS=freeze\((\{[^\n]*\})\);/)[1])['2eso/espacial'].visual3d;
assert.equal(bank.tasks.length,7);
assert.equal(new Set(bank.tasks.map(t=>t.family)).size,7);
const count=k=>bank.tasks.filter(t=>t.level===k).length*3;
assert.deepEqual([count(1),count(2),count(3)],[6,12,3]);
function asNumber(s){
 s=String(s).replace(',','.');
 if(s.includes('/')){const [a,b]=s.split('/').map(Number);return a/b;}
 if(s.endsWith('%'))return Number(s.slice(0,-1))/100;
 return Number(s);
}
const near=(x,y)=>assert.ok(Math.abs(x-y)<1e-10,JSON.stringify({x,y}));
const ns=(a,b)=>Array.from({length:b-a+1},(_,i)=>a+i);
function fold(squares){
 const start=squares[0],queue=[[start,[1,0,0],[0,1,0],[0,0,1]]],out={};
 const inv=v=>v.map(x=>-x);
 while(queue.length){
   const [[x,y,l],right,down,normal]=queue.shift();
   if(Object.hasOwn(out,l))continue;
   out[l]=normal;
   for(const next of squares){
     const dx=next[0]-x,dy=next[1]-y;
     if(dx===1&&dy===0)queue.push([next,inv(normal),down,right]);
     if(dx===-1&&dy===0)queue.push([next,normal,down,inv(right)]);
     if(dx===0&&dy===1)queue.push([next,right,inv(normal),down]);
     if(dx===0&&dy===-1)queue.push([next,right,normal,inv(down)]);
   }
 }
 return out;
}
function enumerate(grid,h,k){
 return grid.flat().reduce((soFar,occupied)=>soFar.flatMap(p=>Array.from({length:occupied?h:1},(_,i)=>p.concat(i+Number(occupied)))),[[]])
   .filter(([a,b,c,d])=>Math.max(a,c)===h&&Math.max(b,d)===k&&Math.max(c,d)===h&&Math.max(a,b)===k);
}
for(const t of bank.tasks){
 assert.equal(t.cases.length,3);assert.equal(new Set(t.cases.map(c=>c.id)).size,3);
 for(const variant of t.cases)for(let i=0;i<250;i++){
   const q=variant.make(),f=q.facts; assert.ok(q.guide.length&&q.solution.length);
   assert.ok(theory.includes('id="'+q.familyAnchor+'"'),q.familyAnchor);
   const level=review.findIndex(a=>a.includes(q.type))+1;
   assert.equal(level,t.level);
   assert.equal(q.options.length,4);assert.equal(new Set(q.options).size,4);
   assert.ok(q.coverageOpenCheck(q.correct));
   assert.equal(q.options.filter(q.coverageOpenCheck).length,1);
   const x=asNumber(q.correct.split(' ')[0]),letter=q.correct.charCodeAt(0)-65,pi=3.14;
   const {id,grid,h,k,m,squares}=f;
   if(squares){
     const faceNormal=fold(squares);
     assert.equal(new Set(Object.values(faceNormal).map(a=>a.join(','))).size,6);
     if(f.face){
       const antipode=faceNormal[f.face].map(z=>-z).join(',');
       assert.equal(f.opts[letter], Object.keys(faceNormal).find(l=>faceNormal[l].join(',')===antipode));
     }else assert.equal(letter,1);
     assert.match(q.question,/<svg[^>]+role="img" aria-label=/);
   }else if(!grid)assert.equal(letter,{'seccio-cilindre':0,'seccio-cub':2,'llegir-base-del-prisma':3}[id]);
   else{
     assert.match(q.question,/<svg[^>]+role="img" aria-label=/);
     const total=grid.flat().reduce((a,b)=>a+(b??0),0);
     const cols=grid[0].map((_,i)=>Math.max(...grid.map(row=>row[i]??0)));
     const checks={
       'comptar-ocupades':grid.flat().filter(Boolean).length,'comptar-buids':grid.flat().filter(a=>!a).length,
       'nomes-fila-davant':grid[1].filter(Boolean).length,'nombre-total-cubs':total,
       'cubs-no-visibles-des-dalt':total-grid.flat().filter(Boolean).length,'columna-per-diferencia':h+k+m+1-total,
       'maxim-davant-columna':cols[0],'maxim-dreta-fila':Math.max(...grid[1]),
       'quadrats-de-la-projeccio':cols.reduce((a,b)=>a+b,0),
       'completar-quadrat-altura':Math.max(...grid.flat())*grid.flat().length-total,
       'completar-nomes-fila':grid[1].reduce((a,b)=>a+h-b,0),
       'completar-nomes-un-nivell':grid.flat().filter(a=>a===0).length
     };
     if(Object.hasOwn(checks,id))near(x,checks[id]);
     else{
       const possible=enumerate(grid,h,k);
       assert.ok(possible.length>0);
       if(id==='altura-forcada')assert.deepEqual([...new Set(possible.map(x=>x[2]))],[x]);
       else{
         const totals=possible.map(row=>row.reduce((a,b)=>a+b));
         assert.equal(x,id==='minim-amb-vistes'?Math.min(...totals):Math.max(...totals));
       }
     }
   }
 }
}
const sess=bank.create();
const first=sess.exercise();sess.answer(false);assert.equal(sess.summary().solved,0);
for(let i=0;i<21;i++){
 const q=sess.exercise();assert.equal(q.coverageLevel,i<6?1:i<18?2:3);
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
 const url=live?origin+'2eso/sentit-espacial.html':require('node:url').pathToFileURL(path.join(root,'2eso/sentit-espacial.html')).href;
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
      await page.evaluate(()=>selectTopic(TOPICS.findIndex(t=>t.id==='visual3d')));
      {const opts=page.locator('.screen.active .mi-entry-options:not([open]) > summary');if(await opts.count())await opts.click();}
      await page.locator('#btnLvl'+level).click();
      await page.locator(mode==='open'?'#btnModeB':'#btnModeA').click();
      await page.locator('#startEspacialPractice').click();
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
    assert.equal(await progress.getAttribute('aria-valuemax'),'21');
    for(let i=0;i<21;i++){
      let q=await quiz();assert.equal(q.l,i<6?1:i<18?2:3);
      assert.equal(Number(await progress.getAttribute('aria-valuenow')),i);
      assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),'La pregunta no ha de sobreeixir');
      if(i===1){
        await answer(q,false);
        assert.equal(await progress.getAttribute('aria-valuenow'),'1');
        const link=page.locator('#feedbackArea .mi-review-theory-link');
        const href=new URL(await link.getAttribute('href'),url);
        assert.ok(href.pathname.endsWith('/desenvolupaments-visualitzacio-3d.html'));assert.equal(href.hash,'#'+q.anchor);
        await page.locator('#btnNext').click();
        assert.notEqual((await quiz()).key,q.key);
        await page.evaluate(()=>goBack());assert.match(await page.locator('#feedbackArea').innerText(),/1 error/);
        await page.reload();await start();assert.equal(await progress.getAttribute('aria-valuenow'),'1');
        q=await quiz();assert.equal(q.l,1);
      }
      await answer(q,true);
      assert.equal(Number(await progress.getAttribute('aria-valuenow')),i+1);
      if(i<20)assert.equal(await page.evaluate(()=>state.done.includes('visual3d')),false);
      await page.locator('#btnNext').click();
    }
    assert.equal(await page.locator('#feedbackArea h2').textContent(),'Has completat el tema');
    assert.equal(await page.evaluate(()=>state.done.includes('visual3d')),true);
    if(level===1&&mode==='multi'){
      await page.goto(url); await page.evaluate(()=>selectTopic(TOPICS.findIndex(t=>t.id==='visual3d')));
      await page.locator('#miTopicExamLaunch').click();
      await page.waitForFunction(()=>window.miTopicExam?.getSession()?.questions?.length===12);
      await page.goto(url);await page.evaluate(()=>miOpenExamConfig());
      await page.locator('#miExamStartBtn').click();
      assert.equal(await page.evaluate(()=>state.examQs.length),20);
      assert.ok(await page.evaluate(()=>state.examQs.every(q=>!q.coverageCase)));
      await page.goto(url);await page.evaluate(()=>selectTopic(TOPICS.findIndex(t=>t.id==='semblanca3r')));
      await page.locator('#startEspacialPractice').click();
      assert.ok(await page.locator('#streakLabel').isVisible());
      assert.equal(await page.getByRole('progressbar',{name:'Progrés del tema'}).count(),0);
    }
    assert.deepEqual(errors,[]);
    console.log('visual3d · '+level+' · '+mode+' ✓');await context.close();
  }
 }finally{await browser.close();}
}
if(process.argv.includes('--browser'))browserTests().catch(e=>{console.error(e);process.exitCode=1;});
