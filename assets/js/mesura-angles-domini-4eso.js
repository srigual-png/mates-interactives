/* Tasques de pràctica progressiva amb paràmetres que varien en els reintents. */
(function(root){
  'use strict';
  const topicId='angles4t',key='mi.4eso.mesura.angles4t.domini.v1';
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
    family('interpretar-angles',1,'estimar',[
      ['comparar-recte',()=>{const a=r(30,75),b=r(95,150);return numeric(`Entre ${a}° i ${b}°, quina mesura en graus correspon a l’angle obtús?`,b,'Un angle obtús està entre 90° i 180°.',`${b}° és més gran que 90° i més petit que 180°.`);}],
      ['angle-recte',()=>numeric('Quants graus té l’angle d’una cantonada d’un rectangle?',90,'Un rectangle té quatre angles rectes.','Un angle recte mesura 90°.')],
      ['volta-fraccio',()=>{const a=[3,4,6,8][r(0,3)];return numeric(`Quants graus corresponen a una fracció d’1/${a} d’una volta completa?`,360/a,'Divideix els 360° de la volta pel denominador.',`360° ÷ ${a} = ${360/a}°.`);}]
    ]),
    family('convertir-mesures',1,'graus-decimals',[
      ['minuts-a-decimal',()=>{const a=r(8,20),b=r(1,3)*15;return numeric(`Expressa ${a}° ${b}′ en graus decimals.`,a+b/60,'Divideix els minuts per 60.',`${a} + ${b} ÷ 60 = ${f(a+b/60)} graus.`,{delta:0.25});}],
      ['decimal-a-minuts',()=>{const a=r(6,23),b=r(1,3);return numeric(`En convertir ${f(a+b/4)}° a graus i minuts, el nombre de graus enters és ${a}. Quants minuts queden?`,15*b,'Multiplica per 60 la part decimal.',`${f(b/4)} · 60 = ${15*b} minuts.`);}],
      ['minuts-segons-a-segons',()=>{const a=r(2,7),b=r(6,54);return numeric(`Quants segons d’arc són ${a}′ ${b}″?`,60*a+b,'Cada minut equival a 60 segons.',`${a} · 60 + ${b} = ${60*a+b} segons.`);}]
    ]),
    family('relacions-directes',1,'complementaris',[
      ['complement',()=>{const a=r(15,70);return numeric(`Quants graus té l’angle complementari d’un angle de ${a}°?`,90-a,'Els dos angles sumen 90°.',`90° − ${a}° = ${90-a}°.`);}],
      ['suplement',()=>{const a=r(30,80);return numeric(`Quants graus té l’angle suplementari de ${a}°?`,180-a,'Els angles suplementaris sumen un angle pla.',`180° − ${a}° = ${180-a}°.`);}],
      ['volta-restant',()=>{const a=r(100,290);return numeric(`Una peça ha girat ${a}°. Quants graus més ha de girar en el mateix sentit per completar una volta?`,360-a,'La volta completa val 360°.',`360° − ${a}° = ${360-a}°.`);}]
    ]),
    family('operacions-sexagesimals',2,'operacions',[
      ['sumar-amb-transport',()=>{const a=r(3,10),b=r(6,15),c=r(35,45),d=r(30,43);return numeric(`Suma ${a}° ${c}′ i ${b}° ${d}′. Quants graus enters té el resultat un cop normalitzat?`,a+b+1,'Si els minuts arriben a 60, passa un grau a la columna corresponent.',`${c}′ + ${d}′ = 1° ${c+d-60}′. En total hi ha ${a+b+1}° enters.`);}],
      ['restar-amb-prestec',()=>{const a=r(16,24),b=r(6,8),c=r(10,25),d=r(28,45);return numeric(`Resta ${b}° ${d}′ de ${a}° ${c}′. Quants minuts hi ha a la part fraccionària, després dels graus enters?`,c+60-d,'Demana un grau prestat i converteix-lo en 60 minuts.',`(${c}+60)′ − ${d}′ = ${c+60-d}′; queden ${a-b-1} graus enters.`);}],
      ['segons-transport',()=>{const a=r(20,40),b=r(41,58),c=r(2,11),d=r(4,12);return numeric(`Suma ${c}′ ${a}″ i ${d}′ ${b}″. Quants segons hi ha a la forma normalitzada, després dels minuts enters?`,a+b-60,'Passa un grup de 60 segons a minuts.',`${a}″ + ${b}″ = 1′ ${a+b-60}″. El resultat és ${c+d+1}′ ${a+b-60}″.`);}]
    ]),
    family('angles-amb-dues-relacions',2,'complementaris',[
      ['parts-angle-recte',()=>{const a=[2,4,5][r(0,2)];return numeric(`Dos angles complementaris compleixen que el més gran és ${a} vegades el menor. Quants graus fa el menor?`,90/(1+a),'Representa els dos angles amb x i un múltiple de x.',`x + ${a}x = 90°; x = ${90/(1+a)}°.`);}],
      ['diferencia-suplementaris',()=>{const a=2*r(8,22);return numeric(`Dos angles sumen 180°. El més gran supera el menor en ${a}°. Quants graus fa el més gran?`,(180+a)/2,'Si restes la diferència a la suma, queden dues còpies del menor.',`El menor és (180 − ${a}) ÷ 2 = ${(180-a)/2}°. El major és ${(180+a)/2}°.`);}],
      ['girs-oposats',()=>{const a=r(55,85),b=r(13,40);return numeric(`Un rotor gira ${a}° en sentit horari i després ${b}° en sentit antihorari. Quants graus més ha de girar en sentit horari perquè el gir net sigui de 90°?`,90-a+b,'Resta el segon gir del primer i compara amb 90°.',`El gir net inicial és ${a-b}°. Falten ${90-a+b}°.`);}]
    ]),
    family('modelitzar-el-rellotge',2,'rellotge',[
      ['hora-en-punt',()=>{const a=r(2,5);return numeric(`Quants graus fa l’angle menor entre les busques a les ${a}:00?`,a*30,'Cada salt d’una hora a la següent correspon a 30°.',`${a} · 30° = ${a*30}°.`,{delta:15});}],
      ['mitja-hora',()=>{const a=r(1,4);return numeric(`Quants graus fa l’angle menor entre les busques a les ${a}:30?`,165-30*a,'La busca horària és a mig camí de la següent marca; la minutera és a 6.',`Minutera: 180°. Horària: ${30*a+15}°. Diferència: ${165-30*a}°.`,{delta:10});}],
      ['angle-invers-minutera',()=>{const a=r(6,12);return numeric(`Des de les 12:00, la minutera d’un rellotge ha recorregut ${6*a}°. Quants minuts han transcorregut?`,a,'Una volta són 360° en 60 minuts: 6° per minut.',`${6*a}° ÷ 6° per minut = ${a} minuts.`);}]
    ])
  ];
  root.MIMesuraAnglesMastery4ESO=Object.freeze({tasks,create:()=>root.MIPracticeMastery.create(tasks,{key}),restart(){root.MIPracticeMastery.clear(key);return this.create();}});
})(window);
