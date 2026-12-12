(function(root){
  'use strict';
  const topicId='contingenciaBatx4t',key='mi.4eso.estocastic.contingenciaBatx4t.domini.v1';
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
  const family=(id,level,familyAnchor,entries)=>({id,family:id,level,cases:entries.map(([key,make])=>({id:key,make:()=>({...make(),type:id,topicId,course:'4t',familyAnchor:({"freq-relativa-conjunta": "conjunta"})[key]||familyAnchor})}))});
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

  const tab=(a,b,c,d)=>'<table><caption>Respostes per grup</caption><tr><th>Grup</th><th>Sí</th><th>No</th></tr><tr><th>A</th><td>'+a+'</td><td>'+b+'</td></tr><tr><th>B</th><td>'+c+'</td><td>'+d+'</td></tr></table> ';

  const tasks=[

    family('conjuntes-i-marges',1,'marges',[
      ['cel-la-doble',()=>{const a=R(5,9),b=R(2,8),c=R(3,7),d=R(4,9);return nq(tab(a,b,c,d)+' Quantes persones del grup B responen Sí?',c,'Interseca la fila B i la columna Sí.',`La casella és ${c}.`);}],
      ['marge-de-fila',()=>{const a=R(5,9),b=R(2,8),c=R(3,7),d=R(4,9);return nq(tab(a,b,c,d)+' Quants participants hi ha al grup A?',a+b,'Suma les dues caselles de la fila A.',`${a} + ${b} = ${a+b}.`);}],
      ['freq-relativa-conjunta',()=>{const k=R(2,7);return probability(tab(2*k,3*k,4*k,k)+' Quina fracció del total són persones de B que responen Sí?',4*k,10*k,'Divideix aquesta casella pel total de tota la taula.','La casella és 4 parts de 10: 2/5.');}]
    ]),
    family('denominadors-i-comparacions',2,'files',[
      ['comparar-fila-i-columna',()=>{const k=R(2,5);return nq(tab(3*k,2*k,7*k,8*k)+' Quants punts percentuals separen «Sí entre A» i «A entre Sí»? Dona la diferència positiva.',30,'El numerador és el mateix però el denominador canvia: fila A o columna Sí.','Entre A, Sí és 60%. Entre els Sí, A és 30%. La diferència és 30 punts percentuals.',5);}],
      ['inferir-una-cella',()=>{const a=R(3,8),b=R(3,9),c=R(2,7);return nq(`Una taula té ${a+b+c} casos. El grup A en té ${a+b}; de tota la taula ${a} responen Sí, i tots els Sí són d’A. Quants casos són de B i responen No?`,c,'Recupera el total de B; no hi ha cap Sí en aquest grup.',`B té ${a+b+c} − ${a+b} = ${c}; responen No tots.`);}],
      ['triar-grup-per-taxa',()=>{const k=R(2,5);return qa(tab(3*k,2*k,4*k,6*k)+' Quin grup té una proporció de Sí més alta dins del seu grup? Respon A, B, iguals o no es pot saber.','A',['B','iguals','no es pot saber'],'Divideix dins de cada fila, tot i que B tingui més Sí en nombre absolut.','A té 3/5 i B té 4/10, així que A té una proporció més alta.');}]
    ])
  ];
  root.MIEstocasticContingenciaMastery4ESO=Object.freeze({tasks,create:()=>root.MIPracticeMastery.create(tasks,{key}),restart(){root.MIPracticeMastery.clear(key);return this.create();}});
})(window);
