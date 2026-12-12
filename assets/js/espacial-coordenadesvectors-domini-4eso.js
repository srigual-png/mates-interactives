(function(root){
  'use strict';
  const topicId='coordenadesVectors4t',key='mi.4eso.espacial.coordenadesVectors4t.domini.v1';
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
  const family=(id,level,familyAnchor,entries)=>({id,family:id,level,cases:entries.map(([key,make])=>({id:key,make:()=>({...make(),type:id,topicId,course:'4t',familyAnchor})}))});
  const pq=(q,x,y,g,e)=>qa(q,pair(x,y),[pair(x+1,y),pair(x,y-1),pair(x-1,y+1)],g,e);
  const nq=(q,v,g,e,d=1)=>qa(q,v,[v-d,v+d,v+2*d],g,e);
  const tasks=[

    family('mesures-entre-dos-punts',1,'mesures',[
      ['distancia-punts',()=>{const x=R(-4,4),y=R(-5,5),k=R(1,5);return nq(`Calcula la distància entre A${pair(x,y)} i B${pair(x+3*k,y-4*k)}.`,5*k,'Calcula les diferències de coordenades i aplica Pitàgores.',`AB = √(${(3*k)**2} + ${(4*k)**2}) = ${5*k}.`);}],
      ['punt-mitja',()=>{const x=R(-5,5),y=R(-5,5),a=R(2,7),b=R(1,6);return pq(`Dona les coordenades (x, y) del punt mitjà entre A${pair(x-a,y+b)} i B${pair(x+a,y-b)}.`,x,y,'Fes la mitjana de les x i la mitjana de les y.',`M = ${pair(x,y)}.`);}],
      ['distancia-a-eix',()=>{const x=R(-8,-2),y=R(2,8);return nq(`Quina distància hi ha del punt ${pair(x,y)} a l’eix Y?`,-x,'La distància més curta es mesura horitzontalment fins a x = 0.',`La distància és |${x}| = ${-x}.`);}]
    ]),
    family('construccio-en-coordenades',2,'construccio',[
      ['reflexio-central',()=>{const x=R(-4,4),y=R(-6,4),a=R(3,8),b=R(1,5);return pq(`Quin és el simètric de P${pair(x+a,y-b)} respecte del centre M${pair(x,y)}? Dona (x, y).`,x-a,y+b,'M és el punt mitjà entre P i la seva imatge.',`P’ = 2M − P = ${pair(x-a,y+b)}.`);}],
      ['trobar-quart-vertex',()=>{const x=R(-4,4),y=R(-5,5),a=R(3,7),b=R(2,6);return pq(`En un paral·lelogram ABCD (en ordre), A${pair(x,y)}, B${pair(x+a,y)} i D${pair(x-2,y+b)}. Troba les coordenades (x, y) de C.`,x+a-2,y+b,'El vector DC coincideix amb AB.',`C = D + AB = ${pair(x+a-2,y+b)}.`);}],
      ['alineacio-proporcional',()=>{const x=R(-4,4),y=R(-5,5),k=R(2,4),a=R(2,5),b=R(1,4);return nq(`Quina ordenada ha de tenir C(${x+k*a}, y) perquè estigui alineat amb A${pair(x,y)} i B${pair(x+a,y-b)}?`,y-k*b,'El vector AC és un múltiple d’AB; troba el factor amb les x.',`La component x és ${k} vegades la d’AB, així que y = ${y} − ${k}·${b} = ${y-k*b}.`);}]
    ])
  ];
  root.MIEspacialCoordenadesvectorsMastery4ESO=Object.freeze({tasks,create:()=>root.MIPracticeMastery.create(tasks,{key}),restart(){root.MIPracticeMastery.clear(key);return this.create();}});
})(window);
