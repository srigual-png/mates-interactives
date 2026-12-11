/* Notació científica de 3r: 8 famílies / 24 casos. */
(function(root){
  'use strict';
  const id='notacio3r',key='mi.3eso.numeric.notacio3r.domini.v1';
  const r=(a,b)=>a+Math.floor(Math.random()*(b-a+1));
  const f=n=>String(Number(n.toFixed(9))).replace('.',',');
  const sci=(c,e)=>f(c)+' · 10^'+e;
  const norm=s=>String(s).trim().toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[−–]/g,'-').replace(/\s+/g,'');
  const near=(a,b)=>Math.abs(a-b)<1e-8;
  const mix=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=r(0,i);[a[i],a[j]]=[a[j],a[i]];}return a;};
  function ex(question,correct,others,guide,solution,hint,check=x=>norm(x)===norm(correct)){
    const wrong=[...new Set(others)].filter(s=>!check(s));if(wrong.length<3||!check(correct))throw Error(question);
    return {question,correct,options:mix([correct,...wrong.slice(0,3)]),guide:[guide],solution:[solution],openHint:hint,coverageOpenCheck:check};
  }
  function inSci(q,c,e,g,s,extra=[]){
    while(c>=10){c/=10;e++;}while(c<1){c*=10;e--;}
    const correct=sci(c,e);
    return ex(q,correct,[...extra,sci(c,e-1),sci(c,e+1),sci(c*10,e-1),sci(c/10,e+1)],g,s+' Forma normalitzada: '+correct+'.',
      'Escriu, per exemple, 2,5·10^6 o 2,5E6.',x=>{
        const m=/^(\d+(?:[.,]\d+)?)(?:[·*×x]10\^|e)\(?([+-]?\d+)\)?$/.exec(norm(x));if(!m)return false;
        const a=Number(m[1].replace(',','.'));return a>=1&&a<10&&near(a,c)&&Number(m[2])===e;
      });
  }
  function number(q,n,g,s,extra=[]){
    const c=f(n),v=Number(c.replace(',','.'));
    const shift=(Math.abs(v)>=1||v===0)?1:10**(Math.floor(Math.log10(Math.abs(v)))-1);
    return ex(q,c,[...extra,f(v+shift),f(v+2*shift),f(v-shift),f(v*10)],g,s,'Escriu un nombre decimal o enter, sense separadors de milers.',
      x=>{const z=norm(x);return /^-?\d+(?:[.,]\d+)?$/.test(z)&& Number(z.replace(',','.'))===v;});
  }
  const task=(name,level,anchor,rows)=>({id:name,family:name,level,cases:rows.map(([variant,type,make])=>({id:variant,make:()=>({...make(),type,topicId:id,course:'3r',familyAnchor:anchor,allowOpen:true})}))});
  const tasks=[
    task('convertir-a-cientifica',1,'convertir',[
      ['enter-gran',1,()=>{const c=r(12,89)/10,e=r(4,7);return inSci(`Escriu ${f(c*10**e)} en notació científica normalitzada.`,c,e,'Mou la coma fins a deixar una sola xifra no nul·la abans de la coma.',`La coma s’ha desplaçat ${e} places a l’esquerra.`);}],
      ['decimal-petit',2,()=>{const c=r(12,89)/10,e=-r(3,6);return inSci(`Escriu ${f(c*10**e)} en notació científica normalitzada.`,c,e,'Mou la coma cap a la dreta; l’exponent serà negatiu.',`La coma s’ha desplaçat ${-e} places a la dreta.`);}],
      ['des-de-multiples-unitats',15,()=>{const a=r(12,69);return inSci(`Una distància és de ${a} milions de km. Escriu-la en km i en notació científica normalitzada.`,a/10,7,'Un milió és 10^6. Ajusta també el coeficient perquè sigui menor de 10.',`${a} milions són ${f(a/10)} × 10^7 km.`);}]
    ]),
    task('llegir-cientifica-i-e',1,'calculadora',[
      ['exponent-positiu',3,()=>{const c=r(12,89)/10,e=r(3,6);return number(`Escriu com un enter ${sci(c,e)}.`,c*10**e,'Desplaça la coma cap a la dreta.',`Hi ha ${e} desplaçaments cap a la dreta.`);}],
      ['exponent-negatiu',4,()=>{const c=r(12,89)/10,e=-r(3,6);return number(`Escriu en forma decimal ordinària ${sci(c,e)}.`,c*10**e,'Desplaça la coma cap a l’esquerra i afegeix zeros si cal.',`Hi ha ${-e} desplaçaments cap a l’esquerra.`);}],
      ['pantalla-calculadora',17,()=>{const c=r(12,89)/10,e=-r(2,6);return inSci(`Una pantalla mostra ${f(c).replace(',','.')}E${e}. Escriu-ne la notació científica normalitzada.`,c,e,'E indica una potència de 10, no una multiplicació per l’exponent.',`Amb E${e}, la potència que acompanya el coeficient és 10^${e}.`);}]
    ]),
    task('normalitzar-coeficient',1,'normalitzar',[
      ['coeficient-massa-gran',6,()=>{const a=r(12,85),e=r(2,6);return inSci(`Normalitza ${sci(a,e)}.`,a,e,'Divideix el coeficient per 10 i augmenta l’exponent en una unitat.',`${a} = ${f(a/10)} · 10.`);}],
      ['coeficient-menor-que-u',6,()=>{const a=r(12,85)/100,e=-r(2,6);return inSci(`Normalitza ${sci(a,e)}.`,a,e,'Multiplica el coeficient per 10 i disminueix l’exponent en una unitat.',`Cal compensar el canvi de coeficient amb una potència de 10.`);}],
      ['verificar-format',5,()=>{const a=r(12,85)/10,e=r(2,6);return inSci(`Aquestes expressions tenen el mateix valor. Dona només la forma normalitzada: ${sci(a/10,e+1)}, ${sci(a,e)}, ${sci(a*10,e-1)} o ${sci(a*100,e-2)}.`,a,e,'Només un coeficient és almenys 1 i estrictament menor que 10.','Un valor pot tenir diverses escriptures equivalents, però només una té el coeficient dins del rang.');}]
    ]),
    task('comparar-magnituds',1,'comparar',[
      ['mateix-exponent',7,()=>{const a=r(12,42)/10,b=r(54,85)/10,e=r(2,6);return inSci(`Quina quantitat és més gran, ${sci(a,e)} o ${sci(b,e)}? Escriu-la en notació científica.`,b,e,'Amb el mateix exponent, compara els coeficients.',`${f(b)} és major que ${f(a)}.`,[sci(a,e)]);}],
      ['exponents-negatius',8,()=>{const a=r(12,42)/10,b=r(54,85)/10,e=-r(2,4);return inSci(`Quina quantitat és més gran, ${sci(a,e)} o ${sci(b,e-1)}? Escriu-la en notació científica.`,a,e,'Si els coeficients estan normalitzats, el més gran dels exponents decideix.',`L’exponent ${e} és més gran que ${e-1}.`,[sci(b,e-1)]);}],
      ['comparar-després-normalitzar',8,()=>{const a=r(52,85)/10,b=r(12,39),e=r(2,4);return inSci(`De ${sci(a,e)} i ${sci(b,e-1)}, escriu en forma normalitzada el nombre més gran.`,a,e,'Normalitza la segona expressió abans de comparar els coeficients.',`La segona és ${sci(b/10,e)}, que és menor.`,[sci(b/10,e)]);}]
    ]),
    task('ordre-de-magnitud',2,'ordre',[
      ['llegir-exponent',9,()=>{const c=r(11,89)/10,e=r(3,8);return number(`Si l’ordre de magnitud és la potència de 10 de la forma normalitzada, quin exponent té l’ordre de magnitud de ${sci(c,e)}?`,e,'Observa l’exponent, no el coeficient.',`L’ordre és 10^${e}; l’exponent és ${e}.`);}],
      ['distancia-entre-exponents',16,()=>{const e=r(2,7),n=r(2,4);return number(`Quants ordres de magnitud separen ${sci(1,e)} i ${sci(1,-n)}, si comparem els seus exponents?`,e+n,'Calcula la distància entre els dos exponents, un positiu i l’altre negatiu.',`${e} − (${-n}) = ${e+n}.`);}],
      ['ordre-després-normalitzar',9,()=>{const e=-r(3,6),n=r(12,89);return number(`Quin és l’exponent de l’ordre de magnitud de ${sci(n,e)}, un cop normalitzat el coeficient?`,e+1,'Normalitza el nombre abans de llegir l’exponent.',`${n} = ${f(n/10)} · 10; per això l’exponent puja a ${e+1}.`);}]
    ]),
    task('multiplicar-cientifica',2,'producte',[
      ['producte-normalitzat',10,()=>{const a=r(2,3),b=r(2,3),e=r(2,5),n=r(1,3);return inSci(`Calcula i normalitza (${sci(a,e)}) · (${sci(b,n)}).`,a*b,e+n,'Multiplica els coeficients i suma els exponents.',`${a} · ${b} = ${a*b}; ${e} + ${n} = ${e+n}.`);}],
      ['producte-i-portada',10,()=>{const a=r(4,7),b=r(4,8),e=r(2,5),n=r(1,3);return inSci(`Calcula i normalitza (${sci(a,e)}) · (${sci(b,n)}).`,a*b,e+n,'El producte dels coeficients necessita una normalització posterior.',`El coeficient intermedi és ${a*b}, superior o igual a 10.`);}],
      ['exponents-oposats',10,()=>{const a=r(2,3),b=r(2,3),e=r(2,6);return inSci(`Calcula i normalitza (${sci(a,e)}) · (${sci(b,-e)}).`,a*b,0,'Els dos exponents tenen el mateix mòdul i signes diferents.',`Les potències de 10 es cancel·len i queda 10^0.`);}]
    ]),
    task('dividir-cientifica',2,'producte',[
      ['divisio-coeficients',11,()=>{const a=r(2,3),b=r(2,3),e=r(5,8),n=r(2,4);return inSci(`Calcula i normalitza (${sci(a*b,e)}) ÷ (${sci(b,n)}).`,a,e-n,'Divideix els coeficients i resta l’exponent del divisor.',`La divisió dels coeficients és ${a*b}/${b} = ${a}.`);}],
      ['restar-exponent-negatiu',11,()=>{const a=2*r(3,4),b=2,e=r(1,4),n=-r(2,5);return inSci(`Calcula i normalitza (${sci(a,e)}) ÷ (${sci(b,n)}).`,a/b,e-n,'Resta tot l’exponent, inclòs el signe negatiu.',`L’exponent és ${e} − (${n}) = ${e-n}.`);}],
      ['quocient-menor-que-u',11,()=>{const a=r(1,3),b=2*a,e=r(5,8),n=r(1,3);return inSci(`Calcula i normalitza (${sci(a,e)}) ÷ (${sci(b,n)}).`,0.5,e-n,'Un coeficient inferior a u necessita ajustar l’exponent.',`El quocient dels coeficients és 0,5; s’ha de canviar a 5 i disminuir l’exponent.`);}]
    ]),
    task('sumar-i-restar-cientifica',2,'suma',[
      ['suma-mateix-exponent',12,()=>{const a=r(2,6),b=r(2,8),e=r(2,6);return inSci(`Calcula i normalitza ${sci(a,e)} + ${sci(b,e)}.`,a+b,e,'Amb el mateix exponent, suma els coeficients.',`${a} + ${b} = ${a+b}.`);}],
      ['suma-exponents-diferents',14,()=>{const a=r(2,6),b=r(2,8),e=r(2,6);return inSci(`Calcula i normalitza ${sci(a,e)} + ${sci(b,e-1)}.`,a+b/10,e,'Expressa tots dos sumands amb la mateixa potència de 10 abans de sumar.',`${sci(b,e-1)} = ${sci(b/10,e)}; llavors suma els coeficients.`);}],
      ['resta-canvia-exponent',13,()=>{const a=r(2,7),b=a+.5,e=-r(2,6);return inSci(`Calcula i normalitza ${sci(b,e)} − ${sci(a,e)}.`,0.5,e,'Resta els coeficients i comprova si el resultat està normalitzat.',`${f(b)} − ${a} = 0,5; això obliga a baixar l’exponent en una unitat.`);}]
    ])
  ];
  root.MINumericMasteryNotacio3ESO=Object.freeze({tasks,create:()=>root.MIPracticeMastery.create(tasks,{key}),restart(){root.MIPracticeMastery.clear(key);return this.create();}});
})(window);
