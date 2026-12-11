/* Transformacions i coordenades de 3r: 7 famílies / 21 casos. */
(function(root){
  'use strict';
  const id='transformacionsCoord',key='mi.3eso.espacial.transformacionsCoord.domini.v1';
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
    task('identificar-regla',1,'regles',[
      ['translacio-des-de-formula',3,()=>{const a=r(2,7),b=r(2,7);return pair(`La regla és (x; y) → (x + ${a}; y − ${b}). Quin vector té el moviment?`,a,-b,[[-a,b],[a,b],[b,-a]],'L’abscissa i l’ordenada més constants descriuen una translació.',`El vector és ${p(a,-b)}.`);}],
      ['simetria-des-de-formula',9,()=>letter('Quina transformació és (x; y) → (x; −y)? A: gir de 180°; B: reflexió en X; C: reflexió en Y; D: translació.','B','Prova (0; 1): queda a l’altre costat de X.', 'L’eix fix és X.')],
      ['gir-des-de-formula',9,()=>letter('Quina transformació de centre O és (x; y) → (−y; x)? A: gir de 90° antihoraris; B: gir de 90° horaris; C: reflectir en X; D: translació.','A','Aplica-la al punt (1; 0): queda (0; 1).','El semieix positiu X passa al semieix positiu Y.')]
    ]),
    task('aplicar-regles-a-punts',1,'exemple',[
      ['aplicar-gir',2,()=>{const x=nz(),y=nz();return pair(`Aplica (x; y) → (y; −x) a P${p(x,y)}.`,y,-x,[[-y,x],[x,-y],[-x,-y]],'Intercanvia les coordenades i posa l’oposat de l’abscissa com a nova ordenada.',`P′ = ${p(y,-x)}.`);}],
      ['aplicar-reflexio-desplacada',2,()=>{const x=nz(),y=nz(),a=r(2,7);return pair(`Aplica (x; y) → (${2*a} − x; y) a P${p(x,y)}.`,2*a-x,y,[[x-2*a,y],[-x,y],[2*a-x,-y]],'Substitueix x a la primera expressió i conserva y.',`P′ = ${p(2*a-x,y)}.`);}],
      ['aplicar-a-un-vertex-amb-coordenada-zero',7,()=>{const x=nz(),a=nz();return pair(`Un vèrtex C${p(x,0)} es transforma amb (x; y) → (x; y + ${a<0?'('+a+')':a}). On queda C′?`,x,a,[[x+a,0],[x,-a],[-x,a]],'La regla només canvia l’ordenada.',`C′ = ${p(x,a)}.`);}]
    ]),
    task('detectar-invariants',1,'idea-clau',[
      ['conservar-distancia',8,()=>letter('Quina regla conserva les distàncies de tots els punts? A: (x; y) → (2x; 2y); B: (x; y) → (0; y); C: (x; y) → (y; −x); D: (x; y) → (x; y/2).','C','Compara què fan aquestes regles a un segment unitari.', 'La regla C és un gir de 90° horari, una isometria.')],
      ['regla-amb-punt-fix',8,()=>letter('Quina regla deixa tots els punts de l’eix X fixos? A: (x; y) → (x+2; y); B: (x; y) → (x; −y); C: (x; y) → (−x; y); D: (x; y) → (−y; x).','B','Substitueix y = 0.', 'Amb y = 0 la regla B dona (x; 0) per a qualsevol x.')],
      ['identificar-regla-que-no-es-invertible',8,()=>letter('Quina regla no té transformació inversa al pla perquè envia punts diferents al mateix punt? A: (x; y) → (x+1; y); B: (x; y) → (y; x); C: (x; y) → (0; y); D: (x; y) → (−x; −y).','C','Busca una regla que elimini una coordenada.', 'Qualsevol parella de punts amb la mateixa y queda superposada a l’eix Y.')]
    ]),
    task('recuperar-preimatges',2,'estrategia',[
      ['desfer-translacio',4,()=>{const x=nz(),y=nz(),a=r(2,7),b=r(2,7);return pair(`La regla (x; y) → (x + ${a}; y − ${b}) dona P′${p(x,y)}. On era P?`,x-a,y+b,[[x+a,y-b],[x-a,y-b],[x+a,y+b]],'Desfés les operacions amb el signe oposat.',`P = ${p(x-a,y+b)}.`);}],
      ['desfer-gir',5,()=>{const x=nz(),y=nz();return pair(`La regla (x; y) → (−y; x) dona P′${p(x,y)}. Quin era P?`,y,-x,[[-y,x],[-x,-y],[y,x]],'El gir invers és de 90° horaris: (x′; y′) → (y′; −x′).',`P = ${p(y,-x)}.`);}],
      ['desfer-reflexio-desplacada',5,()=>{const x=nz(),y=nz(),a=r(2,7);return pair(`La regla (x; y) → (x; ${2*a} − y) dona P′${p(x,y)}. Quin era P?`,x,2*a-y,[[-x,2*a-y],[x,y-2*a],[x,-y]],'Una reflexió es desfà repetint la mateixa regla.',`P = ${p(x,2*a-y)}.`);}]
    ]),
    task('inferir-regla-amb-punts-clau',2,'estrategia',[
      ['detectar-amb-dos-punts',1,()=>letter('Amb una mateixa regla, (1; 0) passa a (0; 1) i (0; 1) passa a (−1; 0). Quina regla hi encaixa? A: (y; x); B: (y; −x); C: (−y; x); D: (−x; y).','C','Verifica totes dues parelles, no només una.', 'La regla (−y; x) reprodueix els dos canvis.')],
      ['punt-insuficient',1,()=>letter('Saps només que (1; 0) queda fix. N’hi ha prou per distingir la identitat d’una reflexió respecte de X? A: sí, perquè X és l’eix de reflexió; B: no, perquè les dues regles fixen (1; 0); C: sí, la identitat no fixa punts; D: sí, només la reflexió fixa el centre.','B','Prova el punt amb totes dues regles.', 'Cal un altre punt fora de l’eix X.')],
      ['refutar-regla-amb-un-punt',1,()=>letter('Es proposa (x; y) → (y; x). Quin exemple la refuta? A: (0; 0) → (0; 0); B: (0; 2) → (2; 0); C: (3; 3) → (3; 3); D: (1; 2) → (1; 2).','D','Intercanvia les coordenades i comprova quina parella no coincideix.', 'La regla hauria de donar (2; 1), no (1; 2).')]
    ]),
    task('compondre-regles',2,'exemple',[
      ['reflexio-despres-de-translacio',6,()=>{const x=nz(),y=nz(),a=r(2,7),b=r(2,7);return pair(`A P${p(x,y)}, aplica (x + ${a}; y + ${b}) i després (−x; y). Quin punt final resulta?`,-x-a,y+b,[[-x+a,y+b],[-x-a,-y-b],[x+a,y-b]],'Reflecteix el resultat de la translació, no el punt inicial.',`${p(x+a,y+b)} → ${p(-x-a,y+b)}.`);}],
      ['tres-regles',10,()=>{const x=nz(),y=nz(),a=r(2,7),b=r(2,7);return pair(`A P${p(x,y)}, aplica un gir de 90° antihorari, trasllada amb ${p(a,b)} i reflecteix en X. Quin punt final resulta?`,-y+a,-x-b,[[y+a,x+b],[-y+a,x+b],[-y-a,-x+b]],'Guarda el punt després de cada moviment i aplica-hi el següent.',`${p(-y,x)} → ${p(-y+a,x+b)} → ${p(-y+a,-x-b)}.`);}],
      ['reconstruccio-en-ordre-invers',6,()=>{const a=r(2,7),b=r(2,7),x=nz(),y=nz();return pair(`Primer s’ha reflectit en Y i després s’ha traslladat amb ${p(a,b)}. Si el punt final és ${p(x,y)}, quin punt era l’inicial?`,a-x,y-b,[[-x-a,y-b],[x-a,y-b],[x+a,y+b]],'Desfés primer la translació i després la reflexió.',`${p(x,y)} → ${p(x-a,y-b)} → ${p(a-x,y-b)}.`);}]
    ]),
    task('equivalencia-entre-regles',2,'estrategia',[
      ['dues-axials',6,()=>letter('La composició (x; y) → (−x; y) → (−x; −y) equival a: A: només un canvi d’abscissa; B: una mitja volta a l’origen; C: una translació no nul·la; D: identitat.','B','Compara la regla final amb la simetria central.', 'Canviar tots dos signes equival a girar 180° respecte d’O.')],
      ['dues-translacions',6,()=>{const a=r(2,7),b=r(2,7),c=r(2,7);return pair(`Fem (x; y) → (x + ${a}; y − ${b}) i després (x; y) → (x − ${a}; y + ${c}). Quin és el vector efectiu?`,0,c-b,[[a,c-b],[0,c+b],[a,c+b]],'Suma l’efecte de les dues translacions per coordenades.',`Les x es compensen; el desplaçament en y és ${c} − ${b} = ${c-b}.`);}],
      ['ordre-diferent',10,()=>letter('Quina de les dues parelles acostuma a donar resultats diferents si se n’inverteix l’ordre? A: dues translacions qualsevol; B: dues reflexions en el mateix eix; C: reflexió en Y i translació horitzontal no nul·la; D: dues mitges voltes amb el mateix centre.','C','Prova un punt senzill i mira si es canvia el signe abans o després de sumar.', 'La reflexió en Y inverteix l’abscissa: l’ordre modifica el signe del desplaçament.')]
    ])
  ];
  root.MIEspacialMasteryTransformacions3ESO=Object.freeze({tasks,create:()=>root.MIPracticeMastery.create(tasks,{key}),restart(){root.MIPracticeMastery.clear(key);return this.create();}});
})(window);
