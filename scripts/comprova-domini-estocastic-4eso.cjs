const assert=require('node:assert/strict');
const path=require('node:path');
const fs=require('node:fs');
const {chromium}=require(process.env.MI_PLAYWRIGHT||'playwright');
const origin='https://srigual-png.github.io/mates-interactives/';
const root=path.join(__dirname,'..'), pagePath='4eso/sentit-estocastic.html', topic=process.env.MI_TOPIC||'dadesVariables4t';
const [total,low,midEnd=total]={dadesVariables4t:[9,6],taulesRepresentacions4t:[6,3],comparacioDistribucions4t:[6,3],estudisMostreig4t:[6,3],nuvolsRelacio4t:[6,3],regressioPrediccions4t:[6,3],espaiMostralRecompte4t:[6,3],experimentsCompostos4t:[6,3],contingenciaBatx4t:[6,3],correlacioBatx4t:[6,3],condicionadaBatx4t:[6,3]}[topic];
(async()=>{
 const browser=await chromium.launch({executablePath:process.env.MI_BROWSER_EXECUTABLE,args:['--no-sandbox']});
 try{
 const optionsForTopic=['rectesAmpA','elementsRectaAmpB','posicioRectesAmpC'].includes(topic)?['B']:['A','B'];
 for(const option of optionsForTopic)for(const [level,mode] of [[1,'multi'],[1,'open'],[2,'multi'],[2,'open']]){
  const context=await browser.newContext({viewport:{width:level===1?390:1300,height:840}});
  const page=await context.newPage(),errors=[];
  page.on('pageerror',e=>errors.push(e.message));
  await context.route('**/*',async route=>{
   const url=route.request().url();
   if(!url.startsWith(origin))return route.abort();
   if(process.env.MI_LIVE)return route.continue();
   const rel=url.slice(origin.length).split(/[?#]/)[0],p=path.join(root,rel);
   if(!fs.existsSync(p)||!fs.statSync(p).isFile())return route.abort();
   await route.fulfill({path:p});
  });
  const pr=page.getByRole('progressbar',{name:'Progrés del tema'});
  const next=()=>page.locator('#btnNext').click();
  const question=()=>page.evaluate(()=>currentEx&&({l:currentEx.coverageLevel,t:currentEx.coverageTask,c:currentEx.coverageCase,o:currentEx.options,a:currentEx.correct,h:currentEx.familyAnchor}));
  const start=async()=>{
   await page.goto(origin+pagePath+'?topic='+topic+'&difficulty=3&opcio='+option);
   assert.equal(await page.evaluate(()=>MATH_OPTION),option);
   {const opts=page.locator('.screen.active .mi-entry-options:not([open]) > summary');if(await opts.count())await opts.click();}
   assert.equal(await page.locator('#miPracticeDifficulty').isVisible(),false);
   await page.locator('#level'+level).click();
   await page.locator(mode==='open'?'#modeOpen':'#modeMulti').click();
   await page.locator('button[onclick="startPractice()"]').click();
   assert.equal(await page.locator('#hintBtn').isVisible(),level===1,JSON.stringify({errors,view:await page.evaluate(()=>[state.level,state.currentTopic,document.querySelector(".screen.active")?.id,document.querySelector("#miDifficultyEmpty [role=alert]")?.textContent])}));
   assert.equal(await page.locator('#streakLabel').isVisible(),false);
  };
  const submit=async(q,ok)=>{
   const right=q.o.indexOf(q.a);assert.ok(right>=0);
   const i=ok?right:(right+1)%q.o.length;
   if(mode==='multi')await page.locator('#optionsArea button').nth(i).click();
   else{await page.locator('#openInput').fill(q.o[i]);await page.locator('#openInput').press('Enter');}
   await page.locator('#feedbackArea .'+(ok?'ok':'ko')).waitFor({state:'visible',timeout:2500});
  };
  const credits=new Set();
  if(optionsForTopic.length===1){
   await page.goto(origin+pagePath+'?opcio=A');
   assert.equal(await page.evaluate(id=>miExamCoreTopics().some(t=>t.id===id),topic),false);
   assert.equal(await page.evaluate(id=>isRequiredTopic(TOPICS.find(t=>t.id===id)),topic),false);
   await page.goto(origin+pagePath+'?topic='+topic+'&opcio=A');
   assert.equal(await page.evaluate(()=>Boolean(mastery4Bank())),false);
   assert.equal(await page.locator('#miTopicExamLaunch').isVisible(),false);
  }
  await start();
  assert.equal(await pr.getAttribute('aria-valuemax'),String(total));
  const tested=await page.evaluate(()=>{
   const bank=mastery4Bank();
   let n=0;
   for(const t of bank.tasks){
    if(t.cases.length!==3||new Set(t.cases.map(c=>c.id)).size!==3)throw Error(t.id);
    for(const c of t.cases)for(let i=0;i<100;i++){
     const q=c.make();
     if(!q.guide.length||!q.solution.length||q.options.length!==4||new Set(q.options).size!==4||q.options.filter(q.coverageOpenCheck).length!==1||!q.coverageOpenCheck(q.correct))throw Error(c.id);
     n++;
    }
   }
   return n;
  });
  assert.equal(tested,total*100);
  for(let i=0;i<total;i++){
   let q=await question();assert.equal(q.l,i<low?1:i<midEnd?2:3);
   assert.equal(Number(await pr.getAttribute('aria-valuenow')),i);
   if(i===2){
    await submit(q,false);assert.equal(Number(await pr.getAttribute('aria-valuenow')),i);
    const href=await page.locator('#feedbackArea .mi-review-theory-link').getAttribute('href');
    assert.ok(href.endsWith('#'+q.h));const ref=await context.newPage();await ref.goto(new URL(href,origin+pagePath).href);
    assert.equal(await ref.locator('#'+q.h).count(),1);await ref.close();
    const peers=await page.evaluate(l=>mastery4Bank().tasks.filter(t=>t.level===l).map(t=>[t.id,t.cases.map(c=>c.id)]),q.l);
    const anotherFamily=peers.some(([id,cases])=>id!==q.t&&cases.some(c=>!credits.has(id+'/'+c)));
    await next();const following=await question();
    assert.equal(following.l,q.l);
    if(anotherFamily)assert.notEqual(following.t,q.t);
    else assert.equal(following.t,q.t);
    q=following;
   }
   assert.ok(!credits.has(q.t+'/'+q.c));credits.add(q.t+'/'+q.c);
   await submit(q,true);await next();
   if(i===Math.min(5,total-2))await start();
  }
  assert.equal(await pr.getAttribute('aria-valuenow'),String(total));
  assert.match(await page.locator('#feedbackArea').innerText(),/Has completat el tema/);
  await page.getByRole('button',{name:'Torna a practicar'}).click();
  assert.equal(await pr.getAttribute('aria-valuenow'),'0');assert.equal((await question()).l,1);
  await page.goto(origin+pagePath+'?topic='+topic);
  const individual=await page.evaluate(id=>miTopicExam.build(TOPICS.find(t=>t.id===id)),topic);
  assert.equal(individual.length,12);
  assert.equal(individual.some(q=>Boolean(q.coverageCase)),false);
  await page.locator('#miTopicExamLaunch').click();
  assert.equal(await page.locator('#miTopicExam').isVisible(),true);
  await page.goto(origin+pagePath);
  const examScopes=await page.evaluate(()=>miExamCoreTopics().map(t=>t.scope));
  assert.ok(examScopes.length===11);
  assert.equal(await page.evaluate(()=>miExamCoreTopics().some(t=>t.id==='bayesBatx4t')),false);
  await page.locator('.p6-exam-card').click();
  await page.locator('#miExamStartBtn').click();
  assert.equal(await page.evaluate(()=>state.examQs.length),20);
  assert.equal(await page.evaluate(()=>state.examQs.some(q=>Boolean(q.coverageCase))),false);
  assert.deepEqual(errors,[]);
  await context.close();
  console.log(option,level,mode,total+' casos, error, represa, reinici i examen global');
 }
 }finally{await browser.close();}
})().catch(err=>{console.error(err);process.exitCode=1;});
