/* Tasques de pràctica progressiva amb paràmetres que varien en els reintents. */
(function(root){
  'use strict';
  const topicId='pascal4t',key='mi.4eso.numeric.pascal4t.domini.v1';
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
  const C=(n,k)=>{if(k<0||k>n)return 0;let x=1;for(let i=1;i<=k;i++)x=x*(n-i+1)/i;return Math.round(x);};
  const tasks=[
    family('construccio-local',1,'construccio',[
      ['pares',()=>{const n=r(5,9),k=r(2,n-2),a=C(n-1,k-1),b=C(n-1,k);return numeric(`En dues posicions veïnes de la fila anterior hi ha ${a} i ${b}. Quin valor hi ha just a sota, entre totes dues, a la fila següent?`,a+b,'Cada posició interior suma les dues veïnes de dalt.',`${a} + ${b} = ${a+b}.`);}],
      ['extrems',()=>{const n=r(4,9);return numeric(`La fila ${n} del triangle es compta des de la fila 0, que és «1». Quants nombres hi ha a tota la fila ${n}, incloent-hi els dos extrems?`,n+1,'La fila 0 té un terme; cada fila n’afegeix un.',`La fila ${n} té ${n} + 1 = ${n+1} termes.`);}],
      ['regla-inversa',()=>{const n=r(6,9),k=r(2,n-2),a=C(n-1,k-1),b=C(n-1,k);return numeric(`Una casella del triangle val ${a+b}. Una de les dues caselles de dalt que la formen val ${a}. Quant val l’altra?`,b,'Desfés la suma per trobar el segon sumand.',`${a+b} − ${a} = ${b}.`);}]
    ]),
    family('simetria-i-suma',1,'simetria',[
      ['posicio-reflectida',()=>{const n=r(5,9);return numeric(`A la fila ${n}, numerem les caselles de l’esquerra a la dreta des de 0 fins a ${n}. Quina posició és simètrica de la posició 1?`,n-1,'Reflecteix la posició respecte del centre.',`${n} − 1 = ${n-1}.`);}],
      ['valor-reflectit',()=>{const n=r(5,9),a=C(n,2);return numeric(`A la fila ${n}, el tercer terme des de l’esquerra és ${a}. Quin és el tercer terme des de la dreta?`,a,'Els termes a la mateixa distància dels extrems són iguals.',`Per simetria, és ${a}.`);}],
      ['suma-fila',()=>{const n=r(3,8);return numeric(`La fila única «1» es numera amb el 0. Quina és la suma de tots els termes de la fila ${n}?`,2**n,'La suma de la fila n és una potència de 2.',`2^${n} = ${2**n}.`);}]
    ]),
    family('deduir-la-fila',2,'suma',[
      ['potencia-inversa',()=>{const n=r(4,8);return numeric(`Els termes d’una fila sumen ${2**n}. Quin número té la fila si la primera és la 0?`,n,'Troba la potència de 2 que dona la suma.',`${2**n} = 2^${n}; és la fila ${n}.`);}],
      ['termes-interiors',()=>{const n=r(4,8);return numeric(`Quina és la suma dels termes interiors, sense els dos extrems, a la fila ${n}?`,2**n-2,'Calcula la suma de tota la fila i treu els dos uns.',`2^${n} − 1 − 1 = ${2**n-2}.`);}],
      ['coeficient-amb-dues-dades',()=>{const n=r(6,9);return numeric(`Una fila té ${n+1} termes. Quant val la suma dels segons termes, comptats un des de cada extrem?`,2*n,'Deduïx el número de fila; el segon terme és aquest número i val igual als dos costats.',`La fila és ${n} i els dos termes valen ${n}. Sumant-los obtenim ${2*n}.`);}]
    ]),
    family('seleccio-sense-ordre',2,'seleccions',[
      ['tria-un-grup',()=>{const n=r(5,9);return numeric(`Es vol fer una comissió de dues persones entre ${n} voluntaris. Quantes comissions hi ha si no es distingeixen càrrecs?`,C(n,2),'Parelles AB i BA són el mateix grup.',`Hi ha ${n} · ${n-1} tries ordenades; dividim per 2: ${C(n,2)}.`);}],
      ['complement',()=>{const n=r(5,9);return numeric(`D’entre ${n} activitats se’n programen totes menys dues. Quantes programacions diferents hi ha si l’ordre no importa?`,C(n,2),'És més senzill triar les dues que es descarten.',`El nombre de maneres de descartar-ne dues és ${n} · ${n-1} ÷ 2 = ${C(n,2)}.`);}],
      ['membre-obligatori',()=>{const n=r(6,9);return numeric(`Un grup de tres s’ha de formar d’entre ${n} persones, i l’Aina hi ha de ser segur. Quants grups diferents hi ha?`,C(n-1,2),'Fixa l’Aina i compta parelles entre la resta.',`Triem 2 persones entre les altres ${n-1}: ${n-1} · ${n-2} ÷ 2 = ${C(n-1,2)}.`);}]
    ])
  ];
  root.MINumericPascalMastery4ESO=Object.freeze({tasks,create:()=>root.MIPracticeMastery.create(tasks,{key}),restart(){root.MIPracticeMastery.clear(key);return this.create();}});
})(window);
