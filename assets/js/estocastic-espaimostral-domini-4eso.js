(function(root){
  'use strict';
  const topicId='espaiMostralRecompte4t',key='mi.4eso.estocastic.espaiMostralRecompte4t.domini.v1';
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
  const family=(id,level,familyAnchor,entries)=>({id,family:id,level,cases:entries.map(([key,make])=>({id:key,make:()=>({...make(),type:id,topicId,course:'4t',familyAnchor:({"laplace-amb-seleccio": "laplace"})[key]||familyAnchor})}))});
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

    family('recompte-basic',1,'espai',[
      ['principi-multiplicatiu',()=>{const a=R(2,5),b=R(3,8);return nq(`Un menú deixa triar ${a} entrants i ${b} plats principals. Quants menús d’un entrant i un principal hi ha?`,a*b,'Cada entrant es combina amb cadascun dels principals.',`${a}·${b} = ${a*b}.`);}],
      ['resultats-i-successos',()=>{const n=R(7,12),k=R(2,4);return nq(`Es tria a l’atzar una targeta numerada de 1 a ${n}. Quants resultats són favorables al succés «treure un nombre més gran que ${n-k}»?`,k,'Compta des del següent nombre fins al màxim.',`De ${n-k+1} a ${n} hi ha ${k} resultats.`);}],
      ['laplace-amb-seleccio',()=>{const n=R(8,15),k=R(2,5);return probability(`En un sorteig equiprobable de ${n} targetes, ${k} tenen un estel. Si en treus una, quina probabilitat hi ha de treure un estel?`,k,n,'Divideix els favorables pel total de casos equiprobables.',`P = ${k}/${n}.`);}]
    ]),
    family('recompte-amb-condicions',2,'recompte',[
      ['aranjament-sense-repeticio',()=>{const n=R(4,8);return nq(`Quants codis ordenats de tres lletres diferents es poden fer amb ${n} lletres disponibles?`,n*(n-1)*(n-2),'Cada tria fa disminuir en una les lletres disponibles.',`${n}·${n-1}·${n-2} = ${n*(n-1)*(n-2)}.`);}],
      ['parella-no-ordenada',()=>{const n=R(5,10);return nq(`De ${n} alumnes, quantes parelles diferents de dos alumnes es poden formar? L’ordre no compta.`,n*(n-1)/2,'Compta ordenadament i divideix per dos: cada parella s’ha comptat dues vegades.',`${n}·${n-1}/2 = ${n*(n-1)/2}.`);}],
      ['excloure-combinacions',()=>{const x=R(4,8),y=R(3,6);return nq(`Pots triar un de ${x} entrants i un de ${y} principals. Un entrant concret només es pot combinar amb un únic principal. Quants menús diferents són possibles?`,(x-1)*y+1,'Separa el cas restringit de tots els altres entrants.',`(${x}−1)·${y} + 1 = ${(x-1)*y+1}.`);}]
    ])
  ];
  root.MIEstocasticEspaimostralMastery4ESO=Object.freeze({tasks,create:()=>root.MIPracticeMastery.create(tasks,{key}),restart(){root.MIPracticeMastery.clear(key);return this.create();}});
})(window);
