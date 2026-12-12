/* Tasques de pràctica progressiva amb paràmetres que varien en els reintents. */
(function(root){
  'use strict';
  const topicId='radians4t',key='mi.4eso.mesura.radians4t.domini.v1';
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
  const exactPi=(a,b)=>{const d=g(a,b);a/=d;b/=d;return (a===1?'':String(a))+'π'+(b===1?'':'/'+b);};
  function piNumber(s){const x=normal(s).replaceAll('pi','π').replaceAll('*','').replaceAll('·','');let m=x.match(/^(\d*)π(?:\/(\d+))?$/);if(m)return Number(m[1]||1)/Number(m[2]||1);
    m=x.match(/^\(?(\d+)\/(\d+)\)?π$/);if(m)return Number(m[1])/Number(m[2]);return NaN;}
  function pi(question,a,b,guide,explain){
    const pairs=[[a,b],[a+b,b],[a,b*2],[a+b*2,b]],options=pairs.map(([n,d])=>exactPi(n,d));
    return {question,correct:options[0],options:shuffled(options),guide:[guide],solution:[explain],openHint:'Escriu un múltiple exacte de π, per exemple π/3.',coverageOpenCheck:s=>Math.abs(piNumber(s)-a/b)<1e-10};
  }
  const tasks=[
    family('graus-a-radians',1,'graus-a-radians',[
      ['angle-agut',()=>{const a=[30,45,60][r(0,2)];return pi(`Passa ${a}° a radians. Dona el valor exacte amb π.`,a,180,'Multiplica per π/180.',`${a}° · π/180° = ${exactPi(a,180)} radians.`);}],
      ['angle-obtus',()=>{const a=[120,135,150][r(0,2)];return pi(`Quants radians té un angle obtús de ${a}°? Expressa’l amb π.`,a,180,'Expressa l’angle com una fracció de l’angle pla.',`${a}° / 180° de π és ${exactPi(a,180)} radians.`);}],
      ['fraccio-de-volta',()=>{const a=[3,4,5,8][r(0,3)];return pi(`Una eina fa 1/${a} d’una volta. Escriu el gir en radians, en funció de π.`,2,a,'La volta sencera és de 2π radians.',`2π ÷ ${a} = ${exactPi(2,a)} radians.`);}]
    ]),
    family('radians-a-graus',1,'radians-a-graus',[
      ['angle-de-referencia',()=>{const b=[3,4,5,6][r(0,3)];return numeric(`Passa π/${b} radians a graus.`,180/b,'Canvia π radians per 180°.',`180° ÷ ${b} = ${180/b}°.`,{delta:15});}],
      ['angle-major-pla',()=>{const b=[2,3,4][r(0,2)],a=b+1;return numeric(`Quants graus fa un gir de ${exactPi(a,b)} radians?`,180*a/b,'Multiplica el factor que acompanya π per 180°.',`${a}/${b} · 180° = ${180*a/b}°.`,{delta:15});}],
      ['dues-rotacions',()=>{const a=[3,4,5,6][r(0,3)];return numeric(`Imagina dos girs iguals de π/${a} radians cadascun en el mateix sentit. Quants graus gira en total?`,360/a,'Converteix una rotació o suma primer els radians.',`2 · (180° ÷ ${a}) = ${360/a}°.`,{delta:10});}]
    ]),
    family('longitud-darc',2,'longitud-arc',[
      ['arc-des-de-graus',()=>{const a=r(2,7),d=[30,45,60][r(0,2)];return pi(`Un arc de radi ${a} cm té un angle central de ${d}°. Escriu la longitud de l’arc en cm, de manera exacta amb π.`,a*d,180,'Passa l’angle a radians i multiplica pel radi.',`s = ${a} · ${exactPi(d,180)} = ${exactPi(a*d,180)} cm.`);}],
      ['radi-invers',()=>{const a=r(2,7),b=r(2,5);return numeric(`Un arc mesura ${a}π cm i l’angle central és π/${b} radians. Quants cm fa el radi?`,a*b,'Divideix s per l’angle en radians.',`r = ${a}π ÷ (π/${b}) = ${a*b} cm.`);}],
      ['angle-invers',()=>{const a=r(2,6),b=r(3,8);return pi(`En un cercle de radi ${b} cm, un arc fa ${a}π cm. Escriu en radians l’angle central, en funció de π.`,a,b,'Divideix la longitud d’arc pel radi.',`θ = ${a}π ÷ ${b} = ${exactPi(a,b)} radians.`);}]
    ]),
    family('modelitzar-una-roda',2,'roda',[
      ['distancia-des-de-voltes',()=>{const a=r(2,6),b=r(2,7);return pi(`Una roda de radi ${a} cm gira ${b} voltes senceres sense lliscar. Escriu la distància avançada en cm, en funció de π.`,2*a*b,1,'En una volta avança una circumferència sencera.',`${b} · 2π · ${a} = ${2*a*b}π cm.`);}],
      ['radi-des-de-desplacament',()=>{const a=r(3,8),b=r(2,5);return numeric(`En ${b} voltes completes sense lliscar, una roda avança ${2*a*b}π cm. Quin radi té en cm?`,a,'Troba la distància d’una volta i divideix-la per 2π.',`Una volta: ${2*a}π cm; el radi és ${2*a}π ÷ 2π = ${a} cm.`);}],
      ['graus-des-de-desplacament',()=>{const a=r(2,7),b=[2,3,4,5][r(0,3)];return numeric(`Una roda de radi ${a} cm avança ${exactPi(a,b)} cm sense lliscar. Quants graus ha girat?`,180/b,'Primer calcula θ en radians a partir de s/r. Després passa a graus.',`θ = π/${b} radians, que són ${180/b}°.`,{delta:15});}]
    ])
  ];
  root.MIMesuraRadiansMastery4ESO=Object.freeze({tasks,create:()=>root.MIPracticeMastery.create(tasks,{key}),restart(){root.MIPracticeMastery.clear(key);return this.create();}});
})(window);
