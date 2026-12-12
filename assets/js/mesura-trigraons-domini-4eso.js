/* Tasques de pràctica progressiva amb paràmetres que varien en els reintents. */
(function(root){
  'use strict';
  const topicId='trigRaons4t',key='mi.4eso.mesura.trigRaons4t.domini.v1';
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
    return {id,family:id,level,cases:entries.map(([idVariant,make,anchor])=>({id:idVariant,make:()=>({...make(),type:id,topicId,course:'4t',familyAnchor:anchor||familyAnchor,allowOpen:true})}))};
  }
  const at=d=>d*Math.PI/180,toDeg=r=>r*180/Math.PI,round=n=>Math.round(n*100)/100;
  const triple=()=>{const t=[[3,4,5],[5,12,13],[8,15,17]][r(0,2)],k=r(1,3);return t.map(x=>x*k);};
  function term(question,correct,guide,explain){
    return {question,correct,guide:[guide],solution:[explain],options:shuffled(['sinus','cosinus','tangent','cap de les tres']),openHint:'Escriu sinus, cosinus, tangent o cap de les tres.',coverageOpenCheck:s=>[correct,...({sinus:['sin','sinus'],cosinus:['cos','cosinus'],tangent:['tan','tg','tangent']})[correct]].map(normal).includes(normal(s))};
  }
  const tasks=[
    family('tria-rao',1,'triar',[
      ['oposat-hipotenusa',()=>term('Quina raó divideix el catet oposat per la hipotenusa?', 'sinus','El denominador és el costat més llarg.','sin α = catet oposat / hipotenusa.')],
      ['adjacent-hipotenusa',()=>term('Quina raó relaciona directament el catet adjacent i la hipotenusa, posant l’adjacent al numerador?', 'cosinus','El catet adjacent toca l’angle que ens donen.','cos α = catet adjacent / hipotenusa.')],
      ['nomes-catets',()=>term('Coneixes els dos catets, però no la hipotenusa. Quina raó d’un angle agut pots calcular sense deduir primer la hipotenusa?', 'tangent','El quocient ha de portar els dos catets.','tan α = catet oposat / catet adjacent.')]
    ]),
    family('avaluar-rao',1,'raons',[
      ['calcular-sinus',()=>{const [a,b,c]=triple();return numeric(`Respecte de l’angle α, l’oposat fa ${a} cm, l’adjacent ${b} cm i la hipotenusa ${c} cm. Quant val sin α? Dona el valor exacte.`,a/c,'Divideix l’oposat per la hipotenusa.',`sin α = ${a}/${c} = ${frac(a,c)}.`,{delta:0.1,answer:frac(a,c)});}],
      ['calcular-cosinus',()=>{const [a,b,c]=triple();return numeric(`Respecte de l’angle β, l’adjacent fa ${b} m i la hipotenusa ${c} m. Quin valor exacte té cos β?`,b/c,'Divideix adjacent per hipotenusa.',`cos β = ${b}/${c} = ${frac(b,c)}.`,{delta:0.1,answer:frac(b,c)});}],
      ['calcular-tangent',()=>{const [a,b]=triple();return numeric(`Respecte de l’angle β, el catet adjacent fa ${a} i el catet oposat fa ${b}. Quin valor exacte té tan β?`,b/a,'Tangent: oposat dividit per adjacent.',`tan β = ${b}/${a} = ${frac(b,a)}.`,{delta:0.1,answer:frac(b,a)});}]
    ]),
    family('deduir-costat',2,'costat',[
      ['oposat-amb-sinus',()=>{const a=r(24,62),h=r(6,18),n=round(h*Math.sin(at(a)));return numeric(`Un triangle rectangle té hipotenusa de ${h} cm i un angle de ${a}°. Quin catet té enfront d’aquest angle? Dona el valor en cm arrodonit a centèsimes.`,n,'Multiplica la hipotenusa pel sinus, amb la calculadora en graus.',`catet = ${h} · sin(${a}°) ≈ ${f(n)} cm.`,{delta:0.05});}],
      ['hipotenusa-amb-cosinus',()=>{const a=r(26,65),v=r(5,12),n=round(v/Math.cos(at(a)));return numeric(`El catet adjacent a un angle de ${a}° fa ${v} m. Quina és la hipotenusa, en metres i a centèsimes?`,n,'Aïlla l’element que apareix al denominador.',`h = ${v} ÷ cos(${a}°) ≈ ${f(n)} m.`,{delta:0.05});}],
      ['adjacent-amb-tangent',()=>{const a=r(25,65),v=r(5,16),n=round(v/Math.tan(at(a)));return numeric(`El catet oposat a un angle de ${a}° fa ${v} m. Quant fa l’adjacent en metres, a centèsimes?`,n,'tan α = oposat / adjacent. Desfés la divisió.',`adjacent = ${v} ÷ tan(${a}°) ≈ ${f(n)} m.`,{delta:0.05});}]
    ]),
    family('angles-i-relacions',2,'angle',[
      ['angle-amb-inversa',()=>{const [a,b]=triple(),n=round(toDeg(Math.atan(a/b)));return numeric(`El catet oposat fa ${a} cm i l’adjacent ${b} cm. Quants graus fa l’angle? Dona el resultat a centèsimes.`,n,'Fes servir la funció inversa de tangent en mode graus.',`α = arctan(${a}/${b}) ≈ ${f(n)}°.`,{delta:0.05});}],
      ['angle-a-partir-del-cosinus',()=>{const [a,b,c]=triple(),n=round(toDeg(Math.acos(a/c)));return numeric(`En un triangle rectangle, el catet adjacent a α fa ${a} cm i la hipotenusa ${c} cm. Quant val α en graus a centèsimes?`,n,'Desfés el cosinus amb arccos, en mode graus.',`α = arccos(${a}/${c}) ≈ ${f(n)}°.`,{delta:0.05});}],
      ['identitat-amb-arrel-positiva',()=>{const [a,b,c]=triple();return numeric(`Un angle agut té sin α = ${frac(a,c)}. Calcula el seu cosinus exacte.`,b/c,'Aplica sin² α + cos² α = 1. Com que l’angle és agut, el cosinus és positiu.',`cos α = √(1 − (${a}/${c})²) = ${frac(b,c)}.`,{delta:0.1,answer:frac(b,c)});},'relacions']
    ])
  ];
  root.MIMesuraTrigraonsMastery4ESO=Object.freeze({tasks,create:()=>root.MIPracticeMastery.create(tasks,{key}),restart(){root.MIPracticeMastery.clear(key);return this.create();}});
})(window);
