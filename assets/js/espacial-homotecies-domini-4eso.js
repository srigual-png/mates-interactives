(function(root){
  'use strict';
  const topicId='homotecies4t',key='mi.4eso.espacial.homotecies4t.domini.v1';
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
  const family=(id,level,familyAnchor,entries)=>({id,family:id,level,cases:entries.map(([key,make])=>({id:key,make:()=>({...make(),type:id,topicId,course:'4t',familyAnchor:key==='raonar-amb-arees'?'arees':familyAnchor})}))});
  const pq=(q,x,y,g,e)=>qa(q,pair(x,y),[pair(x+1,y),pair(x,y-1),pair(x-1,y+1)],g,e);
  const nq=(q,v,g,e,d=1)=>qa(q,v,[v-d,v+d,v+2*d],g,e);
  const tasks=[

    family('llegir-la-rao',1,'rao',[
      ['ampliar-longitud',()=>{const a=R(3,8),k=R(2,4);return nq(`En una homotècia de raó ${k}, el segment original mesura ${a} cm. Quant mesura la imatge en centímetres?`,a*k,'Una longitud es multiplica per |k|.',`${a} · ${k} = ${a*k} cm.`);}],
      ['deduir-signe',()=>{const k=R(2,5),a=R(3,8);return nq(`Els punts P i P’ estan a costats oposats del centre O. OP mesura ${a} i OP’ mesura ${k*a}. Quina és la raó de l’homotècia?`,-k,'Costats oposats impliquen signe negatiu.',`k = −${k*a}/${a} = ${-k}.`);}],
      ['reduccio-perimetre',()=>{const k=R(2,5),a=R(8,15);return nq(`Una figura té perímetre ${k*a} cm. Una homotècia de raó 1/${k} la redueix. Quin perímetre té la imatge en centímetres?`,a,'El perímetre és una suma de longituds i es redueix pel mateix factor.',`${k*a} ÷ ${k} = ${a} cm.`);}]
    ]),
    family('coordenades-i-escala-quadratica',2,'coordenades',[
      ['centre-no-es-origen',()=>{const x=R(-5,5),y=R(-5,5),a=R(2,7),b=R(1,6),k=R(2,4);return pq(`Amb centre C${pair(x,y)} i raó ${-k}, troba la imatge de P${pair(x+a,y-b)}. Dona (x, y).`,x-k*a,y+k*b,'Multiplica CP per k i afegeix el resultat a C.',`P’ = C + (${-k})·CP = ${pair(x-k*a,y+k*b)}.`);}],
      ['raonar-amb-arees',()=>{const k=R(2,4),a=R(5,16);return nq(`La imatge d’una regió per homotècia de raó ${-k} té àrea ${k*k*a} cm². Quina era l’àrea original en cm²?`,a,'L’àrea es multiplica per k², no per k.',`Àrea inicial = ${k*k*a} ÷ ${k*k} = ${a} cm².`);}],
      ['centre-a-partir-dimatge',()=>{const x=R(-6,6),y=R(-5,5),a=R(2,6),b=R(1,5);return pq(`Una homotècia de raó −1 envia P${pair(x+a,y-b)} a P’${pair(x-a,y+b)}. Quines són les coordenades (x, y) del centre?`,x,y,'Amb raó −1, el centre és el punt mitjà de P i P’.',`La mitjana de les dues x i de les dues y dona ${pair(x,y)}.`);}]
    ])
  ];
  root.MIEspacialHomoteciesMastery4ESO=Object.freeze({tasks,create:()=>root.MIPracticeMastery.create(tasks,{key}),restart(){root.MIPracticeMastery.clear(key);return this.create();}});
})(window);
