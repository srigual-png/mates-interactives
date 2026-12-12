const assert = require('node:assert/strict');
const path = require('node:path');
const {pathToFileURL} = require('node:url');
const {playwright, launchOptions} = require('./genera-examens-cerca.cjs');

const catalogueUrl = pathToFileURL(path.resolve(__dirname, '../examens.html'));

function expectedOffers(catalogue) {
  function offer(item, kind, query) {
    const url = new URL(item.page, catalogueUrl);
    url.search = new URLSearchParams(query);
    if(item.scope==='B')url.searchParams.set('opcio','B');
    url.searchParams.sort();
    return {kind, item, url: url.href};
  }
  return [
    ...catalogue.individuals.map(item => offer(item, 'individual', {
      examen: 'tema', [item.course === '1eso' ? 'tema' : 'topic']: item.id, nivell: item.level
    })),
    ...catalogue.packages.map(item => offer(item, 'paquet', {examen: 'paquet', paquet: item.code})),
    ...(catalogue.modes || []).map(item => offer(item, 'mode', {examen: item.exam}))
  ];
}

async function checkLink(page, offer) {
  const {kind, item, url} = offer;
  await page.goto(url);
  if (kind === 'mode') {
    assert.equal(await page.locator('#miExamOverlay').getAttribute('aria-hidden', {timeout: 3000}),
      'false', 'no s’ha obert el selector del Mode Examen');
    await page.locator('#miExamStartBtn').click({timeout: 3000});
    const count = await page.evaluate(() => (typeof ST !== 'undefined' ? ST : state).examQs.length);
    assert.equal(count, 20, 'el Mode Examen no ha generat 20 preguntes');
    return;
  }
  const result = await page.evaluate(() => {
    const session = window.miTopicExam?.getSession();
    const screen = document.querySelector('#miTopicExam.active');
    if (!session || !screen) {
      return {error: document.querySelector('#miTopicExamBody')?.textContent?.trim() || 'no s’ha obert cap examen'};
    }
    if (session.catalogOffer !== true) return {catalogOffer: false};
    const prompts = Array.from(screen.querySelectorAll('fieldset > :nth-child(2)'), el =>
      el.innerHTML.replace(/\s+/g, ' ').trim());
    return {
      catalogOffer: true,
      isPackage: session.isPackage === true,
      code: session.offer?.code,
      topic: session.topic.id,
      level: session.level,
      counts: Object.fromEntries([...new Set(session.questions.map(q=>q.topicId))].map(id=>[id,session.questions.filter(q=>q.topicId===id).length])),
      optionsOK: session.questions.every(q=>q.options.filter(o=>String(o)===String(q.correct)).length===1 && q.solution?.length),
      levels: session.questions.map(q =>
        window.miTopicExam.getDifficulty(session.topics.find(t => t.id === q.topicId) || session.topic, q)),
      topics: [...new Set(session.questions.map(q => q.topicId))].sort(),
      prompts
    };
  });

  assert(!result.error, result.error);
  assert(result.catalogOffer, 'l’enllaç no ha obert una prova del catàleg (pot ser un examen mixt)');
  assert.equal(result.isPackage, kind === 'paquet', 'tipus de prova incorrecte');
  if (kind === 'individual') assert.equal(result.topic, item.id, 'tema incorrecte');
  else assert.equal(result.code, item.code, 'paquet incorrecte');
  assert.equal(result.level, item.level, 'nivell de la sessió incorrecte');
  assert.equal(result.levels.length, 12, 'la prova no ha generat 12 preguntes');
  assert(result.optionsOK,'resposta correcta absent o duplicada, o falta la solució');
  assert(result.levels.every(level => item.level ? level === item.level : [1,2,3].includes(level)),
    'nivell de les preguntes incorrecte: ' + result.levels.map(level => 'N' + level).join(', '));
  if(kind==='paquet'&&item.name)assert(Math.max(...Object.values(result.counts))-Math.min(...Object.values(result.counts))<=1,'repartiment de temes desequilibrat');
  assert.deepEqual(result.topics, kind === 'paquet' ? item.topics.map(topic => topic.id).sort() : [item.id],
    'la prova no cobreix exactament els temes anunciats');
  assert.equal(result.prompts.length, 12, 'la pàgina no mostra 12 enunciats');
  assert(result.prompts.every(Boolean) && new Set(result.prompts).size === 12,
    'hi ha enunciats buits o repetits');
}

