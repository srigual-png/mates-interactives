/* Translacions de 3r: 7 famílies / 21 casos. */
(function(root){
  'use strict';
  const id='translacions',key='mi.3eso.espacial.translacions.domini.v1';
  const r=(a,b)=>a+Math.floor(Math.random()*(b-a+1));
  const nz=()=>[r(-5,-1),r(1,5)][r(0,1)];
  const p=(a,b)=>'('+a+'; '+b+')';
  const norm=s=>String(s).trim().toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[−–]/g,'-').replace(/\s+/g,'');
  const mix=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=r(0,i);[a[i],a[j]]=[a[j],a[i]];}return a;};
  function pair(question,x,y,others,guide,solution){
    const c=p(x,y);
    const coverageOpenCheck=raw=>{
      const v=norm(raw);if(v.startsWith('(')!==v.endsWith(')'))return false;
      const m=/^([+-]?\d+)[,;]([+-]?\d+)$/.exec(v.replace(/^\(|\)$/g,''));
      return Boolean(m)&&Number(m[1])===x&&Number(m[2])===y;
    };
    const pool=[...new Set([...others,[x+1,y],[x,y+1],[x-1,y],[x,y-1]].map(([a,b])=>p(a,b)))].filter(s=>!coverageOpenCheck(s));
    if(pool.length<3||!coverageOpenCheck(c))throw Error(question);
    return {question,correct:c,options:mix([c,...pool.slice(0,3)]),guide:[guide],solution:[solution],openHint:'Escriu les dues components amb «;», com ara (2; −1).',coverageOpenCheck};
  }
  function letter(question,correct,guide,solution){
    return {question,correct,options:mix(['A','B','C','D']),guide:[guide],solution:[solution],openHint:'Escriu A, B, C o D.',coverageOpenCheck:x=>norm(x)===norm(correct)};
  }
  const task=(name,level,anchor,rows)=>({id:name,family:name,level,cases:rows.map(([variant,type,make])=>({id:variant,make:()=>({...make(),type,topicId:id,course:'3r',familyAnchor:anchor,allowOpen:true})}))});
  const tasks=[
    task('llegir-vector',1,'idea-clau',[
      ['dreta-i-avall',8,()=>{const a=r(2,7),b=r(3,8);return pair(`Una figura es desplaça ${a} unitats a la dreta i ${b} avall. Quin vector descriu el moviment?`,a,-b,[[-a,-b],[a,b],[b,-a]],'La primera component és el desplaçament horitzontal i la segona el vertical.',`Dreta és positiu en x i avall és negatiu en y: ${p(a,-b)}.`);}],
      ['component-nulla',8,()=>{const a=r(2,7);return pair(`Una figura puja ${a} unitats sense moure’s horitzontalment. Quin vector descriu el moviment?`,0,a,[[a,0],[0,-a],[a,a]],'Si no canvies x, la primera component és zero.',`El vector és ${p(0,a)}.`);}],
      ['llegir-regla',4,()=>{const a=r(2,7),b=r(2,8);return pair(`Una regla envia (x; y) a (x − ${a}; y + ${b}). Quin és el seu vector de translació?`,-a,b,[[a,b],[-a,-b],[b,-a]],'El vector conté el canvi que s’afegeix a cada coordenada.',`En x se suma −${a} i en y se suma ${b}.`);}]
    ]),
    task('trobar-imatge',1,'exemple',
      [
       ['punt-i-vector',2,()=>{const x=nz(),y=nz(),a=nz(),b=nz();return pair(`Trasllada el punt P${p(x,y)} amb el vector v = ${p(a,b)}. On queda P′?`,x+a,y+b,[[x-a,y-b],[x+b,y+a],[x+a,y-b]],'Suma la component del vector a la coordenada corresponent.',`P′ = ${p(x+a,y+b)}.`);}],
       ['travessar-eix',6,()=>{const x=-r(1,4),y=r(2,6),a=2-x;return pair(`Un vèrtex té coordenades ${p(x,y)}. Trasllada'l amb v = ${p(a,0)}. Quines són les noves coordenades?`,x+a,y,[[x-a,y],[x,y+a],[x+a,-y]],'Només canvia l’abscissa; el vèrtex pot travessar l’eix vertical.',`P′ = ${p(x+a,y)}.`);}],
       ['imatge-amb-regla',4,()=>{const x=nz(),y=nz(),a=r(2,6),b=r(2,6);return pair(`La regla és (x; y) → (x − ${a}; y − ${b}). Quina és la imatge de ${p(x,y)}?`,x-a,y-b,[[x+a,y+b],[x-b,y-a],[x-a,y+b]],'Resta cadascun dels desplaçaments a la coordenada indicada.',`La imatge és ${p(x-a,y-b)}.`);}]
      ]),
    task('invariants',1,'regles',[
      ['longitud',9,()=>letter('Després de traslladar un triangle, què té necessàriament la mateixa longitud? A: la distància d’un vèrtex a l’origen; B: la distància entre dos dels seus vèrtexs; C: l’abscissa d’un vèrtex; D: la distància d’un vèrtex a l’eix horitzontal.','B','Una translació és un moviment rígid de tota la figura.','Les distàncies internes de la figura es conserven.')],
      ['orientacio',9,()=>letter('Els vèrtexs d’un triangle ABC es recorren en sentit antihorari. Després d’una translació, com es recorren A′B′C′ en aquest ordre? A: sempre horari; B: no sempre hi ha triangle; C: antihorari; D: el sentit depèn de la longitud del vector.','C','La translació no gira ni reflecteix la figura.','L’orientació es manté.')],
      ['pendents',9,()=>letter('Un costat d’una figura és horitzontal. Quina orientació té el costat corresponent després d’una translació qualsevol? A: horitzontal; B: vertical; C: diagonal; D: depèn del signe de v.','A','Traslladar no canvia el pendent ni l’angle del segment.','L’orientació del costat continua sent horitzontal.')]
    ]),
    task('deduir-vector-a-partir-de-punts',2,'regles',[
      ['diferencies-signades',1,()=>{const x=nz(),y=nz(),a=nz(),b=nz();return pair(`A${p(x,y)} passa a A′${p(x+a,y+b)} per una translació. Quin n’és el vector?`,a,b,[[-a,-b],[b,a],[2*x+a,2*y+b]],'Resta coordenades: imatge menys origen.',`El desplaçament és ${p(a,b)}.`);}],
      ['aprofitant-parelles',1,()=>{const x=nz(),y=nz(),a=nz(),b=nz(),c=r(2,6);return pair(`A${p(x,y)} passa a A′${p(x+a,y+b)} i B${p(x+c,y)} a B′${p(x+a+c,y+b)}. Quin és el vector comú?`,a,b,[[a+c,b],[-a,-b],[a-c,b]],'El vector és el mateix per a tots els punts; usa una parella homòloga.',`Tant A′ − A com B′ − B donen ${p(a,b)}.`);}],
      ['deduir-component-mancant',4,()=>{const x=nz(),y=nz(),a=nz(),b=nz();return pair(`La regla és (x; y) → (x + a; y + b) i porta el punt ${p(x,y)} a ${p(x+a,y+b)}. Quin parell (a; b) satisfà la regla?`,a,b,[[x+a,y+b],[x-a,y-b],[a,-b]],'Aïlla a i b restant a la imatge les coordenades originals.',`Per tant (a; b) = ${p(a,b)}.`);}]
    ]),
    task('desfer-translacio',2,'regles',[
      ['vector-invers',5,()=>{const a=nz(),b=nz();return pair(`Quin és el vector que desfà la translació v = ${p(a,b)}?`,-a,-b,[[a,b],[a,-b],[-a,b]],'El moviment invers compensa cadascuna de les dues components.',`El vector invers és ${p(-a,-b)}.`);}],
      ['recuperar-preimatge',3,()=>{const x=nz(),y=nz(),a=nz(),b=nz();return pair(`Un punt es trasllada amb ${p(a,b)} i queda a ${p(x,y)}. Quines coordenades tenia abans?`,x-a,y-b,[[x+a,y+b],[x-a,y+b],[x+a,y-b]],'Resta el vector a les coordenades d’arribada.',`La preimatge és ${p(x-a,y-b)}.`);}],
      ['retorn-des-de-dues-etapes',7,()=>{const a=r(2,5),b=r(2,5),c=r(2,5),d=r(2,5);return pair(`Apliquem primer ${p(a,b)} i després ${p(-c,d)}. Quin vector únic fa tornar al punt de partida?`,c-a,-b-d,[[a-c,b+d],[-a,-b],[c,-d]],'Troba el desplaçament efectiu i fes-ne l’oposat.',`El total és ${p(a-c,b+d)}, així que per desfer-lo cal ${p(c-a,-b-d)}.`);}]
    ]),
    task('compondre-translacions',2,'regles',[
      ['vector-repetit',7,()=>{const a=nz(),b=nz(),n=r(2,4);return pair(`Quin vector equival a aplicar ${n} cops la translació ${p(a,b)}?`,n*a,n*b,[[a+n,b+n],[a,b],[n*a,b]],'Suma el mateix vector tantes vegades com calgui.',`El vector equivalent és ${p(n*a,n*b)}.`);}],
      ['dues-imatges',7,()=>{const x=nz(),y=nz(),a=r(2,5),b=r(2,5),c=r(2,5),d=r(2,5);return pair(`A P${p(x,y)} li apliquem ${p(a,-b)} i després ${p(c,d)}. Quin punt final resulta?`,x+a+c,y-b+d,[[x+a,y-b],[x+c,y+d],[x+a+c,y+b+d]],'Compta tots dos canvis, component per component.',`P final = ${p(x+a+c,y-b+d)}.`);}],
      ['trobar-segon-vector',7,()=>{const a=nz(),b=nz(),c=nz(),d=nz();return pair(`La suma de dues translacions equival al vector ${p(a+c,b+d)}. La primera és ${p(a,b)}. Quina és la segona?`,c,d,[[a+c,b+d],[-c,-d],[a-c,b-d]],'Resta el vector de la primera translació del vector total.',`La segona és ${p(c,d)}.`);}]
    ]),
    task('validar-mateix-moviment',2,'reconeixer',[
      ['vector-no-coincident',10,()=>letter('A(1; 0) passa a A′(3; 1) i B(0; 2) a B′(2; 4). És una mateixa translació? A: sí, perquè totes dues van a la dreta; B: sí, perquè x puja 2 als dos punts; C: no, perquè les components verticals són diferents; D: no, perquè l’abscissa inicial de B és zero.','C','Compara les dues components dels vectors.', 'A es mou (2; 1) i B es mou (2; 2).')],
      ['reconstruir-parella-coherent',10,()=>{const a=nz(),b=nz(),x=nz(),y=nz();return pair(`A(0; 0) passa a A′${p(a,b)}. On ha de passar B${p(x,y)} si tot és una mateixa translació?`,x+a,y+b,[[a,b],[x-a,y-b],[x+b,y+a]],'Tots els punts d’una translació han de compartir el mateix vector.',`Aplica ${p(a,b)} a B: B′ = ${p(x+a,y+b)}.`);}],
      ['detectar-reflexio',10,()=>letter('A(−2; 1) passa a A′(2; 1) i B(1; 1) passa a B′(−1; 1). Per què no és una translació? A: les ordenades són iguals; B: els punts no surten del pla; C: els vectors tenen mateix sentit; D: un punt va a la dreta i l’altre a l’esquerra.','D','Compara els sentits dels desplaçaments.', 'A es mou quatre unitats a la dreta i B dues a l’esquerra.')]
    ])
  ];
  root.MIEspacialMasteryTranslacions3ESO=Object.freeze({tasks,create:()=>root.MIPracticeMastery.create(tasks,{key}),restart(){root.MIPracticeMastery.clear(key);return this.create();}});
})(window);
