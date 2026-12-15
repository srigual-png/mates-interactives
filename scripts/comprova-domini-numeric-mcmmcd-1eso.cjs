const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const vm=require('node:vm');
const root=path.join(__dirname,'..');
const files={mcmmcd:['Mcd','mcm-mcd-1r-eso',9,18,6]};
const read=p=>fs.readFileSync(path.join(root,p),'utf8');

function staticTests(){
  const data=new Map(),storage={getItem:k=>data.get(k),setItem:(k,v)=>data.set(k,v),removeItem:k=>data.delete(k)};
  const sandbox={localStorage:storage};sandbox.window=sandbox;vm.createContext(sandbox);
  for(const name of ['practica-domini-mi','divisibilitat-1eso','mcd-mcm-1eso','numeric-mcmmcd-domini-1eso']){
    vm.runInContext(read('assets/js/'+name+'.js'),sandbox,{filename:name+'.js'});
  }
  for(const [id,[bankName,theory,n1,n2,n3]] of Object.entries(files)){
    const bank=sandbox['MINumericMastery'+bankName];
    const page=read('1eso/teoria/numeric/'+theory+'.html');
    const specs=JSON.parse(read('docs/auditoria/families-validades.json')).topics.find(t=>t.id==='1eso/numeric/mcd_mcm').families;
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
        const f=q.facts,num=v=>Number((v.match(/^\d+/)||[])[0]),parts=q.correct.split('; '),range=(a,b)=>Array.from({length:b-a+1},(_,i)=>a+i);
        const ds=(a,b)=>range(1,Math.min(a,b)).filter(d=>a%d===0&&b%d===0);
        const gcd=(a,b)=>ds(a,b).at(-1);
        const lcm=(a,b)=>{for(let n=a;n<=a*b;n+=a)if(n%b===0)return n;throw Error('sense mcm');};
        let expected=null;
        if(f.oracle==='commonDiv'){
          const o=ds(f.a,f.b).filter(n=>!f.proper||n!==1);
          assert.deepEqual(q.correct.split(', ').map(Number),o);
          assert.equal(q.masteryOpenCheck([...o].reverse().join('; ')),true);
        }else if(f.oracle==='commonCount')expected=ds(f.a,f.b).length;
        else if(f.oracle==='commonMult'){
          const o=range(f.lo,f.hi).filter(n=>n%f.a===0&&n%f.b===0);
          assert.deepEqual(q.correct.split(', ').map(Number),o);
          assert.equal(q.masteryOpenCheck([...o].reverse().join('; ')),true);
        }else if(f.oracle==='commonMultCount')expected=range(1,f.hi).filter(n=>n%f.a===0&&n%f.b===0).length;
        else if(f.oracle==='pair')assert.deepEqual(parts.map(num),[gcd(f.a,f.b),lcm(f.a,f.b)]);
        else if(f.oracle==='factors'){
          const value=[...f.a].reduce(f.kind==='MCD'?gcd:lcm);
          const product=parts[0].split(' × ').map(s=>{const [a,b=1]=s.split('^').map(Number);return a**b;}).reduce((a,b)=>a*b,1);
          assert.equal(product,value);assert.equal(Number(parts[1]),value);
        }else if(f.oracle==='sync')expected=[...f.a].reduce(lcm)+f.offset;
        else if(f.oracle==='maxGroup'){
          const g=gcd(f.a,f.b);
          if(f.kind==='all')assert.deepEqual(parts.map(num),[g,f.a/g,f.b/g]);else expected=f.a/g+f.b/g;
        }else if(f.oracle==='threeGroups')expected=gcd(gcd(f.a,f.b),f.c);
        else if(f.oracle==='choose'){
          assert.equal(parts[0],f.sync?'mcm':'MCD');
          assert.equal(num(parts[2]),f.sync?lcm(f.a,f.b):gcd(f.a,f.b));
        }else if(f.oracle==='diagnose'){
          assert.equal(parts[0],f.reason);
          assert.equal(num(parts[1]),f.kind==='MCD'?gcd(f.a,f.b):lcm(f.a,f.b));
        }else if(f.oracle==='shift'){
          const x=range(f.after+1,f.after+1+f.a*f.b).find(n=>n>=f.startA&&n>=f.startB&&(n-f.startA)%f.a===0&&(n-f.startB)%f.b===0);
          expected=f.clock?x-f.after:x;
        }else if(f.oracle==='noShift'){
          assert.equal((f.startB-f.startA)%gcd(f.a,f.b)!==0,true);
          assert.equal(q.correct,'No coincidiran');
        }else if(f.oracle==='operand'){
          const fn=f.kind==='MCD'?gcd:lcm;
          const hits=range(f.lo,f.hi).filter(x=>fn(x,f.a)===f.target);
          assert.equal(hits.length,1);expected=hits[0];
        }else if(f.oracle==='inverse')expected=f.g*f.l/f.a;
        else throw Error(f.oracle);
        if(expected!==null){assert.equal(num(q.correct),expected);assert.equal(q.masteryOpenCheck(String(expected)),true);}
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
  assert.equal(sandbox.MINumericMasteryMcd.restart().summary().solved,0);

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
      const card=page.locator('.tc').filter({has:page.locator('h3',{hasText:({mcmmcd:'MCD i mcm'})[id]})});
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
      const info=()=>page.evaluate(()=>({l:currentEx.coverageLevel,case:currentEx.coverageCase,correct:currentEx.correct,index:currentEx.options.indexOf(currentEx.correct),anchor:currentEx.theoryAnchor,svg:currentEx.question.includes('<svg'),options:currentEx.options.length,fields:currentEx.mcmFields}));
      async function submitOpen(q,answer){
        if(q.fields.length>1){
          const parts=answer.split('; '),form=page.locator('#divisReasoning');
          for(let j=0;j<parts.length;j++){
            const field=form.locator('[name="mcmField'+j+'"]');
            if(q.fields[j].options)await field.selectOption({label:parts[j]});
            else await field.fill(parts[j]);
          }
          await form.locator('button[type="submit"]').click();
        }else{
          await page.locator('#openInput').fill(answer);await page.locator('#openInput').press('Enter');
        }
      }
      await start();
      for(let i=0;i<n1+n2+n3;i++){
        const q=await info();
        assert.equal(q.l,i<n1?1:i<n1+n2?2:3);assert.equal(Number(await progress.getAttribute('aria-valuenow')),i);
        if(q.svg)assert.equal(await page.locator('#exQ svg').first().isVisible(),true);
        assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),id+' no ha de sobreeixir');
        if(i===1){
          if(mode==='open'){const wrong=await page.evaluate(i=>currentEx.options[i],(q.index+1)%q.options);await submitOpen(q,wrong);}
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
        if(mode==='open')await submitOpen(now,now.correct);
        else await page.locator('#og .ob').nth(now.index).click();
        try{await page.locator('#fbA .ok').waitFor({state:'visible',timeout:4000});}
        catch(error){throw new Error(JSON.stringify({now,i,mode,feedback:await page.locator('#fbA').innerText(),errors}),{cause:error});}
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
console.log('33 casos, 11 famílies validades: correctors i ancoratges verificats.');
if(process.argv.includes('--browser'))browserTests().catch(e=>{console.error(e);process.exitCode=1;});
