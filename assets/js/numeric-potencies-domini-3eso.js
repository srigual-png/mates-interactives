/* Potències d'exponent enter de 3r: 9 famílies / 27 casos. */
(function(root){
  'use strict';
  const id='potencies3r',key='mi.3eso.numeric.potencies3r.domini.v1';
  const r=(a,b)=>a+Math.floor(Math.random()*(b-a+1));
  const pow=(s,e)=>s+'<sup>'+e+'</sup>';
  const norm=s=>String(s).trim().toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[−–]/g,'-').replace(/\s+/g,'');
  const gcd=(a,b)=>b?gcd(b,a%b):Math.abs(a)||1;
  function show(n,d){const g=gcd(n,d);return d===g?String(n/g):n/g+'/'+d/g;}
  function parse(x){const v=norm(x);if(/^[+-]?\d+\/\d+$/.test(v)){const [n,d]=v.split('/').map(Number);return d>0&&Number.isSafeInteger(n)&&Number.isSafeInteger(d)?n/d:NaN;}
    return /^[+-]?\d+(?:[.,]\d+)?$/.test(v)?Number(v.replace(',','.')):NaN;}
  function mix(a){a=[...a];for(let i=a.length-1;i>0;i--){const j=r(0,i);[a[i],a[j]]=[a[j],a[i]];}return a;}
  function ex(question,correct,others,guide,solution,hint,check=x=>norm(x)===norm(correct)){
    const wrong=[...new Set(others)].filter(s=>!check(s));if(wrong.length<3||!check(correct))throw Error(question);
    return {question,correct,options:mix([correct,...wrong.slice(0,3)]),guide:[guide],solution:[solution],openHint:hint,coverageOpenCheck:check};
  }
  function num(q,n,d,g,s,ds=[]){const correct=show(n,d);
    return ex(q,correct,[...ds,show(n-1,d),show(n+1,d),show(n+2,d),'0','1'],g,s,'Escriu el nombre o la fracció equivalent.',x=>Math.abs(parse(x)-n/d)<1e-10);}
  function form(stem,correct,others,hint,answer){
    return ex(stem,correct,others,hint,answer,'Escriu la lletra corresponent.');
  }
  const task=(name,level,anchor,rows)=>({id:name,family:name,level,cases:rows.map(([variant,type,make])=>({id:variant,make:()=>({...make(),type,topicId:id,course:'3r',familyAnchor:anchor,allowOpen:true})}))});
  const tasks=[
    task('exponent-zero',1,'zero',[
      ['base-entera',1,()=>{const a=r(2,7);return num(`Calcula ${pow(a,0)}.`,1,1,'Si la base no és zero, la potència d’exponent zero val 1.','El resultat és 1.',[String(a)]);}],
      ['signe-exterior',1,()=>{const a=r(2,7);return num(`Calcula −${pow(a,0)}. El signe menys és fora de la potència.`,-1,1,'Calcula primer la potència i aplica el signe després.','La potència val 1; amb el signe exterior queda −1.');}],
      ['condicio-base-no-nulla',1,()=>form('Es vol aplicar a⁰ = 1. En quin cas aquesta regla no es pot aplicar? A: a = −4; B: a = 1/2; C: a = 0; D: a = 1.','C',['A','B','D'],'La regla té una restricció sobre la base.','Només es pot aplicar quan a és diferent de zero.')]
    ]),
    task('exponent-negatiu',1,'negatiu',[
      ['base-entera',2,()=>{const a=r(2,6),n=r(2,3);return num(`Calcula ${pow(a,-n)}.`,1,a**n,'Un exponent negatiu indica el recíproc de la potència positiva.',`1/${pow(a,n)} = 1/${a**n}.`,[String(a**n)]);}],
      ['base-racional',3,()=>{const a=r(2,4),b=a+1;return num(`Calcula ${pow('('+a+'/'+b+')',-2)}.`,b*b,a*a,'Inverteix la base fraccionària abans d’elevar-la al quadrat.',`(${b}/${a})² = ${b*b}/${a*a}.`,[show(a*a,b*b)]);}],
      ['reciproc-desconegut',16,()=>{const a=r(2,6),m=r(2,4);return num(`Quin exponent x compleix ${pow(a,'x')} = 1/${a**m}?`,-m,1,'Expressa el denominador com una potència de la mateixa base.',`${a**m} = ${pow(a,m)}, així que l’exponent és −${m}.`,[String(m)]);}]
    ]),
    task('mateixa-base',1,'propietats',[
      ['multiplicar',4,()=>{const a=r(2,7),m=r(1,6),n=-r(1,4);return num(`Quin exponent té la potència resultant de ${pow(a,m)} · ${pow(a,n)}?`,m+n,1,'En un producte de la mateixa base, suma els exponents.',`${m} + (${n}) = ${m+n}.`);}],
      ['dividir',5,()=>{const a=r(2,7),m=r(1,6),n=-r(1,4);return num(`Quin exponent té la potència resultant de ${pow(a,m)} ÷ ${pow(a,n)}?`,m-n,1,'En un quocient, resta l’exponent del divisor.',`${m} − (${n}) = ${m-n}.`);}],
      ['reconstruir-factor',12,()=>{const a=r(2,7),m=r(2,5),n=-r(1,4);return num(`Troba x: ${pow(a,m)} · ${pow(a,'x')} = ${pow(a,n)}.`,n-m,1,'La suma dels exponents ha de donar l’exponent final.',`${m} + x = ${n}; x = ${n-m}.`);}]
    ]),
    task('potencia-de-potencia',1,'propietats',[
      ['dos-exponents-positius',6,()=>{const a=r(2,7),m=r(2,4),n=r(2,5);return num(`Quin exponent té ${pow('('+pow(a,m)+')',n)} escrita amb base ${a}?`,m*n,1,'Multiplica els exponents de la potència de potència.',`${m} · ${n} = ${m*n}.`);}],
      ['doble-negatiu',6,()=>{const a=r(2,7),m=-r(2,4),n=-r(2,5);return num(`Quin exponent té ${pow('('+pow(a,m)+')',n)} escrita amb base ${a}?`,m*n,1,'Multiplica els dos exponents, amb els seus signes.',`(${m}) · (${n}) = ${m*n}.`);}],
      ['exponent-exterior',6,()=>{const a=r(2,7),m=r(2,4),n=-r(2,5);return num(`Troba x: ${pow('('+pow(a,m)+')','x')} = ${pow(a,m*n)}.`,n,1,'L’exponent interior multiplicat per x ha de donar el resultat.',`${m} · x = ${m*n}; per tant x = ${n}.`);}]
    ]),
    task('potencia-producte-quocient',1,'producte',[
      ['mateix-exponent-producte',7,()=>{const a=r(2,6),b=r(3,8),n=r(2,4);return num(`Quina ha de ser la base en escriure ${pow(a,n)} · ${pow(b,n)} com una sola potència amb exponent ${n}?`,a*b,1,'Multiplica les bases quan els exponents coincideixen.',`${a} · ${b} = ${a*b}.`);}],
      ['mateix-exponent-quocient',8,()=>{const a=r(2,6),b=a+1,n=r(2,4);return num(`Quina ha de ser la base en escriure ${pow(a,n)} ÷ ${pow(b,n)} com una sola potència amb exponent ${n}?`,a,b,'Divideix les bases quan els exponents coincideixen.',`La base és ${a}/${b}.`);}],
      ['base-negativa-al-quocient',8,()=>{const a=r(2,6),b=a+1;return form(`Quina igualtat és correcta? A: ${pow('(−'+a+'/'+b+')',3)} = ${pow(a,3)}/${pow(b,3)}; B: ${pow('(−'+a+'/'+b+')',3)} = −${pow(a,3)}/${pow(b,3)}; C: ${pow('(−'+a+'/'+b+')',3)} = −${pow(b,3)}/${pow(a,3)}; D: ${pow('(−'+a+'/'+b+')',3)} = −${pow(a,3)}/${b}.`,'B',['A','C','D'],'Eleva tant el numerador com el denominador.','L’exponent és senar: el signe negatiu es manté i es conserva l’ordre del quocient.');}]
    ]),
    task('signe-i-parentesis',2,'signes',[
      ['parell',10,()=>{const a=r(2,6);return num(`Calcula ${pow('(−'+a+')',2)} − (−${pow(a,2)}).`,2*a*a,1,'Diferencia un signe dins del quadrat d’un signe exterior.',`${a*a} − (−${a*a}) = ${2*a*a}.`);}],
      ['senar',10,()=>{const a=r(2,5);return num(`Calcula ${pow('(−'+a+')',3)} − (−${pow(a,3)}).`,0,1,'Comprova el signe de tots dos termes.',`Amb exponent senar tots dos valen −${a**3}; la diferència és zero.`);}],
      ['negatiu-i-parell',10,()=>{const a=r(2,6);return num(`Calcula ${pow('(−'+a+')',-2)} − (−${pow(a,-2)}).`,2,a*a,'L’exponent negatiu dona un recíproc; el parell només afecta el signe si és dins de la base.',`1/${a*a} − (−1/${a*a}) = ${show(2,a*a)}.`);}]
    ]),
    task('propietat-i-valor-final',2,'propietats',[
      ['quocient-i-fraccio',9,()=>{const a=r(2,6),m=r(1,3),n=m+r(2,4);return num(`Dona el valor numèric de ${pow(a,m)} ÷ ${pow(a,n)}.`,1,a**(n-m),'Simplifica el quocient i converteix l’exponent negatiu en un recíproc.',`${pow(a,m-n)} = 1/${a**(n-m)}.`);}],
      ['producte-i-enter',13,()=>{const a=r(2,6),m=r(4,6),n=r(1,3);return num(`Dona el valor numèric de ${pow(a,m)} · ${pow(a,-n)}.`,a**(m-n),1,'Suma els exponents i calcula la potència resultant.',`${pow(a,m-n)} = ${a**(m-n)}.`);}],
      ['base-fraccionaria',14,()=>{const a=r(2,5),b=a+1;return num(`Dona el valor numèric de ${pow('('+a+'/'+b+')',2)} · ${pow('('+a+'/'+b+')',-3)}.`,b,a,'Aplica el producte de la mateixa base i interpreta l’exponent final.',`L’exponent final és −1, per tant el valor és ${b}/${a}.`);}]
    ]),
    task('jerarquia-combinada',2,'no-aplica',[
      ['resta-i-producte',15,()=>{const a=r(2,5);return num(`Calcula ${pow(a,3)} − 2 · ${pow(a,2)}.`,a**3-2*a*a,1,'Resol potències i producte abans de restar.',`${a**3} − 2 · ${a*a} = ${a**3-2*a*a}.`);}],
      ['parentesi-abans-potencia',15,()=>{const a=r(2,5);return num(`Calcula ${pow('('+pow(a,2)+' − 1)',2)}.`,(a*a-1)**2,1,'Resol les operacions del parèntesi abans d’elevar-lo al quadrat.',`La base exterior val ${a*a-1}, i el seu quadrat és ${(a*a-1)**2}.`);}],
      ['quocient-i-suma',15,()=>{const a=r(2,5);return num(`Calcula ${pow(a,3)} ÷ ${pow(a,2)} + ${pow(a,-1)}.`,a*a+1,a,'Fes el quocient abans de sumar el recíproc.',`${a} + 1/${a} = ${a*a+1}/${a}.`);}]
    ]),
    task('detectar-abus-regles',2,'no-aplica',[
      ['producte-no-suma',11,()=>form('Quina passa és correcta per simplificar 2³ + 2²? A: 2⁵; B: 2⁶; C: 8 + 4; D: 4⁵.','C',['A','B','D'],'La regla de sumar exponents només val en un producte.','Cal calcular o factoritzar; aquí 2³ + 2² = 8 + 4.' )],
      ['potencia-no-distribueix-suma',11,()=>form('Quina afirmació desmenteix (2 + 3)² = 2² + 3²? A: 25 ≠ 13; B: 25 = 13; C: 5 = 13; D: 13 ≠ 13.','A',['B','C','D'],'Calcula els dos membres per separat.','El quadrat del total és 25 i la suma dels quadrats és 13.')],
      ['bases-diferents',16,()=>form('En 2² · 3³, per què no es poden sumar els exponents mantenint una base? A: perquè 2 és parell; B: perquè els exponents són positius; C: perquè la propietat requereix la mateixa base; D: perquè els factors es cancel·len.','C',['A','B','D'],'Identifica la condició de la propietat utilitzada.','La suma d’exponents en un producte requereix bases iguals.')]
    ])
  ];
  root.MINumericMasteryPotencies3ESO=Object.freeze({tasks,create:()=>root.MIPracticeMastery.create(tasks,{key}),restart(){root.MIPracticeMastery.clear(key);return this.create();}});
})(window);
