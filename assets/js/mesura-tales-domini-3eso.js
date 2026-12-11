/* Tales i mesures indirectes de 3r ESO: 7 famílies / 21 casos. */
(function(root){
  'use strict';
  const id='tales',key='mi.3eso.mesura.tales.domini.v1';
  const r=(a,b)=>a+Math.floor(Math.random()*(b-a+1));
  const f=n=>String(Number(n.toFixed(5))).replace('.',',');
  const norm=s=>String(s).trim().toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[−–]/g,'-').replace(/\s+/g,'');
  const mix=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=r(0,i);[a[i],a[j]]=[a[j],a[i]];}return a;};
  function ex(question,correct,others,guide,solution,hint,coverageOpenCheck=x=>norm(x)===norm(correct)){
    const wrong=[...new Set(others)].filter(s=>!coverageOpenCheck(s));if(wrong.length<3||!coverageOpenCheck(correct))throw Error(question);
    return {question,correct,options:mix([correct,...wrong.slice(0,3)]),guide:[guide],solution:[solution],openHint:hint,coverageOpenCheck};
  }
  function num(q,n,unit,values,g,s){
    const c=f(n),v=Number(c.replace(',','.')),step=v>=1?1:.05;
    return ex(q,c,[...values,v+step,v-step,v+2*step,v*10].map(f),g,s,unit?'Dona el valor en '+unit+'; pots escriure’n només el nombre.':'Escriu la raó com a decimal o fracció equivalent.',x=>{
      let z=norm(x);if(unit&&z.endsWith(norm(unit)))z=z.slice(0,-norm(unit).length);
      if(/^-?\d+(?:[.,]\d+)?$/.test(z))return Number(z.replace(',','.'))===v;
      if(!unit&&/^\d+\/\d+$/.test(z)){const [a,b]=z.split('/').map(Number);return b>0&&Math.abs(a/b-v)<1e-8;}
      return false;
    });
  }
  function letter(q,c,g,s){return ex(q,c,['A','B','C','D'],g,s,'Escriu A, B, C o D.');}
  const task=(name,level,anchor,rows)=>({id:name,family:name,level,cases:rows.map(([variant,type,make])=>({id:variant,make:()=>({...make(),type,topicId:id,course:'3r',familyAnchor:anchor,allowOpen:true})}))});
  const tasks=[
    task('costats-homolegs',1,'correspondencia',[
      ['ordre-dels-vertexs',9,()=>letter('Els triangles ABC i DEF són semblants en aquest ordre. Quin costat correspon a BC? A: DE; B: DF; C: EF; D: AB.','C','Relaciona els vèrtexs per posició: A amb D, B amb E i C amb F.','BC correspon a EF.')],
      ['altura-i-ombra',9,()=>letter('En dos triangles obtinguts amb ombres simultànies, quin segment correspon a l’altura del pal de referència? A: l’ombra del pal; B: l’altura de l’arbre; C: l’ombra de l’arbre; D: la distància entre el pal i l’arbre.','B','Relaciona segments que fan el mateix paper en els dos triangles.','Altura correspon a altura; ombra correspon a ombra.')],
      ['mantenir-ordre-quocients',9,()=>letter('En triangles semblants, 4 m del petit corresponen a 12 m del gran, i 5 m del petit a x m del gran. Quina igualtat conserva l’ordre petit/gran als dos membres? A: 4/12 = 5/x; B: 12/4 = 5/x; C: 4/5 = x/12; D: 12/x = 5/4.','A','Escriu a tots dos quocients petit a dalt i gran a baix.','4/12 i 5/x tenen el mateix ordre.')]
    ]),
    task('llegir-rao',1,'idea',[
      ['ampliar-escala',1,()=>{const a=r(3,8),k=r(2,5);return num(`Un costat de ${a} m del triangle petit correspon a un de ${a*k} m del gran. Quina és la raó petit → gran?`,k,'',[1/k,a*k,a],'Divideix la longitud de destinació per la d’origen.',`${a*k} ÷ ${a} = ${k}.`);}],
      ['reduir-escala',2,()=>{const a=r(3,8);return num(`En dos triangles semblants, el costat del gran fa ${2*a} cm i l’homòleg del petit ${a} cm. Quina és la raó gran → petit?`,.5,'',[2,a/10,1],'La raó de reducció és petit/gran.',`${a} ÷ ${2*a} = 0,5.`);}],
      ['raons-coherents',9,()=>{const a=r(3,7),k=r(2,4);return num(`En triangles semblants, 1 m del petit correspon a ${k} m del gran. Quants metres del gran corresponen a ${a} m del petit?`,a*k,'m',[a+k,a/k,a*k-2],'Multiplica pel factor lineal comú.',`${a} · ${k} = ${a*k} m.`);}]
    ]),
    task('resoldre-un-costat',1,'correspondencia',[
      ['trobar-costat-gran',1,()=>{const a=r(3,8),b=r(4,9),k=r(2,5);return num(`Dos triangles són semblants. ${a} cm del petit corresponen a ${a*k} cm del gran. Quants cm del gran corresponen a ${b} cm del petit?`,b*k,'cm',[b/k,a*k,b+k],'Troba primer la raó petit → gran.',`La raó és ${k}; ${b} · ${k} = ${b*k} cm.`);}],
      ['trobar-costat-petit',2,()=>{const a=r(3,8),b=r(4,9),k=r(2,5);return num(`Dos triangles són semblants. ${a*k} cm del gran corresponen a ${a} cm del petit. A quin costat del petit corresponen ${b*k} cm del gran?`,b,'cm',[b*k,b*k*k,b+k],'Per passar del gran al petit, desfés el factor d’ampliació.',`${b*k} ÷ ${k} = ${b} cm.`);}],
      ['proporcio-amb-segment-total',1,()=>{const a=r(3,6),b=r(2,5),k=r(2,4);return num(`En un esquema de triangles semblants, el costat del petit fa ${a+b} m i és la suma de dos trams de ${a} i ${b} m. El costat homòleg del gran és ${k} cops més llarg. Quants metres fa aquest costat del gran?`,(a+b)*k,'m',[a*k,b*k,a+b+k],'Aplica la raó a tot el costat, no només a un tram.',`${k} · (${a} + ${b}) = ${(a+b)*k} m.`);}]
    ]),
    task('mesurar-amb-ombres',2,'ombres',[
      ['altura-dun-objecte',3,()=>{const a=r(3,7),b=r(4,8),k=r(2,4);return num(`Un pal vertical de ${a} m fa una ombra de ${b} m. Al mateix instant un arbre fa una ombra de ${b*k} m. Quina altura té l’arbre?`,a*k,'m',[a+k,b*k,a/k],'La proporció altura/ombra és la mateixa per als dos objectes.',`L’ombra de l’arbre és ${k} cops la del pal; l’altura també.`);}],
      ['trobar-longitud-ombra',7,()=>{const a=r(3,7),b=r(4,8),k=r(2,4);return num(`Un arbre de ${a*k} m fa una ombra de ${b*k} m. Un pal de ${a} m, al mateix instant, quina ombra fa?`,b,'m',[b*k,a,a*k],'Troba la reducció entre les altures i aplica-la a les ombres.',`El pal és ${k} cops més petit; la seva ombra mesura ${b*k} ÷ ${k} = ${b} m.`);}],
      ['compatibilitat-unitats',8,()=>{const a=r(4,8),b=r(3,6),k=r(2,4);return num(`Una vara de ${10*a} cm fa una ombra de ${10*b} cm. Al mateix instant un monument fa una ombra de ${b*k} m. Quina altura té el monument, en m?`,a*k,'m',[a*k/10,a*k*10,b*k],'Calcula la raó altura/ombra amb la vara, i aplica-la a l’ombra del monument en metres.',`La raó és ${a}/${b}; multiplicada per ${b*k} m dona ${a*k} m.`);}]
    ]),
    task('mesurar-amb-mirall',2,'mirall',[
      ['altura-amb-distancies',5,()=>{const h=r(6,9)/5,a=r(2,5),k=r(2,5);return num(`Amb un mirall a terra, els ulls són a ${f(h)} m d’altura. La distància de la persona al mirall és ${a} m i del mirall al fanal ${a*k} m. Quina altura té el fanal?`,h*k,'m',[h/k,a*k,h+a*k],'Relaciona les altures amb les distàncies horitzontals corresponents.',`${f(h)} · (${a*k} ÷ ${a}) = ${f(h*k)} m.`);}],
      ['distancia-desconeguda',5,()=>{const h=r(6,9)/5,a=r(2,5),k=r(2,5);return num(`Es veu la part alta d’un fanal de ${f(h*k)} m en un mirall a ${a} m de la persona amb ulls a ${f(h)} m. A quina distància del mirall és el fanal?`,a*k,'m',[a/k,a,h*k],'El quocient entre altures determina el mateix quocient de distàncies.',`L’altura del fanal és ${k} cops la dels ulls; la distància és ${a} · ${k} = ${a*k} m.`);}],
      ['corregir-distancia-total',5,()=>{const h=r(6,9)/5,a=r(2,5),k=r(2,5);return num(`Una persona i una torre estan separades ${a*(k+1)} m. El mirall entre totes dues és a ${a} m de la persona, amb ulls a ${f(h)} m. Si veu el cim al mirall, quina és l’altura de la torre?`,h*k,'m',[h*(k+1),h/k,h+a*k],'No facis servir la distància total: resta el tram de la persona al mirall.',`Mirall a torre: ${a*(k+1)} − ${a} = ${a*k} m. Altura: ${f(h*k)} m.`);}]
    ]),
    task('mesura-inaccessible',2,'procediment',[
      ['amplada-riu',6,()=>{const a=r(3,7),b=r(4,9),k=r(2,5);return num(`En un esquema de dos triangles semblants, un costat accessible de ${a} m correspon a ${a*k} m del triangle gran. Un segon costat del petit fa ${b} m i el seu homòleg és l’amplada del riu. Quina amplada té?`,b*k,'m',[a*k,b/k,a+b],'Fes servir la parella coneguda per trobar el factor.',`El quocient longitud gran / longitud petita val ${k}. L’amplada fa ${b*k} m.`);}],
      ['edifici-sense-antena',10,()=>{const a=r(3,7),b=r(4,8),k=r(3,5),c=r(1,3);return num(`Un pal de ${a} m fa una ombra de ${b} m. Un edifici amb antena projecta simultàniament una ombra de ${b*k} m. L’antena fa ${c} m i l’ombra mesurada arriba a la seva punta. Quina altura té només l’edifici?`,a*k-c,'m',[a*k,a*k+c,b*k-c],'Calcula l’altura total amb el triangle i després resta l’antena.',`Altura total: ${a*k} m. Edifici: ${a*k} − ${c} = ${a*k-c} m.`);}],
      ['base-dividida-pel-parallel',6,()=>{const a=r(3,7),b=r(3,7),k=r(2,4);return num(`En un triangle, un segment que va paral·lel a la base forma a la punta un triangle semblant de base ${b} m. En un costat hi ha ${a} m fins al segment i ${a*(k-1)} m més fins a la base. Quina longitud té la base del triangle gran?`,b*k,'m',[b*(k-1),b/k,b+a],'Suma els dos trams del costat per trobar l’homòleg del triangle gran.',`El costat gran fa ${a*k} m i el petit ${a} m. La base gran és ${b*k} m.`);}]
    ]),
    task('validar-model-de-tales',2,'procediment',[
      ['mesures-no-simultanies',3,()=>letter('Mesures l’ombra del pal al matí i la de l’arbre a la tarda. Per què no pots aplicar directament la proporció? A: perquè les ombres són horitzontals; B: perquè l’angle solar pot haver canviat; C: perquè la longitud d’ombra no es pot mesurar; D: perquè els arbres sempre creixen durant el dia.','B','La semblança depèn de l’angle d’incidència del sol.','Cal comparar ombres amb la mateixa inclinació dels raigs, normalment al mateix instant.')],
      ['coherencia-parelles',9,()=>letter('En un dibuix, 3 m corresponen a 9 m i 5 m a 15 m. Quina tercera parella petit → gran és compatible amb la mateixa semblança? A: 4 → 12; B: 4 → 8; C: 4 → 4; D: 4 → 16.','A','Comprova la mateixa raó de la primera a la segona mesura.', 'La raó és 3, per tant 4 m han de correspondre a 12 m.')],
      ['condicio-paral-lelisme',9,()=>letter('Un segment interior talla els dos costats d’un triangle, però no és paral·lel a la base. Què pots afirmar només amb aquestes dades? A: sempre obtens triangles semblants; B: la raó sempre és 1/2; C: pots multiplicar qualsevol costat per 2; D: no pots justificar la semblança amb el criteri de les paral·leles.','D','El paral·lelisme permet igualar els angles corresponents.', 'Sense aquesta condició, no es pot invocar aquest cas de Tales.')]
    ])
  ];
  root.MIMesuraMasteryTales3ESO=Object.freeze({tasks,create:()=>root.MIPracticeMastery.create(tasks,{key}),restart(){root.MIPracticeMastery.clear(key);return this.create();}});
})(window);
