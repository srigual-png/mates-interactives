const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const vm=require('node:vm');
const root=path.join(__dirname,'..');
const files={fraccions:['Fractions','fraccions-1r-eso',27,27,3]};
const read=p=>fs.readFileSync(path.join(root,p),'utf8');

function staticTests(){
  const data=new Map(),storage={getItem:k=>data.get(k),setItem:(k,v)=>data.set(k,v),removeItem:k=>data.delete(k)};
  const sandbox={localStorage:storage};sandbox.window=sandbox;vm.createContext(sandbox);
  for(const name of ['practica-domini-mi','raonament-numeric-1eso','fraccions-1eso','numeric-fraccions-domini-1eso']){
    vm.runInContext(read('assets/js/'+name+'.js'),sandbox,{filename:name+'.js'});
  }
  for(const [id,[bankName,theory,n1,n2,n3]] of Object.entries(files)){
    const bank=sandbox['MINumericMastery'+bankName];
    const page=read('1eso/teoria/numeric/'+theory+'.html');
    const specs=JSON.parse(read('docs/auditoria/families-validades.json')).topics.find(t=>t.id==='1eso/numeric/fraccions').families;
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
        const f=q.facts,d=f.data, p=q.correct.split('; '), n=(s=q.correct)=>{
          const [a,b=1]=String(s).replace(',','.').replace('%','').split('/').map(Number);return a/b;
        };
        const close=(a,b)=>assert.ok(Math.abs(a-b)<1e-10,JSON.stringify({a,b,q:q.question,f}));
        const rel=(a,b)=>a===b?'=':a<b?'<':'>';
        const s=(a,b,c,d)=>a/b+c/d;
        const x=d?.[0],y=d?.[1],z=d?.[2],w=d?.[3],k=d?.[4];
        switch(f.oracle){
          case 'F01': close(n(),x/y);break;
          case 'F02': close(n(),s(x,y,z,w));break;
          case 'F03': close(n(),x/y*z/w);break;
          case 'F04': close(n(),(x/y)/(z/w));break;
          case 'F05': assert.equal(q.correct,rel(x*w,z*y));break;
          case 'F06': close(n(),n(x));assert.ok(q.masteryOpenCheck(x));break;
          case 'F07': close(n(),y*w*k-x*w*k);break;
          case 'F08': assert.equal(q.correct,x<y?'Pròpia':'Impròpia');break;
          case 'F09': close(n(),x*w*k);break;
          case 'F10': close(n(p[0]),x/y);close(n(p[1])/100,x/y);break;
          case 'F11': close(n(p[0]),s(x,y,z,w));close(n(p[1]),s(x,y,z,w)*y*w*k);break;
          case 'F12': close(n(p[0]),x/y*z/w);close(n(p[1]),x*z*k);break;
          case 'F13': close(n(),y*w*k*(1-x/y)*(1-z/w));break;
          case 'F14':{
            const m=q.question.match(/^(\d+)\/(\d+) del total són (\d+) alumnes/);
            close(n(),Number(m[3])*Number(m[2])/Number(m[1]));break;
          }
          case 'F15': close(n(p[0]),1-s(x,y,z,w));close(n(p[1]),(1-s(x,y,z,w))*y*w*k);break;
          case 'F16': assert.equal(p[0],x*w>z*y?'Laia':'Marc');close(n(p[1]),Math.abs(x/y-z/w));break;
          case 'F17': close(n()*(1-d.a/d.b)*(1-d.c/d.d)-d.reserve,d.left);break;
          case 'F18': close(n(),x/y);break;
          case 'F19': close(n(p[0])+n(p[1]),x/y);assert.ok(n(p[1])>=0&&n(p[1])<1);break;
          case 'F20': close(n(),x*z);break;
          case 'F21': assert.match(q.correct,[/sumat els denominadors/,/només el numerador/,/canviat el denominador/][k]);break;
          case 'F22': close(n(),z/w);break;
          case 'F23': {
            close(n(),x/y);assert.equal(Number(q.correct.split('/')[1]),y);assert.ok(n()>(x-1)/y&&n()<(x+1)/y);break;
          }
          case 'fraction': close(n(),f.a/f.b);break;
          case 'partPair':close(n(p[0]),f.a*f.k);close(n(p[0])+n(p[1]),f.b*f.k);break;
          case 'reserve':{
            const reserve=f.a*f.d*f.k, taken=reserve*f.c/f.d;
            close(n(),f.mode==='remaining'?reserve-taken:taken*f.d/reserve);break;
          }
          case 'remaining':{
            const total=f.b*f.d*f.k,first=total*f.a/f.b,second=(total-first)*f.c/f.d;
            close(n(),f.mode==='apartades'?first+second:total*f.c/f.d-second);break;
          }
          case 'rebuild':close(n()*f.parts/f.b,f.known);break;
          case 'tie': close(f.a/f.b,f.c/f.d);assert.equal(p[0],'Empat');close(n(p[1]),0);break;
          case 'successive':close(n()*(1-f.a/f.b)*(1-f.c/f.d)+f.fixed,f.left);break;
          case 'firstFraction':close(f.total*(1-n())*(1-f.c/f.d)-f.fixed,f.left);assert.ok(f.left>=0);break;
          case 'visual':close(n(),f.kind==='blank'?1-f.a/f.d:1+f.a/f.d);break;
          case 'mixedToFraction':close(n(),f.n+f.a/f.d);break;
          case 'intSplit':close(n(p[0]),f.total/f.d);close(n(p[1]),0);break;
          case 'wholeMissing':close(n()+f.a/f.b,f.n);break;
          case 'missingDen':close(1/n()+f.a/f.b,n(f.total));break;
          case 'between':close(n(),f.b-f.a-1);break;
          default:throw Error(f.oracle);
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
  assert.equal(sandbox.MINumericMasteryFractions.restart().summary().solved,0);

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
      const card=page.locator('.tc').filter({has:page.locator('h3',{hasText:'Fraccions'})});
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
      const info=()=>page.evaluate(()=>({l:currentEx.coverageLevel,case:currentEx.coverageCase,correct:currentEx.correct,index:currentEx.options.indexOf(currentEx.correct),anchor:currentEx.theoryAnchor,svg:currentEx.question.includes('<svg'),options:currentEx.options.length,fields:currentEx.fractionsFields||[]}));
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
console.log('57 casos, 19 famílies validades: correctors i ancoratges verificats.');
if(process.argv.includes('--browser'))browserTests().catch(e=>{console.error(e);process.exitCode=1;});
