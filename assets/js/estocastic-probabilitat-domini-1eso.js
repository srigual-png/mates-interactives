/* Deu famílies validades: tres casos acreditables per família. */
(function(root){
  'use strict';
  const key='mi.1eso.estocastic.probabilitat.domini.v1';
  const rnd=(a,b)=>a+Math.floor(Math.random()*(b-a+1));
  function mix(values){
    const out=values.slice();
    for(let i=out.length-1;i>0;i--){const j=rnd(0,i);[out[i],out[j]]=[out[j],out[i]];}
    return out;
  }
  const clean=s=>String(s).trim().toLowerCase().normalize('NFD').replace(/\p{Diacritic}/gu,'').replace(/[.!?]+$/,'').replace(/\s+/g,' ');
  const gcd=(a,b)=>b?gcd(b,a%b):Math.abs(a);
  function fraction(n,d){
    const g=gcd(n,d),a=n/g,b=d/g;
    return b===1?String(a):a+'/'+b;
  }
  function number(s,allowPercent=true){
    s=clean(s).replace(',', '.').replace('÷','/').trim();
    if(allowPercent){
      const p=s.match(/^([+-]?\d+(?:\.\d+)?)\s*(?:%|per cent)$/);
      if(p)return Number(p[1])/100;
    }else s=s.replace(/\s+(?:boles|persones|sectors|resultats|casos|cartes|fitxes)$/, '');
    const f=s.match(/^([+-]?\d+)\s*\/\s*(\d+)$/);
    if(f&&Number(f[2]))return Number(f[1])/Number(f[2]);
    return /^[+-]?(?:\d+(?:\.\d+)?|\.\d+)$/.test(s)?Number(s):NaN;
  }
  const eq=(x,y)=>Math.abs(x-y)<1e-10;
  const setTokens=s=>clean(s).replace(/^\s*[{[(]\s*|\s*[}\])]\s*$/g,'').split(/\s*(?:,|;|\bi\b)\s*/).filter(Boolean).map(x=>({blava:'blau',verda:'verd',groga:'groc',parella:'parell',senara:'senar'})[x]||x);
  function item(question,result,distractors,guide,solution,theoryAnchor,check,coverageHint,facts){
    const options=[...new Set(distractors)].filter(x=>!check(x));
    if(options.length<3)throw new Error('Falten distractors de probabilitat');
    return {topicId:'probabilitat',question,correct:result,options:mix([result,...options.slice(0,3)]),guide:[guide],solution:[solution],theoryAnchor,
      masteryOpenCheck:check,coverageHint,facts};
  }
  function text(q,r,w,h,s,anchor,aliases=[]){
    const correct=new Set([r,...aliases].map(clean));
    return item(q,r,w,h,s,anchor,x=>correct.has(clean(x)),'Escriu només el resultat que es demana.',{oracle:'text',answer:r});
  }
  function set(q,values,wrong,h,s){
    const expected=values.map(clean),format=a=>a.join('; ');
    return item(q,format(values),wrong.map(format),h,s,'espai',
      x=>{const a=setTokens(x);return a.length===expected.length&&new Set(a).size===expected.length&&a.every(k=>expected.includes(k));},
      'Separa els resultats amb «i» o punt i coma.',{oracle:'set',values});
  }
  function ratio(q,n,d,h,s,anchor,wrong=[],facts={}){
    const choices=[...wrong,[n+1,d],[n-1,d],[d-n,d],[n,d+1],[0,1],[1,1],[1,2],[1,3],[2,3],[1,4],[3,4]]
      .filter(([a,b])=>b>0&&a>=0&&a<=b).map(([a,b])=>fraction(a,b));
    return item(q,fraction(n,d),choices,h,s,anchor,x=>eq(number(x),n/d),
      'Pots escriure una fracció, un decimal o un percentatge equivalent.',{oracle:'ratio',n,d,...facts});
  }
  function quantity(q,n,d,total,h,s,wrong=[]){
    const answer=n*total/d;
    if(!Number.isInteger(answer))throw new Error('El recompte no és enter');
    return item(q,String(answer),[...wrong,answer+1,answer-1,total-answer,answer+2].filter(x=>Number.isInteger(x)&&x>=0).map(String),
      h,s,'laplace',x=>number(x,false)===answer,'Escriu el nombre de casos favorables.',{oracle:'quantity',n,d,total});
  }
  const task=(family,level,rows)=>({id:family,family,level,cases:rows.map(([id,make])=>({id,make}))});
  const classes=['Segur','Impossible','Tan probable que passi com que no passi','Més probable que passi que no pas que no passi'];
  const classify=(q,index,h,s)=>text(q,classes[index],classes.filter((_,i)=>i!==index),h,s,'qualitativa',
    index===2?['igual de probable','igual de probable que passi com que no','equiprobable','50%']:index===0?['es segur']:index===1?['es impossible']:[]);
  const kind=(q,value,h,s)=>text(q,value,[value==='Aleatori'?'Determinista':'Aleatori','No es pot saber ni amb el context','És segur i impossible alhora'],h,s,'atzar',
    value==='Aleatori'?['aleatoria','es aleatori']:['es determinista']);
  const compare=(q,answer,h,s)=>text(q,answer,['A','B','Igual','No es pot determinar'].filter(v=>v!==answer),h,s,'comparar',
    answer==='Igual'?['igual de probables','mateixa probabilitat']:['esdeveniment '+answer,'opcio '+answer]);
  const tasks=[
    task('classificar-fenomen-aleatori',1,[
      ['resultat-dun-llancament',()=>kind('Abans de llançar un dau equilibrat, podem saber quina cara sortirà? Classifica l’experiment.','Aleatori',
        'Pensa si pots predir una cara concreta.','Coneixem les cares possibles, però no quina sortirà.')],
      ['operacio-determinada',()=>kind('Una calculadora correcta ha de donar el resultat de 12 × 3. Classifica aquest procés.','Determinista',
        'Si repeteixes la mateixa operació, el resultat no canvia.','El producte està determinat: sempre és 36.')],
      ['extreure-una-categoria-unica',()=>kind('Es treu una bola d’una bossa que només conté boles blaves. El resultat que ens interessa és el color. Classifica aquest resultat.','Determinista',
        'No pregunta quina bola concreta es treu, sinó de quin color és.','El color sempre és blau, encara que la bola individual pugui variar.')]
    ]),
    task('determinar-espai-mostral',1,[
      ['dues-cares-moneda',()=>set('Quin és l’espai mostral d’una moneda si només admetem que caigui plana?', ['Cara','Creu'],
        [['Cara'],['Creu'],['Cara','Creu','Vora']],'Suposem que la moneda cau plana.','Els únics resultats del model són cara i creu.')],
      ['resultat-agrupat-per-paritat',()=>set('Llança un dau de sis cares i anota només si la cara és parella o senar. Quins són els resultats possibles que pots anotar?', ['Parell','Senar'],
        [['Parell'],['Senar'],['1','2','3','4','5','6']],'No s’anota el número, només la paritat.','Cada cara es classifica com a parella o senar; són els dos resultats que es poden anotar.')],
      ['colors-amb-repeticions',()=>set('Una bossa conté tres boles blaves, dues de verdes i una de groga. Si només anotes el color de la bola, quin és l’espai mostral?',
        ['Blau','Verd','Groc'],[['Blau','Verd'],['Blau','Verd','Groc','Vermell'],['1','2','3']],
        'En un conjunt, cada color possible hi apareix una sola vegada.','Els colors possibles són blau, verd i groc, encara que no tinguin el mateix recompte.')]
    ]),
    task('classificar-probabilitat-qualitativa',1,[
      ['cas-segur',()=>classify('En un dau de sis cares numerades de l’1 al 6, «treure menys de 7» és un esdeveniment…',0,'Comprova si hi ha alguna cara que no ho compleixi.','Totes sis cares compleixen la condició.')],
      ['cas-impossible',()=>classify('D’una bossa amb boles blaves i verdes, «treure’n una de vermella» és un esdeveniment…',1,'Revisa els colors disponibles.','No hi ha cap bola vermella.')],
      ['probabilitat-meitat',()=>classify('Una ruleta equilibrada té vuit sectors iguals: quatre amb una estrella i quatre sense. Com classificaries «treure una estrella»?',2,'Compara sectors amb estrella i sectors sense estrella.','Hi ha quatre resultats favorables i quatre de contraris; és tan probable com el seu complement.')]
    ]),
    task('regla-laplace-equiprobable',1,[
      ['enumerar-cares-per-llindar',()=>{
        const x=rnd(2,4),n=6-x;return ratio('Quina probabilitat hi ha de treure un nombre estrictament més gran que <b>'+x+'</b> en un dau equilibrat de sis cares?',n,6,
          'Compta les cares favorables, sense incloure el llindar.','Les cares favorables són '+Array.from({length:n},(_,i)=>i+x+1).join(', ')+': '+n+' de 6.','laplace',[],{faces:6,threshold:x});}],
      ['recompte-de-boles',()=>{
        const a=rnd(2,5),b=rnd(3,6),c=rnd(1,3),total=a+b+c;return ratio('En una urna hi ha '+a+' boles verdes, '+b+' blaves i '+c+' grogues. Si en treus una a l’atzar, quina probabilitat hi ha que sigui blava?',b,total,
          'Cada bola és un cas equiprobable; suma tots els colors.','Hi ha '+b+' boles blaves entre '+total+' boles.','contextos',[[a,total],[b,a+b]],{colors:[a,b,c],selected:1});}],
      ['sumar-sectors-favorables',()=>ratio('Una ruleta equilibrada té sis sectors iguals: A, A, B, C, C i D. Quina probabilitat hi ha de treure A o C?',4,6,
        'Compta els sectors amb qualsevol de les dues lletres.','Dos sectors A més dos sectors C donen quatre casos favorables dels sis.','contextos',[[2,6],[1,3]],{wheel:['A','A','B','C','C','D']})]
    ]),
    task('calcular-esdeveniment-complementari',1,[
      ['excloure-un-color',()=>{
        const a=rnd(2,5),b=rnd(3,5),c=2,total=a+b+c;return ratio('Una bossa conté '+a+' boles vermelles, '+b+' blaves i '+c+' verdes. Quina probabilitat hi ha que la bola <b>no</b> sigui vermella?',b+c,total,
          '«No vermella» agrupa tots els altres colors.','Les boles que no són vermelles són '+b+' + '+c+' de '+total+'.','laplace',[[a,total],[b,total]],{complement:[a,total]});}],
      ['restar-una-probabilitat',()=>{
        const n=rnd(2,4),d=7;return ratio('La probabilitat de pluja és '+n+'/'+d+'. En el mateix període, quina és la probabilitat que no plogui?',d-n,d,
          'Les dues probabilitats han de sumar 1.','P(no pluja) = 1 − '+n+'/'+d+' = '+(d-n)+'/'+d+'.','laplace',[[n,d]],{complement:[n,d]});}],
      ['complement-dun-fet-segur',()=>ratio('La probabilitat que surti una cara d’un dau amb un nombre de l’1 al 6 és 1. Quina és la probabilitat del fet contrari?',0,1,
        'Si el fet és segur, pensa què passa amb el seu contrari.','El seu contrari és impossible: 1 − 1 = 0.','laplace',[],{complement:[1,1]})]
    ]),
    task('comparar-probabilitats-esdeveniments',2,[
      ['comparar-condicions-amb-dau',()=>compare('Dau equilibrat de sis cares. A: treure més de 2. B: treure un múltiple de 3. Quina opció és més probable: A, B o són iguals?','A',
        'Enumera les cares favorables a cada opció.','A té quatre cares favorables (3, 4, 5 i 6); B en té dues (3 i 6).')],
      ['equiprobabilitat-amb-grups-distints',()=>compare('Una ruleta de vuit sectors iguals té lletres A, A, B, C, C, D, D, D. L’esdeveniment A és «obtenir A o C»; l’esdeveniment B és «obtenir B o D». Quin és més probable?','Igual',
        'Suma les freqüències dels dos grups de lletres.','A té quatre sectors favorables i B també, sobre el mateix total de vuit.')],
      ['comparar-amb-un-complement',()=>compare('En una bossa hi ha tres boles blaves, dues de verdes i quatre de grogues. A: treure blau. B: no treure blau. Quina opció és més probable: A, B o són iguals?','B',
        'No treure blau inclou verd i groc.','A té tres casos favorables i B en té sis, dels mateixos nou.')]
    ]),
    task('calcular-freq-relativa-experimental',2,[
      ['comptar-en-una-sequencia',()=>ratio('S’han observat les tirades: 2, 4, 4, 3, 1, 4, 2 i 5. Quina freqüència relativa experimental té el 4?',3,8,
        'Compta primer les aparicions del 4 i després totes les tirades.','El 4 surt tres vegades en vuit proves, per tant 3/8.','experimental',[],{observations:[2,4,4,3,1,4,2,5],target:4})],
      ['reconstruir-el-total-observat',()=>{
        const a=rnd(6,9),b=rnd(8,12),c=rnd(3,5),total=a+b+c;return ratio('S’han observat '+a+' resultats A, '+b+' resultats B i '+c+' resultats C. Quina freqüència relativa experimental correspon a B?',b,total,
          'El total s’obté sumant els tres recomptes.','Hi ha '+b+' observacions B en '+total+' proves.','experimental',[],{colors:[a,b,c],selected:1});}],
      ['combinar-series-de-mida-diferent',()=>ratio('Una moneda ha donat 5 cares en 10 proves i 18 cares en 30 proves més. Quina freqüència relativa de cara han donat les dues sèries juntes?',23,40,
        'Suma cares i totals per separat abans de dividir.','Hi ha 23 cares en 40 proves. No fem la mitjana de les proporcions de dues sèries de mida diferent.','experimental',[[11,20]],{series:[[5,10],[18,30]]})]
    ]),
    task('distingir-probabilitat-teorica-experimental',2,[
      ['calcular-la-teorica-amb-dades-al-davant',()=>ratio('En 30 tirades d’un dau equilibrat, el sis ha sortit 8 vegades. Quina és la probabilitat <b>teòrica</b> de treure sis?',1,6,
        'No es demana la freqüència de les trenta tirades.','El model té sis cares equiprobables. Només una és sis.','experimental',[[8,30],[1,30]],{faces:6,threshold:5})],
      ['calcular-lobservada-amb-model-al-davant',()=>ratio('La probabilitat teòrica de cara d’una moneda equilibrada és 1/2. En 40 tirades en surten 19. Quina és la freqüència <b>experimental</b> de cara?',19,40,
        'La freqüència experimental surt de les observacions.','Es divideixen les 19 cares observades per les 40 tirades.','experimental',[[1,2],[21,40]])],
      ['justificar-per-que-no-son-iguals',()=>text('En un dau equilibrat, P(6) = 1/6. En 20 proves, han sortit 5 sisos. Per què 5/20 i 1/6 poden ser diferents?',
        'La freqüència observada pot variar entre mostres',['Un dels dos valors ha de sumar 1 amb l’altre','La teoria obliga a obtenir exactament un sis cada sis tirades','El nombre de cares del dau ha canviat'],
        'El model i els resultats d’una sèrie de proves són coses diferents.','L’atzar fa variar les freqüències de les mostres; la probabilitat del model continua sent 1/6.','experimental',
        ['la frequencia experimental pot variar','la frequencia observada pot variar','per atzar','degut a l atzar'])]
    ]),
    task('interpretar-estabilitzacio-freq-relativa',2,[
      ['identificar-tendencia-sense-garantia',()=>text('Què acostuma a passar amb la freqüència relativa de cara quan fem moltes tirades d’una moneda equilibrada?',
        'Tendeix a acostar-se a 1/2, sense haver-hi de coincidir exactament',['Ha de ser exactament 1/2 a partir de la desena tirada','S’allunya necessàriament de 1/2','Augmenta sempre a cada nova tirada'],
        'Una tendència no implica exactitud ni una millora a cada pas.','Amb moltes repeticions, acostuma a acostar-se al valor teòric d’1/2.','experimental',
        ['tendeix a 1/2','s acosta a 1/2','s’acosta a 1/2','tendeix a acostar-se a 1/2'])],
      ['interpretar-una-serie-que-sapropa',()=>text('La probabilitat teòrica és 50%. En els primers 10 intents la freqüència observada era 70%; en els primers 100, 54%. Quina conclusió és correcta?',
        'En aquesta sèrie, la freqüència s’ha acostat al 50%',['El valor teòric ara és 54%','El següent intent ha de corregir la diferència','Amb 100 intents totes les freqüències són exactes'],
        'Compara la distància de 70% i 54% respecte de 50%.','La diferència passa de 20 a 4 punts percentuals en aquesta sèrie.','experimental',
        ['la frequencia s’ha acostat al 50%','s’ha acostat al 50%','s ha acostat al 50%'])],
      ['distingir-tendencia-de-monotonia',()=>text('P(cara)=50%. La freqüència observada era 51% en 100 tirades i ara és 52% en 200 tirades. Això contradiu la tendència a estabilitzar-se?',
        'No, es pot allunyar en un tram concret',['Sí, hauria d’apropar-se en cada tram','Sí, ja no és una moneda equilibrada per força','Sí, la teoria exigeix exactitud a partir de 100 tirades'],
        'Compara tendència general i resultat en un tram finit.','Més repeticions no garanteixen que cada nou valor observat sigui més proper que l’anterior.','experimental',['no','no la frequencia pot fluctuar'])]
    ]),
    task('reconstruir-casos-favorables',2,[
      ['invertir-fraccio-en-una-ruleta',()=>{
        const d=9,p=rnd(2,4),k=rnd(2,4),total=d*k;return quantity('Una ruleta té '+total+' sectors iguals. Si P(estrella) = '+p+'/'+d+', quants sectors tenen estrella?',p,d,total,
          'Multiplica el total per la probabilitat indicada.','Hi ha '+total+' × '+p+'/'+d+' = '+(p*k)+' sectors amb estrella.',[p,d]);}],
      ['invertir-percentatge-en-bossa',()=>{
        const m=rnd(2,5),total=20*m,p=25;return quantity('En una bossa de '+total+' fitxes, la probabilitat d’agafar-ne una de triangular és del '+p+'%. Quantes fitxes són triangulars?',1,4,total,
          'El 25% equival a un quart.','Un quart de '+total+' és '+(5*m)+'.',[total/5,20]);}],
      ['invertir-decimal-en-cartes',()=>{
        const m=rnd(2,4),total=10*m;return quantity('Entre '+total+' cartes, totes igualment probables, P(triar una carta amb un cercle) = 0,3. Quantes cartes tenen un cercle?',3,10,total,
          'Calcula tres dècimes del total.','Multiplica '+total+' per 0,3: '+(3*m)+' cartes amb cercle.',[m,total/2]);}]
    ])
  ];
  root.MIEstocMasteryProbabilitat=Object.freeze({key,tasks,
    create:()=>root.MIPracticeMastery.create(tasks,{key}),
    restart:()=>{root.MIPracticeMastery.clear(key);return root.MIPracticeMastery.create(tasks,{key});}
  });
})(window);
