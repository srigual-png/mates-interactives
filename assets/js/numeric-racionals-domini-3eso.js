/* Nombres racionals de 3r: cada cas demana un tractament diferent. */
(function(root){
  'use strict';
  const id='racionals3r',key='mi.3eso.numeric.racionals3r.domini.v1';
  const rnd=(a,b)=>a+Math.floor(Math.random()*(b-a+1));
  const gcd=(a,b)=>b?gcd(b,a%b):Math.abs(a)||1;
  function rat(n,d){if(d<0){n=-n;d=-d;}const g=gcd(n,d);return [n/g,d/g];}
  const fmt=(n,d=1)=>{const [a,b]=rat(n,d);return b===1?String(a):a+'/'+b;};
  const dec=n=>String(n).replace('.',',');
  const math=s=>'<b>'+s+'</b>';
  const sgn=n=>n<0?'−':'';
  const display=(n,d)=>sgn(n)+fmt(Math.abs(n),d);
  function shuffle(a){a=a.slice();for(let i=a.length-1;i>0;i--){const j=rnd(0,i);[a[i],a[j]]=[a[j],a[i]];}return a;}
  function normalize(s){return String(s).trim().replace(/[−–]/g,'-').replace(/\s+/g,'');}
  function toRat(s){const x=normalize(s);if(/^[+-]?\d+\/[+-]?\d+$/.test(x)){const [n,d]=x.split('/').map(Number);return d&&Number.isSafeInteger(n)&&Number.isSafeInteger(d)?rat(n,d):null;}
    const m=/^([+-]?)(\d+)(?:[.,](\d{1,8}))?$/.exec(x);if(!m)return null;
    const d=10**(m[3]?.length||0),n=(Number(m[2])*d+Number(m[3]||0))*(m[1]==='-'?-1:1);
    return Number.isSafeInteger(n)?rat(n,d):null;}
  function ex(question,correct,others,guide,solution,check,hint){
    const choices=[...new Set(others)].filter(s=>!check(s));if(choices.length<3||!check(correct))throw Error(question);
    return {question,correct,options:shuffle([correct,...choices.slice(0,3)]),guide:[guide],solution:[solution],coverageOpenCheck:check,openHint:hint};
  }
  function value(q,n,d,guide,s,format='either'){
    const [a,b]=rat(n,d),decimal=x=>dec(Number(x.toFixed(5))),correct=format==='decimal'?decimal(a/b):fmt(a,b);
    const check=x=>{const t=normalize(x);if(format==='frac'&&(b>1?!/^[+-]?\d+\/\d+$/.test(t):!/^[+-]?\d+$/.test(t)))return false;
      if(format==='frac'&&t.includes('/')){let [p,q]=t.split('/').map(Number);if(gcd(p,q)!==1)return false;}
      if(format==='decimal'&&t.includes('/'))return false;const pair=toRat(t);return pair?.[0]===a&&pair?.[1]===b;};
    const options=(format==='decimal'?[a/b-0.1,a/b+0.1,-a/b,a/b+1].map(decimal):[fmt(a-1,b),fmt(a+1,b),fmt(-a,b),fmt(a+2,b)]);
    return ex(q,correct,options,guide,s,check,format==='decimal'?'Escriu un decimal.':format==='frac'?'Escriu una fracció irreductible o un enter si escau.':'Escriu una fracció o un decimal exacte.');
  }
  const task=(name,level,anchor,rows)=>({id:name,family:name,level,cases:rows.map(([variant,type,make])=>({id:variant,make:()=>({...make(),type,topicId:id,course:'3r',familyAnchor:anchor,allowOpen:true})}))});
  const tasks=[
    task('representacions',1,'que-son',[
      ['fraccio-decimal',1,()=>{const a=rnd(1,9)*2-1;return value(`Expressa ${math(fmt(a,4))} com a decimal.`,a,4,'Divideix el numerador pel denominador.',`${a} ÷ 4 = ${dec(a/4)}.`,'decimal');}],
      ['decimal-negatiu-fraccio',2,()=>{const a=rnd(2,9)*2-1;return value(`Expressa ${math(dec(-a/20))} com a fracció irreductible.`,-a,20,'Escriu el decimal amb denominador 100 i simplifica.',`−${a*5}/100 = ${display(-a,20)}.`,'frac');}],
      ['mixt-decimal',1,()=>{const a=rnd(1,4),b=rnd(1,3);return value(`Expressa ${math(a+' + '+b+'/4')} com un sol decimal.`,4*a+b,4,'Converteix la part fraccionària i suma-la a l’enter.',`${a} + ${dec(b/4)} = ${dec(a+b/4)}.`,'decimal');}]
    ]),
    task('comparar-ordenar',1,'comparar',[
      ['fraccio-i-decimal',3,()=>{const a=rnd(3,8),n=2*a+1,x=dec(a/4);const correct='>';return ex(`Completa: ${math(fmt(n,8))} □ ${math(x)}.`,correct,['<','=','No es pot comparar'],'Escriu el decimal com una fracció amb denominador 8.',`${x} = ${2*a}/8 i ${n}/8 és major.`,v=>normalize(v)==='>','Escriu <, > o =.');}],
      ['equivalencia',3,()=>{const a=rnd(1,9)*2-1;return ex(`Completa: ${math(fmt(-a,4))} □ ${math(dec(-a/4))}.`,'=',['<','>','No es pot comparar'],'Divideix i conserva el signe negatiu.',`${display(-a,4)} val ${dec(-a/4)}.`,v=>normalize(v)==='=','Escriu <, > o =.');}],
      ['ordre-signat',4,()=>{const a=rnd(2,5),l=dec(-a-0.5),m=fmt(-a),h=fmt(1-a);const correct=l+' < '+m+' < '+h;return ex(`Escriu de menor a major: ${shuffle([h,l,m]).join(' · ')}.`,correct,[h+' < '+m+' < '+l,m+' < '+l+' < '+h,l+' < '+h+' < '+m],'En la recta, el negatiu de mòdul més gran és més a l’esquerra.',correct+'.',v=>normalize(v)===normalize(correct),'Escriu els tres valors separats per «<».');}]
    ]),
    task('sumar-restar',1,'operacions',[
      ['mateix-denominador',5,()=>{const a=rnd(1,4),b=rnd(5,9);return value(`Calcula ${math(a+'/11 + '+b+'/11')}.`,a+b,11,'Suma els numeradors i conserva el denominador.',fmt(a+b,11)+'.');}],
      ['denominadors-diferents',5,()=>{const a=rnd(1,5),b=rnd(2,4);return value(`Calcula ${math(a+'/3 − '+b+'/5')}.`,5*a-3*b,15,'Fes servir el denominador comú 15.',`(${5*a} − ${3*b})/15 = ${fmt(5*a-3*b,15)}.`);}],
      ['restar-negatiu',5,()=>{const a=rnd(2,6),b=rnd(1,5);return value(`Calcula ${math(a+'/7 − (−'+b+'/7)')}.`,a+b,7,'Restar un nombre negatiu equival a sumar el seu oposat.',fmt(a+b,7)+'.');}]
    ]),
    task('multiplicar-dividir',1,'operacions',[
      ['producte-signes',6,()=>{const a=rnd(2,7);return value(`Calcula ${math('(−'+a+'/7) · 3/5')}.`,-3*a,35,'Multiplica numeradors i denominadors i aplica la regla de signes.',display(-3*a,35)+'.');}],
      ['divisio-invers',6,()=>{const a=rnd(1,7);return value(`Calcula ${math(a+'/5 ÷ 3/10')}.`,2*a,3,'Multiplica per l’invers de 3/10.',`${a}/5 · 10/3 = ${fmt(2*a,3)}.`);}],
      ['cancel-lacio',6,()=>{const a=rnd(2,7),b=rnd(2,6);return value(`Calcula ${math(a+'/11 · 11/'+b)}.`,a,b,'Simplifica l’11 abans de multiplicar.',fmt(a,b)+'.');}]
    ]),
    task('dada-racional-desconeguda',2,'operacions',[
      ['sumand',9,()=>{const a=rnd(1,7);return value(`Troba x: ${math('x + '+a+'/9 = 2/3')}.`,6-a,9,'Resta el sumand conegut als dos costats.',`x = ${fmt(6-a,9)}.`);}],
      ['minuend',9,()=>{const a=rnd(1,6);return value(`Troba x: ${math('x − '+a+'/7 = 3/7')}.`,a+3,7,'Suma la quantitat restada als dos costats.',`x = ${fmt(a+3,7)}.`);}],
      ['subtrahend',9,()=>{const a=rnd(5,9),b=rnd(1,4);return value(`Troba x: ${math(a+'/11 − x = '+b+'/11')}.`,a-b,11,'La quantitat que es resta és la diferència entre el valor inicial i el resultat.',`x = (${a} − ${b})/11 = ${fmt(a-b,11)}.`);}]
    ]),
    task('jerarquia-mixta',2,'jerarquia',[
      ['decimal-i-fraccio',7,()=>{const a=rnd(2,7);return value(`Calcula ${math(dec(a/4)+' + 1/3')} i dona una fracció irreductible.`,3*a+4,12,'Transforma el decimal en a/4 i busca denominador comú.',fmt(3*a+4,12)+'.','frac');}],
      ['parentesis',8,()=>{const a=rnd(2,7);return value(`Calcula ${math('('+a+'/9 − 1/9) · 3/4')}.`,a-1,12,'Resol el parèntesi abans de multiplicar.',fmt(a-1,12)+'.');}],
      ['producte-abans-de-resta',8,()=>{const a=rnd(2,7);return value(`Calcula ${math(a+'/9 − 1/9 · 3/4')}.`,4*a-3,36,'Multiplica abans de restar.',fmt(4*a-3,36)+'.');}]
    ]),
    task('control-del-resultat',2,'estimar',[
      ['signe',12,()=>{const a=rnd(5,8),n=rnd(1,4);return ex(`Sense calcular exactament, indica el signe de ${math(n+'/9 − '+a+'/9')}.`,'Negatiu',['Positiu','Zero','Pot ser qualsevol signe'],'Compara minuend i subtrahend.','El minuend és menor que el subtrahend.',v=>normalize(v).toLowerCase()==='negatiu','Escriu «negatiu», «positiu» o «zero».');}],
      ['entre-enters',10,()=>{const a=rnd(2,6);return value(`Entre quins dos enters consecutius cau ${math(a+' + 5/7 − 1/7')}? Escriu el més petit.`,a,1,'La part fraccionària és positiva i més petita que 1.',`${a} + 4/7 cau estrictament entre ${a} i ${a+1}.`);}],
      ['estimacio-referencia',12,()=>{const a=rnd(2,5);return ex(`Sense fer la suma exacta, decideix si ${math(a+'/13 + 5/13')} és menor, igual o major que 1.`,'Menor',['Igual','Major','No es pot saber'],'Un enter equival a 13/13.','La suma dels numeradors és inferior a 13.',v=>normalize(v).toLowerCase()==='menor','Escriu «menor», «igual» o «major».');}]
    ]),
    task('fraccio-de-fraccio-context',2,'problemes',[
      ['consum',11,()=>{const a=rnd(2,5);return value(`Un dipòsit és ple a ${a}/7. Es gasta 1/3 de l’aigua que conté. Quina fracció de la capacitat queda plena?`,2*a,21,'Es conserven 2/3 de l’aigua inicial, no de la capacitat total.',`2/3 · ${a}/7 = ${fmt(2*a,21)}.`);}],
      ['dues-etapes',11,()=>{const a=rnd(2,6);return value(`Un dipòsit és ple a ${a}/7. Després de gastar-ne la meitat, s’hi afegeix 1/14 de la capacitat. Quina fracció queda plena?`,a+1,14,'La meitat s’aplica a l’aigua que hi havia; l’afegeixo sobre el total.',`${a}/14 + 1/14 = ${fmt(a+1,14)}.`);}],
      ['reconstruccio',11,()=>{const a=rnd(2,5);return value(`D’un dipòsit s’ha gastat la meitat de l’aigua que hi havia. Ara és ple a ${a}/14. Quina fracció de la capacitat ocupava l’aigua al principi?`,a,7,'Desfés el factor 1/2 multiplicant per 2.',`2 · ${a}/14 = ${fmt(a,7)}.`);}]
    ])
  ];
  root.MINumericMasteryRacionals3ESO=Object.freeze({tasks,create:()=>root.MIPracticeMastery.create(tasks,{key}),restart(){root.MIPracticeMastery.clear(key);return this.create();}});
})(window);
