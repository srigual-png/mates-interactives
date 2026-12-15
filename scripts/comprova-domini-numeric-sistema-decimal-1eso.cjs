const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const vm=require('node:vm');
const root=path.join(__dirname,'..');
const files={decimal_sys:['Decimal','sistema-numeracio-decimal-1r-eso',12,6,3]};
const read=p=>fs.readFileSync(path.join(root,p),'utf8');

function staticTests(){
  const data=new Map(),storage={getItem:k=>data.get(k),setItem:(k,v)=>data.set(k,v),removeItem:k=>data.delete(k)};
  const sandbox={localStorage:storage};sandbox.window=sandbox;vm.createContext(sandbox);
  for(const name of ['practica-domini-mi','practica-sistema-decimal-1eso','numeric-sistema-decimal-domini-1eso']){
    vm.runInContext(read('assets/js/'+name+'.js'),sandbox,{filename:name+'.js'});
  }
  for(const [id,[bankName,theory,n1,n2,n3]] of Object.entries(files)){
    const bank=sandbox['MINumericMastery'+bankName];
    const page=read('1eso/teoria/numeric/'+theory+'.html');
    const specs=JSON.parse(read('docs/auditoria/families-validades.json')).topics.find(t=>t.id==='1eso/numeric/'+id).families;
    assert.deepEqual([...bank.tasks].map(t=>[t.family,t.level]).sort(),[...specs].map(t=>[t.id,t.level]).sort());
    assert.equal(bank.tasks.filter(t=>t.level===1).length*3,n1);
    assert.equal(bank.tasks.filter(t=>t.level===2).length*3,n2);
    assert.equal(bank.tasks.filter(t=>t.level===3).length*3,n3);
    for(const t of bank.tasks){
      assert.equal(t.cases.length,3);assert.equal(new Set(t.cases.map(c=>c.id)).size,3);
      for(const c of t.cases)for(let draw=0;draw<300;draw++){
        const q=c.make();
        assert.equal(q.topicId,id);assert.ok(q.question&&q.solution.length&&q.guide.length);
        assert.ok(page.includes('id="'+q.theoryAnchor+'"'),q.theoryAnchor);
        assert.ok(q.options.length>=3&&q.options.length<=4);
        assert.equal(new Set(q.options).size,q.options.length);
        assert.equal(q.options.filter(q.masteryOpenCheck).length,1);
        assert.equal(q.options.filter(x=>x===q.correct).length,1);
        assert.equal(q.masteryOpenCheck(q.correct),true);
        const f=q.facts;
        const num=x=>Number(x.replace(/[^0-9]/g,''));
        let expected=null;
        if(f.oracle==='digit'||f.oracle==='placeValue'){
          const digits=[...String(f.n)].reverse().map(Number);
          expected=digits[f.k]*(f.oracle==='digit'?1:10**f.k);
        }else if(f.oracle==='scale')expected=10**(f.a-f.z);
        else if(f.oracle==='sum')expected=f.values.reduce((a,b)=>a+b,0);
        else if(f.oracle==='expanded'){
          const terms=q.correct.split(' + ').map(num);
          assert.equal(terms.reduce((a,b)=>a+b,0),f.n);
          assert.equal(new Set(terms.map(x=>Math.floor(Math.log10(x)))).size,terms.length);
          for(const term of terms)assert.ok(Number.isInteger(term/10**Math.floor(Math.log10(term))));
          assert.equal(q.masteryOpenCheck(terms.slice().reverse().join(' + ')),true);
          assert.equal(q.masteryOpenCheck(String(f.n)),false);
        }else if(f.oracle==='missing')expected=f.n-f.a-f.u;
        else if(f.oracle==='spoken')expected=f.n;
        else if(f.oracle==='spelling'){
          assert.equal(q.correct,sandbox.MIDecimalPractice.words(f.n));
          assert.equal(q.masteryOpenCheck(String(f.n)),false);
          if(q.type==='guionets-numerals-du-c'){
            assert.ok(q.correct.includes('-'));assert.equal(q.masteryOpenCheck(q.correct.replaceAll('-',' ')),false);
          }
        }else if(f.oracle==='regroup')expected=(f.n-100*f.h)/10;
        else if(f.oracle==='converted')expected=f.values.reduce((a,b)=>a+b,0)/f.unit;
        else if(f.oracle==='delta')expected=f.a-f.z;
        else if(f.oracle==='perm'){
          const hits=[];
          for(let n=1002;n<=9992;n+=10){
            const d=String(n).split('').map(Number).sort((a,b)=>a-b);
            if(d.join(',')===[0,2,f.d,f.a].sort((a,b)=>a-b).join(','))hits.push(n);
          }
          expected=Math.max(...hits);
        }else if(f.oracle==='digits'){
          const hits=[];
          for(let n=1000;n<10000;n++){
            const ds=String(n).split('').map(Number);
            if(f.known.some(([i,x])=>ds[i]!==x)||ds.reduce((a,b)=>a+b,0)!==f.s)continue;
            if(f.rel==='double'&&ds[1]!==2*ds[2]||f.rel==='diff'&&ds[2]!==ds[1]+3)continue;
            hits.push(n);
          }
          assert.deepEqual(hits,[f.n]);expected=hits[0];
        }else throw Error(f.oracle);
        if(expected!==null){
          assert.equal(num(q.correct),expected);
          assert.equal(q.masteryOpenCheck(String(expected)),true);
        }
      }
    }
    const p=bank.create(),first=p.exercise();
    p.answer(false);assert.equal(p.summary().solved,0);
    for(let i=0;i<n1+n2+n3;i++){
      const q=p.exercise();assert.equal(q.coverageLevel,i<n1?1:i<n1+n2?2:3);
      if(i===0)assert.notEqual(first.coverageCase,q.coverageCase);
      p.answer(true);assert.equal(p.summary().solved,i+1);
    }
    assert.equal(p.summary().errors,1);
    assert.equal(p.summary().finished,true);
    assert.equal(p.exercise(),null);
    assert.equal(bank.create().summary().finished,true);
  }
  assert.equal(sandbox.MINumericMasteryDecimal.restart().summary().solved,0);

}

