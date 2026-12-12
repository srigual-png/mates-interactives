(function(root){
  'use strict';
  const topicId='taulesRepresentacions4t',key='mi.4eso.estocastic.taulesRepresentacions4t.domini.v1';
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
  const family=(id,level,familyAnchor,entries)=>({id,family:id,level,cases:entries.map(([key,make])=>({id:key,make:()=>({...make(),type:id,topicId,course:'4t',familyAnchor:({"triar-representacio": "grafics"})[key]||familyAnchor})}))});
  const pq=(q,x,y,g,e)=>qa(q,pair(x,y),[pair(x+1,y),pair(x,y-1),pair(x-1,y+1)],g,e);
  const nq=(q,v,g,e,d=1)=>qa(q,v,[v-d,v+d,v+2*d],g,e);
  const tasks=[

    family('llegir-una-taula',1,'taules',[
      ['cel-la-conjunta',()=>{const a=R(4,9),b=R(3,8),c=R(2,7),d=R(2,6);return nq(`<table><caption>Transport segons grup</caption><tr><th>Grup</th><th>Bici</th><th>Bus</th></tr><tr><th>A</th><td>${a}</td><td>${b}</td></tr><tr><th>B</th><td>${c}</td><td>${d}</td></tr></table> Quants alumnes del grup B van en bici?`,c,'Creua la fila B i la columna Bici.',`A la casella indicada hi ha ${c} alumnes.`);}],
      ['marge-de-columna',()=>{const a=R(4,9),b=R(3,8),c=R(2,7),d=R(2,6);return nq(`<table><caption>Transport segons grup</caption><tr><th>Grup</th><th>Bici</th><th>Bus</th></tr><tr><th>A</th><td>${a}</td><td>${b}</td></tr><tr><th>B</th><td>${c}</td><td>${d}</td></tr></table> Quants alumnes en total van en bus?`,b+d,'Suma tota la columna Bus.',`${b} + ${d} = ${b+d}.`);}],
      ['reconstruir-cella',()=>{const a=R(5,11),b=R(4,9);return nq(`Una fila té un total de ${a+b} alumnes. ${a} van en bici i la resta en bus. Quin recompte va a la casella Bus d’aquesta fila?`,b,'La suma de les dues caselles de la fila ha de donar el total.',`${a+b} − ${a} = ${b}.`);}]
    ]),
    family('comparar-percentatges-i-grafics',2,'percentatges',[
      ['taxa-per-grup',()=>{const k=R(2,5);return nq(`Al grup A, ${3*k} de ${5*k} alumnes van en bici. Al grup B, ${4*k} de ${10*k}. Quants punts percentuals més té A que B?`,20,'Calcula dins de cada grup i resta en punts percentuals.','A: 60%. B: 40%. Diferència: 20 punts percentuals.',5);}],
      ['invertir-percentatge-de-fila',()=>{const k=R(2,7),p=[20,25,40][R(0,2)],n=20*k;return nq(`Un grup té ${n} alumnes. El ${p}% va en bici. Quants alumnes hi van?`,n*p/100,'Multiplica el total del grup pel percentatge en forma decimal.',`${n}·${p}/100 = ${n*p/100}.`);}],
      ['triar-representacio',()=>qa('Dos cursos de mida diferent tenen les categories bus, bici i a peu. Vols comparar el perfil relatiu de cada curs. Tria: barres de percentatges, barres de recomptes, núvol de punts o histograma.','barres de percentatges',['barres de recomptes','núvol de punts','histograma'],'Normalitza cada curs pel seu propi total abans de comparar.','Amb percentatges compares composició i no grandària del curs.',['barres percentuals','barres del 100%','barres apilades al 100%'])]
    ])
  ];
  root.MIEstocasticTaulesrepMastery4ESO=Object.freeze({tasks,create:()=>root.MIPracticeMastery.create(tasks,{key}),restart(){root.MIPracticeMastery.clear(key);return this.create();}});
})(window);
