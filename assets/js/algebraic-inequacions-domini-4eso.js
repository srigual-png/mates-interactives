(function(root){
  'use strict';
  const topicId='inequacions4t',key='mi.4eso.algebraic.inequacions4t.domini.v1';
  const R=(a,b)=>a+Math.floor(Math.random()*(b-a+1));
  const norm=s=>String(s).trim().toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/−/g,'-').replace(/\s+/g,'');
  const pair=(x,y)=>'('+x+', '+y+')';
  function qa(question,correct,wrong,guide,explain,alts=[]){
    const val=String(correct),options=[val,...wrong.map(String)];
    for(let i=options.length-1;i>0;i--){const j=R(0,i);[options[i],options[j]]=[options[j],options[i]];}
    const valid=[val,...alts];if(val.startsWith('('))valid.push(val.slice(1,-1),val.replace(',',';'),val.slice(1,-1).replace(',',';'));
    return {question,correct:val,options,guide:[guide],solution:[explain],allowOpen:true,openHint:'Escriu el resultat en la forma demanada.',
      coverageOpenCheck:s=>valid.some(a=>norm(a)===norm(s))};
  }
  const family=(id,level,familyAnchor,entries)=>({id,family:id,level,cases:entries.map(([key,make])=>({id:key,make:()=>({...make(),type:id,topicId,course:'4t',familyAnchor:({"pertinenca-interval": "intervals"})[key]||familyAnchor})}))});
  const pq=(q,x,y,g,e)=>qa(q,pair(x,y),[pair(x+1,y),pair(x,y-1),pair(x-1,y+1)],g,e);
  const nq=(q,v,g,e,d=1)=>qa(q,v,[v-d,v+d,v+2*d],g,e);
  const tasks=[

    family('aillar-i-interpretar',1,'incognita',[
      ['minim-enter',()=>{const k=R(2,5),a=R(3,8),c=R(1,4);return nq(`Quin és el menor enter que compleix ${k}x + ${c} ≥ ${k*a+c}?`,a,'Aïlla x. El signe inclou el valor de frontera.',`x ≥ ${a}, de manera que el mínim és ${a}.`);}],
      ['dividir-per-negatiu',()=>{const a=R(3,8),k=R(2,6);return nq(`Quin és l’enter més gran que compleix −${k}x > −${k*a}?`,a-1,'En dividir per un nombre negatiu es gira el signe.',`x < ${a}; el més gran és ${a-1}.`);}],
      ['pertinenca-interval',()=>{const a=R(2,6),b=a+1;return nq(`Quants enters hi ha a l’interval (${a}, ${b}]?`,1,'El parèntesi exclou el primer extrem i el claudàtor inclou el segon.',`L’únic enter és ${b}.`);}]
    ]),
    family('fronteres-i-regio',2,'semipla',[
      ['extrem-a-la-interseccio',()=>{const a=R(2,5),b=R(3,6),x=b-a;return pq(`Les fronteres de x + y ≥ ${b} i y ≤ ${a} es tallen en un punt. Quin (x, y)?`,x,a,'Escriu les fronteres com a igualtats i substitueix.',`A y = ${a}, x = ${b} − ${a} = ${x}.`);}],
      ['enters-de-regio',()=>{const a=R(2,5),b=R(2,6);return nq(`Quants punts de coordenades enteres compleixen x = ${a}, y ≥ 0 i x + y < ${a+b}?`,b,'Amb x fixa, combina les desigualtats que queden per a y.',`y pot anar de 0 a ${b-1}. Són ${b} punts.`);}],
      ['pressupost-sota-restriccio',()=>{const b=R(3,7),u=R(2,5),fare=R(5,9);return nq(`Tens ${fare+b*u+1} € de pressupost, pagues ${fare} € d’entrada i ${u} € per activitat. Quin màxim d’activitats pots pagar?`,b,'Resta el cost fix; els usos han de ser enters i no superar el pressupost.',`Queden ${b*u+1} €. En dividir per ${u} i agafar la part entera obtenim ${b}.`);}]
    ])
  ];
  root.MIAlgebraicInequacionsMastery4ESO=Object.freeze({tasks,create:()=>root.MIPracticeMastery.create(tasks,{key}),restart(){root.MIPracticeMastery.clear(key);return this.create();}});
})(window);
