const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const vm=require('node:vm');
const root=path.join(__dirname,'..');
const files={naturals:['Naturals','nombres-naturals-bloc-1r-eso',12,15,6]};
const read=p=>fs.readFileSync(path.join(root,p),'utf8');

function staticTests(){
  const data=new Map(),storage={getItem:k=>data.get(k),setItem:(k,v)=>data.set(k,v),removeItem:k=>data.delete(k)};
  const sandbox={localStorage:storage};sandbox.window=sandbox;vm.createContext(sandbox);
  for(const name of ['practica-domini-mi',...Object.keys(files).map(id=>'numeric-'+id+'-domini-1eso')]){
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
        const parse=x=>x.split('; ').map(num);
        let expected=null;
        switch(f.oracle){
          case 'symbol':assert.equal(q.correct,f.a<f.b?'<':f.a>f.b?'>':'=');assert.equal(q.masteryOpenCheck('≠'),false);break;
          case 'order':expected=[...f.a].sort((a,b)=>b-a);break;
          case 'bounds':expected=f.c;assert.ok(f.a<f.c&&f.c<f.b);break;
          case 'round':expected=Math.round(f.n/f.p)*f.p;break;
          case 'divide':expected=Math.floor(f.n/f.g);break;
          case 'remainder':expected=[Math.floor(f.n/f.g),f.n%f.g];break;
          case 'line':expected=f.a+f.d*f.k;break;
          case 'step':expected=(f.b-f.a)/f.k;break;
          case 'pa':expected=f.a*f.b+f.c;break;
          case 'group':expected=f.a*(f.b+f.c);break;
          case 'two':expected=f.a*f.b+f.c*f.d;break;
          case 'dividend':expected=f.g*f.q+f.r;break;
          case 'difference':expected=f.a-f.b;break;
          case 'undo':expected=(f.out-f.b)/f.a;break;
          case 'undoplus':expected=(f.out-f.tail)/f.k+f.s;break;
          case 'roundEdge':{
            const hits=[];
            for(let n=f.t-f.p;n<=f.t+f.p;n++)if(Math.round(n/f.p)*f.p===f.t)hits.push(n);
            expected=f.side==='low'?hits[0]:f.side==='high'?hits.at(-1):[hits[0],hits.at(-1)];break;
          }
          case 'packages':{
            const hits=[];
            for(let i=1;i*f.small<f.total;i++)for(let j=1;i*f.small+j*f.large<=f.total;j++)if(i*f.small+j*f.large===f.total)hits.push([i,j]);
            hits.sort((a,b)=>a[0]+a[1]-b[0]-b[1]);
            expected=f.kind==='count'?hits.length:f.kind==='pair'?hits[0]:hits[0][0]+hits[0][1];break;
          }
          case 'digits':{
            const hits=[];
            for(let n=1000;n<10000;n++){
              const d=String(n).split('').map(Number);
              if(f.known.some(([i,x])=>d[i]!==x)||d.reduce((a,b)=>a+b,0)!==f.sum)continue;
              if(f.relation==='double'&&d[3]!==2*d[2]||f.relation==='diff2'&&d[1]!==d[2]+2||f.relation==='diff4'&&d[2]!==d[1]+4)continue;
              hits.push(n);
            }
            assert.deepEqual(hits,[f.answer]);expected=hits[0];break;
          }
          default:throw Error(f.oracle);
        }
        if(Array.isArray(expected)){
          assert.deepEqual(parse(q.correct),expected);assert.equal(q.masteryOpenCheck(expected.join(';')),true);
        }else if(expected!==null){
          assert.equal(num(q.correct),expected);assert.equal(q.masteryOpenCheck(String(expected)),true);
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
  assert.equal(sandbox.MINumericMasteryNaturals.restart().summary().solved,0);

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
      const card=page.locator('.tc').filter({has:page.locator('h3',{hasText:({naturals:'Nombres naturals'})[id]})});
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
console.log('33 casos, 11 famílies validades: correctors i ancoratges verificats.');
if(process.argv.includes('--browser'))browserTests().catch(e=>{console.error(e);process.exitCode=1;});
