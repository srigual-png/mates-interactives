(function(root){
  'use strict';
  const topicId='operacionsVectors4t',key='mi.4eso.espacial.operacionsVectors4t.domini.v1';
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

    family('operacions-elementals',1,'suma',[
      ['desplacament-total',()=>{const a=R(2,6),b=R(2,8),c=R(1,5),d=R(1,4);return pq(`Fas dos desplaçaments seguits, ${pair(a,-b)} i ${pair(-c,d)}. Quin és el desplaçament total (x, y)?`,a-c,d-b,'Suma els canvis en x entre si i els canvis en y entre si.',`${pair(a,-b)} + ${pair(-c,d)} = ${pair(a-c,d-b)}.`);}],
      ['diferencia-vectors',()=>{const a=R(2,6),b=R(2,5),c=R(1,6),d=R(1,5);return pq(`Si u = ${pair(a,-b)} i v = ${pair(-c,d)}, quines són les components (x, y) d’u − v?`,a+c,-b-d,'Resta cada component de v de la corresponent d’u.',`u − v = ${pair(a+c,-b-d)}.`);}],
      ['escalar-negatiu',()=>{const a=R(2,6),b=R(1,5),k=R(2,4);return pq(`Si v = ${pair(a,-b)}, quines són les components (x, y) de (${-k})·v?`,-k*a,k*b,'L’escalar multiplica totes dues components i el signe negatiu inverteix el sentit.',`${-k}·${pair(a,-b)} = ${pair(-k*a,k*b)}.`);}]
    ]),
    family('combinacions-i-tancament',2,'combinacions',[
      ['combinacio-lineal',()=>{const a=R(2,6),b=R(2,5),c=R(1,5),d=R(1,4);return pq(`Amb u = ${pair(a,-b)} i v = ${pair(c,d)}, calcula 2u − 3v. Dona (x, y).`,2*a-3*c,-2*b-3*d,'Calcula 2u i 3v abans de fer la resta.',`2u = ${pair(2*a,-2*b)}. 3v = ${pair(3*c,3*d)}. La resta és ${pair(2*a-3*c,-2*b-3*d)}.`);}],
      ['retorn-recorregut',()=>{const a=R(4,8),b=R(2,6),c=R(1,3),d=R(1,4);return pq(`Un recorregut comença amb ${pair(a,-b)} i ${pair(-c,-d)}. Quin tercer vector (x, y) el tanca al punt inicial?`,c-a,b+d,'La suma dels tres desplaçaments ha de ser zero.',`L’oposat de la suma ${pair(a-c,-b-d)} és ${pair(c-a,b+d)}.`);}],
      ['escalar-invers',()=>{const a=R(2,5),b=R(1,4),k=R(2,5);return pq(`Troba les components d’u sabent que −${k}u + ${pair(a,b)} = ${pair(a+k*a,b-k*b)}. Dona (x, y).`,-a,b,'Aïlla −ku i divideix cada component per l’escalar.',`−${k}u = ${pair(k*a,-k*b)}; u = ${pair(-a,b)}.`);}]
    ])
  ];
  root.MIEspacialOperacionsvectorsMastery4ESO=Object.freeze({tasks,create:()=>root.MIPracticeMastery.create(tasks,{key}),restart(){root.MIPracticeMastery.clear(key);return this.create();}});
})(window);
