(function(root){
  'use strict';
  const topicId='analisiFunc4t',key='mi.4eso.algebraic.analisiFunc4t.domini.v1';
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
  const family=(id,level,familyAnchor,entries)=>({id,family:id,level,cases:entries.map(([key,make])=>({id:key,make:()=>({...make(),type:id,topicId,course:'4t',familyAnchor:({"maxim-taula": "maxims", "domini-discret": "domini", "interpolacio": "predir", "model-deixa-de-ser-valid": "validar"})[key]||familyAnchor})}))});
  const pq=(q,x,y,g,e)=>qa(q,pair(x,y),[pair(x+1,y),pair(x,y-1),pair(x-1,y+1)],g,e);
  const nq=(q,v,g,e,d=1)=>qa(q,v,[v-d,v+d,v+2*d],g,e);
  const tasks=[

    family('llegir-el-comportament',1,'creixement',[
      ['tram-creixent',()=>{const a=R(2,5),b=R(5,9);return qa(`Una funció dibuixa els segments que uneixen successivament (0, ${a}), (1, ${b}), (2, ${a}) i (3, 0). En quin d’aquests intervals creix?`,'[0, 1]',['[1, 2]','[2, 3]','[1, 3]'],'Segueix la gràfica d’esquerra a dreta i busca el tram que puja.','Només puja de x = 0 a x = 1.',['0 a 1','0,1','[0;1]']);}],
      ['maxim-taula',()=>{const a=R(4,8);return nq(`Les temperatures observades a cinc hores són ${a}, ${a+3}, ${a+5}, ${a+2} i ${a-1}. Quin és el màxim observat?`,a+5,'Compara els valors de sortida, no les hores.',`El més gran és ${a+5}.`);}],
      ['domini-discret',()=>{const a=R(5,12);return nq(`Un model dona el nombre de llibres comprats cada dia, des del dia 1 fins al ${a}. Quants valors enters de temps té el domini?`,a,'El domini és el conjunt de dies que s’han inclòs.',`Els dies 1 a ${a} són ${a} entrades.`);}]
    ]),
    family('modelitzar-i-predir',2,'models',[
      ['punt-dindiferencia',()=>{const a=R(2,4),d=R(2,5),b=R(2,7),n=R(4,9);return nq(`Un abonament, sense fer cap visita, costa ${b+d*n} €. Amb quatre visites ha costat ${b+d*n+4*a} €. L’alternativa costa ${b} € inicials més ${a+d} € per visita. Quin és el nombre mínim enter de visites a partir del qual l’abonament surt estrictament més barat?`,n+1,'Infereix el cost per visita de l’abonament, busca el punt d’igualtat i després aplica la desigualtat estricta.',`L’abonament puja ${4*a} € per 4 visites: ${a} € per visita. S’igualen amb ${n}; surt més barat a partir de ${n+1}.`);}],
      ['interpolacio',()=>{const m=R(2,5),b=R(3,9),a=R(2,6);return nq(`Un dipòsit es buida de manera lineal entre l’hora ${a}, amb ${b+4*m} L, i l’hora ${a+4}, amb ${b} L. Quants litres hi ha a l’hora ${a+2}?`,b+2*m,'L’instant és al mig dels dos; cal interpolar linealment.',`Interpolant s’obté (${b+4*m} + ${b})/2 = ${b+2*m} L.`);}],
      ['model-deixa-de-ser-valid',()=>{const m=R(2,6),t=R(5,9);return nq(`Un model lineal dona V(t) = ${m*t} − ${m}t litres en un dipòsit. A partir de quin temps frontera t els valors posteriors serien físicament impossibles?`,t,'Un volum no pot ser negatiu; troba quan el model dona exactament zero.',`V(t) s’anul·la a t = ${t}; després donaria un volum negatiu.`);}]
    ])
  ];
  root.MIAlgebraicAnalisifuncMastery4ESO=Object.freeze({tasks,create:()=>root.MIPracticeMastery.create(tasks,{key}),restart(){root.MIPracticeMastery.clear(key);return this.create();}});
})(window);
