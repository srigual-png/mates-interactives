/* Tasques de pràctica progressiva amb paràmetres que varien en els reintents. */
(function(root){
  'use strict';
  const topicId='operacions4t',key='mi.4eso.numeric.operacions4t.domini.v1';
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
  const tasks=[
    family('operacio-exacta',1,'jerarquia',[
      ['parentesis',()=>{const a=r(3,8),b=r(2,5),c=r(2,6);return numeric(`Calcula ${a} · (${b} − ${c}).`,a*(b-c),'Resol els parèntesis primer.',`${b} − ${c} = ${f(b-c)}; ${a} · ${f(b-c)} = ${f(a*(b-c))}.`);}],
      ['potencia',()=>{const a=r(2,6),b=r(2,5);return numeric(`Calcula ${a}² − 2 · ${b}.`,a*a-2*b,'Potència, multiplicació i resta, en aquest ordre.',`${a*a} − ${2*b} = ${f(a*a-2*b)}.`);}],
      ['amb-fraccio',()=>{const a=r(3,7),b=r(3,8),n=(a+2)/b;return numeric(`Calcula ${a}/${b} + 2/${b}.`,n,'El denominador comú és el mateix que ja tenen les fraccions.',`Sumem els numeradors i mantenim el denominador: ${a+2}/${b} = ${frac(a+2,b)}.`,{delta:1,answer:frac(a+2,b),hint:'Admet un decimal exacte o una fracció equivalent.'});}]
    ]),
    family('operar-amb-propietats',1,'propietats',[
      ['distributiva',()=>{const a=r(2,8),b=r(4,8);return numeric(`Calcula ${a} · ${b} + ${a} · 3 agrupant els factors comuns.`,a*(b+3),'Treu el factor que es repeteix.',`${a} · (${b} + 3) = ${a} · ${b+3} = ${a*(b+3)}.`);}],
      ['oposats',()=>{const a=r(3,8),b=r(2,9);return numeric(`Calcula ${a} + ${b} − ${a} sense fer totes les operacions per ordre.`,b,'Agrupa el nombre i l’oposat.',`${a} − ${a} = 0; queda ${b}.`);}],
      ['factor-comu-divisio',()=>{const a=r(3,7),b=r(2,8),c=r(2,7);return numeric(`Calcula (${a*b} + ${a*c}) ÷ ${a} aprofitant que els dos sumands són múltiples de ${a}.`,b+c,'Divideix els dos sumands pel mateix divisor.',`${a*b} ÷ ${a} = ${b} i ${a*c} ÷ ${a} = ${c}; la suma és ${b+c}.`);}]
    ]),
    family('estimar-i-acotar',2,'estimar',[
      ['suma-de-cotes',()=>{const a=r(2,7),b=r(3,8);return numeric(`Si ${a} < x < ${a+1} i ${b} < y < ${b+1}, quina cota estricta inferior s’obté per a x + y sumant les cotes inferiors donades?`,a+b,'Per fer una fita inferior de la suma, usa els dos mínims.',`x + y > ${a} + ${b} = ${a+b}.`);}],
      ['resta-cota-superior',()=>{const a=r(8,15),b=r(2,6);return numeric(`Si ${a} < x < ${a+1} i ${b} < y < ${b+1}, quina cota estricta superior s’obté per x − y restant les cotes adequades donades?`,a+1-b,'Pren el límit superior de x i el límit inferior de y.',`x − y < ${a+1} − ${b} = ${a+1-b}.`);}],
      ['producte-ordre',()=>{const a=r(4,8),b=r(2,6),c=a*b;return numeric(`Quina de les opcions ${c}, ${c-5}, ${c+5} i ${c+10} és l’estimació més propera al producte ${a},1 · ${b},1?`,c,'Fes primer un producte senzill i estima les dècimes que hi afegeixes.',`El producte és ${f((a+0.1)*(b+0.1))}; l’opció més propera és ${c}.`,{delta:5});}]
    ]),
    family('arrodonir-en-el-moment-correcte',2,'arrodonir',[
      ['sumar-abans',()=>{const a=r(3,8),b=r(2,9);return numeric(`Suma ${a},04 i ${b},04. Arrodoneix el resultat final a les dècimes.`,a+b+0.1,'Suma amb totes les xifres abans d’arrodonir.',`La suma exacta és ${a+b},08; a les dècimes dona ${a+b},1.`,{delta:0.1});}],
      ['multiplicar-abans',()=>{const a=r(2,7);return numeric(`Hi ha ${a} trams d’1,048 m cadascun. Quina llargada total, arrodonida a dècimes, se n’obté?`,Math.round(a*1.048*10)/10,'Multiplica per tots els trams abans d’escollir la precisió.',`La longitud exacta és ${f(a*1.048)} m; a dècimes resulta ${f(Math.round(a*1.048*10)/10)} m.`,{delta:0.1});}],
      ['restar-abans',()=>{const a=r(8,13),b=r(2,5);return numeric(`Calcula ${a},095 − ${b},019. Comunica el resultat arrodonit a centèsimes.`,a-b+0.08,'No arrodoneixis cada operand.',`La diferència exacta és ${a-b},076, que a centèsimes dona ${a-b},08.`,{delta:0.01});}]
    ]),
    family('model-multiplicatiu',2,'patrons',[
      ['creixements',()=>{const a=100*r(2,5);return numeric(`Una quantitat de ${a} augmenta un 10% i després un 20%. Quin valor final s’obté?`,a*1.32,'Multiplica pel factor de cada pas, aplicat a la quantitat nova.',`${a} · 1,1 · 1,2 = ${f(a*1.32)}.`,{delta:a*0.02});}],
      ['desfer-creixement',()=>{const a=80*r(2,7);return numeric(`Després d’augmentar un 25%, un valor és ${a*1.25}. Quin era el valor abans del canvi?`,a,'Desfés el factor 1,25 amb una divisió.',`${a*1.25} ÷ 1,25 = ${a}.`,{delta:10});}],
      ['percentatge-net',()=>{const a=100*r(2,5);return numeric(`Un índex de ${a} puja un 20% i després baixa un 10%. Quin és el canvi net en percentatge? Escriu el nombre sense el signe %.`,8,'El resultat no es troba sumant percentatges: usa 1,20 · 0,90.',`La nova quantitat és ${a} · 1,08 = ${a*1.08}; l’augment net és del 8%.`,{delta:2});}]
    ])
  ];
  root.MINumericOperacionsMastery4ESO=Object.freeze({tasks,create:()=>root.MIPracticeMastery.create(tasks,{key}),restart(){root.MIPracticeMastery.clear(key);return this.create();}});
})(window);
