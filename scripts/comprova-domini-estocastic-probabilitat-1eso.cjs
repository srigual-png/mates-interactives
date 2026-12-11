const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const vm=require('node:vm');
const root=path.join(__dirname,'..');
const files={probabilitat:['Probabilitat','probabilitat-1r-eso',15,15]};
const read=p=>fs.readFileSync(path.join(root,p),'utf8');

function staticTests(){
  const data=new Map(),storage={getItem:k=>data.get(k),setItem:(k,v)=>data.set(k,v),removeItem:k=>data.delete(k)};
  const sandbox={localStorage:storage};sandbox.window=sandbox;vm.createContext(sandbox);
  for(const name of ['practica-domini-mi','estocastic-1eso-families',...Object.keys(files).map(id=>'estocastic-'+id+'-domini-1eso')]){
    vm.runInContext(read('assets/js/'+name+'.js'),sandbox,{filename:name+'.js'});
  }
  for(const [id,[bankName,theory,n1,n2]] of Object.entries(files)){
    const bank=sandbox['MIEstocMastery'+bankName];
    const page=read('1eso/teoria/estocastic/'+theory+'.html');
    const specs=sandbox.MIFirstStochasticFamilies.topicSpecs(id);
    assert.deepEqual([...bank.tasks].map(t=>[t.family,t.level]).sort(),[...specs].map(t=>[t.id,t.level]).sort());
    assert.equal(bank.tasks.filter(t=>t.level===1).length*3,n1);
    assert.equal(bank.tasks.filter(t=>t.level===2).length*3,n2);
    for(const t of bank.tasks){
      assert.equal(t.cases.length,3);assert.equal(new Set(t.cases.map(c=>c.id)).size,3);
      for(const c of t.cases)for(let draw=0;draw<1000;draw++){
        const q=c.make();
        assert.equal(q.topicId,id);assert.ok(q.question&&q.solution.length&&q.guide.length);
        assert.ok(page.includes('id="'+q.theoryAnchor+'"'),q.theoryAnchor);
        assert.equal(new Set(q.options).size,4);
        assert.equal(q.options.filter(q.masteryOpenCheck).length,1);
        assert.equal(q.options.filter(x=>x===q.correct).length,1);
        assert.equal(q.masteryOpenCheck(q.correct),true);
        const f=q.facts;
        if(f.oracle==='text')assert.equal(q.correct,f.answer);
        else if(f.oracle==='set'){
          assert.deepEqual(q.correct.split('; ').sort(),[...f.values].sort());
          assert.equal(q.masteryOpenCheck('{'+[...f.values].reverse().join(', ')+'}'),true);
          assert.equal(q.masteryOpenCheck(f.values[0]),false);
        }else if(f.oracle==='quantity'){
          assert.equal(Number(q.correct)*f.d,f.n*f.total);
          assert.equal(q.masteryOpenCheck(q.correct+' resultats'),true);
          assert.equal(q.masteryOpenCheck(q.correct+'%'),false);
        }else{
          let n=f.n,d=f.d;
          if(f.faces){d=f.faces;n=Array.from({length:d},(_,i)=>i+1).filter(x=>x>f.threshold).length;}
          if(f.colors){d=f.colors.reduce((a,b)=>a+b);n=f.colors[f.selected];}
          if(f.wheel){d=f.wheel.length;n=f.wheel.filter(x=>['A','C'].includes(x)).length;}
          if(f.complement){d=f.complement[1];n=d-f.complement[0];}
          if(f.observations){d=f.observations.length;n=f.observations.filter(x=>x===f.target).length;}
          if(f.series){n=f.series.reduce((a,[x])=>a+x,0);d=f.series.reduce((a,[,x])=>a+x,0);}
          const [a,b=1]=q.correct.split('/').map(Number);
          assert.equal(a*d,n*b);
          assert.equal(q.masteryOpenCheck((n*2)+'/'+(d*2)),true);
          if(Number.isInteger(n*100/d))assert.equal(q.masteryOpenCheck((n*100/d)+'%'),true);
          assert.equal(q.masteryOpenCheck('101%'),false);
        }
      }
    }
    const p=bank.create(),first=p.exercise();
    p.answer(false);assert.equal(p.summary().solved,0);
    for(let i=0;i<n1+n2;i++){
      const q=p.exercise();assert.equal(q.coverageLevel,i<n1?1:2);
      if(i===0)assert.notEqual(first.coverageCase,q.coverageCase);
      p.answer(true);assert.equal(p.summary().solved,i+1);
    }
    assert.equal(p.summary().errors,1);
    assert.equal(p.summary().finished,true);
    assert.equal(p.exercise(),null);
    assert.equal(bank.create().summary().finished,true);
  }
  assert.equal(sandbox.MIEstocMasteryProbabilitat.restart().summary().solved,0);

}

