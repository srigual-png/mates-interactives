/* Piràmides i cons de 3r ESO: 7 famílies / 21 casos. */
(function(root){
  'use strict';
  const id='piramides',key='mi.3eso.mesura.piramides.domini.v1',pi=3.14;
  const r=(a,b)=>a+Math.floor(Math.random()*(b-a+1));
  const triples=[[3,4,5],[5,12,13],[8,15,17],[7,24,25]];
  const trip=()=>triples[r(0,triples.length-1)];
  const f=n=>String(Number(n.toFixed(5))).replace('.',',');
  const norm=s=>String(s).trim().toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[−–]/g,'-').replace(/\s+/g,'');
  const mix=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=r(0,i);[a[i],a[j]]=[a[j],a[i]];}return a;};
  function num(question,n,unit,values,guide,solution){
    const c=f(n),v=Number(c.replace(',','.')),step=v>=1?1:.05;
    const u=norm(unit),plain=u.replace(/²/g,'2').replace(/³/g,'3');
    const coverageOpenCheck=x=>{
      let z=norm(x);for(const suffix of [u,plain])if(suffix&&z.endsWith(suffix)){z=z.slice(0,-suffix.length);break;}
      return /^-?\d+(?:[.,]\d+)?$/.test(z)&&Number(z.replace(',','.'))===v;
    };
    const pool=[...new Set([...values,v+step,v-step,v+2*step,v*10].map(f))].filter(x=>!coverageOpenCheck(x));
    if(pool.length<3||!coverageOpenCheck(c))throw Error(question);
    return {question,correct:c,options:mix([c,...pool.slice(0,3)]),guide:[guide],solution:[solution],openHint:'Dona el valor en '+unit+'; pots escriure’n només el nombre.',coverageOpenCheck};
  }
  function letter(question,correct,guide,solution){
    return {question,correct,options:mix(['A','B','C','D']),guide:[guide],solution:[solution],openHint:'Escriu A, B, C o D.',coverageOpenCheck:x=>norm(x)===norm(correct)};
  }
  const task=(name,level,anchor,rows)=>({id:name,family:name,level,cases:rows.map(([variant,type,make])=>({id:variant,make:()=>({...make(),type,topicId:id,course:'3r',familyAnchor:anchor,allowOpen:true})}))});
  const tasks=[
    task('volum-de-piramide',1,'volum',[
      ['base-quadrada',1,()=>{const a=r(4,8),h=3*r(2,6);return num(`Una piràmide quadrada de costat de base ${a} cm té altura ${h} cm. Quin volum té?`,a*a*h/3,'cm³',[a*a*h,a*h/3,a*a+h],'Multiplica l’àrea de la base per l’altura i divideix per 3.',`${a}² · ${h} ÷ 3 = ${a*a*h/3} cm³.`);}],
      ['base-rectangular',2,()=>{const a=r(5,9),b=r(3,8),h=3*r(2,5);return num(`La base d’una piràmide mesura ${a} × ${b} cm i l’altura perpendicular fa ${h} cm. Quin volum té?`,a*b*h/3,'cm³',[a*b*h,(a+b)*h/3,a*a*h/3],'Primer calcula l’àrea rectangular de la base.',`${a} · ${b} · ${h} ÷ 3 = ${a*b*h/3} cm³.`);}],
      ['altura-des-del-volum',2,()=>{const a=r(4,8),h=3*r(2,5);return num(`Una piràmide de base quadrada de costat ${a} cm té volum ${a*a*h/3} cm³. Quin valor té l’altura perpendicular?`,h,'cm',[h/3,h*3,a],'Desfés la fórmula: h = 3V/(àrea de la base).',`h = 3 · ${a*a*h/3} ÷ ${a*a} = ${h} cm.`);}]
    ]),
    task('superficie-piramide-regular',1,'piramide',[
      ['arees-laterals',3,()=>{const a=2*r(3,8),g=r(a/2+2,a/2+8);return num(`La base quadrada d’una piràmide regular té costat ${a} cm i cada cara lateral té apotema ${g} cm. Quina àrea lateral té?`,2*a*g,'cm²',[a*g/2,4*a*g,a*a+2*a*g],'Suma l’àrea dels quatre triangles laterals.',`4 · ${a} · ${g}/2 = ${2*a*g} cm².`);}],
      ['area-base-mes-cares',4,()=>{const a=2*r(3,8),g=r(a/2+2,a/2+8);return num(`Una piràmide regular de base quadrada té costat ${a} cm i apotema lateral ${g} cm. Quina és l’àrea total?`,a*a+2*a*g,'cm²',[2*a*g,a*a+4*a*g,a*a+a*g/2],'Afegeix l’àrea del quadrat a les quatre cares triangulars.',`${a*a} + ${2*a*g} = ${a*a+2*a*g} cm².`);}],
      ['descomptar-base',4,()=>{const a=2*r(3,8),g=r(a/2+2,a/2+8);return num(`L’àrea total d’una piràmide de base quadrada de costat ${a} cm és ${a*a+2*a*g} cm². Quina és l’àrea de la superfície lateral, sense la base?`,2*a*g,'cm²',[a*a,a*a+2*a*g,4*a*g],'Resta l’àrea del quadrat de la superfície total.',`${a*a+2*a*g} − ${a*a} = ${2*a*g} cm².`);}]
    ]),
    task('volum-de-con',1,'volum',[
      ['radi-i-altura',7,()=>{const a=r(3,7),h=3*r(2,5);return num(`Un con té radi ${a} cm i altura ${h} cm. Quin volum té si π = 3,14?`,pi*a*a*h/3,'cm³',[pi*a*a*h,pi*a*h/3,pi*a*a],'Calcula primer l’àrea circular de la base.',`3,14 · ${a}² · ${h}/3 = ${f(pi*a*a*h/3)} cm³.`);}],
      ['diametre-i-altura',7,()=>{const a=r(3,7),h=3*r(2,5);return num(`Un con té diàmetre ${2*a} cm i altura ${h} cm. Quin és el seu volum? Usa π = 3,14.`,pi*a*a*h/3,'cm³',[pi*4*a*a*h/3,pi*a*a*h,pi*a*h/3],'La fórmula porta el radi, no el diàmetre.',`El radi és ${a} cm. El volum és ${f(pi*a*a*h/3)} cm³.`);}],
      ['altura-recuperada',10,()=>{const a=r(3,7),h=3*r(2,5);return num(`Un con de radi ${a} cm té volum ${f(pi*a*a*h/3)} cm³. Pren π = 3,14. Quina altura té?`,h,'cm',[h/3,h*3,a],'Multiplica el volum per 3 i divideix per l’àrea de la base.',`h = 3V/(3,14 · ${a}²) = ${h} cm.`);}]
    ]),
    task('area-de-con',1,'con',[
      ['superficie-lateral',8,()=>{const [a,b,g]=trip();return num(`Un con té radi ${a} cm i generatriu ${g} cm. Dona l’àrea lateral amb π = 3,14.`,pi*a*g,'cm²',[pi*a*b,2*pi*a*g,pi*a*a],'L’àrea lateral és πrg.',`3,14 · ${a} · ${g} = ${f(pi*a*g)} cm².`);}],
      ['superficie-total',8,()=>{const [a,b,g]=trip();return num(`Un con de radi ${a} cm i generatriu ${g} cm és tancat per la seva base. Quina és la superfície total? Usa π = 3,14.`,pi*a*(a+g),'cm²',[pi*a*g,pi*a*(a+b),pi*a*a],'Suma l’àrea circular de la base i l’àrea lateral.',`3,14 · ${a}² + 3,14 · ${a} · ${g} = ${f(pi*a*(a+g))} cm².`);}],
      ['descomptar-disc-base',8,()=>{const [a,b,g]=trip();return num(`La superfície total d’un con de radi ${a} cm és ${f(pi*a*(a+g))} cm². Quina part és superfície lateral? Usa π = 3,14.`,pi*a*g,'cm²',[pi*a*(a+g),pi*a*a,pi*a*(a+g)+pi*a*a],'Treure la base significa restar πr².',`La base fa ${f(pi*a*a)} cm²; la part lateral en fa ${f(pi*a*g)}.`);}]
    ]),
    task('apotema-amb-pitagores',2,'apotema',[
      ['trobar-apotema',5,()=>{const [a,h,g]=trip();return num(`Una piràmide regular té base quadrada de costat ${2*a} cm i altura ${h} cm. Quant mesura l’apotema lateral?`,g,'cm',[a+h,2*a+h,Math.sqrt((2*a)**2+h*h)],'El catet horitzontal és la meitat del costat, a la meitat de l’aresta de base.',`L’apotema mesura √(${a*a} + ${h*h}) = ${g} cm.`);}],
      ['trobar-altura',5,()=>{const [a,h,g]=trip();return num(`Una piràmide quadrada regular de costat ${2*a} cm té apotema lateral ${g} cm. Quina altura perpendicular té?`,h,'cm',[g-a,g+a,g],'L’apotema és la hipotenusa i la meitat del costat de base és un catet.',`h = √(${g*g} − ${a*a}) = ${h} cm.`);}],
      ['superficie-en-dos-passos',6,()=>{const [a,h,g]=trip(),l=2*a;return num(`Una piràmide quadrada regular té costat de base ${l} cm i altura ${h} cm. Quina superfície total té?`,l*l+2*l*g,'cm²',[l*l+2*l*h,2*l*g,l*l+4*l*g],'No usis l’altura vertical com a altura de la cara. Calcula l’apotema abans de l’àrea.',`Apotema: ${g} cm. Àrea total: ${l*l} + ${2*l*g} = ${l*l+2*l*g} cm².`);}]
    ]),
    task('generatriu-i-altura',2,'generatriu',[
      ['trobar-generatriu',9,()=>{const [a,h,g]=trip();return num(`Un con recte té radi ${a} cm i altura ${h} cm. Quant mesura la generatriu?`,g,'cm',[a+h,g*g,g-a],'La generatriu és la hipotenusa amb catets radi i altura.',`g = √(${a*a} + ${h*h}) = ${g} cm.`);}],
      ['trobar-radi',9,()=>{const [a,h,g]=trip();return num(`La generatriu d’un con recte mesura ${g} cm i l’altura ${h} cm. Quin radi té la base?`,a,'cm',[g-h,g+h,g],'Per recuperar un catet, resta quadrats i aplica l’arrel.',`r = √(${g*g} − ${h*h}) = ${a} cm.`);}],
      ['area-total-des-de-laltura',9,()=>{const [a,h,g]=trip();return num(`Un con recte té radi ${a} cm i altura ${h} cm. Calcula’n la superfície total amb π = 3,14.`,pi*a*(a+g),'cm²',[pi*a*(a+h),pi*a*g,pi*a*h],'Calcula la generatriu abans de fer servir πr² + πrg.',`g = ${g} cm. A = 3,14 · ${a} · (${a} + ${g}) = ${f(pi*a*(a+g))} cm².`);}]
    ]),
    task('validar-formula-i-dades',2,'resum',[
      ['no-confondre-altures',9,()=>letter('En un con de radi 3 cm, altura 4 cm i generatriu 5 cm, quin valor es fa servir al volum com a altura? A: 3; B: 4; C: 5; D: 12.','B','El volum utilitza la distància perpendicular del vèrtex a la base.', 'L’altura perpendicular és 4 cm; la generatriu és necessària per a la superfície lateral.')],
      ['factor-un-terc',7,()=>letter('Un cilindre i un con tenen exactament la mateixa àrea de base i altura. Quin volum té el con respecte del cilindre? A: el doble; B: el mateix; C: la meitat; D: un terç.','D','Compara V = A·h i V = A·h/3.', 'El factor 1/3 és la diferència entre les dues fórmules.')],
      ['lateral-no-inclou-base',4,()=>letter('Per revestir només les cares inclinades d’una piràmide regular, què s’ha de comptar? A: els triangles laterals; B: el polígon de la base; C: tot l’exterior inclosa la base; D: el volum.','A','“Només les cares inclinades” exclou la base.', 'S’ha de fer servir l’àrea lateral, no la total.')]
    ])
  ];
  root.MIMesuraMasteryPiramides3ESO=Object.freeze({tasks,create:()=>root.MIPracticeMastery.create(tasks,{key}),restart(){root.MIPracticeMastery.clear(key);return this.create();}});
})(window);
