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
    assert.equal(await page.locator('.exam-offer').count(),94,'catàleg complet: 68 individuals i 26 paquets');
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

    await page.setViewportSize({width:390,height:844});
    await page.goto(file('examens.html'));
    assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),'catàleg sense desbordament a mòbil');
    await page.screenshot({path:path.join(output,'cataleg-mobil.png'),fullPage:true});
    assert.deepEqual(errors,[],'sense errors JavaScript');
    console.log('OK: catàleg 61+26, filtres, examen individual 1r/2n, paquet combinat, 390 px, cap error JS.');
  }finally{await browser.close();}
})().catch(error=>{console.error(error);process.exitCode=1;});