async function browserTests(){
 const pw=require(process.env.MI_PLAYWRIGHT||'playwright');
 const executablePath=process.env.MI_BROWSER_EXECUTABLE;
 const browser=await pw.chromium.launch({executablePath,args:['--no-sandbox']});
 const url=process.env.MI_ESTOC_PREVIEW||require('node:url').pathToFileURL(path.join(root,'1eso/sentit-estocastic.html')).href;
 try{
  for(const [id,[,theory,n1,n2]] of Object.entries(files)){
    for(const [level,mode] of [[1,'multi'],[1,'open'],[2,'multi'],[2,'open']]){
      const context=await browser.newContext({viewport:{width:mode==='multi'?390:1366,height:840}});
      const errors=[];const page=await context.newPage();page.on('pageerror',e=>errors.push(String(e)));
      if(process.env.MI_ESTOC_PREVIEW)await context.route(/^https?:/,r=>r.abort());
      await page.goto(url);
      const card=page.locator('.topic-card').filter({has:page.locator('h3',{hasText:({probabilitat:'Probabilitat'})[id]})});
      const preview=page.locator('[data-preview-topic="'+id+'"]');
      const select=async()=>{if(await preview.count())await preview.click();else await card.click();};
      const start=async()=>{
        await select();await page.locator('#btnLvl'+level).click();
        await page.locator(mode==='open'?'#btnModeB':'#btnModeA').click();
        await page.locator('#screenIntro button[onclick="startPractice()"]').click();
        assert.equal(await page.locator('#streakLabel').isVisible(),false);
        assert.equal(await page.locator('#miTaskContext').isVisible(),false);
        assert.equal(await page.locator('#guideSteps').isVisible(),level===1);
      };
      const progress=page.locator('[role="progressbar"][aria-label="Progrés del tema"]');
      const info=()=>page.evaluate(()=>({l:currentEx.coverageLevel,case:currentEx.coverageCase,correct:currentEx.correct,index:currentEx.options.indexOf(currentEx.correct),anchor:currentEx.theoryAnchor,svg:!!currentEx.svg}));
      await start();
      for(let i=0;i<n1+n2;i++){
        const q=await info();
        assert.equal(q.l,i<n1?1:2);assert.equal(Number(await progress.getAttribute('aria-valuenow')),i);
        if(q.svg)assert.equal(await page.locator('#exQuestion svg').first().isVisible(),true);
        assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),id+' no ha de sobreeixir');
        if(i===1){
          if(mode==='open'){await page.locator('#openInput').fill('resposta equivocada');await page.locator('#openWrap .btn-check').click();}
          else await page.locator('#optionsGrid .opt-btn').nth((q.index+1)%4).click();
          assert.equal(await page.locator('#feedbackArea .ko').count(),1);
          assert.equal(Number(await progress.getAttribute('aria-valuenow')),1);
          if(level===1&&mode==='multi'){
            const a=page.locator('#feedbackArea .mi-review-theory-link');
            assert.ok((await a.getAttribute('href')).endsWith(theory+'.html#'+q.anchor));
            const popupPromise=page.waitForEvent('popup');
            await a.click();const popup=await popupPromise;await popup.waitForLoadState('domcontentloaded');
            assert.equal(new URL(popup.url()).hash,'#'+q.anchor);
            assert.equal(await popup.locator('#'+q.anchor).count(),1);
            if(process.env.MI_ESTOC_PREVIEW)await popup.locator('header a[href*="sentit-estocastic.html?tema"]').first().click();
            else await popup.close();
          }
          await page.locator('#btnNext').click();
          const rotated=await info();assert.notEqual(rotated.case,q.case);
          await page.locator('#navBack').click();
          assert.match(await page.locator('#feedbackArea').innerText(),/1 error/);
          await page.reload();await start();
          assert.equal(Number(await progress.getAttribute('aria-valuenow')),1);
        }
        const now=await info();assert.equal(now.l,i<n1?1:2);
        if(mode==='open'){await page.locator('#openInput').fill(now.correct);await page.locator('#openInput').press('Enter');}
        else await page.locator('#optionsGrid .opt-btn').nth(now.index).click();
        assert.equal(await page.locator('#feedbackArea .ok').count(),1);
        assert.equal(Number(await progress.getAttribute('aria-valuenow')),i+1);
        await page.locator('#btnNext').click();
      }
      assert.equal(await page.locator('#feedbackArea h2').textContent(),'Has completat el tema');
      assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),id+' no ha de sobreeixir');
      if(level===1&&mode==='multi'){
        await page.locator('#feedbackArea button:has-text("Torna al menú")').click();
        await select();
        await page.locator('#miTopicExamLaunch').click();
        assert.ok(await page.getByText('Exàmens disponibles',{exact:false}).count());
        const firstOffer=page.getByRole('link',{name:/Examen individual · N[123]|Paquet B2[012]/}).first();
        await firstOffer.click();
        await page.waitForLoadState('domcontentloaded');
        await page.waitForFunction(()=>window.miTopicExam?.getSession()?.questions?.length===12);
        await page.goto(url);await page.evaluate(()=>miOpenExamConfig());await page.locator('#miExamStartBtn').click();
        assert.equal(await page.evaluate(()=>state.examQs.length),20);
        assert.equal(await page.evaluate(()=>state.examQs.some(q=>q.coverageCase)),false);
      }
      assert.deepEqual(errors,[]);
      console.log(id+' · '+level+' · '+mode+' ✓');
      await context.close();
    }
  }
  console.log('N1→N2, error pendent, represa, 4 formats, teoria i exàmens: correcte.');
 }finally{await browser.close();}
}

staticTests();
console.log('30 casos, 10 famílies validades: correctors i ancoratges verificats.');
if(process.argv.includes('--browser'))browserTests().catch(e=>{console.error(e);process.exitCode=1;});
