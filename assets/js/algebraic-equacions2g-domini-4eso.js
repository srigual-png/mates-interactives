(function(root){
  'use strict';
  const topicId='equacions2g4t',key='mi.4eso.algebraic.equacions2g4t.domini.v1';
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
  const family=(id,level,familyAnchor,entries)=>({id,family:id,level,cases:entries.map(([key,make])=>({id:key,make:()=>({...make(),type:id,topicId,course:'4t',familyAnchor:({"arrels-per-suma-i-producte": "factoritzacio", "rectangle-condicio-positiva": "problemes"})[key]||familyAnchor})}))});
  const pq=(q,x,y,g,e)=>qa(q,pair(x,y),[pair(x+1,y),pair(x,y-1),pair(x-1,y+1)],g,e);
  const nq=(q,v,g,e,d=1)=>qa(q,v,[v-d,v+d,v+2*d],g,e);
  const tasks=[

    family('arrels-incompletes',1,'incompletes',[
      ['quadrats-arrel-positiva',()=>{const a=R(3,8);return nq(`Quina és l’arrel positiva de x² − ${a*a} = 0?`,a,'Aïlla x² i pren l’arrel positiva.',`x² = ${a*a}; l’arrel positiva és ${a}.`);}],
      ['extreure-factor-comu',()=>{const a=R(2,7);return nq(`Una solució de x² − ${a}x = 0 és x = 0. Quina és l’altra?`,a,'Factoritza una x i iguala l’altre factor a zero.',`x(x − ${a}) = 0; la solució no nul·la és ${a}.`);}],
      ['comptar-arrels-impossibles',()=>{const a=R(3,10);return nq(`Quantes solucions reals té x² + ${a} = 0?`,0,'Cap quadrat d’un nombre real és negatiu.',`Demanaria x² = ${-a}; hi ha 0 solucions reals.`);}]
    ]),
    family('equacions-completes-i-context',2,'discriminant',[
      ['arrels-per-suma-i-producte',()=>{const a=R(2,5),b=R(6,9);return nq(`Quina és l’arrel més gran de x² − ${a+b}x + ${a*b} = 0?`,b,'Busca dos nombres que sumin el coeficient amb signe canviat i tinguin el producte esperat.',`(x − ${a})(x − ${b}) = 0; la més gran és ${b}.`);}],
      ['parametre-per-arrel-doble',()=>{const k=R(2,7);return nq(`Per a quin valor de c l’equació x² − ${2*k}x + c = 0 té una única arrel real?`,k*k,'Per a una arrel doble, el discriminant és zero.',`(${2*k})² − 4c = 0, de manera que c = ${k*k}.`);}],
      ['rectangle-condicio-positiva',()=>{const a=R(4,8),d=R(2,5);return nq(`Un rectangle fa ${d} m més de llarg que d’ample i té àrea ${a*(a+d)} m². Quina amplada té, en metres?`,a,'Si x és l’amplada, l’àrea és x(x+d); només és vàlida una arrel positiva.',`Les arrels són ${a} i ${-a-d}. L’amplada és ${a} m.`);}]
    ])
  ];
  root.MIAlgebraicEquacions2gMastery4ESO=Object.freeze({tasks,create:()=>root.MIPracticeMastery.create(tasks,{key}),restart(){root.MIPracticeMastery.clear(key);return this.create();}});
})(window);
