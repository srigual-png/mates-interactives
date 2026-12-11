/* Nombres reals i intervals de 3r ESO: 4 famílies bàsiques i 3 de transferència. */
(function(root){
  'use strict';
  const id='reals3r',key='mi.3eso.numeric.reals3r.domini.v1';
  const rnd=(a,b)=>a+Math.floor(Math.random()*(b-a+1));
  const n=s=>String(s).replace('.',',');
  const op=s=>String(s).replace(/</g,'&lt;').replace(/>/g,'&gt;');
  function norm(s){return String(s).trim().toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[−–]/g,'-').replace(/\s+/g,'').replace(/&lt;/g,'<').replace(/&gt;/g,'>').replace(/<=/g,'≤').replace(/>=/g,'≥').replace(/infinity|infinit/g,'∞');}
  const shuffle=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=rnd(0,i);[a[i],a[j]]=[a[j],a[i]];}return a;};
  const it=(a,b,l,u)=>(l?'[':'(')+a+'; '+b+(u?']':')');
  function ex(question,correct,other,guide,solution,hint,extra=[]){
    const c=[correct,...extra].map(x=>norm(x));
    const check=x=>c.includes(norm(x));
    const wrong=[...new Set(other)].filter(v=>!check(v));
    if(wrong.length!==3)throw Error(question);
    return {question,correct,options:shuffle([correct,...wrong]),guide:[guide],solution:[solution],coverageOpenCheck:check,openHint:hint};
  }
  const sets=['Natural','Enter no natural','Racional no enter','Irracional'];
  function cls(expr,j,details){
    return ex('Quin és el conjunt més específic per a <b>'+expr+'</b>?',sets[j],sets,'Simplifica primer el nombre i classifica’l després.',details,'Escriu «natural», «enter no natural», «racional no enter» o «irracional».',[['N','ℕ'],['Z','ℤ','enter'],['Q','ℚ','racional'],[]][j]);
  }
  function interval(q,a,b,l,u,guide,solution){
    const correct=it(a,b,l,u);
    return ex(q,correct,[it(a,b,!l,u),it(a,b,l,!u),it(a,b,!l,!u)],guide,solution,'Separa els extrems amb «;», com ara [1; 3).',[correct.replace(';',',')]);
  }
  function lower(q,k,guide,solution){return ex(q,String(k),[k-1,k+1,k+2].map(String),guide,solution,'Escriu només l’enter més petit.');}
  const task=(name,level,anchor,rows)=>({id:name,family:name,level,cases:rows.map(([variant,type,make])=>({id:variant,make:()=>({...make(),type,topicId:id,course:'3r',familyAnchor:anchor,allowOpen:true})}))});
  const tasks=[
    task('conjunt-mes-petit',1,'conjunts',[
      ['arrel-exacta',1,()=>{const a=rnd(2,9);return cls('√'+a*a,0,`√${a*a} = ${a}, un nombre natural.`);}],
      ['enter-negatiu',1,()=>{const a=rnd(2,7);return cls('−'+3*a+'/3',1,`La fracció val −${a}: és un enter negatiu, no un natural.`);}],
      ['fraccio-no-entera',1,()=>{const a=rnd(2,9);return cls('−'+(3*a+1)+'/3',2,'La fracció és racional però no dona un enter.');}]
    ]),
    task('reconeixer-irracional',1,'irracionals',[
      ['arrel-inexacta',2,()=>{const a=rnd(2,9),b=a*a+1;return cls('√'+b,3,`${b} no és un quadrat perfecte: la seva arrel és irracional.`);}],
      ['decimal-periode',4,()=>{const a=rnd(1,8);return cls('0,('+a+')',2,`La xifra ${a} es repeteix: el nombre és ${a}/9 i és racional no enter.`);}],
      ['decimal-no-periodic',4,()=>cls('0,101001000100001… (entre uns hi ha cada vegada un zero més)',3,'És un decimal infinit sense període de longitud fixa.')]
    ]),
    task('desigualtat-interval-finit',1,'intervals',[
      ['obert-tancat',6,()=>{const a=rnd(-6,-1),b=rnd(2,7);return interval(`Escriu l’interval de ${a} &lt; x ≤ ${b}.`,a,b,false,true,'Un signe estricte exclou l’extrem.',`S’exclou ${a} i s’inclou ${b}.`);}],
      ['tots-dos-tancats',6,()=>{const a=rnd(-6,-1),b=rnd(2,7);return interval(`Escriu l’interval de x ≥ ${a} i x ≤ ${b}.`,a,b,true,true,'Els signes ≥ i ≤ inclouen els extrems.',`Tots dos extrems s’inclouen: [${a}; ${b}].`);}],
      ['interval-a-desigualtat',7,()=>{const a=rnd(-6,-1),b=rnd(2,7),c=`${a} ≤ x < ${b}`;return ex(`Escriu una desigualtat doble equivalent a [${a}; ${b}).`,op(c),[op(`${a} < x < ${b}`),op(`${a} ≤ x ≤ ${b}`),op(`${a} < x ≤ ${b}`)],'El número de l’esquerra s’inclou; el de la dreta, no.',op(c)+'.','Escriu, per exemple, 1 ≤ x < 3.');}]
    ]),
    task('semirectes',1,'semirectes',[
      ['vers-mes-infinit',8,()=>{const a=rnd(-5,7);return ex(`Escriu la semirecta x ≥ ${a} com a interval.`,`[${a}; +∞)`,[`(${a}; +∞)`,`[${a}; +∞]`,`(−∞; ${a}]`],'La semirecta va cap a la dreta, inclou el valor finit i no inclou l’infinit.',`[${a}; +∞).`,'Separa els extrems amb «;». Pots escriure «infinit» en lloc de ∞.',[`[${a}, +∞)`,`[${a}; ∞)`,`[${a}, ∞)`]);}],
      ['vers-menys-infinit',8,()=>{const a=rnd(-7,6);return ex(`Escriu la semirecta x &lt; ${a} com a interval.`,`(−∞; ${a})`,[`(−∞; ${a}]`,`[−∞; ${a})`,`(${a}; +∞)`],'La semirecta va cap a l’esquerra i exclou el valor finit.',`(−∞; ${a}).`,'Separa els extrems amb «;».',[`(−∞, ${a})`]);}],
      ['de-semirecta-a-signe',9,()=>{const a=rnd(-6,4);return ex(`Quina desigualtat representa (−∞; ${a}]?`,op(`x ≤ ${a}`),[op(`x < ${a}`),op(`x ≥ ${a}`),op(`x > ${a}`)],'Mira la direcció i comprova si s’inclou l’extrem.',op(`x ≤ ${a}`)+'.','Escriu una desigualtat amb x.',[op(`${a} ≥ x`)]);}]
    ]),
    task('acotar-sense-arrodonir',2,'recta',[
      ['arrel-positiva',5,()=>{const a=rnd(2,9);return lower(`Entre quins dos enters consecutius cau √${a*a+1}? Escriu l’enter més petit.`,a,'Compara el radicand amb quadrats perfectes.',`${a*a} &lt; ${a*a+1} &lt; ${(a+1)*(a+1)}; per tant, l’enter inferior és ${a}.`);}],
      ['arrel-negativa',5,()=>{const a=rnd(2,7);return lower(`Entre quins dos enters consecutius cau −√${a*a+1}? Escriu l’enter més petit.`,-a-1,'Acota primer l’arrel positiva i inverteix l’ordre quan canviïs el signe.',`−${a+1} &lt; −√${a*a+1} &lt; −${a}.`);}],
      ['desplacar-arrel',5,()=>{const a=rnd(2,6),b=rnd(a+1,a+4);return lower(`Entre quins dos enters consecutius cau √${a*a+2} − ${b}? Escriu l’enter més petit.`,a-b,'Acota l’arrel i resta el mateix valor als dos extrems.',`L’arrel és entre ${a} i ${a+1}; després de restar ${b} queda entre ${a-b} i ${a+1-b}.`);}]
    ]),
    task('pertinenca-valor-calculat',2,'pertinenca',[
      ['arrel-vs-limit-no-enter',10,()=>{const a=rnd(2,6),b=a*a+1,c=a+0.5;return ex(`Quin dels nombres següents pertany a [${a}; ${n(c)})?`,`√${b}`,[`√${(a+1)*(a+1)}`,n(c),`−√${b}`],'Eleva al quadrat els límits positius i tingues present que l’extrem dret no s’inclou.',`${a*a} &lt; ${b} &lt; ${n(c*c)}, de manera que √${b} és dins.`,'Escriu l’arrel amb el símbol √.');}],
      ['conversio-fraccio',10,()=>{const a=rnd(1,6),b=4*a;return ex(`Quin valor pertany a (${a}; ${n(a+0.5)}]?`,`${b+1}/4`,[`${b}/4`,`${b+3}/4`,`${b-1}/4`],'Escriu els extrems en quarts o calcula les fraccions.',`${b+1}/4 = ${n(a+0.25)}; és més gran que ${a} i no supera ${n(a+0.5)}.`,'Escriu la fracció o el decimal equivalent.',[n(a+0.25),String(a+0.25)]);}],
      ['arribar-extrem',10,()=>{const a=rnd(2,7),b=rnd(a+3,a+6);return ex(`Quin d’aquests nombres queda fora de (−${b}; −${a}]?`,`−√${b*b}`,[`−√${a*a}`,String(-a-1),String(-b+1)],'Calcula les arrels exactes i comprova quin extrem queda obert.',`−√${b*b} = −${b}, que és l’extrem exclòs.`,'Escriu el nombre amb √ o l’enter equivalent.',[String(-b)]);}]
    ]),
    task('modelar-i-revisar-limitacions',2,'intervals',[
      ['comparacio-amb-dades',11,()=>{const a=rnd(-6,-1),b=rnd(2,7);return interval(`Un sensor admet tots els valors entre ${a} i ${b}. Just a ${a} el sensor rebutja la lectura; just a ${b} sí que l’accepta. Escriu l’interval admès.`,a,b,false,true,'No confonguis els punts de frontera amb els valors interiors.',`${a} ha de quedar fora i ${b} dins: (${a}; ${b}].`);}],
      ['dues-condicions',11,()=>{const a=rnd(-6,-3),b=rnd(3,7);return interval(`Per participar cal una lectura com a mínim de ${a}. Un segon criteri només admet lectures estrictament menors que ${b}. Quin interval compleix els dos criteris?`,a,b,true,false,'Busca els valors que compleixen alhora les dues restriccions.',`S’inclou ${a}, però no ${b}: [${a}; ${b}).`);}],
      ['restriccio-redundant',12,()=>{const a=rnd(-4,-2),b=rnd(3,7);return interval(`Una lectura ha d’estar entre ${a} i ${b}, inclosos. A més, ha de ser superior a ${a-2}. Quin interval compleix totes les condicions?`,a,b,true,true,'Comprova si l’última restricció ja és certa per a tot l’interval inicial.',`Tots els valors de [${a}; ${b}] ja són superiors a ${a-2}; l’interval no canvia.`);}]
    ])
  ];
  root.MINumericMasteryReals3ESO=Object.freeze({tasks,create:()=>root.MIPracticeMastery.create(tasks,{key}),restart(){root.MIPracticeMastery.clear(key);return this.create();}});
})(window);
