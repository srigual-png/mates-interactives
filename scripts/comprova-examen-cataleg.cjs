const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const {pathToFileURL}=require('node:url');
const {chromium}=require('playwright');

const root=path.resolve(__dirname,'..');
const output=path.join(root,'tmp','examen-cataleg-preview');
fs.mkdirSync(output,{recursive:true});
const file=relative=>pathToFileURL(path.join(root,relative)).href;

(async()=>{
  const browser=await chromium.launch({headless:true});
  try{
    const page=await browser.newPage({viewport:{width:1280,height:900}}),errors=[];
    page.on('pageerror',error=>errors.push(error.message));
    await page.goto(file('examens.html'));
    assert.equal(await page.locator('.exam-offer').count(),116,'catàleg complet: 90 individuals i 26 paquets');
    await page.screenshot({path:path.join(output,'cataleg-escriptori.png'),fullPage:true});

    await page.locator('#examCourse').selectOption('1eso');
    await page.locator('#examSense').selectOption('numeric');
    await page.locator('#examLevel').selectOption('1');
    assert((await page.locator('.exam-offer').count())>0,'filtres de curs, sentit i nivell');
    await page.locator('.exam-offer').filter({hasText:'Individual'}).first().getByRole('link',{name:'Començar examen →'}).click();
    await page.locator('#miTopicExam.active').waitFor();
    assert.equal(await page.evaluate(()=>miTopicExam.getSession().questions.length),12,'examen individual de 1r ESO');
    await page.screenshot({path:path.join(output,'examen-individual-1eso.png'),fullPage:true});

    await page.goto(file('examens.html'));
    await page.locator('#examCourse').selectOption('1eso');
    await page.locator('#examSense').selectOption('numeric');
    await page.locator('#examLevel').selectOption('1');
    const packageCard=page.locator('.exam-offer').filter({hasText:'B01'});
    assert.equal(await packageCard.count(),1,'paquet B01 visible amb els filtres');
    await packageCard.getByRole('link',{name:'Començar examen →'}).click();
    await page.locator('#miTopicExam.active').waitFor();
    assert.equal(await page.evaluate(()=>miTopicExam.getSession().questions.length),12,'examen combinat de 1r ESO');
    assert.equal(await page.evaluate(()=>miTopicExam.getSession().isPackage),true,'modalitat combinada');
    await page.screenshot({path:path.join(output,'examen-combinat-1eso.png'),fullPage:true});

    await page.goto(file('examens.html'));
    await page.locator('#examCourse').selectOption('2eso');
    await page.locator('#examSense').selectOption('numeric');
    const secondYear=page.locator('.exam-offer').filter({hasText:'Nombres racionals'}).first();
    await secondYear.getByRole('link',{name:'Començar examen →'}).click();
    await page.locator('#miTopicExam.active').waitFor();
    assert.equal(await page.evaluate(()=>miTopicExam.getSession().questions.length),12,'examen individual de 2n ESO');
    await page.screenshot({path:path.join(output,'examen-individual-2eso.png'),fullPage:true});

    const measureOffers=[['unitats',1],['unitats',2],['escales',2],['pitagores',2],['perimetres',1],['perimetres',2],['superficies',2],['estimacio',1],['estimacio',2],['problemes',2]];
    await page.goto(file('examens.html'));
    await page.locator('#examCourse').selectOption('2eso');
    await page.locator('#examSense').selectOption('mesura');
    await page.locator('#examLevel').selectOption('1');
    assert.equal(await page.locator('.exam-offer').count(),3,'ofertes candidates de Mesura N1');
    await page.locator('#examLevel').selectOption('2');
    assert.equal(await page.locator('.exam-offer').count(),7,'ofertes candidates de Mesura N2');
    for(const [topic,level] of measureOffers){
      const examUrl=new URL(file('2eso/sentit-mesura.html'));
      examUrl.searchParams.set('examen','tema');
      examUrl.searchParams.set('topic',topic);
      examUrl.searchParams.set('nivell',String(level));
      await page.goto(examUrl.href);
      await page.locator('#miTopicExam.active').waitFor();
      const sample=await page.evaluate(()=>{
        const s=miTopicExam.getSession();
        return {count:s.questions.length,unique:new Set(s.questions.map(q=>q.question)).size,types:new Set(s.questions.map(q=>q.type)).size,levels:[...new Set(s.questions.map(q=>miTopicExam.getDifficulty(s.topic,q)))]};
      });
      assert.equal(sample.count,12,`${topic} N${level}: 12 preguntes`);
      assert.equal(sample.unique,12,`${topic} N${level}: enunciats únics`);
      assert(sample.types>=3,`${topic} N${level}: varietat de tipus generadors`);
      assert.deepEqual(sample.levels,[level],`${topic} N${level}: nivell respectat`);
    }

    const spatialOffers=[['semblanca',1],['semblanca',2],['pitagores',1],['pitagores',2],['cossos',1],['visual3d',2],['coordenades',1]];
    const openSpatialCatalogue=async()=>{
      await page.goto(file('examens.html'));
      await page.locator('#examCourse').selectOption('2eso');
      await page.locator('#examSense').selectOption('espacial');
    };
    await openSpatialCatalogue();
    assert.equal(await page.locator('.exam-offer').count(),spatialOffers.length,'set ofertes individuals d’Espacial 2n ESO');
    for(const [topic,level] of spatialOffers){
      await openSpatialCatalogue();
      const offer=page.locator(`a[href^="2eso/sentit-espacial.html?"][href*="nivell=${level}"][href*="topic=${topic}"]`);
      await offer.click();
      await page.locator('#miTopicExam.active').waitFor();
      const sample=await page.evaluate(()=>{
        const s=miTopicExam.getSession();
        return s&&{topic:s.topic.id,level:s.level,count:s.questions.length,unique:new Set(s.questions.map(q=>q.question)).size,levels:[...new Set(s.questions.map(q=>miTopicExam.getDifficulty(s.topic,q)))],catalogOffer:s.catalogOffer};
      });
      assert.deepEqual(sample,{topic,level,count:12,unique:12,levels:[level],catalogOffer:true},`Espacial · ${topic} N${level}: l’enllaç respecta el nivell`);
    }
    await page.goto(file('2eso/sentit-espacial.html')+'?topic=pitagores&examen=tema');
    assert.deepEqual(await page.evaluate(()=>{
      const s=miTopicExam.getSession();
      return s&&{count:s.questions.length,levels:[...new Set(s.questions.map(q=>miTopicExam.getDifficulty(s.topic,q)))],catalogOffer:!!s.catalogOffer};
    }),{count:12,levels:[1,2],catalogOffer:false},'Espacial: el cercador sense nivell conserva l’examen mixt de tema');
    await openSpatialCatalogue();
    await page.locator('.exam-mode-offer').getByRole('link',{name:'Configurar examen →'}).click();
    await page.locator('#miExamOverlay[aria-hidden="false"]').waitFor();

    const algebraicOffers=[['patrons',1],['patrons',2],['expressions',1],['equacions',1],['equacions',2],['problemes',2],['relacions',1],['relacions',2],['funcionslineals',1],['funcionslineals',2],['computacional',1],['computacional',2]];
    await page.goto(file('examens.html'));
    await page.locator('#examCourse').selectOption('2eso');
    await page.locator('#examSense').selectOption('algebraic');
    assert.equal(await page.locator('.exam-offer').count(),algebraicOffers.length,'dotze ofertes individuals d’Algebraic 2n ESO');
    for(const [topic,level] of algebraicOffers){
      const examUrl=new URL(file('2eso/sentit-algebraic.html'));
      examUrl.searchParams.set('examen','tema');
      examUrl.searchParams.set('topic',topic);
      examUrl.searchParams.set('nivell',String(level));
      await page.goto(examUrl.href);
      await page.locator('#miTopicExam.active').waitFor();
      const sample=await page.evaluate(()=>{
        const s=miTopicExam.getSession();
        return {topic:s.topic.id,count:s.questions.length,unique:new Set(s.questions.map(q=>q.question)).size,types:new Set(s.questions.map(q=>q.type)).size,levels:[...new Set(s.questions.map(q=>miTopicExam.getDifficulty(s.topic,q)))],solutions:s.questions.every(q=>q.solution&&q.solution.length),catalogOffer:s.catalogOffer};
      });
      assert.equal(sample.topic,topic,`${topic} N${level}: tema correcte`);
      assert.equal(sample.count,12,`${topic} N${level}: 12 preguntes`);
      assert.equal(sample.unique,12,`${topic} N${level}: enunciats únics`);
      assert(sample.types>=((topic==='equacions'&&level===1)||(topic==='relacions'&&level===2)?2:3),`${topic} N${level}: varietat de tipus generadors`);
      assert.deepEqual(sample.levels,[level],`${topic} N${level}: nivell respectat`);
      assert(sample.solutions&&sample.catalogOffer,`${topic} N${level}: oferta de catàleg amb solucions`);
      if(topic==='expressions'&&level===1)await page.screenshot({path:path.join(output,'examen-individual-algebraic-2eso.png'),fullPage:true});
    }

    await page.setViewportSize({width:390,height:844});
    await page.goto(file('examens.html'));
    assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),'catàleg sense desbordament a mòbil');
    await page.screenshot({path:path.join(output,'cataleg-mobil.png'),fullPage:true});
    assert.deepEqual(errors,[],'sense errors JavaScript');
    console.log('OK: catàleg 90 individuals + 26 paquets, filtres, 10 exàmens de Mesura, 7 d’Espacial i 12 d’Algebraic amb 12 enunciats únics i nivells verificats, examen individual 1r/2n, paquet combinat, 390 px i cap error JS.');
  }finally{await browser.close();}
})().catch(error=>{console.error(error);process.exitCode=1;});
