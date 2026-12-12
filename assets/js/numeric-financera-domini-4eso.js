/* Tasques de pràctica progressiva amb paràmetres que varien en els reintents. */
(function(root){
  'use strict';
  const topicId='financera4t',key='mi.4eso.numeric.financera4t.domini.v1';
  const r=(a,b)=>a+Math.floor(Math.random()*(b-a+1));
  const f=n=>String(Math.round(n*1e8)/1e8).replace('.',',').replace('-','−');
  const g=(a,b)=>b?g(b,a%b):Math.abs(a),frac=(a,b)=>{const d=g(a,b);return b/d===1?String(a/d):a/d+'/'+b/d;};
  const normal=s=>String(s).trim().toLowerCase().replace(/−/g,'-').replace(/\s+/g,'').replace(',','.');
  function shuffled(a){for(let i=a.length-1;i>0;i--){const j=r(0,i);[a[i],a[j]]=[a[j],a[i]];}return a;}
  function value(s){const t=normal(s);if(/^[+-]?\d+\/\d+$/.test(t)){const [a,b]=t.split('/').map(Number);return b?a/b:NaN;}
    return /^[+-]?(?:\d+(?:\.\d+)?|\.\d+)$/.test(t)?Number(t):NaN;}
  function numeric(question,n,guide,explain,{delta=1,answer=f(n),choices=null,hint='Escriu només el resultat.'}={}){
    return {question,correct:answer,options:shuffled(choices?choices.map(f):[answer,...[-1,1,2].map(d=>f(n+d*delta))]),guide:[guide],solution:[explain],openHint:hint,
      coverageOpenCheck:s=>Math.abs(value(s)-n)<1e-10};
  }
  function family(id,level,familyAnchor,entries){
    return {id,family:id,level,cases:entries.map(([idVariant,make])=>({id:idVariant,make:()=>({...make(),type:id,topicId,course:'4t',familyAnchor,allowOpen:true})}))};
  }
  const cents=n=>Math.round((n+Number.EPSILON)*100)/100;
  const tasks=[
    family('canvi-simple',1,'factor',[
      ['descompte',()=>{const a=10*r(4,9),p=[10,20,30][r(0,2)];return numeric(`Un article de ${a} € té un ${p}% de descompte. Quant costa després del descompte?`,a*(100-p)/100,'Multiplica pel percentatge que encara pagues.',`${a} · ${f((100-p)/100)} = ${f(a*(100-p)/100)} €.`);}],
      ['augment',()=>{const a=20*r(4,9),p=[5,10,15][r(0,2)];return numeric(`Un servei costava ${a} €. El preu puja un ${p}%. Quin és el preu nou?`,a*(100+p)/100,'El factor d’augment és 1 més el percentatge passat a decimal.',`${a} · ${f((100+p)/100)} = ${f(a*(100+p)/100)} €.`);}],
      ['desglossar',()=>{const a=25*r(2,7),p=[4,8,12][r(0,2)];return numeric(`Una compra costa ${a} € abans d’una taxa del ${p}%. Quants euros són només la taxa, sense el preu base?`,a*p/100,'Calcula només el percentatge de la base.',`${a} · ${f(p/100)} = ${f(a*p/100)} €.`);}]
    ]),
    family('interes-simple',1,'interes',[
      ['interes-guanyat',()=>{const a=100*r(4,9),p=r(2,6);return numeric(`Diposites ${a} € a interès simple del ${p}% anual durant un any. Quants euros d’interès guanyes?`,a*p/100,'Calcula el percentatge anual sobre el capital inicial.',`${a} · ${f(p/100)} = ${f(a*p/100)} €.`);}],
      ['tipus-desconegut',()=>{const a=100*r(3,8),p=r(2,6);return numeric(`Després d’un any, ${a} € han generat ${a*p/100} € d’interès simple. Quin percentatge anual s’hi aplica? Escriu el nombre sense el signe %.`,p,'Divideix l’interès pel capital i multiplica per 100.',`${a*p/100} ÷ ${a} · 100 = ${p}%.`);}],
      ['anys-coneguts',()=>{const a=100*r(3,8),p=r(2,6),n=r(2,4);return numeric(`Diposites ${a} € a interès simple del ${p}% anual durant ${n} anys. Quin interès total es guanya en euros?`,a*p*n/100,'A interès simple el capital base no canvia.',`Cada any es guanyen ${a*p/100} €; en ${n} anys, ${a*p*n/100} €.`);}]
    ]),
    family('canvis-successius',2,'successius',[
      ['descompte-i-impost',()=>{const a=100*r(2,7);return numeric(`Una compra de ${a} € rep un 20% de descompte. Després s’aplica un impost del 10% al preu rebaixat. Quin és el preu final?`,a*0.88,'Aplica el segon factor al preu després del primer canvi.',`${a} · 0,8 · 1,1 = ${f(a*0.88)} €.`,{delta:2});}],
      ['canvi-equivalent',()=>{const p=[10,20,30][r(0,2)];return numeric(`Un import augmenta un ${p}% dues vegades seguides. Quin augment únic, en percentatge, hi equival? Escriu-lo sense el signe %.`,2*p+p*p/100,'Multiplica els factors; resta 1 i expressa el canvi percentual.',`(${f(1+p/100)}² − 1) · 100 = ${f(2*p+p*p/100)}%.`);}],
      ['recuperar',()=>{const a=100*r(2,8);return numeric(`Després d’un descompte del 20% i una pujada del 25% sobre el preu rebaixat, pagues ${a} €. Quin era el preu inicial?`,a,'Calcula el factor total abans de desfer-lo.',`0,8 · 1,25 = 1: el preu inicial ja era ${a} €.`,{delta:20});}]
    ]),
    family('comissions-i-llindars',2,'decidir',[
      ['comparar-quotes',()=>{const a=100*r(3,8);return numeric(`Per un import de ${a} €, A cobra una comissió del 3% i B una comissió del 2%. En quants euros és més barata B?`,a*0.01,'Compara costos sobre la mateixa base.',`La diferència és un 1% de ${a} €, és a dir, ${a/100} €.`);}],
      ['igualar-fixa-i-variable',()=>{const k=r(4,8);return numeric(`A cobra ${k} € fixos; B cobra la comissió del 2% d’un pagament. Per a quin import en euros costa igual?`,50*k,'Iguala 0,02 per l’import a la quota fixa.',`${k} ÷ 0,02 = ${50*k} €.`,{delta:20});}],
      ['comissio-mixta',()=>{const a=100*r(2,7),k=r(2,8);return numeric(`Un càrrec inclou ${k} € fixos i un 1% de ${a} €. Quina és la comissió total en euros?`,k+a/100,'Suma la part fixa a la variable.',`${k} + ${a/100} = ${k+a/100} €.`);}]
    ]),
    family('creixement-compost',2,'creixement',[
      ['capital-final',()=>{const a=100*r(3,9);return numeric(`Un capital de ${a} € creix un 10% l’any durant dos anys, reinvertint els interessos. Quin és el capital final?`,a*1.21,'Multiplica dos cops pel factor 1,10.',`${a} · 1,1² = ${f(a*1.21)} €.`,{delta:5});}],
      ['interes-segon-any',()=>{const a=100*r(3,9);return numeric(`Diposites ${a} € al 10% anual compost. Quants euros d’interès es generen només durant el segon any?`,a*0.11,'Calcula primer el capital després del primer any.',`Després d’un any hi ha ${f(a*1.1)} €. El seu 10% són ${f(a*0.11)} €.`,{delta:2});}],
      ['deduir-anys',()=>{const a=1000*r(2,5),n=r(2,4);return numeric(`A partir de ${a} €, el capital ha arribat a ${f(a*(1.1**n))} € en anys enters, a interès compost del 10% anual. Quants anys han passat?`,n,'Divideix pel capital inicial i prova potències de 1,1.',`${f(a*(1.1**n))} ÷ ${a} = 1,1^${n}; han passat ${n} anys.`);}]
    ]),
    family('rendiment-net-comparat',3,'decidir',[
      ['comparacio-al-venciment',()=>{const a=1000*r(2,5),x=cents(a*(0.98*1.09**2-1.16));return numeric(`Per a ${a} € i dos anys, A paga un 8% anual simple sense comissió. B resta una comissió inicial del 2% i paga un 9% anual compost sobre el capital restant. Quants euros més deixa B al final? Arrodoneix a cèntims.`,x,'Compara capitals finals amb el mateix import inicial i termini.',`A = ${a} · 1,16 = ${f(a*1.16)} €. B = ${a} · 0,98 · 1,09² = ${f(cents(a*0.98*1.09**2))} €. Diferència: ${f(x)} €.`,{delta:0.1});}],
      ['comissio-maxima',()=>{const a=1100*r(1,5),x=a/11;return numeric(`Es disposa de ${a} € per a dos anys. A ofereix un 5% anual simple sense comissions. B ofereix un 10% anual compost, però la comissió inicial es descompta abans d’invertir. Quina comissió màxima en euros pot cobrar B perquè el capital final no sigui inferior al d’A?`,x,'Calcula el capital final d’A i desfés el factor 1,21 de B per trobar el mínim a dipositar.',`Per igualar A cal invertir ${a} · 1,10 ÷ 1,21 = ${a-x} € a B. La comissió màxima és ${x} €.`,{delta:25});}],
      ['primer-any-amb-avantatge',()=>{const a=1000*r(1,5),p=r(12,16)/10,z=1-p/100;return numeric(`A ofereix 11% anual simple sense comissions. B aplica primer una comissió del ${f(p)}% sobre els mateixos ${a} € i ofereix el 10% anual compost sobre el que queda. En quin dels anys 1, 2, 3 o 4 supera B per primera vegada el capital final d’A?`,4,'Calcula els factors nets de cada opció amb n = 1, 2, 3 i 4.',`A aplica 1 + 0,11n; B aplica ${f(z)} · 1,10^n. B queda per sota en els tres primers anys; al quart el factor de B és ${f(z*1.1**4)}, superior al factor 1,44 d’A.`,{choices:[1,2,3,4]});}]
    ])
  ];
  root.MINumericFinanceraMastery4ESO=Object.freeze({tasks,create:()=>root.MIPracticeMastery.create(tasks,{key}),restart(){root.MIPracticeMastery.clear(key);return this.create();}});
})(window);
