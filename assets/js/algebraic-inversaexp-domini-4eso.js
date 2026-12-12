(function(root){
  'use strict';
  const topicId='inversaExp4t',key='mi.4eso.algebraic.inversaExp4t.domini.v1';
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
  const family=(id,level,familyAnchor,entries)=>({id,family:id,level,cases:entries.map(([key,make])=>({id:key,make:()=>({...make(),type:id,topicId,course:'4t',familyAnchor:({"creixement-factor": "exp", "decreixement-dues-etapes": "exp", "recuperar-temps-exponencial": "exp", "tasca-i-productivitat": "inversa"})[key]||familyAnchor})}))});
  const pq=(q,x,y,g,e)=>qa(q,pair(x,y),[pair(x+1,y),pair(x,y-1),pair(x-1,y+1)],g,e);
  const nq=(q,v,g,e,d=1)=>qa(q,v,[v-d,v+d,v+2*d],g,e);
  const tasks=[

    family('calcular-segons-model',1,'inversa',[
      ['producte-constant',()=>{const m=R(2,5),x=R(2,6),y=R(3,8);return nq(`En y = k/x, una dada és x = ${x*m}, y = ${y}. Quin valor pren y quan x = ${x}?`,m*y,'Conserva el producte x·y.',`k = ${x*m*y}; y = ${x*m*y}/${x} = ${m*y}.`);}],
      ['creixement-factor',()=>{const a=R(3,7),r=R(2,3);return nq(`Una població inicial de ${a} organismes es multiplica per ${r} al dia. Quants n’hi ha després de dos dies?`,a*r*r,'Aplica el factor dos cops, no el sumis.',`${a}·${r}² = ${a*r*r}.`);}],
      ['decreixement-dues-etapes',()=>{const a=R(3,8);return nq(`Un dipòsit de ${4*a} litres perd la meitat del contingut que li queda al final de cada hora. Quants litres resten al cap de dues hores?`,a,'Aplica la meitat a la quantitat que queda cada vegada.',`${4*a} → ${2*a} → ${a}.`);}]
    ]),
    family('comparar-i-invertir-models',2,'taula',[
      ['reconeixer-factor',()=>{const a=R(2,5),r=R(2,4);return nq(`Tres mesures en temps igualment espaiats donen ${a}, ${a*r} i ${a*r*r}. Quin és el factor multiplicatiu constant?`,r,'Divideix un terme pel precedent, no els restis.',`El quocient és ${r} en tots dos passos.`);}],
      ['recuperar-temps-exponencial',()=>{const a=R(3,6),r=R(2,3),n=R(3,5);return nq(`Una població inicial de ${a} es multiplica per ${r} cada hora. Quan arriba exactament a ${a*r**n} organismes? Dona les hores.`,n,'Divideix pel valor inicial i busca la potència adequada del factor.',`${a*r**n}/${a} = ${r}^${n}; passen ${n} hores.`);}],
      ['tasca-i-productivitat',()=>{const m=R(3,5),x=R(2,4),y=R(3,7),e=R(1,2);return nq(`Una feina requereix ${y} hores amb ${m*x} treballadors idèntics. Al cap de ${e} hores, només en queden ${x}. Quantes hores més necessiten per acabar, si tots mantenen el ritme?`,m*(y-e),'Calcula primer la feina pendent en hores de treballador. Després divideix-la pel nou nombre de persones.',`Queden ${m*x}·(${y} − ${e}) = ${m*x*(y-e)} hores-treballador. Amb ${x} persones són ${m*(y-e)} hores més.`);}]
    ])
  ];
  root.MIAlgebraicInversaexpMastery4ESO=Object.freeze({tasks,create:()=>root.MIPracticeMastery.create(tasks,{key}),restart(){root.MIPracticeMastery.clear(key);return this.create();}});
})(window);
