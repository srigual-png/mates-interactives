/* Àrees i figures compostes de 3r ESO: 7 famílies / 21 casos. */
(function(root){
  'use strict';
  const id='arees',key='mi.3eso.mesura.arees.domini.v1';
  const r=(a,b)=>a+Math.floor(Math.random()*(b-a+1));
  const f=n=>String(Number(n.toFixed(5))).replace('.',',');
  const norm=s=>String(s).trim().toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[−–]/g,'-').replace(/\s+/g,'');
  const mix=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=r(0,i);[a[i],a[j]]=[a[j],a[i]];}return a;};
  function ex(question,correct,others,guide,solution,hint,check=x=>norm(x)===norm(correct)){
    const wrong=[...new Set(others)].filter(s=>!check(s));if(wrong.length<3||!check(correct))throw Error(question);
    return {question,correct,options:mix([correct,...wrong.slice(0,3)]),guide:[guide],solution:[solution],openHint:hint,coverageOpenCheck:check};
  }
  function num(q,n,unit,others,g,s){
    const c=f(n),v=Number(c.replace(',','.')),step=v>=1?1:.01;
    const u=norm(unit),plain=u.replace(/²/g,'2');
    const check=x=>{
      let z=norm(x);for(const suffix of [u,plain])if(suffix&&z.endsWith(suffix)){z=z.slice(0,-suffix.length);break;}
      return /^-?\d+(?:[.,]\d+)?$/.test(z)&&Number(z.replace(',','.'))===v;
    };
    return ex(q,c,[...others,v+step,v-step,v+2*step,v*10].map(f),g,s,'Dona el valor en '+unit+'; pots escriure’n només el nombre.',check);
  }
  function letter(q,c,g,s){return ex(q,c,['A','B','C','D'],g,s,'Escriu A, B, C o D.');}
  const task=(name,level,anchor,rows)=>({id:name,family:name,level,cases:rows.map(([variant,type,make])=>({id:variant,make:()=>({...make(),type,topicId:id,course:'3r',familyAnchor:anchor,allowOpen:true})}))});
  const tasks=[
    task('triar-estrategia',1,'estrategies',[
      ['afegir',2,()=>letter('Una silueta està feta amb un triangle sobre un rectangle. Les dues peces només comparteixen una vora. Com calcules l’àrea? A: sumant àrees; B: restant el triangle; C: multiplicant les àrees; D: sumant perímetres.','A','Una vora comuna no és una àrea superposada.','Les peces no se solapen: l’àrea total és la suma.')],
      ['treure',7,()=>letter('D’una planxa rectangular s’ha tret un disc circular interior. Com calcules l’àrea de material que queda? A: sumes les dues àrees; B: restes l’àrea del rectangle a la del disc; C: restes l’àrea del disc a la del rectangle; D: restes perímetres.','C','Comença per la figura sencera i treu-ne el buit.','El disc és una part retirada, per tant es resta de l’àrea gran.')],
      ['evitar-doble-recompte',1,()=>letter('Dues peces es disposen i una regió queda superposada. Quina operació dona la superfície coberta almenys un cop? A: suma exacta de les dues àrees; B: àrea de la més gran; C: suma dels perímetres; D: suma de les àrees menys l’àrea de superposició.','D','Si només sumes, comptes dues vegades la part comuna.','Es resta una de les dues còpies de l’àrea comuna.')]
    ]),
    task('calcular-peces-basiques',1,'formules',[
      ['rectangle',6,()=>{const a=r(4,8),b=r(3,7);return num(`Quina àrea té un rectangle de ${a} cm × ${b} cm?`,a*b,'cm²',[a+b,2*(a+b),a*b/2],'Multiplica la base per l’altura.',`${a} · ${b} = ${a*b} cm².`);}],
      ['triangle',2,()=>{const a=2*r(3,6),b=r(3,9);return num(`Quina àrea té un triangle de base ${a} cm i altura perpendicular ${b} cm?`,a*b/2,'cm²',[a*b,a+b,2*(a+b)],'Un triangle ocupa la meitat del rectangle de la mateixa base i altura.',`${a} · ${b} ÷ 2 = ${a*b/2} cm².`);}],
      ['trapezi',6,()=>{const a=r(3,7),b=a+r(2,5),h=2*r(2,5);return num(`Quina àrea té un trapezi amb bases paral·leles de ${a} i ${b} cm i altura ${h} cm?`,(a+b)*h/2,'cm²',[(a+b)*h,a*h,b*h],'Fes servir la mitjana de les dues bases.',`(${a} + ${b}) · ${h} ÷ 2 = ${(a+b)*h/2} cm².`);}]
    ]),
    task('unitats-de-superficie',1,'unitats',[
      ['centimetres-quadrats-a-metres',9,()=>{const a=r(2,6);return num(`Quants m² són ${a*5000} cm²?`,a/2,'m²',[a*50,a*5,a*5000],'Cada metre quadrat conté 10.000 centímetres quadrats.',`${a*5000} ÷ 10.000 = ${f(a/2)} m².`);}],
      ['metres-quadrats-a-centimetres',9,()=>{const a=r(2,6);return num(`Converteix ${f(a/4)} m² a cm².`,a*2500,'cm²',[a*25,a*250,a/4],'En passar de m² a cm², el factor és 100².',`${f(a/4)} · 10.000 = ${a*2500} cm².`);}],
      ['dimensions-mixtes',9,()=>{const a=r(2,7),b=r(3,9);return num(`Una placa fa ${a} m de llarg i ${10*b} cm d’ample. Quina és l’àrea en m²?`,a*b/10,'m²',[a*b,a*b*10,a+b],'Abans de multiplicar, converteix totes dues dimensions a metres.',`${10*b} cm són ${f(b/10)} m; l’àrea és ${f(a*b/10)} m².`);}]
    ]),
    task('compondre-amb-poligons',2,'estrategies',[
      ['rectangle-i-triangle',2,()=>{const b=2*r(3,6),h=r(3,9),t=r(2,7);return num(`Una façana té un rectangle de base ${b} m i altura ${h} m, amb un triangle superior de la mateixa base i altura ${t} m. Quina àrea total té?`,b*h+b*t/2,'m²',[b*(h+t),b*h,b*t/2],'Calcula les peces per separat i suma-les.',`${b} · ${h} + ${b} · ${t}/2 = ${b*h+b*t/2} m².`);}],
      ['trapezi-i-rectangle',6,()=>{const a=r(3,6),b=a+r(2,5),h=2*r(2,4),l=r(3,8),w=r(2,6);return num(`Una figura està formada per un trapezi de bases ${a} i ${b} cm i altura ${h} cm, i un rectangle de ${l} × ${w} cm, sense superposició. Quina àrea total té?`,(a+b)*h/2+l*w,'cm²',[(a+b)*h+l*w,(a+b)*h/2,l*w],'Aplica la fórmula de cada figura abans de sumar.',`Àrea del trapezi: ${(a+b)*h/2}. Àrea rectangular: ${l*w}. Total: ${(a+b)*h/2+l*w} cm².`);}],
      ['peces-amb-superposicio',1,()=>{const a=r(21,46),b=r(48,70),c=r(6,15);return num(`Dues peces cobreixen àrees de ${a} i ${b} cm². Se superposen en ${c} cm². Quina superfície cobreixen en conjunt?`,a+b-c,'cm²',[a+b,a+b+c,a+b-2*c],'Si sumes les dues àrees, la regió comuna es compta dues vegades.',`${a} + ${b} − ${c} = ${a+b-c} cm².`);}]
    ]),
    task('descomptar-buits',2,'context',[
      ['rectangle-amb-buit',10,()=>{const a=r(13,20),b=r(11,17),c=r(4,8),d=r(3,6);return num(`Un pati rectangular de ${a} × ${b} m conté una piscina de ${c} × ${d} m. Quants m² hi ha de pati fora de la piscina?`,a*b-c*d,'m²',[a*b+c*d,(a-c)*(b-d),a*b],'Resta l’àrea de la piscina a la del pati sencer.',`${a} · ${b} − ${c} · ${d} = ${a*b-c*d} m².`);}],
      ['vora-uniforme-interior',5,()=>{const a=r(16,21),b=r(13,18),d=r(1,3);return num(`Un jardí de ${a} × ${b} m té un camí interior de ${d} m d’amplada tot al voltant. Quina superfície ocupa el camí?`,a*b-(a-2*d)*(b-2*d),'m²',[a*b-(a-d)*(b-d),(a-2*d)*(b-2*d),a*b],'Resta dues amplades de camí a cada dimensió per trobar el rectangle interior.',`Interior: (${a} − ${2*d}) · (${b} − ${2*d}); el camí ocupa ${a*b-(a-2*d)*(b-2*d)} m².`);}],
      ['quants-buits-hi-ha',7,()=>{const n=r(3,6),b=r(4,9),a=r(50,85);return num(`Una peça de ${a+n*b} cm² queda amb ${a} cm² després de fer-hi forats iguals de ${b} cm². Quants forats s’han fet?`,n,'forats',[n*b,n+1,n-1],'La diferència d’àrees és la suma de les àrees de tots els forats.',`S’han tret ${n*b} cm², que corresponen a ${n*b} ÷ ${b} = ${n} forats.`);}]
    ]),
    task('cercles-i-semicercle',2,'formules',[
      ['retallar-semicercle',3,()=>{const a=r(16,23),b=r(13,18),c=r(3,6);return num(`D’un rectangle de ${a} × ${b} cm en traiem un semicercle de radi ${c} cm. Quina àrea queda? Usa π = 3,14.`,a*b-1.57*c*c,'cm²',[a*b-3.14*c*c,a*b+1.57*c*c,a*b],'El semicercle és la meitat de l’àrea d’un cercle.',`${a*b} − 3,14 · ${c}²/2 = ${f(a*b-1.57*c*c)} cm².`);}],
      ['dos-semicercle-equivalen-a-cercle',4,()=>{const a=r(16,25),b=r(3,7);return num(`Una pista té una part rectangular de llargada ${a} m i amplada ${2*b} m, més dos semicercles de radi ${b} m. Quina àrea total té? Usa π = 3,14.`,2*a*b+3.14*b*b,'m²',[2*a*b+1.57*b*b,2*a*b-3.14*b*b,a*b+3.14*b*b],'Els dos semicercles sumen l’àrea d’un cercle complet.',`${2*a*b} + 3,14 · ${b}² = ${f(2*a*b+3.14*b*b)} m².`);}],
      ['radi-a-partir-del-diametre',3,()=>{const a=r(3,7),b=r(18,30);return num(`Una finestra està formada per un rectangle de ${2*a} cm d’amplada i ${b} cm d’altura, amb un semicercle a sobre de diàmetre ${2*a} cm. Quina àrea total té? Usa π = 3,14.`,2*a*b+1.57*a*a,'cm²',[2*a*b+1.57*4*a*a,2*a*b-1.57*a*a,2*a*b+3.14*a*a],'El radi és la meitat del diàmetre, i el semicercle té mitja àrea circular.',`${2*a*b} + 1,57 · ${a}² = ${f(2*a*b+1.57*a*a)} cm².`);}]
    ]),
    task('reconstruir-mesures-auxiliars',2,'mesures',[
      ['altura-des-de-area',8,()=>{const b=r(4,8),h=r(3,9);return num(`Un rectangle de base ${b} cm té àrea ${b*h} cm². Quina altura té?`,h,'cm',[b,b*h,b+h],'Divideix l’àrea per la base.',`${b*h} ÷ ${b} = ${h} cm.`);}],
      ['base-de-peça-adossada',8,()=>{const b=2*r(2,6),h=r(3,7),t=r(2,6);return num(`Un rectangle fa ${h} cm d’altura i àrea ${b*h} cm². Adossat a la seva base hi ha un triangle d’altura ${t} cm. Quina àrea total formen?`,b*h+b*t/2,'cm²',[b*h+b*t,b*h,(h+t)*b/2],'Troba primer la base desconeguda del rectangle; també és la del triangle.',`Base: ${b*h} ÷ ${h} = ${b} cm. Total: ${b*h} + ${b*t/2} = ${b*h+b*t/2} cm².`);}],
      ['mesura-fins-a-la-vora',1,()=>{const a=r(12,18),b=r(13,20),c=r(3,6),d=r(5,8);return num(`D’un rectangle de ${a} × ${b} cm retallem un rectangle a la cantonada. La retallada comença a ${c} cm d’un extrem de la vora horitzontal de ${a} cm i té ${d} cm d’altura. La retallada arriba fins a l’altre extrem de la vora. Quina àrea es retalla?`,(a-c)*d,'cm²',[a*d,c*d,(b-c)*d],'L’amplada de la retallada és el tram que queda de la vora horitzontal.',`Amplada: ${a} − ${c} = ${a-c} cm; àrea: ${(a-c)*d} cm².`);}]
    ])
  ];
  root.MIMesuraMasteryArees3ESO=Object.freeze({tasks,create:()=>root.MIPracticeMastery.create(tasks,{key}),restart(){root.MIPracticeMastery.clear(key);return this.create();}});
})(window);
