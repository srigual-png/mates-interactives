/* Tasques de pràctica progressiva amb paràmetres que varien en els reintents. */
(function(root){
  'use strict';
  const topicId='mesuresIndirectes4t',key='mi.4eso.mesura.mesuresIndirectes4t.domini.v1';
  const r=(a,b)=>a+Math.floor(Math.random()*(b-a+1));
  const f=n=>String(Math.round(n*1e8)/1e8).replace('.',',').replace('-','−');
  const g=(a,b)=>b?g(b,a%b):Math.abs(a),frac=(a,b)=>{const d=g(a,b);return b/d===1?String(a/d):a/d+'/'+b/d;};
  const normal=s=>String(s).trim().toLowerCase().replace(/−/g,'-').replace(/\s+/g,'').replace(',','.');
  function shuffled(a){for(let i=a.length-1;i>0;i--){const j=r(0,i);[a[i],a[j]]=[a[j],a[i]];}return a;}
  function value(s){const t=normal(s);if(/^[+-]?\d+\/\d+$/.test(t)){const [a,b]=t.split('/').map(Number);return b?a/b:NaN;}
    return /^[+-]?(?:\d+(?:\.\d+)?|\.\d+)$/.test(t)?Number(t):NaN;}
  function numeric(question,n,guide,explain,{delta=1,answer=f(n),hint='Escriu només el resultat.'}={}){
    return {question,correct:answer,options:shuffled([answer,...[-1,1,2].map(d=>f(n+d*delta))]),guide:[guide],solution:[explain],openHint:hint,
      coverageOpenCheck:s=>Math.abs(value(s)-n)<1e-10};
  }
  function family(id,level,familyAnchor,entries){
    return {id,family:id,level,cases:entries.map(([idVariant,make])=>({id:idVariant,make:()=>({...make(),type:id,topicId,course:'4t',familyAnchor,allowOpen:true})}))};
  }
  const at=d=>d*Math.PI/180,T=d=>Math.tan(at(d)),rnd=n=>Math.round(n*100)/100;
  const ncase=(question,n,guide,explain)=>numeric(question,n,guide,explain,{delta:0.1});
  const tasks=[
    family('model-directe',1,'elevacio',[
      ['elevacio-45',()=>{const d=r(7,22);return numeric(`Des del terra pla, a ${d} m de la base d’un pal vertical, veus el cim amb un angle d’elevació de 45°. Quina alçada té el pal en metres?`,d,'tan 45° = 1: els catets són iguals.',`H = ${d} · tan 45° = ${d} m.`);}],
      ['depressio-45',()=>{const h=r(12,25);return numeric(`Des d’un balcó a ${h} m sobre el terra s’observa un punt a terra amb un angle de depressió de 45°. Quina distància horitzontal hi ha fins a aquest punt?`,h,'L’angle de depressió coincideix amb l’angle d’elevació vist des del punt.',`Distància = ${h} ÷ tan 45° = ${h} m.`);}],
      ['desnivell-i-horitzontal',()=>{const d=r(5,16);return numeric(`Una rampa forma un angle de 45° amb l’horitzontal i avança ${d} m horitzontalment. Quants metres de desnivell puja?`,d,'El desnivell és el catet oposat i l’avanç és l’adjacent.',`Desnivell = ${d} · tan 45° = ${d} m.`);}]
    ]),
    family('angle-i-altura-real',2,'ulls',[
      ['sumar-altura-ulls',()=>{const d=r(9,24),a=r(25,60),h=1.6,n=rnd(h+d*T(a));return ncase(`Els ulls són a 1,6 m del terra i el cim d’un arbre es veu amb un angle d’elevació de ${a}° des de ${d} m de la base. Troba l’altura total a centèsimes de metre.`,n,'La tangent dona el desnivell des dels ulls, no des del terra.',`H = 1,6 + ${d} · tan ${a}° ≈ ${f(n)} m.`);}],
      ['distancia-desnivell-real',()=>{const h=r(10,26),a=r(28,57),n=rnd((h-1.5)/T(a));return ncase(`Un arbre de ${h} m es veu sota un angle d’elevació de ${a}° des d’uns ulls a 1,5 m de terra. Calcula la distància horitzontal a la base, a centèsimes de metre.`,n,'Resta l’altura dels ulls a l’altura total abans d’invertir la tangent.',`Distància = (${h} − 1,5) ÷ tan ${a}° ≈ ${f(n)} m.`);}],
      ['depressio-punt-elevat',()=>{const d=r(12,22),a=r(30,55),h=r(2,5),n=rnd(h+d*T(a));return ncase(`Des del mirador veus, amb depressió de ${a}°, el cim d’una columna de ${h} m. Les bases són al mateix nivell i la separació horitzontal és ${d} m. A quina altura hi ha el mirador? A centèsimes de metre.`,n,'El desnivell acabat de calcular se suma a l’altura de la columna.',`Mirador = ${h} + ${d} · tan ${a}° ≈ ${f(n)} m.`);}]
    ]),
    family('triar-model-per-distancia',2,'inaccessibles',[
      ['distancia-visual',()=>{const h=r(10,22),a=r(26,55),n=rnd(h/Math.sin(at(a)));return ncase(`El punt d’observació és a ${h} m d’altura. La visual cap a un punt a terra té depressió de ${a}°. Calcula la longitud de la visual, en metres i a centèsimes.`,n,'La visual és la hipotenusa, no el catet horitzontal.',`Visual = ${h} ÷ sin ${a}° ≈ ${f(n)} m.`);}],
      ['amplada-riu',()=>{const d=r(10,26),a=r(28,58),n=rnd(d*T(a));return ncase(`A una riba, A està just davant d’un arbre T de l’altra riba. Caminem ${d} m per la riba recta fins a B; l’angle entre BA i BT és ${a}°. Quina amplada té el riu, a centèsimes de metre?`,n,'El triangle és rectangle a A; AT és el catet oposat a l’angle de B.',`AT = ${d} · tan ${a}° ≈ ${f(n)} m.`);}],
      ['rampa-longitud-i-projeccio',()=>{const h=r(6,14),a=r(24,62),n=rnd(h*Math.cos(at(a)));return ncase(`Una passarel·la inclinada de ${h} m fa ${a}° amb l’horitzontal. Quina distància horitzontal cobreix, en metres i a centèsimes?`,n,'La longitud inclinada és la hipotenusa; busques l’adjacent.',`Projectem: ${h} · cos ${a}° ≈ ${f(n)} m.`);}]
    ]),
    family('dues-observacions',3,'dues-observacions',[
      ['mateix-costat',()=>{const d=r(8,19),a=r(42,59),b=r(22,33),n=rnd(d*T(a)*T(b)/(T(a)-T(b)));return ncase(`Dos punts a terra estan alineats amb la base d’una torre i al mateix costat, separats ${d} m. Del punt proper es veu el cim amb un angle d’elevació de ${a}°, i del llunyà amb un de ${b}°. Troba l’altura de la torre, a centèsimes de metre.`,n,'Si x és la distància propera, iguala x·tan α a (x+d)·tan β.',`H = ${d} · tan ${a}° · tan ${b}° ÷ (tan ${a}° − tan ${b}°) ≈ ${f(n)} m.`);}],
      ['costats-oposats',()=>{const d=r(22,39),a=r(31,53),b=r(35,59),n=rnd(d/(1/T(a)+1/T(b)));return ncase(`Dos observadors a terra i la base d’una torre estan alineats, amb la base entre ells. Estan separats ${d} m. Veuen el cim sota ${a}° i ${b}°. Quina altura té la torre, a centèsimes de metre?`,n,'Cada distància a la base és H/tan del seu angle; les dues juntes són la separació total.',`H = ${d} ÷ (1/tan ${a}° + 1/tan ${b}°) ≈ ${f(n)} m.`);}],
      ['separacio-desconeguda',()=>{const h=r(16,30),a=r(43,60),b=r(25,35),n=rnd(h/T(b)-h/T(a));return ncase(`Una torre mesura ${h} m. Dos punts a terra, alineats amb la base i al mateix costat, veuen el cim sota angles d’elevació ${a}° i ${b}°. Quants metres separen els punts? Arrodoneix a centèsimes.`,n,'Converteix els dos angles en distàncies a la base i resta-les.',`Separació = ${h}/tan ${b}° − ${h}/tan ${a}° ≈ ${f(n)} m.`);}]
    ])
  ];
  root.MIMesuraIndirectesMastery4ESO=Object.freeze({tasks,create:()=>root.MIPracticeMastery.create(tasks,{key}),restart(){root.MIPracticeMastery.clear(key);return this.create();}});
})(window);
