const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const vm=require('node:vm');
const root=path.join(__dirname,'..');
const files={decimals:['Decimals','nombres-decimals-1r-eso',24,30,6]};
const read=p=>fs.readFileSync(path.join(root,p),'utf8');

function staticTests(){
  const data=new Map(),storage={getItem:k=>data.get(k),setItem:(k,v)=>data.set(k,v),removeItem:k=>data.delete(k)};
  const sandbox={localStorage:storage};sandbox.window=sandbox;vm.createContext(sandbox);
  for(const name of ['practica-domini-mi','decimals-1eso','numeric-decimals-domini-1eso']){
    vm.runInContext(read('assets/js/'+name+'.js'),sandbox,{filename:name+'.js'});
  }
  for(const [id,[bankName,theory,n1,n2,n3]] of Object.entries(files)){
    const bank=sandbox['MINumericMastery'+bankName];
    const page=read('1eso/teoria/numeric/'+theory+'.html');
    const specs=JSON.parse(read('docs/auditoria/families-validades.json')).topics.find(t=>t.id==='1eso/numeric/decimals').families;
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
        const f=q.facts,d=f.data, val=s=>Number(s.replace(',','.')), p=q.correct.split('; '), n=()=>val(q.correct);
        const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-8,JSON.stringify({a,b,q:q.question,f}));
        const rnd=(x,p)=>Number((x+1e-10).toFixed(p)), sum=a=>a.reduce((x,y)=>x+y,0);
        const index=f.text?f.text.replace(',','').indexOf(String(f.digit)):-1;
        switch(f.oracle){
          case 'D01': near(n(),(d[1]+d[2])/10**d[3]);break;
          case 'D17': near(n(),(d[1]-d[2])/10**d[3]);break;
          case 'D02': case 'D07': near(n(),d[0]*d[1]/100);break;
          case 'D03': near(n(),rnd(d[0]/1000,d[1]));assert.equal(q.correct.split(',')[1]?.length||0,d[1]);break;
          case 'D04': near(n(),d[0]/d[1]);break;
          case 'D05': {
            const [a,b]=q.correct.split('/').map(Number);near(a/b,d[0]/d[1]);
            assert.ok(b>0&&Array.from({length:Math.min(a,b)-1},(_,i)=>i+2).every(k=>a%k!==0||b%k!==0));break;
          }
          case 'D06': near(n(),(d[3]-d[0]-d[1]-d[2])/100);break;
          case 'D08': near(n(),Math.abs(d[0]-d[1])/100);break;
          case 'D09': {
            const m=q.question.match(/Valor exacte: ([\d,]+)\. Aproximació: ([\d,]+)\./);
            const a=val(m[1]), b=val(m[2]);near(n(),Math.abs(a-b)/a*100);break;
          }
          case 'D10': near(n(),d[0]/100);break;
          case 'D11': {
            const [count,rest]=p.map(val);near(count*d[1]+rest*10,d[0]);assert.ok(rest>=0&&rest<d[1]/10);break;
          }
          case 'D12': near(n(),d[1]?rnd(sum(d[0])/40,2):sum(d[0])/40);break;
          case 'D15': if(d[1]==='equal')assert.equal(q.correct,'=');else assert.deepEqual(q.correct.split(' < ').map(val),[d[0]+0.09,d[0]+0.109,d[0]+0.9]);break;
          case 'D16': near(n(),(d[0]+d[1])/100);break;
          case 'D18': near(n(),d[0]/10);break;
          case 'D19': near(n(),d[2]?d[0]/10**d[1]:d[0]*10**d[1]/100);break;
          case 'D20': {
            const lo=d[0]/10, hi=(d[0]+1)/10;assert.ok(n()>lo&&n()<hi);
            assert.ok(q.masteryOpenCheck((lo+0.01).toFixed(2)));assert.ok(!q.masteryOpenCheck(hi.toFixed(2)));break;
          }
          case 'D21': near(n(),d[1]);break;
          case 'D22': near(val(p[1]),d[1]===1?d[0]/10+0.25:d[0]);break;
          case 'D23': {
            const [lo,hi]=q.correct.match(/\d+/g).map(Number),x=(d[0]-0.1)*(d[1]+0.1);assert.ok(lo<x&&x<hi);break;
          }
          case 'currency': near(n(),Math.abs(sum(f.values)-f.paid)/100);break;
          case 'guarantee': {
            const v=Array.from({length:100},(_,i)=>i).filter(i=>i*(f.a-f.e)>=f.need&&i*(f.a+f.e)<=f.capacity);
            near(n(),(f.mode==='boundary'?v.at(-1):v[0])||0);break;
          }
          case 'bounds': assert.equal(q.correct,(f.x*f.y<100*f.v?'Per sota de ':'Per sobre de ')+f.v);break;
          case 'between': near(n(),(f.hi+f.lo)/2/10**f.p);assert.ok(!q.masteryOpenCheck((f.lo/10**f.p).toFixed(f.p)));break;
          case 'betweenCount': near(n(),f.hi-f.lo-1);break;
          case 'digitPlace': assert.equal(q.correct,['unitats','dècimes','centèsimes','mil·lèsimes'][index]);break;
          case 'digitValue': near(n(),f.digit/10**index);break;
          case 'relative': near(n(),rnd(100*Math.abs(f.approx-f.exact)/f.exact,f.places));break;
          case 'quotient': near(n(),f.n*10**f.dp/(f.d*10**f.np));break;
          case 'difference': near(n(),(f.a-f.b)/10**f.p);break;
          case 'fractionDecay': near(n(),f.a/f.d);break;
          case 'nextPiece': near(n(),(Math.ceil(f.a/f.b)*f.b-f.a)/10);break;
          case 'missingMean': near((sum(f.notes)+n()*10)/4,f.v);break;
          case 'compare': assert.equal(q.correct,val(f.a)<val(f.b)?'<':val(f.a)>val(f.b)?'>':'=');break;
          case 'step': near(n(),(f.b-f.a)/100/f.intervals);break;
          case 'jumps': near(n(),(f.b-f.a)/f.step);break;
          case 'digitBounds': {
            const values=Array.from({length:10},(_,i)=>i).filter(i=>{
              const x=f.base+f.step*i;
              return (x>f.lo||(!f.openLo&&x===f.lo))&&(x<f.hi||(!f.openHi&&x===f.hi));
            });
            assert.deepEqual(values,[n()]);break;
          }
          default: throw Error(f.oracle);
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
  assert.equal(sandbox.MINumericMasteryDecimals.restart().summary().solved,0);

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
      const card=page.locator('.tc').filter({has:page.locator('h3',{hasText:'Nombres decimals'})});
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
      const info=()=>page.evaluate(()=>({l:currentEx.coverageLevel,case:currentEx.coverageCase,correct:currentEx.correct,index:currentEx.options.indexOf(currentEx.correct),anchor:currentEx.theoryAnchor,svg:currentEx.question.includes('<svg'),options:currentEx.options.length,fields:currentEx.decimalsFields||[]}));
      async function submitOpen(q,answer){
        if(q.fields.length>0){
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
          if(mode==='open'){const wrong=q.fields.length===1&&q.fields[0].options?q.fields[0].options.find(x=>x!==q.correct):await page.evaluate(i=>currentEx.options[i],(q.index+1)%q.options);await submitOpen(q,wrong);}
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
console.log('60 casos, 20 famílies validades: correctors i ancoratges verificats.');
if(process.argv.includes('--browser'))browserTests().catch(e=>{console.error(e);process.exitCode=1;});
