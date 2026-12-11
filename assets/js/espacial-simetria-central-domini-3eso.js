/* Simetria central de 3r: 7 famílies / 21 casos. */
(function(root){
  'use strict';
  const id='simetriaCentral',key='mi.3eso.espacial.simetriaCentral.domini.v1';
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
    task('reconeixer-simetria-central',1,'idea-clau',[
      ['mitja-volta',4,()=>letter('Quina rotació és equivalent a la simetria central de centre C? A: gir de 90° amb centre C; B: gir de 180° amb centre C; C: gir de 360° amb centre C; D: gir de 90° amb centre O.','B','La imatge queda just al costat oposat del centre.','Una mitja volta és un gir de 180°.')],
      ['centre-com-punt-mitja',3,()=>letter('Quina condició caracteritza P′, el simètric de P respecte del centre C? A: C és el punt mitjà de PP′; B: P′ és l’origen; C: P i P′ sempre tenen x igual; D: C és un extrem de PP′.','A','En una simetria central es conserva la distància al centre i es canvia de sentit.','Els punts estan alineats i C és al mig.')],
      ['centre-fix',4,()=>letter('En una simetria central de centre C, quin punt queda fix? A: tota una recta; B: l’origen sempre; C: C; D: el punt més llunyà de C.','C','Un punt diferent de C passa a l’altre costat del centre.','El centre és l’únic punt fix.')]
    ]),
    task('centrar-a-lorigen',1,'regles',[
      ['qualsevol-quadrant',1,()=>{const x=nz(),y=nz();return pair(`Troba el simètric de P${p(x,y)} amb centre O(0; 0).`,-x,-y,[[x,-y],[-x,y],[y,x]],'En un mirall central a l’origen, canvia el signe de totes dues coordenades.',`P′ = ${p(-x,-y)}.`);}],
      ['punt-sobre-un-eix',1,()=>{const x=nz();return pair(`P${p(x,0)} és a l’eix X. Fes-li una simetria central respecte de l’origen.`,-x,0,[[x,0],[0,x],[0,-x]],'El punt canvia a l’altre semieix X, a la mateixa distància de l’origen.',`P′ = ${p(-x,0)}.`);}],
      ['recuperar-loriginal',1,()=>{const x=nz(),y=nz();return pair(`Una simetria central respecte de l’origen ha portat un punt a ${p(x,y)}. On era inicialment?`,-x,-y,[[x,y],[x,-y],[-x,y]],'La mateixa simetria aplicada dues vegades desfà el moviment.',`El punt inicial era ${p(-x,-y)}.`);}]
    ]),
    task('distingir-central-axial',1,'distingir',[
      ['quin-moviment',4,()=>letter('Una transformació és una mitja volta, manté l’orientació d’un triangle i té un únic punt fix. Quina és? A: translació no nul·la; B: simetria axial; C: simetria central; D: dues iteracions de la identitat.','C','Busca la transformació que equival a 180° de gir.', 'La simetria central té un únic punt fix: el centre.')],
      ['orientacio',4,()=>letter('Què fa una simetria central a l’orientació d’un triangle? A: la inverteix com un mirall; B: la manté com una rotació de 180°; C: el triangle esdevé col·lineal; D: depèn dels signes de les coordenades.','B','Una mitja volta no és una reflexió respecte d’una recta.', 'Una simetria central preserva el sentit d’ordre dels vèrtexs.')],
      ['diferenciar-resultat',1,()=>{const x=nz(),y=nz();return pair(`Si comparem la simetria respecte de l’eix Y amb la simetria central respecte d’O, quina és la imatge de P${p(x,y)} en el segon cas?`,-x,-y,[[-x,y],[x,-y],[x,y]],'La reflexió en Y només canvia x; la simetria central canvia x i y.',`La imatge central és ${p(-x,-y)}.`);}]
    ]),
    task('centre-desplacat',2,'regles',[
      ['aplicar-simetria',2,()=>{const a=nz(),b=nz(),x=nz(),y=nz();return pair(`Aplica a P${p(a+x,b+y)} una simetria central de centre C${p(a,b)}.`,a-x,b-y,[[-a-x,-b-y],[a+x,b+y],[a-x,b+y]],'El vector C→P′ és l’oposat del vector C→P.',`P′ = C − ${p(x,y)} = ${p(a-x,b-y)}.`);}],
      ['deduir-centre',3,()=>{const a=nz(),b=nz(),x=nz(),y=nz();return pair(`P${p(a+x,b+y)} i P′${p(a-x,b-y)} són simètrics en una simetria central. Quin és el centre?`,a,b,[[a+x,b+y],[a-x,b-y],[2*a,2*b]],'Pren el punt mitjà de PP′: la mitjana de cada coordenada.',`El punt mitjà és ${p(a,b)}.`);}],
      ['fixar-component-que-ja-coincideix',2,()=>{const a=nz(),b=nz(),d=r(2,7);return pair(`P${p(a,b+d)} i C${p(a,b)} tenen la mateixa abscissa. Troba la imatge de P per simetria central de centre C.`,a,b-d,[[-a,b-d],[a,b+d],[-a,-b-d]],'Si la diferència horitzontal és zero, es conserva; inverteix la diferència vertical.',`Queda ${p(a,b-d)}.`);}]
    ]),
    task('ordenar-operacions',2,'exemple',[
      ['translacio-abans-del-centre',6,()=>{const x=nz(),y=nz(),a=nz(),b=nz();return pair(`A P${p(x,y)}, aplica primer v = ${p(a,b)} i després simetria central a l’origen.`,-x-a,-y-b,[[-x+a,-y+b],[x+a,y+b],[-x-a,y+b]],'Trasllada primer el punt i canvia de signe el resultat complet.',`P passa per ${p(x+a,y+b)} i acaba a ${p(-x-a,-y-b)}.`);}],
      ['centre-abans-de-translacio',7,()=>{const x=nz(),y=nz(),a=nz(),b=nz();return pair(`A P${p(x,y)}, aplica primer la simetria central a l’origen i després v = ${p(a,b)}.`,-x+a,-y+b,[[-x-a,-y-b],[x+a,y+b],[-x,-y]],'Canvia els signes abans de sumar el vector.',`P passa per ${p(-x,-y)} i acaba a ${p(-x+a,-y+b)}.`);}],
      ['tres-moviments',10,()=>{const x=nz(),y=nz(),a=nz(),b=nz();return pair(`A P${p(x,y)}, fes una reflexió respecte de Y, després la translació ${p(a,b)} i finalment simetria central respecte d’O.`,x-a,-y-b,[[x+a,-y+b],[-x+a,y-b],[-x-a,y+b]],'Apunta el punt intermedi després de cadascun dels tres moviments.',`${p(x,y)} → ${p(-x,y)} → ${p(-x+a,y+b)} → ${p(x-a,-y-b)}.`);}]
    ]),
    task('compondre-simetries',2,'exemple',[
      ['dos-centres-distints',8,()=>{const x=nz(),y=nz(),a=r(2,6),b=r(2,6);return pair(`Fes primer una simetria central de centre ${p(x,y)} i després una de centre ${p(x+a,y+b)}. Quin vector de translació equival als dos moviments?`,2*a,2*b,[[a,b],[-2*a,-2*b],[2*x+a,2*y+b]],'Dues simetries centrals donen el doble del vector del primer centre al segon.',`v = ${p(2*a,2*b)}.`);}],
      ['dues-axials-perpendiculars',5,()=>letter('Es reflecteix una figura respecte de X i després respecte de Y. Quina transformació única en resulta? A: una translació cap a la dreta; B: una reflexió respecte de X; C: la identitat; D: una simetria central de centre O.','D','Cada reflexió canvia una coordenada de signe.', 'Les dues juntes envien (x; y) a (−x; −y).')],
      ['dues-axials-paralleles',9,()=>{const a=r(2,5),b=a+r(1,4);return pair(`Es reflecteix una figura respecte de x = ${a} i després respecte de x = ${b}. Quin vector de translació equival als dos moviments?`,2*(b-a),0,[[b-a,0],[-2*(b-a),0],[0,2*(b-a)]],'La segona reflexió dona x₂ = 2b − (2a − x).',`El desplaçament horitzontal és 2 · (${b} − ${a}) = ${2*(b-a)}.`);}]
    ]),
    task('validar-composicio-i-centre',2,'distingir',[
      ['ordre-pot-canviar',10,()=>letter('Fem una translació amb vector v ≠ 0 i una simetria central a l’origen. Canviar l’ordre dona sempre el mateix resultat? A: sí, sempre; B: no, perquè el vector es pot aplicar abans o després de canviar els signes; C: sí, perquè totes dues són translacions; D: sí, perquè el centre depèn del vector.','B','Compara −(P+v) amb −P+v.', 'Els dos resultats difereixen en 2v quan v no és zero.')],
      ['mateix-centre',8,()=>letter('Dues simetries centrals seguides amb el mateix centre equivalen a: A: tornar al punt inicial; B: un gir de 90°; C: un gir de 180°; D: traslladar un vector no nul.','A','Cada simetria desfà una altra simetria amb el mateix centre.', 'L’efecte compost és la identitat.')],
      ['eix-no-centre',3,()=>letter('P(−1; 0) i P′(5; 2) es volen relacionar amb una simetria central amb centre C(2; 0). Què falla? A: l’abscissa del mig no és 2; B: la mitjana de les ordenades és 1, no 0; C: dos punts enters no poden tenir simetria central; D: C és massa a la dreta.','B','Calcula totes dues coordenades del punt mig.', 'El punt mig correcte és (2; 1).')]
    ])
  ];
  root.MIEspacialMasterySimetriaCentral3ESO=Object.freeze({tasks,create:()=>root.MIPracticeMastery.create(tasks,{key}),restart(){root.MIPracticeMastery.clear(key);return this.create();}});
})(window);