async function main() {
  const browser = await playwright().chromium.launch(launchOptions());
  try {
    const context = await browser.newContext();
    // Prova local: sense analítica ni altres peticions externes.
    await context.route(/^https?:/, route => route.abort());
    // Una mostra reproduïble per oferta, sense canviar l’atzar de la web real.
    await context.addInitScript(() => {
      let seed = 2166136261;
      for (const char of location.pathname.split('/').slice(-2).join('/') + location.search) {
        seed = Math.imul(seed ^ char.charCodeAt(0), 16777619) >>> 0;
      }
      Math.random = () => {
        seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
        return seed / 4294967296;
      };
    });

    const page = await context.newPage();
    await page.goto(catalogueUrl.href);
    const {catalogue, links} = await page.evaluate(() => ({
      catalogue: window.MI_EXAM_CATALOG,
      links: Array.from(document.querySelectorAll('#examCatalogResults article'), card => {
        const href = card.querySelector('a').href;
        const normalized = new URL(href);
        normalized.searchParams.sort();
        return {href, key: normalized.href, badge: card.querySelector('.exam-offer__badge').textContent};
      })
    }));
    assert(catalogue, 'no s’ha carregat el catàleg');
    const expected = expectedOffers(catalogue);
    const declared = new Map(expected.map(offer => [offer.url, offer]));
    assert(expected.length && declared.size === expected.length, 'catàleg buit o amb ofertes duplicades');
    assert.equal(links.length, expected.length, 'el nombre d’enllaços visibles no coincideix amb les ofertes');
    const offers = links.map(link => {
      const offer = declared.get(link.key);
      assert(offer, 'enllaç inesperat o duplicat: ' + link.href);
      declared.delete(link.key);
      if (offer.kind !== 'mode' && offer.item.level !== 0) {
        assert.equal(link.badge.match(/(?:^|\s)N(\d+)(?:\s|$)/)?.[1], String(offer.item.level),
          'l’etiqueta visible no coincideix amb el nivell declarat: ' + link.href);
      }
      if (offer.item.level === 0) assert.match(link.badge,/Nivells mixtos/);
      return {...offer, url: link.href};
    });
    const base=offers.length;
    const url4=new URL(catalogueUrl);url4.search='?curs=4eso&opcio=A';
    await page.goto(url4.href);
    const readLinks=()=>page.locator('#examCatalogResults article a').evaluateAll(as=>as.map(a=>a.href));
    const inA=await readLinks();
    assert.equal(inA.length,offers.filter(x=>x.item.course==='4eso'&&x.item.scope!=='B').length);
    assert(inA.every(x=>new URL(x).searchParams.get('opcio')==='A'));
    await page.locator('#examOption').selectOption('B');
    const inB=await readLinks();
    assert.equal(inB.length,offers.filter(x=>x.item.course==='4eso').length);
    assert(inB.every(x=>new URL(x).searchParams.get('opcio')==='B'));
    for (const [option,subset] of [['A',inA],['B',inB]]) {
      const byRoute=new Map(offers.slice(0,base).filter(x=>x.item.course==='4eso').map(x=>{
        const url=new URL(x.url);url.searchParams.delete('opcio');url.searchParams.sort();return [url.href,x];
      }));
      for(const href of subset){
        const url=new URL(href);url.searchParams.delete('opcio');url.searchParams.sort();
        const match=byRoute.get(url.href); assert(match,'oferta d’itinerari desconeguda');
        if(option==='B'&&match.item.scope==='B')continue; // Ja duu opcio=B a l’enllaç base.
        offers.push({...match,url:href});
      }
    }
    const aOnly=new URL(offers.find(x=>x.item.scope==='B'&&x.kind==='individual').url);
    aOnly.searchParams.set('opcio','A');await page.goto(aOnly.href);
    assert.match(await page.locator('#miTopicExam h2').innerText(),/no està disponible/i);
    await page.close();

    const errors = [];
    let next = 0;
    async function worker() {
      const tab = await context.newPage();
      const pageErrors = [];
      tab.on('pageerror', error => pageErrors.push(error.message));
      try {
        for (let i; (i = next++) < offers.length;) {
          const offer = offers[i];
          pageErrors.length = 0;
          try {
            await checkLink(tab, offer);
            assert.deepEqual(pageErrors, [], 'errors de JavaScript');
          } catch (error) {
            errors.push({index: i, message: new URL(offer.url).pathname.split('/').slice(-2).join('/') +
              new URL(offer.url).search + ': ' + error.message});
          }
        }
      } finally {
        await tab.close();
      }
    }
    await Promise.all(Array.from({length: 3}, worker));
    if (errors.length) {
      errors.sort((a, b) => a.index - b.index).forEach(failure => console.error(failure.message));
      throw new Error(`${errors.length} de ${offers.length} ofertes fallen. No es pot publicar.`);
    }
    console.log(`Ofertes verificades: ${catalogue.individuals.length} individuals, ${catalogue.packages.length} paquets, ${(catalogue.modes || []).length} del Mode Examen.`);
  } finally {
    await browser.close();
  }
}

main().catch(error => { console.error(error); process.exitCode = 1; });
