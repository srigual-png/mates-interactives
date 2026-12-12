(function(root){
  'use strict';
  const topicId='elementsRectaAmpB',key='mi.4eso.espacial.elementsRectaAmpB.domini.v1';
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
  const family=(id,level,familyAnchor,entries)=>({id,family:id,level,cases:entries.map(([key,make])=>({id:key,make:()=>({...make(),type:id,topicId,course:'4t',familyAnchor:({"tall-amb-x": "talls", "pendent-des-vector": "director", "talls-i-pendent": "talls"})[key]||familyAnchor})}))});
  const pq=(q,x,y,g,e)=>qa(q,pair(x,y),[pair(x+1,y),pair(x,y-1),pair(x-1,y+1)],g,e);
  const nq=(q,v,g,e,d=1)=>qa(q,v,[v-d,v+d,v+2*d],g,e);
  const tasks=[

    family('llegir-elements',1,'pendent',[
      ['pendent-reduida',()=>{const m=R(2,6),b=R(2,7);return nq(`Quin és el pendent de y = −${m}x + ${b}?`,-m,'El pendent és el coeficient de x.',`El coeficient de x és ${-m}.`);}],
      ['tall-amb-x',()=>{const m=R(2,4),x=R(3,7);return nq(`Quina abscissa x té el tall de y = ${m}x − ${m*x} amb l’eix X?`,x,'Al tall amb l’eix X, y = 0.',`${m}x = ${m*x}, és a dir x = ${x}.`);}],
      ['pendent-des-vector',()=>{const d=R(2,4),m=R(3,5);return nq(`Un vector director és ${pair(d,-m*d)}. Quina és la pendent de la recta?`,-m,'Divideix el canvi vertical pel canvi horitzontal.',`${-m*d} ÷ ${d} = ${-m}.`);}]
    ]),
    family('relacions-i-reconstruccio',2,'relacions',[
      ['vector-parallel-amb-condicio',()=>{const k=R(2,5),m=R(3,6);return pq(`Troba un vector director (x, y) paral·lel a la recta y = −${m}x + 1 que tingui la primera component igual a ${k}.`,k,-m*k,'Imposa que el quocient y/x sigui el pendent de la recta.',`y = (${-m})·${k} = ${-m*k}.`);}],
      ['perpendicular-a-general',()=>{const m=R(2,6),b=R(3,8);return nq(`La recta x − ${m}y + ${b} = 0 té una perpendicular. Quin pendent té la perpendicular?`,-m,'Aïlla y a la primera recta i pren l’invers amb signe oposat.',`m₁ = 1/${m}; m₂ = −1/m₁ = ${-m}.`);}],
      ['talls-i-pendent',()=>{const a=R(2,6),m=R(2,5);return nq(`Una recta talla X en ${pair(a,0)} i Y en ${pair(0,a*m)}. Quin és el seu pendent?`,-m,'Els talls donen dos punts. Calcula el canvi de y dividit pel canvi de x.',`m = (0 − ${a*m})/(${a} − 0) = ${-m}.`);}]
    ])
  ];
  root.MIEspacialElementsrectaMastery4ESO=Object.freeze({tasks,create:()=>root.MIPracticeMastery.create(tasks,{key}),restart(){root.MIPracticeMastery.clear(key);return this.create();}});
})(window);
