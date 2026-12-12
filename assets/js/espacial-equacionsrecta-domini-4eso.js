(function(root){
  'use strict';
  const topicId='rectesAmpA',key='mi.4eso.espacial.rectesAmpA.domini.v1';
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
  const family=(id,level,familyAnchor,entries)=>({id,family:id,level,cases:entries.map(([key,make])=>({id:key,make:()=>({...make(),type:id,topicId,course:'4t',familyAnchor:({"llegir-vectorial": "vectorial", "de-general-a-reduida": "general"})[key]||familyAnchor})}))});
  const pq=(q,x,y,g,e)=>qa(q,pair(x,y),[pair(x+1,y),pair(x,y-1),pair(x-1,y+1)],g,e);
  const nq=(q,v,g,e,d=1)=>qa(q,v,[v-d,v+d,v+2*d],g,e);
  const tasks=[

    family('formes-i-coeficients',1,'formes',[
      ['llegir-ordenada',()=>{const m=R(2,5),b=R(3,8);return nq(`Quina ordenada a l’origen té la recta y = ${m}x − ${b}?`,-b,'L’ordenada a l’origen és la imatge de x = 0.',`Quan x = 0, y = ${-b}.`);}],
      ['recta-vertical',()=>{const x=R(2,7);return qa(`Quina equació té la recta vertical que passa per ${pair(x,x+3)}?`,`x = ${x}`,[`y = ${x}`,`x = ${x+3}`,`y = ${x+3}`],'En una recta vertical x és constant.',`Tots els seus punts tenen x = ${x}.`,[`${x}=x`]);}],
      ['llegir-vectorial',()=>{const a=R(2,6),b=R(2,7),x=R(-4,4),y=R(-5,5);return pq(`La forma vectorial és (x, y) = ${pair(x,y)} + t·${pair(a,-b)}. Quin punt (x, y) correspon a t = 0?`,x,y,'El punt de partida és el que queda quan el paràmetre és zero.',`Amb t = 0 obtenim ${pair(x,y)}.`);}]
    ]),
    family('construir-forma-reduida',2,'construir',[
      ['punt-i-pendent',()=>{const m=R(2,5),x=R(2,6),b=R(-6,4);return nq(`La recta passa per ${pair(x,m*x+b)} i té pendent ${m}. A y = ${m}x + b, quin valor té b?`,b,'Substitueix el punt a la forma reduïda i aïlla b.',`b = ${m*x+b} − ${m}·${x} = ${b}.`);}],
      ['construir-des-dos-punts',()=>{const x=R(2,5),d=R(2,4),m=-R(2,5),b=R(3,8);return nq(`La recta passa per ${pair(x,m*x+b)} i ${pair(x+d,m*(x+d)+b)}. Quina ordenada a l’origen té?`,b,'Calcula el pendent a partir dels dos punts; després troba b.',`m = ${m*d}/${d} = ${m}; b = y − mx = ${b}.`);}],
      ['de-general-a-reduida',()=>{const m=R(2,5),k=R(2,4),b=R(3,8);return nq(`En convertir ${m*k}x − ${k}y + ${b*k} = 0 a y = mx + b, quin valor té b?`,b,'Aïlla y i divideix tots dos termes pel seu coeficient.',`y = (${m*k}x + ${b*k})/${k} = ${m}x + ${b}.`);}]
    ])
  ];
  root.MIEspacialEquacionsrectaMastery4ESO=Object.freeze({tasks,create:()=>root.MIPracticeMastery.create(tasks,{key}),restart(){root.MIPracticeMastery.clear(key);return this.create();}});
})(window);
