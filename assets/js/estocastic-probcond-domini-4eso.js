(function(root){
  'use strict';
  const topicId='condicionadaBatx4t',key='mi.4eso.estocastic.condicionadaBatx4t.domini.v1';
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
  const family=(id,level,familyAnchor,entries)=>({id,family:id,level,cases:entries.map(([key,make])=>({id:key,make:()=>({...make(),type:id,topicId,course:'4t',familyAnchor:({"incompatibles-no-independents": "incompatibilitat"})[key]||familyAnchor})}))});
  const pq=(q,x,y,g,e)=>qa(q,pair(x,y),[pair(x+1,y),pair(x,y-1),pair(x-1,y+1)],g,e);
  const nq=(q,v,g,e,d=1)=>qa(q,v,[v-d,v+d,v+2*d],g,e);

  const gd=(a,b)=>b?gd(b,a%b):Math.abs(a), frac=(a,b)=>{const d=gd(a,b);return (a/d)+'/'+(b/d)};
  function probability(q,a,b,g,s){
    const value=a/b;
    const valid=x=>{let v=norm(x).replace(',','.'); if (/^\d+\/\d+$/.test(v)){const [n,d]=v.split('/').map(Number);return d!==0&&Math.abs(n/d-value)<1e-10;}
      if(/^\d+(?:\.\d+)?%$/.test(v))return Math.abs(parseFloat(v)/100-value)<1e-10;
      return /^\d+(?:\.\d+)?$/.test(v)&&Math.abs(Number(v)-value)<1e-10;};
    const v=frac(a,b),wrong=[];
    for(const [x,y] of [[a+1,b],[a-1,b],[a,b+1],[a,b+2],[a,b+3],[a,b+4]]){
      if(x<0||x>y)continue;
      const t=frac(x,y);if(t!==v&&!wrong.includes(t))wrong.push(t);if(wrong.length===3)break;
    }
    const result=qa(q,v,wrong,g,s);return {...result,coverageOpenCheck:valid,openHint:'Dona una fracció exacta; també es pot escriure un decimal o percentatge exacte.'};
  }

  const tasks=[

    family('triar-el-denominador',1,'formula',[
      ['dins-del-grup',()=>{const a=R(3,8),b=R(3,9);return probability(`En un grup hi ha ${a+b} alumnes que fan esport; ${a} d’aquests fan handbol. Si tries una persona que fa esport, quina probabilitat hi ha que faci handbol?`,a,a+b,'Un cop saps que fa esport, el denominador és només el total d’aquest grup.',`P(handbol | esport) = ${a}/${a+b}.`);}],
      ['canviar-condicio',()=>{const k=R(1,4),p=10*k;return probability(`El ${2*p}% d’alumnes de l’institut va amb bus i el ${p}% és de 4t i va amb bus alhora. Quina probabilitat hi ha que un alumne sigui de 4t si sabem que va amb bus?`,p,2*p,'Divideix la probabilitat conjunta per la del succés que condiciona.',`P(4t | bus) = (${p}/100)/(${2*p}/100) = 1/2.`);}],
      ['extreure-condicionada',()=>{const a=R(3,7),b=R(3,8);return probability(`Hi ha ${a} boles blaves i ${b} vermelles. Sense reemplaçament, se sap que la primera ha estat blava. Quina probabilitat hi ha que la segona també sigui blava?`,a-1,a+b-1,'Actualitza el contingut de la bossa amb el resultat conegut.',`Queden ${a-1} blaves en un total de ${a+b-1}.`);}]
    ]),
    family('dependencia-i-comparacio',2,'independencia',[
      ['comprovar-independencia',()=>{const k=R(2,5);return qa(`De ${20*k} persones, ${10*k} fan esport. D’entre ${6*k} persones que van en bici, ${3*k} fan esport. «Fer esport» i «anar en bici» són independents o dependents?`,'independents',['dependents','incompatibles','és impossible saber-ho'],'Compara P(esport) amb P(esport | bici).','Les dues són 1/2, i hi ha persones que compleixen ambdós successos.',['independent','són independents']);}],
      ['trobar-conjunta-per-independencia',()=>{const a=R(2,4),b=R(5,9),c=R(2,5),d=R(6,10);return probability(`A i B són independents. P(A) = ${a}/${b} i P(B) = ${c}/${d}. Quina és P(A i B)?`,a*c,b*d,'Per independència, P(A i B) és el producte de les marginals.',`P = (${a}/${b})·(${c}/${d}).`);}],
      ['incompatibles-no-independents',()=>qa('En un dau equilibrat, A és treure un 1 i B un 2 en el mateix llançament. Quina opció és certa: incompatibles i dependents, compatibles i independents, incompatibles i independents, compatibles i dependents?','incompatibles i dependents',['compatibles i independents','incompatibles i independents','compatibles i dependents'],'No poden passar alhora, però mirant un succés canvia la probabilitat de l’altre.','P(B | A) = 0, però P(B) = 1/6: no són independents.')]
    ])
  ];
  root.MIEstocasticProbcondMastery4ESO=Object.freeze({tasks,create:()=>root.MIPracticeMastery.create(tasks,{key}),restart(){root.MIPracticeMastery.clear(key);return this.create();}});
})(window);
