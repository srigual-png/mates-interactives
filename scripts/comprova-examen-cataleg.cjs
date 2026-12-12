const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const {pathToFileURL}=require('node:url');
const {playwright,launchOptions}=require('./genera-examens-cerca.cjs');

const root=path.resolve(__dirname,'..');
const output=path.join(root,'tmp','examen-cataleg-preview');
fs.mkdirSync(output,{recursive:true});
const file=relative=>pathToFileURL(path.join(root,relative)).href;

(async()=>{
  const browser=await playwright().chromium.launch(launchOptions());
  try{
    const page=await browser.newPage({viewport:{width:1280,height:900}}),errors=[];
    page.on('pageerror',error=>errors.push(error.message));
    await page.goto(file('examens.html'));
    const allOffers=await page.evaluate(()=>[...window.MI_EXAM_CATALOG.individuals,...window.MI_EXAM_CATALOG.packages]);
    assert.equal(allOffers.filter(o=>o.course==='1eso').length,68,'catàleg de 1r intacte: 42 individuals i 26 paquets');
    const secondYearCatalogue=await page.evaluate(()=>({
      individuals:MI_EXAM_CATALOG.individuals.filter(o=>o.course==='2eso'),
      packages:MI_EXAM_CATALOG.packages.filter(o=>o.course==='2eso')
    }));
    assert.equal(secondYearCatalogue.individuals.length,57);
    assert.equal(secondYearCatalogue.individuals.filter(o=>o.level>0).length,48,'es conserven les ofertes prèvies de 2n');
    assert.equal(secondYearCatalogue.packages.length,16);
    for(const sense of ['numeric','mesura','espacial','algebraic','estocastic']){
      await page.goto(file('2eso/sentit-'+sense+'.html'));
      const topics=await page.evaluate(()=>miTopicExam.getTopics().map(t=>t.id).sort());
      const actual=new Set(secondYearCatalogue.individuals.filter(o=>o.sense===sense).map(o=>o.id));
      const combined=new Set(secondYearCatalogue.packages.filter(o=>o.sense===sense).flatMap(o=>o.topics.map(t=>t.id)));
      assert.deepEqual([...actual].sort(),topics,sense+': un individual per a cada bloc curricular');
      assert.deepEqual([...combined].sort(),topics,sense+': tots els temes estan en algun combinat');
    }
    await page.goto(file('examens.html'));
    assert.equal(await page.locator('.exam-offer').count(),allOffers.length,'totes les ofertes visibles');
    await page.screenshot({path:path.join(output,'cataleg-escriptori.png')});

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
    assert.equal(await page.locator('.exam-offer').filter({hasText:'Individual ·'}).count(),spatialOffers.length+2,'Espacial conserva les set ofertes i afegeix Tales i Modelització');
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
    assert.equal(await page.locator('.exam-offer').filter({hasText:'Individual ·'}).count(),algebraicOffers.length,'dotze ofertes individuals d’Algebraic 2n ESO');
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
    await page.screenshot({path:path.join(output,'cataleg-mobil.png')});
    await page.goto(file('2eso/sentit-estocastic.html')+'?examen=tema&topic=probabilitat');
    assert.deepEqual(await page.evaluate(()=>{const s=miTopicExam.getSession();return [s.topic.id,s.questions.length,!!s.catalogOffer];}),['probabilitat',12,false],'Estocàstic: l’enllaç directe antic continua obrint l’examen');
    await page.setViewportSize({width:390,height:900});
    await page.goto(file('2eso/index.html'));
    await page.locator('.course-exams-link').click();
    await page.locator('#examSense').selectOption('estocastic');
    await page.locator('#examLevel').selectOption('0');
    assert.equal(await page.locator('.exam-offer').count(),10,'set individuals i tres combinats d’Estocàstic');
    await page.getByRole('heading',{name:'Probabilitat i experiments compostos',exact:true}).locator('..').getByRole('link').click();
    await page.locator('#miTopicExam.active').waitFor();
    assert.deepEqual(await page.evaluate(()=>{const s=miTopicExam.getSession();return [s.offer.code,s.questions.length,s.topics.length];}),['2C16',12,2]);
    const correct=await page.evaluate(()=>{const q=miTopicExam.getSession().questions[0];return q.options.indexOf(q.correct);});
    await page.locator('input[name="topicQ0"][value="'+correct+'"]').check();
    await page.locator('[data-action="submit"]').click();
    assert.deepEqual(await page.evaluate(()=>{const r=miTopicExam.getSession().result;return [r.correct,r.empty];}),[1,11]);

    for(const width of [390,1280]){
      await page.setViewportSize({width,height:844});
      await page.goto(file('3eso/index.html'));
      const launch=page.locator('#courseExamLink');
      assert(await launch.isVisible(),'accés visible a 3r');
      assert(await launch.evaluate(a=>{
        const b=a.getBoundingClientRect();return b.left>=0&&b.right<=innerWidth+1&&b.width>40;
      }),'accés de 3r dins del visor');
      await launch.click();
      assert.equal(await page.locator('#examCourse').inputValue(),'3eso');
      assert.equal(await page.getByText('Combinat ·', {exact:false}).count(),26);
      await page.goto(file('4eso/index.html'));
      await page.locator('#optionB').click();
      assert((await launch.getAttribute('href')).includes('opcio=B'));
      await launch.click();
      assert.equal(await page.locator('#examCourse').inputValue(),'4eso');
      assert.equal(await page.locator('#examOption').inputValue(),'B');
      const pack=page.locator('.exam-offer').filter({has:page.getByRole('heading',{name:'Trigonometria i mesures indirectes',exact:true})});
      await pack.first().getByRole('link',{name:'Començar examen →'}).click();
      await page.locator('#miTopicExam.active').waitFor();
      const session=await page.evaluate(()=>{const s=miTopicExam.getSession();return [s.level,s.topics.length,s.questions.length,MATH_OPTION];});
      assert.deepEqual(session,[0,3,12,'B']);
      const first=await page.evaluate(()=>{const q=miTopicExam.getSession().questions[0];return q.options.indexOf(q.correct);});
      const answer=page.locator('input[name="topicQ0"][value="'+first+'"]');
      await answer.check();
      await page.getByRole('button',{name:'Lliurar l’examen',exact:true}).click();
      assert.deepEqual(await page.evaluate(()=>{const r=miTopicExam.getSession().result;return [r.correct,r.empty];}),[1,11]);
      await page.getByRole('button',{name:'← Tornar a la pràctica'}).click();
      await page.waitForURL(/opcio=B/);
      assert.equal(new URL(page.url()).searchParams.get('opcio'),'B');
    }
    for(const [course,sense,topic] of [['3eso','numeric','racionals3r'],['4eso','numeric','intervals4t']]){
      await page.goto(file(course+'/sentit-'+sense+'.html')+'?topic='+topic+'&examen=tema');
      assert.deepEqual(await page.evaluate(()=>{const s=miTopicExam.getSession();return [s.topic.id,s.questions.length,!!s.catalogOffer];}),[topic,12,false],'enllaç antic del cercador preservat');
    }
    assert.deepEqual(errors,[],'sense errors JavaScript');
    console.log('OK: catàleg de 1r a 4t, regressions de 1r/2n, accés a 3r/4t a mòbil i escriptori, lliurament de combinat B, retorn a pràctica i enllaços antics.');
  }finally{await browser.close();}
})().catch(error=>{console.error(error);process.exitCode=1;});
