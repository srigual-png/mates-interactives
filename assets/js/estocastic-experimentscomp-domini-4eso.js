(function(root){
  'use strict';
  const topicId='experimentsCompostos4t',key='mi.4eso.estocastic.experimentsCompostos4t.domini.v1';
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
  const family=(id,level,familyAnchor,entries)=>({id,family:id,level,cases:entries.map(([key,make])=>({id:key,make:()=>({...make(),type:id,topicId,course:'4t',familyAnchor:({"dues-amb-reemplaçament": "reempla", "dues-sense-reemplaçament": "reempla", "almenys-un-exit": "complement"})[key]||familyAnchor})}))});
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

    family('un-cami-del-llibre',1,'arbres',[
      ['dues-amb-reemplaçament',()=>{const a=R(2,5),b=R(3,6),n=a+b;return probability(`Una bossa té ${a} boles blaves i ${b} de vermelles. Treus una bola, la tornes i en treus una altra. Quina probabilitat hi ha de dues blaves?`,a*a,n*n,'Cada extracció torna a tenir la mateixa proporció.',`P = (${a}/${n})·(${a}/${n}).`);}],
      ['dues-sense-reemplaçament',()=>{const a=R(3,6),b=R(3,7),n=a+b;return probability(`D’una bossa amb ${a} blaves i ${b} vermelles en treus dues sense tornar-hi la primera. Quina probabilitat hi ha que totes dues siguin blaves?`,a*(a-1),n*(n-1),'Si la primera és blava, en queda una de menys i una bola menys en total.',`P = (${a}/${n})·(${a-1}/${n-1}).`);}],
      ['casos-independents-diferents',()=>{const a=R(2,4),b=R(3,7);return probability(`Tires un dau equilibrat de ${a} cares i una ruleta amb ${b} sectors equiprobables. Quina és la probabilitat d’una cara concreta i un sector concret alhora?`,1,a*b,'Multiplica les probabilitats dels dos successos independents.',`P = 1/${a} · 1/${b} = 1/${a*b}.`);}]
    ]),
    family('agrupar-i-fer-complement',2,'camins',[
      ['exactament-una-blava',()=>{const a=R(2,5),b=R(3,7),n=a+b;return probability(`Tens ${a} blaves i ${b} vermelles. En treus dues sense reemplaçament. Quina probabilitat hi ha de treure exactament una blava?`,2*a*b,n*(n-1),'Suma els dos ordres possibles: blava-vermella i vermella-blava.',`P = 2·(${a}/${n})·(${b}/${n-1}).`);}],
      ['almenys-un-exit',()=>{const a=R(2,5),n=a+R(3,7);return probability(`D’una bossa de ${n} boles, ${a} són blaves. En treus dues amb reemplaçament. Quina probabilitat hi ha que almenys una sigui blava?`,n*n-(n-a)**2,n*n,'És més fàcil calcular que no n’hi hagi cap i restar-ho d’1.',`P = 1 − (${n-a}/${n})².`);}],
      ['mateix-color',()=>{const a=R(2,6),b=R(3,7),n=a+b;return probability(`Amb ${a} blaves i ${b} vermelles es fan dues extraccions sense reemplaçament. Quina probabilitat hi ha que les dues siguin del mateix color?`,a*(a-1)+b*(b-1),n*(n-1),'Suma les probabilitats dels camins «dues blaves» i «dues vermelles».',`P = (${a}·${a-1} + ${b}·${b-1})/(${n}·${n-1}).`);}]
    ])
  ];
  root.MIEstocasticExperimentscompMastery4ESO=Object.freeze({tasks,create:()=>root.MIPracticeMastery.create(tasks,{key}),restart(){root.MIPracticeMastery.clear(key);return this.create();}});
})(window);
