/* Girs de 3r: 7 famílies / 21 casos. */
(function(root){
  'use strict';
  const id='girs',key='mi.3eso.espacial.girs.domini.v1';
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
  function rot(x,y,k){
    switch((k%4+4)%4){case 0:return [x,y];case 1:return [-y,x];case 2:return [-x,-y];default:return [y,-x];}
  }
  function dest(q,x,y,k,g,solution){
    const [a,b]=rot(x,y,k);return pair(q,a,b,[rot(x,y,-k),rot(x,y,k+1),rot(x,y,k+2),[x,y]],g,solution||`Aplicada la regla de gir, queda ${p(a,b)}.`);
  }
  const tasks=[
    task('quart-de-volta',1,'regles',[
      ['antihorari',1,()=>{const x=nz(),y=nz();return dest(`Gira P${p(x,y)} 90° en sentit antihorari al voltant de l’origen.`,x,y,1,'90° antihorari: (x; y) → (−y; x).');}],
      ['horari',2,()=>{const x=nz(),y=nz();return dest(`Gira P${p(x,y)} 90° en sentit horari al voltant de l’origen.`,x,y,3,'90° horari: (x; y) → (y; −x).');}],
      ['des-de-leix',1,()=>{const x=r(2,7);return dest(`P${p(x,0)} és a la dreta de l’origen. Gira’l un quart de volta antihorari. On queda?`,x,0,1,'El semieix positiu horitzontal gira cap al semieix positiu vertical.',`Arriba a ${p(0,x)}.`);}]
    ]),
    task('mitja-i-tres-quarts',1,'regles',[
      ['mitja-volta',3,()=>{const x=nz(),y=nz();return dest(`Calcula la imatge de P${p(x,y)} amb un gir de 180° de centre O(0; 0).`,x,y,2,'Amb una mitja volta, les dues coordenades canvien de signe.');}],
      ['tres-quarts-antihoraris',4,()=>{const x=nz(),y=nz();return dest(`Gira P${p(x,y)} 270° antihoraris al voltant de l’origen.`,x,y,3,'270° antihoraris equivalen a 90° horaris.');}],
      ['tres-quarts-horaris',4,()=>{const x=nz(),y=nz();return dest(`Gira P${p(x,y)} 270° horaris al voltant de l’origen.`,x,y,1,'270° horaris equivalen a 90° antihoraris.');}]
    ]),
    task('propietats-del-gir',1,'idea-clau',[
      ['distancia-al-centre',10,()=>letter('En girar un punt al voltant de C, què es conserva? A: la seva abscissa; B: la distància fins a C; C: l’angle respecte de l’eix x; D: la seva ordenada.','B','El punt es mou sobre una circumferència de centre C.','El radi no canvia durant el gir.')],
      ['centre-fix',10,()=>letter('En un gir no nul de 90° que té centre C, quin punt queda fix? A: qualsevol punt a l’eix vertical; B: tots els punts; C: només C; D: tots els punts a la mateixa distància de l’origen.','C','Un punt diferent del centre està a distància positiva del centre i es desplaça.', 'Només C té radi zero.')],
      ['orientacio',10,()=>letter('Un gir transforma un triangle amb vèrtexs recorreguts A–B–C en sentit horari. Quin sentit tenen A′–B′–C′? A: horari; B: antihorari; C: depèn del radi; D: depèn si el centre és interior.','A','Una rotació, a diferència d’una reflexió, preserva l’orientació.', 'El sentit de recorregut es manté horari.')]
    ]),
    task('reconeixer-angle-sentit',2,'regles',[
      ['identificar-quart-antihorari',5,()=>{const x=nz(),y=nz(),[a,b]=rot(x,y,1);return letter(`P${p(x,y)} passa a P′${p(a,b)} en un gir de centre O. Quin és? A: 90° antihorari; B: 90° horari; C: 180°; D: 0°.`,'A','Comprova la regla que envia (x; y) a (−y; x).','És un quart de volta antihorari.');}],
      ['identificar-mitja-volta',5,()=>{const x=nz(),y=nz();return letter(`P${p(x,y)} passa a P′${p(-x,-y)} en un gir de centre O. Quin és? A: 90° antihorari; B: 90° horari; C: 180°; D: 0°.`,'C','Les dues coordenades canvien de signe.', 'Això correspon a una mitja volta.');}],
      ['identificar-quart-horari',5,()=>{const x=nz(),y=nz(),[a,b]=rot(x,y,3);return letter(`P${p(x,y)} passa a P′${p(a,b)} en un gir de centre O. Quin és? A: 90° antihorari; B: 90° horari; C: 180°; D: 0°.`,'B','Comprova la regla que envia (x; y) a (y; −x).','És un quart de volta horari.');}]
    ]),
    task('desfer-i-encadenar-girs',2,'exemple',[
      ['desfer-quart',6,()=>{const x=nz(),y=nz();return dest(`Un gir de 90° antihorari centrat a O dona P′${p(x,y)}. Quin era P?`,x,y,3,'Desfés el gir amb 90° en el sentit contrari.');}],
      ['recorregut-de-dues-voltes',7,()=>{const x=nz(),y=nz();return dest(`A P${p(x,y)} se li aplica un gir de 90° horari i, després, un de 180°, tots dos amb centre O. On queda?`,x,y,1,'−90° + 180° equival a 90° antihoraris.');}],
      ['cicles-complets',7,()=>{const x=nz(),y=nz(),n=4*r(1,3)+r(1,3);return dest(`Apliquem ${n} girs de 90° antihoraris a P${p(x,y)}, sempre amb centre O. On queda?`,x,y,n,'Cada grup de quatre girs torna al punt de partida.');}]
    ]),
    task('centre-no-originari',2,'centre',
      [
       ['mitja-volta-amb-centre',9,()=>{const a=nz(),b=nz(),x=nz(),y=nz();return pair(`Gira P${p(a+x,b+y)} mitja volta amb centre C${p(a,b)}.`,a-x,b-y,[[-a-x,-b-y],[a+x,b+y],[x-a,y-b]],'Calcula el desplaçament respecte de C i situa el punt al costat oposat.',`Resta ${p(x,y)} a C: P′ = ${p(a-x,b-y)}.`);}],
       ['centre-com-punt-mig',8,()=>{const a=nz(),b=nz(),x=nz(),y=nz();return pair(`Una mitja volta transforma P${p(a+x,b+y)} en P′${p(a-x,b-y)}. Quin és el centre?`,a,b,[[2*a,2*b],[-a,-b],[x,y]],'En un gir de 180°, el centre és el punt mig del segment PP′.',`La mitjana de les coordenades dona ${p(a,b)}.`);}],
       ['quart-amb-centre-desplacat',9,()=>{const a=nz(),b=nz(),x=nz(),y=nz();return pair(`Gira P${p(a+x,b+y)} 90° antihoraris al voltant de C${p(a,b)}.`,a-y,b+x,[[a+y,b-x],[-b-y,a+x],[a-x,b-y]],'Gira primer el vector C→P i després torna a sumar les coordenades de C.',`El vector ${p(x,y)} passa a ${p(-y,x)}. El punt és ${p(a-y,b+x)}.`);}]
      ]),
    task('validar-girs',2,'centre',[
      ['reflexio-no-gir',10,()=>letter('Afirmes que un gir de centre O porta (2; 1) a (2; 4). Com ho pots refutar? A: els punts no tenen la mateixa distància a O; B: tots dos tenen x positiva; C: totes dues coordenades són enteres; D: una rotació no pot canviar y.','A','Compara els quadrats de les distàncies al centre.', '5 i 20 no són iguals.')],
      ['centre-equivocat',8,()=>letter('P(3; 4) i P′(1; 0) són l’origen i la imatge d’una mitja volta. Per què C(1; 1) no pot ser el centre? A: C té coordenades positives; B: C no és el punt mig de PP′; C: C no és a l’origen; D: una mitja volta no pot moure x.','B','El centre d’un gir de 180° ha de ser el punt mig.', 'El punt mig és (2; 2), no (1; 1).')],
      ['signes-equivocats',5,()=>letter('Un alumne diu que un gir de 90° antihoraris al voltant de l’origen porta (3; 2) a (2; 3). Quina és la correcció? A: (−3; −2); B: (2; −3); C: (−2; 3); D: (−2; −3).','C','No n’hi ha prou amb intercanviar les coordenades: cal escollir el signe segons el sentit.', 'La regla antihorària és (x; y) → (−y; x).')]
    ])
  ];
  root.MIEspacialMasteryGirs3ESO=Object.freeze({tasks,create:()=>root.MIPracticeMastery.create(tasks,{key}),restart(){root.MIPracticeMastery.clear(key);return this.create();}});
})(window);