async function browserTests(){
 const pw=require(process.env.MI_PLAYWRIGHT||'playwright');
 const executablePath=process.env.MI_BROWSER_EXECUTABLE;
 const browser=await pw.chromium.launch({executablePath,args:['--no-sandbox']});
 const url=process.env.MI_NUMERIC_PREVIEW||require('node:url').pathToFileURL(path.join(root,'1eso/sentit-numeric.html')).href;
 try{
  for(const [id,[,theory,n1,n2,n3]] of Object.entries(files)){
    for(const [level,mode] of [[1,'multi'],[1,'open'],[2,'multi'],[2,'open']]){
      const context=await browser.newContext({viewport:{width:mode==='multi'?390:1366,height:840}});
      const errors=[];const page=await context.newPage();page.on('pageerror',e=>errors.push(String(e)));
      if(process.env.MI_NUMERIC_PREVIEW)await context.route(/^https?:/,r=>r.abort());
      await page.goto(url);
      const card=page.locator('.tc').filter({has:page.locator('h3',{hasText:({decimal_sys:'Sistema de numeració decimal'})[id]})});
      const preview=page.locator('[data-preview-topic="'+id+'"]');
      const select=async()=>{if(await preview.count())await preview.click();else await card.click();};
      const start=async()=>{
        await select();await page.locator('#bL'+level).click();
        {const opts=page.locator('.screen.active .mi-entry-options:not([open]) > summary');if(await opts.count())await opts.click();}
        await page.locator(mode==='open'?'#bModeOpen':'#bModeMulti').click();
        await page.locator('#sIntro button[onclick="startP()"]').click();
        assert.equal(await page.locator('#slb').isVisible(),false);
        assert.equal(await page.locator('#miTaskContext').isVisible(),false);
        assert.equal(await page.locator('#gst').isVisible(),level===1);
      };
      const progress=page.locator('[role="progressbar"][aria-label="Progrés del tema"]');
      const info=()=>page.evaluate(()=>({l:currentEx.coverageLevel,case:currentEx.coverageCase,correct:currentEx.correct,index:currentEx.options.indexOf(currentEx.correct),anchor:currentEx.theoryAnchor,svg:currentEx.question.includes('<svg'),options:currentEx.options.length}));
      await start();
      for(let i=0;i<n1+n2+n3;i++){
        const q=await info();
        assert.equal(q.l,i<n1?1:i<n1+n2?2:3);assert.equal(Number(await progress.getAttribute('aria-valuenow')),i);
        if(q.svg)assert.equal(await page.locator('#exQ svg').first().isVisible(),true);
        assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),id+' no ha de sobreeixir');
        if(i===1){
          if(mode==='open'){await page.locator('#openInput').fill('resposta equivocada');await page.locator('#openWrap .btn-check').click();}
          else await page.locator('#og .ob').nth((q.index+1)%q.options).click();
          assert.equal(await page.locator('#fbA .ko').count(),1);
          assert.equal(Number(await progress.getAttribute('aria-valuenow')),1);
          if(level===1&&mode==='multi'){
            const a=page.locator('#fbA .mi-review-theory-link');
            assert.ok((await a.getAttribute('href')).endsWith(theory+'.html#'+q.anchor));
            const popupPromise=page.waitForEvent('popup');
            await a.click();const popup=await popupPromise;await popup.waitForLoadState('domcontentloaded');
            assert.equal(new URL(popup.url()).hash,'#'+q.anchor);
            assert.equal(await popup.locator('#'+q.anchor).count(),1);
            if(process.env.MI_NUMERIC_PREVIEW)await popup.locator('header a[href*="sentit-numeric.html?tema"]').first().click();
            else await popup.close();
          }
          await page.locator('#bNext').click();
          const rotated=await info();assert.notEqual(rotated.case,q.case);
          await page.locator('#navBack').click();
          assert.match(await page.locator('#fbA').innerText(),/1 error/);
          await page.reload();await start();
          assert.equal(Number(await progress.getAttribute('aria-valuenow')),1);
        }
        const now=await info();assert.equal(now.l,i<n1?1:i<n1+n2?2:3);
        if(mode==='open'){await page.locator('#openInput').fill(now.correct);await page.locator('#openInput').press('Enter');}
        else await page.locator('#og .ob').nth(now.index).click();
        assert.equal(await page.locator('#fbA .ok').count(),1);
        assert.equal(Number(await progress.getAttribute('aria-valuenow')),i+1);
        await page.locator('#bNext').click();
      }
      assert.equal(await page.locator('#fbA h2').textContent(),'Has completat el tema');
      assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),id+' no ha de sobreeixir');
      if(level===1&&mode==='multi'){
        await page.locator('#fbA button:has-text("Torna al menú")').click();
        await select();
        await page.locator('#miTopicExamLaunch').click();
        assert.ok(await page.getByText('Exàmens disponibles',{exact:false}).count());
        const firstOffer=page.getByRole('link',{name:/Examen individual · N[123]|Paquet B0[123]/}).first();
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
  console.log('N1→N2→N3, error pendent, represa, 4 formats, teoria i exàmens: correcte.');
 }finally{await browser.close();}
}

staticTests();
console.log('21 casos, 7 famílies validades: correctors i ancoratges verificats.');
if(process.argv.includes('--browser'))browserTests().catch(e=>{console.error(e);process.exitCode=1;});
