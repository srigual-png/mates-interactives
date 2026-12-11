/* Decimals i fracció generatriu de 3r ESO: 7 famílies, 3 casos diferenciats. */
(function(root){
  'use strict';
  const id='generatriu3r',key='mi.3eso.numeric.generatriu3r.domini.v1';
  const rnd=(a,b)=>a+Math.floor(Math.random()*(b-a+1));
  const gcd=(a,b)=>b?gcd(b,a%b):Math.abs(a)||1;
  const frac=(a,b)=>{if(b<0){a=-a;b=-b;}const g=gcd(a,b);return b===g?String(a/g):a/g+'/'+b/g;};
  const dec=n=>String(n).replace('.',',');
  const two=(lo,hi)=>{const a=Array.from({length:hi-lo+1},(_,i)=>i+lo).filter(n=>n%11!==0);return a[rnd(0,a.length-1)];};
  const ante2=()=>10*rnd(1,4)+rnd(1,5);
  const periodic=(a,b,p)=>a+','+b+'('+p+')';
  const norm=s=>String(s).trim().toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[−–]/g,'-').replace(/\s+/g,'');
  const mix=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=rnd(0,i);[a[i],a[j]]=[a[j],a[i]];}return a;};
  function ex(question,correct,other,guide,solution,hint,check=x=>norm(x)===norm(correct)){
    const wrong=[...new Set(other)].filter(x=>!check(x));
    if(wrong.length<3||!check(correct))throw Error(question);
    return {question,correct,options:mix([correct,...wrong.slice(0,3)]),guide:[guide],solution:[solution],openHint:hint,coverageOpenCheck:check};
  }
  function result(question,n,d,guide,detail,wrongs=[]){
    const c=frac(n,d),[a,b=1]=c.split('/').map(Number);
    return ex(question,c,[...wrongs,frac(n-1,d),frac(n+1,d),frac(n+2,d),frac(n-2,d)],guide,detail+' Resultat: '+c+'.',
      'Escriu una fracció irreductible o un enter si escau.',s=>{
        const m=/^(-?\d+)(?:\/(\d+))?$/.exec(norm(s));if(!m)return false;
        return Number(m[1])===a&&Number(m[2]||1)===b;
      });
  }
  const names=['Exacte','Periòdic pur','Periòdic mixt','No es pot decidir'];
  function classify(text,i,why){return ex('Classifica <b>'+text+'</b>. Els parèntesis, si n’hi ha, indiquen el període.',names[i],names,
    'Mira si el decimal s’acaba i, si no, on comença el període.',why,'Escriu «exacte», «periòdic pur» o «periòdic mixt».',
    s=>[norm(names[i]),'decimal'+norm(names[i])].includes(norm(s)));}
  function expansion(question,c,others,guide,detail){return ex(question,c,others,guide,detail,
    'Fes servir una coma decimal i posa només el període entre parèntesis: per exemple, 0,1(6).',
    s=>norm(s).replace('.',',')===c);}
  function number(question,n,others,guide,solution){return ex(question,String(n),others.map(String),guide,solution,'Escriu només el nombre.',s=>/^\d+$/.test(norm(s))&&Number(norm(s))===n);}
  const task=(name,level,anchor,rows)=>({id:name,family:name,level,cases:rows.map(([variant,type,make])=>({id:variant,make:()=>({...make(),type,topicId:id,course:'3r',familyAnchor:anchor,allowOpen:true})}))});
  const tasks=[
    task('classificar',1,'classificar',[
      ['acaba',1,()=>{const n=rnd(1,7)/8;return classify(dec(n),0,'Té un nombre finit de xifres decimals.');}],
      ['periode-immediat',1,()=>{const a=rnd(0,4),p=two(12,86);return classify(periodic(a,'',p),1,'El període comença just després de la coma.');}],
      ['anteperiode',1,()=>{const b=rnd(1,4),p=rnd(6,8);return classify(periodic(0,b,p),2,'Hi ha xifres entre la coma i el començament del període.');}]
    ]),
    task('desenvolupar-fraccio',1,'comprovar',[
      ['divisio-finita',2,()=>{const n=rnd(1,7)*2-1,c=dec(n/8);return expansion(`Quina expressió decimal correspon exactament a ${frac(n,8)}?`,c,[dec(n/4),dec(n/2),periodic(0,'',n),'0,01'],'Divideix el numerador pel denominador.',`${n} ÷ 8 = ${c}.`);}],
      ['divisio-periode-immediat',2,()=>{const a=rnd(1,4),p=rnd(1,8),c=periodic(a,'',p);return expansion(`Quina expressió decimal correspon exactament a ${frac(a*9+p,9)}?`,c,[periodic(a,p+1,p),a+','+p,periodic(a,'',p+1)],'Divideix per 9 i mira quan reapareix el residu.',`La xifra ${p} es repeteix des de just després de la coma: ${c}.`);}],
      ['divisio-amb-anteperiode',12,()=>{const a=rnd(0,4),b=rnd(1,4),p=rnd(6,8),c=periodic(a,b,p);return expansion(`Quina expressió decimal correspon exactament a ${frac(a*90+b*9+p,90)}?`,c,[periodic(a,'',b*10+p),periodic(a,p,b),a+','+b+p],'Fes la divisió i distingeix la primera xifra de la que es repeteix.',`Primer surt ${b}, després es repeteix ${p}: ${c}.`);}]
    ]),
    task('generatriu-exacta',1,'exacte',[
      ['d-cents',3,()=>{const n=4*rnd(2,20);return result(`Dona la fracció irreductible de ${dec(n/100)}.`,n,100,'Escriu el decimal amb denominador 100 i simplifica.',`${n}/100 es pot simplificar.`,[frac(n,10),frac(n,1000)]);}],
      ['part-entera-i-zeros',3,()=>{const a=rnd(1,6),n=rnd(1,9);return result(`Dona la fracció irreductible de ${a},00${n}.`,1000*a+n,1000,'Els zeros immediatament després de la coma compten: hi ha tres posicions.',`El nombre sense coma és ${1000*a+n}; el denominador és 1000.`);}],
      ['negatiu',3,()=>{const n=2*rnd(8,21);return result(`Dona la fracció irreductible de ${dec(-n/10)}.`,-n,10,'Converteix el valor absolut i conserva el signe.',`La fracció inicial és −${n}/10.`,[frac(n,10),frac(-n,100)]);}]
    ]),
    task('generatriu-pur',1,'pur',[
      ['una-xifra',4,()=>{const p=rnd(1,8);return result(`Dona la fracció irreductible de ${periodic(0,'',p)}.`,p,9,'Amb una xifra de període, resta 10x − x.',`9x = ${p}.`,[frac(p,10),frac(p,99)]);}],
      ['bloc-de-dues-xifres',5,()=>{const p=two(13,86);return result(`Dona la fracció irreductible de ${periodic(0,'',p)}.`,p,99,'Desplaça dues posicions perquè el període té dues xifres.',`100x − x = ${p}.`,[frac(p,9),frac(p,100)]);}],
      ['amb-part-entera',5,()=>{const a=rnd(1,5),p=rnd(1,8);return result(`Dona la fracció irreductible de ${periodic(a,'',p)}.`,9*a+p,9,'Afegeix la part entera a la fracció de la part periòdica.',`${a} + ${p}/9 = ${9*a+p}/9.`,[frac(10*a+p,9),frac(p,9)]);}]
    ]),
    task('generatriu-mixt',2,'mixt',[
      ['un-i-un',6,()=>{const b=rnd(1,4),p=rnd(6,8);return result(`Dona la fracció irreductible de ${periodic(0,b,p)}.`,9*b+p,90,'Alinea les cues periòdiques de 100x i 10x.',`90x = ${10*b+p} − ${b}.`,[frac(10*b+p,90),frac(9*b+p,99)]);}],
      ['un-i-dos',7,()=>{const b=rnd(1,4),p=two(61,89);return result(`Dona la fracció irreductible de ${periodic(0,b,p)}.`,99*b+p,990,'Cal un zero per l’anteperíode i dos nous pels dos dígits periòdics.',`1000x − 10x = ${100*b+p} − ${b}.`,[frac(100*b+p,990),frac(99*b+p,999)]);}],
      ['dos-i-un',8,()=>{const b=ante2(),p=rnd(6,8);return result(`Dona la fracció irreductible de ${periodic(0,b,p)}.`,9*b+p,900,'Compta dues xifres d’anteperíode i una de període.',`1000x − 100x = ${10*b+p} − ${b}.`,[frac(9*b+p,990),frac(9*b+p,999)]);}]
    ]),
    task('alinear-i-restar',2,'regla',[
      ['factor-pur',9,()=>{const p=two(14,86);return number(`Si x = ${periodic(0,'',p)}, per quin nombre multipliques x per avançar exactament un període?`,100,[10,1000,99],'Compta les xifres del període.','El període té dues xifres, així que es multiplica per 100.');}],
      ['diferencia-mixta',10,()=>{const b=rnd(1,4),p=rnd(6,8);return number(`Si x = ${periodic(0,b,p)}, es fa 100x − 10x. Quin nombre queda multiplicant x?`,90,[9,99,110],'Agrupa la x com a factor comú.','100x − 10x = (100 − 10)x = 90x.');}],
      ['resta-termes-drets',10,()=>{const b=ante2(),p=rnd(6,8);return number(`Si x = ${periodic(0,b,p)}, quin nombre s’obté en calcular 1000x − 100x? La part decimal de totes dues expressions coincideix.`,9*b+p,[10*b+p,b,9*b+p+1],'Resta les parts enteres un cop alineada la cua.',`${10*b+p} − ${b} = ${9*b+p}.`);}]
    ]),
    task('diagnosticar-procediment',2,'comprovar',[
      ['desplacament-insuficient',11,()=>{const p=two(14,86);return ex(`En x = ${periodic(0,'',p)}, un alumne fa 10x − x. Quina n’és la causa de l’error? A: desplaça poques posicions. B: desplaça massa posicions. C: no respecta el signe. D: no hi ha cap error.`,'A',['B','C','D'],'Compta les xifres del període.','El període té dues xifres i cal multiplicar per 100.','Escriu A, B, C o D.');}],
      ['anteperiode-no-restat',11,()=>{const b=rnd(1,4),p=rnd(6,8);return number(`En x = ${periodic(0,b,p)}, un alumne calcula (${10*b+p} − 0)/90. Quin nombre havia de restar en lloc de 0?`,b,[10*b,p,10*b+p],'Es resta tot el que queda abans del període.',`L’anteperíode és ${b}, i 10x té part entera ${b}.`);}],
      ['trobar-denominador',12,()=>{const p=rnd(1,8);return number(`Una fracció candidata té el numerador ${p}. Quin denominador li cal perquè sigui equivalent a ${periodic(0,'',p)}?`,9,[10,90,99],'La xifra es repeteix des de la coma.','Si 10x − x = '+p+', llavors x = '+p+'/9.');}]
    ])
  ];
  root.MINumericMasteryGeneratriu3ESO=Object.freeze({tasks,create:()=>root.MIPracticeMastery.create(tasks,{key}),restart(){root.MIPracticeMastery.clear(key);return this.create();}});
})(window);
