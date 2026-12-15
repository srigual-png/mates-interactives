const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const vm=require('node:vm');
const root=path.join(__dirname,'..');
const files={divis:['Divis','divisibilitat-1r-eso',6,21,9]};
const read=p=>fs.readFileSync(path.join(root,p),'utf8');

function staticTests(){
  const data=new Map(),storage={getItem:k=>data.get(k),setItem:(k,v)=>data.set(k,v),removeItem:k=>data.delete(k)};
  const sandbox={localStorage:storage};sandbox.window=sandbox;vm.createContext(sandbox);
  for(const name of ['practica-domini-mi','divisibilitat-1eso','numeric-divis-domini-1eso']){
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
        const f=q.facts,range=(l,h)=>Array.from({length:h-l+1},(_,i)=>l+i),ds=n=>range(1,n).filter(d=>n%d===0);
        const digits=n=>String(n).split('').reduce((s,x)=>s+Number(x),0);
        const values=s=>s.split('; ').map(Number);
        let expected=null;
        if(f.oracle==='divisor')assert.equal(f.n%Number(q.correct),0);
        else if(f.oracle==='multiple')assert.equal(Number(q.correct)%f.d,0);
        else if(f.oracle==='pair')assert.deepEqual(q.correct.split('; '),[...f.d].map(x=>f.n%x===0?'Sí':'No'));
        else if(f.oracle==='class'){
          const name=f.n<=1?'Ni primer ni compost':ds(f.n).length===2?'Primer':'Compost';
          assert.equal(q.correct,name);
        }else if(f.oracle==='factor'||f.oracle==='product'){
          const factors=q.correct.split(' × ').map(s=>{const [a,b=1]=s.split('^').map(Number);return [a,b];});
          assert.equal(factors.reduce((s,[x,e])=>s*x**e,1),f.n);
          if(f.oracle==='factor')assert.ok(factors.every(([x])=>ds(x).length===2));
          else assert.ok(factors.length===2&&factors.every(([x])=>x>1));
          assert.equal(q.masteryOpenCheck(q.correct.split(' × ').reverse().join(' x ')),true);
          assert.equal(q.masteryOpenCheck('1 × '+f.n),false);
        }else if(f.oracle==='audit'){
          if(f.tag==='composite'){
            assert.equal(f.parts.reduce((a,b)=>a*b,1),f.n);
            assert.ok(f.parts.some(x=>ds(x).length>2));
          }else{
            assert.notEqual(f.parts.reduce((a,b)=>a*b,1),f.n);
            assert.ok(f.parts.every(x=>ds(x).length===2));
          }
        }else if(f.oracle==='divisors'){
          const expected=ds(f.n).filter(d=>f.filter==='all'||d%2===0&&d>2);
          assert.deepEqual(values(q.correct),expected);
          assert.equal(q.masteryOpenCheck(expected.reverse().join(', ')),true);
        }else if(f.oracle==='divisorCount')expected=ds(f.n).length-2;
        else if(f.oracle==='increment'){
          const starting=f.strict?1:0;expected=range(starting,starting+f.d).find(x=>(f.n+x)%f.d===0);
        }else if(f.oracle==='digit'){
          const valid=range(0,9).filter(x=>(f.pos==='mid'?100*f.a+10*x+f.b:10*f.a+x)%f.d===0);
          assert.deepEqual(values(q.correct),valid);
        }else if(f.oracle==='interval'){
          const valid=range(f.a,f.z).filter(n=>f.bases.every(d=>n%d===0));
          if(f.want==='one'){assert.equal(valid.length,1);expected=valid[0];}
          if(f.want==='list')assert.deepEqual(values(q.correct),valid);
          if(f.want==='count')expected=valid.length;
        }else if(f.oracle==='minimum'){
          expected=range(f.a,f.z).find(n=>f.bases.every(d=>n%d===0)&&(f.avoid==null||n%f.avoid!==0)&&
            (f.omit==null||!String(n).includes(f.omit))&&(f.last==null||n%10===f.last));
        }else if(f.oracle==='criterion'){
          assert.equal(q.divisAnswer.truth,f.claimed===(f.n%f.d===0));
          assert.ok(q.divisAnswer.reason.includes(f.d===5?'última xifra':'suma'));
        }else if(f.oracle==='claim'){
          assert.equal(q.divisAnswer.truth,f.m%f.d===0);
          if(!q.divisAnswer.truth){
            const result=range(1,60).find(x=>x%f.m===0&&x%f.d!==0);assert.ok(result);
            assert.equal(q.masteryOpenCheck({verdict:'No',counterexample:String(result)}),true);
          }
        }else throw Error(f.oracle);
        if(expected!==null){
          assert.equal(Number(q.correct),expected);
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
  assert.equal(sandbox.MINumericMasteryDivis.restart().summary().solved,0);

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
      const card=page.locator('.tc').filter({has:page.locator('h3',{hasText:({divis:'Divisibilitat'})[id]})});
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
      const info=()=>page.evaluate(()=>({l:currentEx.coverageLevel,case:currentEx.coverageCase,correct:currentEx.correct,index:currentEx.options.indexOf(currentEx.correct),anchor:currentEx.theoryAnchor,svg:currentEx.question.includes('<svg'),options:currentEx.options.length,reasoning:currentEx.divisReasoning?{...currentEx.divisAnswer,conditional:!!currentEx.divisReasoning.conditional}:null}));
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
        if(mode==='open'){
          if(now.reasoning){
            const r=now.reasoning,form=page.locator('#divisReasoning');
            await form.locator('select[name="verdict"]').selectOption(r.truth?'Sí':'No');
            if(r.counterexample){
              const {m,d}=r.counterexample;
              const n=Array.from({length:60},(_,i)=>i+1).find(x=>x%m===0&&x%d!==0);
              await form.locator('input[name="counterexample"]').fill(String(n));
            }else if(r.conditional)await form.getByRole('radio',{name:r.reason,exact:true}).check();
            else await form.locator('select[name="reason"]').selectOption({label:r.reason});
            await form.locator('button[type="submit"]').click();
          }else{
            await page.locator('#openInput').fill(now.correct);await page.locator('#openInput').press('Enter');
          }
        }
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
        const firstOffer=page.getByRole('link',{name:/Examen individual · N[123]|Paquet B/}).first();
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
console.log('36 casos, 12 famílies validades: correctors i ancoratges verificats.');
if(process.argv.includes('--browser'))browserTests().catch(e=>{console.error(e);process.exitCode=1;});
