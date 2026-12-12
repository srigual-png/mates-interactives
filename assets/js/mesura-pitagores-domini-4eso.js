/* Tasques de pràctica progressiva amb paràmetres que varien en els reintents. */
(function(root){
  'use strict';
  const topicId='pitagores4t',key='mi.4eso.mesura.pitagores4t.domini.v1';
  const r=(a,b)=>a+Math.floor(Math.random()*(b-a+1));
  const f=n=>String(Math.round(n*1e8)/1e8).replace('.',',').replace('-','−');
  const g=(a,b)=>b?g(b,a%b):Math.abs(a),frac=(a,b)=>{const d=g(a,b);return b/d===1?String(a/d):a/d+'/'+b/d;};
  const normal=s=>String(s).trim().toLowerCase().replace(/−/g,'-').replace(/\s+/g,'').replace(',','.');
  function shuffled(a){for(let i=a.length-1;i>0;i--){const j=r(0,i);[a[i],a[j]]=[a[j],a[i]];}return a;}
  function value(s){const t=normal(s);if(/^[+-]?\d+\/\d+$/.test(t)){const [a,b]=t.split('/').map(Number);return b?a/b:NaN;}
    return /^[+-]?(?:\d+(?:\.\d+)?|\.\d+)$/.test(t)?Number(t):NaN;}
  function numeric(question,n,guide,explain,{delta=1,answer=f(n),choices=null,hint='Escriu només el resultat.'}={}){
    return {question,correct:answer,options:shuffled(choices?choices.map(f):[answer,...[-1,1,2].map(d=>f(n+d*delta))]),guide:[guide],solution:[explain],openHint:hint,
      coverageOpenCheck:s=>Math.abs(value(s)-n)<1e-10};
  }
  function family(id,level,familyAnchor,entries){
    return {id,family:id,level,cases:entries.map(([idVariant,make])=>({id:idVariant,make:()=>({...make(),type:id,topicId,course:'4t',familyAnchor,allowOpen:true})}))};
  }
  const triple=()=>{const t=[[3,4,5],[5,12,13],[8,15,17],[7,24,25]][r(0,3)],k=r(1,3);return t.map(x=>x*k);};
  const tasks=[
    family('trobar-hipotenusa',1,'teorema',[
      ['enter-exacte',()=>{const [a,b,c]=triple();return numeric(`Un triangle rectangle té catets ${a} cm i ${b} cm. Quina hipotenusa té, en cm?`,c,'Suma els quadrats dels catets i pren l’arrel.',`h = √(${a*a} + ${b*b}) = √${c*c} = ${c} cm.`);}],
      ['forma-quadrat',()=>{const a=r(2,8),b=r(3,10),q=a*a+b*b;return numeric(`En un triangle rectangle els catets fan ${a} i ${b}. Quin valor té el quadrat de la hipotenusa?`,q,'No cal extreure’n l’arrel: demana h².',`h² = ${a}² + ${b}² = ${q}.`);}],
      ['aproximar-hipotenusa',()=>{const a=r(4,8),b=r(4,9),value=Math.round(10*Math.hypot(a,b))/10;return numeric(`Els catets d’un triangle rectangle fan ${a} i ${b} metres. Calcula la hipotenusa en metres i arrodoneix a una dècima.`,value,'Fes primer el càlcul exacte i arrodoneix al final.',`h = √(${a*a} + ${b*b}) ≈ ${f(value)} m.`,{delta:0.1});}]
    ]),
    family('trobar-catet',1,'teorema',[
      ['restar-quadrats',()=>{const [a,b,c]=triple();return numeric(`La hipotenusa d’un triangle rectangle fa ${c} m i un catet fa ${b} m. Quant fa l’altre catet?`,a,'Resta el quadrat del catet conegut del de la hipotenusa.',`√(${c*c} − ${b*b}) = ${a} m.`);}],
      ['donen-quadrats',()=>{const [a,b,c]=triple();return numeric(`El quadrat de la hipotenusa és ${c*c} i el d’un catet és ${a*a}. Quina longitud té el catet desconegut?`,b,'La diferència és el quadrat del catet; encara cal extreure l’arrel.',`${c*c} − ${a*a} = ${b*b}; l’arrel és ${b}.`);}],
      ['catet-iguals',()=>{const a=r(2,9);return numeric(`En un triangle rectangle isòsceles, la hipotenusa fa ${a}√2 cm. Quants cm fa cada catet?`,a,'Anomena x cadascun dels catets; llavors h² = 2x².',`2x² = 2 · ${a*a}; per tant x = ${a} cm.`);}]
    ]),
    family('comprovar-rectangle',2,'comprovar',[
      ['triar-tercer-costat',()=>{const [a,b,c]=triple();return numeric(`Un triangle té dos costats de ${a} cm i ${b} cm, i el tercer costat és el més llarg. Quina longitud ha de tenir el tercer perquè el triangle sigui rectangle?`,c,'El costat més llarg seria la hipotenusa.',`${a}² + ${b}² = ${c*c}; només ${c} n’és l’arrel positiva.`);}],
      ['distancia-de-la-igualtat',()=>{const [a,b,c]=triple();return numeric(`Un triangle té costats ${a}, ${b} i ${c+1}. Per quant supera el quadrat del costat més llarg la suma dels quadrats dels altres dos?`,2*c+1,'Compara (c+1)² amb la suma de quadrats dels costats petits.',`${(c+1)**2} − (${a*a} + ${b*b}) = ${2*c+1}. No és rectangle.`);}],
      ['costat-desordenat',()=>{const [a,b,c]=triple(),h=c+r(0,1),recte=h===c;return numeric(`Comprova si els costats ${b}, ${h} i ${a} poden formar un triangle rectangle. Si és així, escriu la longitud de la hipotenusa; si no, escriu 0.`,recte?h:0,'El costat més llarg és el candidat a hipotenusa, no necessàriament l’últim.',recte?`${h}² = ${a}² + ${b}²; la hipotenusa és ${h}.`:`${h}² = ${h*h} i ${a}² + ${b}² = ${c*c}. No és rectangle: escrivim 0.`,{choices:[0,a,b,h]});}]
    ]),
    family('diagonal-i-modelitzacio',2,'figures',[
      ['rectangle-perimetre',()=>{const [a,b,c]=triple();return numeric(`Un rectangle té un costat de ${a} cm i una diagonal de ${c} cm. Quin perímetre fa?`,2*(a+b),'Troba l’altre costat amb Pitàgores abans de calcular el perímetre.',`El costat desconegut és ${b} cm. P = 2 · (${a} + ${b}) = ${2*(a+b)} cm.`);}],
      ['rectangle-cantonades',()=>{const [a,b,c]=triple();return numeric(`Dues cantonades oposades d’una pista rectangular estan separades ${a} m en direcció est i ${b} m en direcció nord. Quina distància es guanya prenent la diagonal en lloc de recórrer els dos costats?`,a+b-c,'Compara els dos costats sumats amb el camí directe.',`Vora: ${a+b} m. Diagonal: ${c} m. Es guanyen ${a+b-c} m.`);}],
      ['cable-amb-tram',()=>{const [a,b,c]=triple(),d=r(2,6);return numeric(`Un cable va recte des del cim d’un pal de ${a} m fins a una anella a terra, a ${b} m de la base. Després segueix ${d} m per terra. Quina longitud total fa el cable?`,c+d,'Calcula només el tram inclinat amb Pitàgores i després suma el tram de terra.',`Tram inclinat: ${c} m. Total: ${c} + ${d} = ${c+d} m.`);}]
    ])
  ];
  root.MIMesuraPitagoresMastery4ESO=Object.freeze({tasks,create:()=>root.MIPracticeMastery.create(tasks,{key}),restart(){root.MIPracticeMastery.clear(key);return this.create();}});
})(window);
