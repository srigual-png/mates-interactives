(function(root){
  'use strict';
  const topicId='comparacioDistribucions4t',key='mi.4eso.estocastic.comparacioDistribucions4t.domini.v1';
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
  const family=(id,level,familyAnchor,entries)=>({id,family:id,level,cases:entries.map(([key,make])=>({id:key,make:()=>({...make(),type:id,topicId,course:'4t',familyAnchor:({"rang-interquartilic": "dispersio", "mesura-resistent": "atipics"})[key]||familyAnchor})}))});
  const pq=(q,x,y,g,e)=>qa(q,pair(x,y),[pair(x+1,y),pair(x,y-1),pair(x-1,y+1)],g,e);
  const nq=(q,v,g,e,d=1)=>qa(q,v,[v-d,v+d,v+2*d],g,e);
  const tasks=[

    family('mesures-de-dades',1,'centralitat',[
      ['mitjana',()=>{const k=R(4,12);return nq(`Calcula la mitjana de ${k-3}, ${k-1}, ${k+1} i ${k+3}.`,k,'Suma les quatre dades i divideix per quatre.',`La suma val ${4*k}; dividint per 4 dona ${k}.`);}],
      ['mediana-amb-ordre',()=>{const k=R(4,12);return nq(`Calcula la mediana de ${k+5}, ${k-3}, ${k}, ${k+1} i ${k-1}.`,k,'Ordena primer; amb cinc dades la mediana és la tercera.',`L’ordre és ${k-3}, ${k-1}, ${k}, ${k+1}, ${k+5}.`);}],
      ['rang-interquartilic',()=>{const q=R(4,11),d=R(3,8);return nq(`Si Q₁ = ${q} i Q₃ = ${q+d}, quin és el rang interquartílic?`,d,'Resta el primer quartil del tercer.',`${q+d} − ${q} = ${d}.`);}]
    ]),
    family('triar-i-comparar-mesures',2,'interpretacio',[
      ['mateixa-centralitat-dispersa',()=>{const m=R(6,11);return qa(`Les dades d’A són ${m-1}, ${m}, ${m+1}; les de B són ${m-5}, ${m}, ${m+5}. Quin grup és més homogeni segons el rang? Respon A, B, iguals o no es pot saber.`,'A',['B','iguals','no es pot saber'],'Les mitjanes coincideixen; calcula els rangs.',`A té rang 2 i B té rang 10; A està més concentrat.`);}],
      ['mesura-resistent',()=>{const x=R(6,10);return qa(`A les dades ${x-1}, ${x}, ${x+1} afegim ${x-2} i un valor atípic ${x+40}. Quina mesura de centralitat resisteix millor l’atípic? Respon mitjana, mediana, rang o màxim.`,'mediana',['mitjana','rang','màxim'],'Ordena les cinc dades i observa quin valor queda al centre.','La mediana continua sent el valor central; la mitjana s’estira cap a l’atípic.',['la mediana']);}],
      ['mitjana-combinada',()=>{const m=R(5,12);return nq(`Un grup de 10 alumnes té mitjana ${m}; un de 20 en té ${m+3}. Quina mitjana tenen junts?`,m+2,'Pondera cada mitjana per la grandària del grup.',`(10·${m} + 20·${m+3})/30 = ${m+2}.`);}]
    ])
  ];
  root.MIEstocasticComparaciodistMastery4ESO=Object.freeze({tasks,create:()=>root.MIPracticeMastery.create(tasks,{key}),restart(){root.MIPracticeMastery.clear(key);return this.create();}});
})(window);
