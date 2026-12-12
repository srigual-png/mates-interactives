(function(root){
  'use strict';
  const topicId='sistemes4t',key='mi.4eso.algebraic.sistemes4t.domini.v1';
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
  const family=(id,level,familyAnchor,entries)=>({id,family:id,level,cases:entries.map(([key,make])=>({id:key,make:()=>({...make(),type:id,topicId,course:'4t',familyAnchor:({"eliminar-amb-suma": "reduccio", "comprovar-parell": "comprovacio", "classificar-per-equivalencia": "interpretacio"})[key]||familyAnchor})}))});
  const pq=(q,x,y,g,e)=>qa(q,pair(x,y),[pair(x+1,y),pair(x,y-1),pair(x-1,y+1)],g,e);
  const nq=(q,v,g,e,d=1)=>qa(q,v,[v-d,v+d,v+2*d],g,e);
  const tasks=[

    family('resoldre-i-verificar',1,'substitucio',[
      ['substituir-recta',()=>{const x=R(2,6),b=R(2,4),m=R(2,4),y=m*x+b;return pq(`Resol el sistema y = ${m}x + ${b}, x + y = ${x+y}. Dona (x, y).`,x,y,'Substitueix y en la segona equació.',`(${m}+1)x + ${b} = ${x+y}, i el parell és ${pair(x,y)}.`);}],
      ['eliminar-amb-suma',()=>{const x=R(4,8),y=R(1,3);return pq(`Resol x + y = ${x+y}, x − y = ${x-y}. Dona (x, y).`,x,y,'Suma les equacions per eliminar y.',`2x = ${2*x}; després y = ${x+y} − ${x} = ${y}.`);}],
      ['comprovar-parell',()=>{const x=R(2,6),y=R(4,8);return pq(`Quin parell (x, y) compleix simultàniament 2x + y = ${2*x+y} i x = ${x}?`,x,y,'Assegura’t que cada equació es compleixi, no només una.',`Fixem x = ${x}; y = ${2*x+y} − 2·${x} = ${y}.`);}]
    ]),
    family('model-i-classificacio',2,'problemes',[
      ['entrades-dos-preus',()=>{const a=R(2,6),b=R(1,4),u=R(3,6),v=u+R(2,4);return nq(`Es venen ${a+b} entrades: unes de ${u} € i unes de ${v} €. La recaptació és ${a*u+b*v} €. Quantes entrades cares s’han venut?`,b,'Fes servir el total d’entrades en l’equació dels diners.',`Si x és el nombre d’entrades cares, ${u}·(${a+b}−x)+${v}x=${a*u+b*v}. Resulta x = ${b}.`);}],
      ['classificar-per-equivalencia',()=>{const k=R(2,5),c=R(5,9),same=R(0,1);return qa(`Quantes solucions reals té el sistema x + y = ${c}, ${k}x + ${k}y = ${k*c+same}?`,same?'cap':'infinites',[same?'infinites':'cap','una','dues'],'Divideix la segona equació pel factor comú i compara les dues.',same?'El mateix x + y hauria de tenir dos valors diferents: és incompatible.':'Les dues equacions descriuen la mateixa recta.',same?['0','zero','cap solució']:['infinites solucions']);}],
      ['parametre-per-tall-donat',()=>{const x=R(2,4),y=R(3,7),m=R(2,5);return nq(`Les rectes y = ${m}x + b i x + y = ${x+y} s’han de tallar en un punt amb x = ${x}. Quin b ho permet?`,y-m*x,'Troba y a la segona recta; després aïlla b a la primera.',`y = ${x+y} − ${x} = ${y}. b = ${y} − ${m}·${x} = ${y-m*x}.`);}]
    ])
  ];
  root.MIAlgebraicSistemesMastery4ESO=Object.freeze({tasks,create:()=>root.MIPracticeMastery.create(tasks,{key}),restart(){root.MIPracticeMastery.clear(key);return this.create();}});
})(window);
