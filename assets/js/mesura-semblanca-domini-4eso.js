/* Tasques de pràctica progressiva amb paràmetres que varien en els reintents. */
(function(root){
  'use strict';
  const topicId='semblancaRaons4t',key='mi.4eso.mesura.semblancaRaons4t.domini.v1';
  const r=(a,b)=>a+Math.floor(Math.random()*(b-a+1));
  const f=n=>String(Math.round(n*1e8)/1e8).replace('.',',').replace('-','−');
  const g=(a,b)=>b?g(b,a%b):Math.abs(a),frac=(a,b)=>{const d=g(a,b);return b/d===1?String(a/d):a/d+'/'+b/d;};
  const normal=s=>String(s).trim().toLowerCase().replace(/−/g,'-').replace(/\s+/g,'').replace(',','.');
  function shuffled(a){for(let i=a.length-1;i>0;i--){const j=r(0,i);[a[i],a[j]]=[a[j],a[i]];}return a;}
  function value(s){const t=normal(s);if(/^[+-]?\d+\/\d+$/.test(t)){const [a,b]=t.split('/').map(Number);return b?a/b:NaN;}
    return /^[+-]?(?:\d+(?:\.\d+)?|\.\d+)$/.test(t)?Number(t):NaN;}
  function numeric(question,n,guide,explain,{delta=1,answer=f(n),hint='Escriu només el resultat.'}={}){
    return {question,correct:answer,options:shuffled([answer,...[-1,1,2].map(d=>f(n+d*delta))]),guide:[guide],solution:[explain],openHint:hint,
      coverageOpenCheck:s=>Math.abs(value(s)-n)<1e-10};
  }
  function family(id,level,familyAnchor,entries){
    return {id,family:id,level,cases:entries.map(([idVariant,make])=>({id:idVariant,make:()=>({...make(),type:id,topicId,course:'4t',familyAnchor,allowOpen:true})}))};
  }
  const tasks=[
    family('trobar-rao',1,'rao',[
      ['ampliacio',()=>{const a=r(3,8),k=r(2,5);return numeric(`Un costat d’un triangle fa ${a} cm i l’homòleg del triangle ampliat fa ${a*k} cm. Quin és el factor d’ampliació?`,k,'Divideix el costat nou per l’original.',`${a*k} ÷ ${a} = ${k}.`);}],
      ['reduccio',()=>{const a=r(4,8),b=[2,4,5][r(0,2)];return numeric(`Un costat de ${a*b} cm queda en ${a} cm en un dibuix semblant. Quin és el factor del dibuix respecte de l’original?`,1/b,'El factor és més petit que 1 en una reducció.',`${a} ÷ ${a*b} = 1/${b}.`,{delta:0.1,answer:frac(1,b),hint:'Admet fracció o decimal exacte.'});}],
      ['raons-invariants',()=>{const a=r(2,5),b=r(6,9),k=r(2,5);return numeric(`En un triangle rectangle, el quocient entre un catet de ${a} cm i la hipotenusa de ${b} cm és ${a}/${b}. Si ampliem el triangle per ${k}, quin és el quocient entre els costats homòlegs corresponents?`,a/b,'Multipliques numerador i denominador pel mateix nombre.',`El quocient ${a*k}/${b*k} se simplifica a ${frac(a,b)}.`,{delta:0.1,answer:frac(a,b),hint:'Escriu una fracció equivalent o, si és exacte, el decimal.'});}]
    ]),
    family('costats-homolegs',1,'homolegs',[
      ['factor-directe',()=>{const a=r(4,9),k=r(2,5);return numeric(`En dos triangles semblants, el segon és una ampliació per factor ${k}. Quin és el costat homòleg a un de ${a} cm?`,a*k,'Multiplica per la raó de semblança en el sentit indicat.',`${a} · ${k} = ${a*k} cm.`);}],
      ['factor-invers',()=>{const a=r(4,9),k=r(2,5);return numeric(`En una ampliació per ${k}, un costat de la còpia fa ${a*k} cm. Quant feia el costat original?`,a,'Desfés el factor de l’ampliació.',`${a*k} ÷ ${k} = ${a} cm.`);}],
      ['costat-oposat',()=>{const a=r(3,9),b=r(10,15),k=r(2,4);return numeric(`Els triangles ABC i DEF són semblants i corresponen A↔D, B↔E i C↔F. Si AB = ${a}, BC = ${b} i DE = ${a*k}, quant val EF?`,b*k,'AB correspon a DE i BC a EF.',`La raó és ${a*k}/${a} = ${k}. Per tant EF = ${b} · ${k} = ${b*k}.`);}]
    ]),
    family('reconstruccio-i-validar',2,'homolegs',[
      ['dos-triangles-dos-parells',()=>{const a=r(3,7),k=r(2,4);return numeric(`Els costats dels triangles són ${a}, ${a+1} i ${a+2}, i ${a*k}, x i ${(a+2)*k}, ordenats de menor a major. Si són semblants, quant val x?`,(a+1)*k,'Troba la raó amb una de les parelles segures.',`${a*k} ÷ ${a} = ${k}. Apliquem el factor al costat central: ${(a+1)*k}.`);}],
      ['costats-amb-una-errada',()=>{const a=r(4,8),k=r(2,4);return numeric(`Un triangle té costats ${a}, ${a+1}, ${a+2}. Al segon hi ha ${a*k}, ${(a+1)*k+1} i ${(a+2)*k}, en el mateix ordre. Si els extrems són correctes i l’exercici vol que siguin semblants, quin hauria de ser el costat del mig del segon?`,(a+1)*k,'Compara la raó que donen els costats menor i major.',`Les dues raons són ${k}. El costat central ha de ser ${a+1} · ${k} = ${(a+1)*k}.`);}],
      ['perimetre-i-costat',()=>{const a=r(4,8),k=r(2,4);return numeric(`Un triangle fa ${a}, ${a+1} i ${a+2} cm de costat. Un de semblant té perímetre ${3*(a+1)*k} cm. Quin és el costat menor del segon?`,a*k,'La raó de perímetres és la mateixa que la raó entre costats homòlegs.',`El perímetre original és ${3*(a+1)} cm; la raó és ${k}. Costat menor: ${a*k} cm.`);}]
    ]),
    family('mesura-indirecta',2,'ombres',[
      ['ombra-objecte',()=>{const a=r(2,6),b=r(2,5);return numeric(`Un pal vertical de ${a} m fa una ombra de ${2*a} m. Un edifici al costat fa una ombra de ${2*a*b} m. Quina alçada té l’edifici si tots dos són en pla i es mesuren alhora?`,a*b,'Els dos triangles són semblants i les ombres són costats homòlegs.',`L’ombra de l’edifici és ${b} cops més llarga, i l’edifici fa ${a*b} m.`);}],
      ['ombra-inversa',()=>{const a=r(2,5),b=r(2,4);return numeric(`Una estaca de ${a} m té una ombra de ${a*b} m. Quant ha de fer l’ombra d’un mur de ${3*a} m, amb el mateix sol i sobre terreny pla?`,3*a*b,'La mateixa raó de les alçades es manté entre les ombres.',`El mur és tres cops més alt. L’ombra fa ${a*b} · 3 = ${3*a*b} m.`);}],
      ['unitats-abans-de-comparar',()=>{const a=r(2,6);return numeric(`Un bastó de 80 cm fa una ombra d’1,2 m sobre el mateix terra pla i en el mateix moment que un arbre fa una ombra de ${3*a} m. Quina alçada té l’arbre en metres?`,2*a,'Passa 80 cm a metres abans de fer la proporció.',`80 cm = 0,8 m. Alçada = ${3*a} · 0,8 ÷ 1,2 = ${2*a} m.`);}]
    ])
  ];
  root.MIMesuraSemblancaMastery4ESO=Object.freeze({tasks,create:()=>root.MIPracticeMastery.create(tasks,{key}),restart(){root.MIPracticeMastery.clear(key);return this.create();}});
})(window);
