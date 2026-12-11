(function(root){
  'use strict';
  const {task,bank,r,num,letter,form}=root.MIAlgebraic3ESO.course('expressions');
  const tasks=[
    task('traduir-frases',1,'llenguatge',[
      ['doble-mes-constant',1,()=>{const a=r(2,7);return form(`Escriu el doble d’un nombre x més ${a}.`,`2x+${a}`,[`2(x+${a})`,`x+${2*a}`,`2x-${a}`],'Primer duplica x i després suma la constant.',`El resultat és 2x+${a}.`,[`${a}+2x`]);}],
      ['doble-duna-suma',1,()=>{const a=r(2,7);return form(`Escriu amb un producte el doble de la suma d’un nombre x i ${a}.`,`2(x+${a})`,[`2x+${a}`,`x+${2*a}`,`2(x-${a})`],'La paraula “suma” agrupa els termes abans de multiplicar.',`Cal escriure 2(x+${a}).`,[`(x+${a})2`,`2(${a}+x)`]);}],
      ['distincio-quadrat',1,()=>letter('Quina expressió és “el quadrat de la diferència entre x i 3”? A: x²−3; B: x−3²; C: (x−3)²; D: (x+3)².','C','La diferència és la que queda sencera dins del quadrat.', 'Els parèntesis delimiten la base de la potència.')]
    ]),
    task('llegir-polinomi',1,'polinomis',[
      ['grau',2,()=>{const a=r(2,7),n=r(3,5);return num(`Quin és el grau del polinomi ${a}x^${n} + 2x² + 7?`,n,[a,2,n+1],'El grau és l’exponent més gran amb coeficient no nul.',`El grau és ${n}.`);}],
      ['coeficient-amb-signe',2,()=>{const a=r(2,7);return num(`Quin és el coeficient de x² a 6x³ − ${a}x² + 7?`,-a,[a,2,6],'El signe menys forma part del coeficient.',`El coeficient és −${a}.`);}],
      ['terme-independent',2,()=>{const a=r(2,7);return num(`Quin és el terme independent de 3x³ + 7x − ${a}?`,-a,[a,3,7],'Busca el terme que no porta cap x.',`El terme independent val −${a}.`);}]
    ]),
    task('avaluar-expressions',1,'valor',[
      ['substituir-positiu',3,()=>{const a=r(2,6),b=r(3,8);return num(`Calcula 3x + ${b} quan x = ${a}.`,3*a+b,[3*(a+b),a+b,3*a],'Multiplica abans de sumar.',`3 · ${a} + ${b} = ${3*a+b}.`);}],
      ['substituir-negatiu',3,()=>{const a=r(2,6),b=r(3,8);return num(`Calcula x² − ${b} quan x = −${a}.`,a*a-b,[-a*a-b,a*a+b,-a-b],'Substitueix x entre parèntesis abans d’elevar-lo al quadrat.',`(−${a})² − ${b} = ${a*a-b}.`);}],
      ['dues-variables',3,()=>{const a=r(2,6),b=r(3,8);return num(`Calcula 2x − y quan x = ${a} i y = −${b}.`,2*a+b,[2*a-b,a+b,2*(a+b)],'Resta tota l’ordenada negativa: restar un negatiu és sumar.',`2 · ${a} − (−${b}) = ${2*a+b}.`);}]
    ]),
    task('reduir-termes-semblants',1,'reduccio',[
      ['dos-coeficients',4,()=>{const a=r(3,7),b=r(2,6);return num(`Quin coeficient queda a (${a}x + ${b}x)?`,a+b,[a*b,a-b,a],'Suma els coeficients, mantén la mateixa part literal.',`${a}x + ${b}x = ${a+b}x.`);}],
      ['exponents-diferents',4,()=>letter('Quins termes es poden sumar directament per obtenir un sol monomi? A: 2x i 3x²; B: 2x i 3y; C: 2x² i 3x²; D: 2x² i 3.','C','Busca mateixa lletra i mateix exponent.', '2x² + 3x² = 5x².')],
      ['cancel-lacio',4,()=>{const a=r(3,7),b=r(2,6);return num(`Quin coeficient té x a ${a}x² + ${b}x − ${a}x²?`,b,[0,a,a+b],'Els termes quadràtics es cancel·len i el terme lineal queda.',`Només queda ${b}x.`);}]
    ]),
    task('distributiva-amb-signes',2,'operacions',[
      ['signe-menys',5,()=>{const a=r(2,6),b=r(3,8);return num(`Quin és el terme independent de −${a}(x − ${b})?`,a*b,[-a*b,a+b,-b],'Multiplica el factor també pel terme negatiu del parèntesi.',`(−${a})·(−${b}) = ${a*b}.`);}],
      ['doble-par-entesi',5,()=>{const a=r(2,5),b=r(3,8),c=r(6,9);return num(`Quin coeficient de x queda a ${a}(x+${b}) − ${c}(x−1)?`,a-c,[a+c,c-a,a],'Distribueix primer a cada parèntesi i resta els coeficients amb x.',`El coeficient és ${a}−${c} = ${a-c}.`);}],
      ['recuperar-terme-per-distributiva',5,()=>{const a=r(2,6),b=r(3,8);return num(`Si ${a}(x+k) = ${a}x + ${a*b} per a qualsevol x, quant val k?`,b,[a,a*b,a+b],'La constant nova és el producte del factor per k.',`k = ${a*b} ÷ ${a} = ${b}.`);}]
    ]),
    task('multiplicar-polinomis',2,'operacions',[
      ['quadre-signe',6,()=>{const a=r(2,5),b=r(6,9);return num(`Quin coeficient té x en (x + ${a})(x − ${b}) desenvolupat?`,a-b,[a+b,b-a,a*b],'Els dos productes creuats són ax i −bx.',`Coeficient: ${a} − ${b} = ${a-b}.`);}],
      ['monomi-per-polinomi',6,()=>{const a=r(2,5),b=r(3,7);return num(`Quin coeficient té x² en ${a}x(${b}x − 1)?`,a*b,[a+b,a,b],'Multiplica els coeficients i suma els exponents de x.',`${a}x · ${b}x = ${a*b}x².`);}],
      ['detectar-no-conserva-grau',6,()=>letter('Quin és el grau de (x² + 1)(x + 2) després de multiplicar? A: 1; B: 2; C: 3; D: 4.','C','El producte dels termes de grau màxim és x²·x.','El terme de grau més alt és x³.')]
    ]),
    task('modelar-i-validar',2,'llenguatge',[
      ['quota-base',7,()=>{const a=r(2,6),b=r(10,20),x=r(4,8);return num(`Un servei cobra ${b} € de quota i ${a} € per ús. Usa el model C(n)=${b}+${a}n. Quant es paga per ${x} usos?`,b+a*x,[a*x,(a+b)*x,b+x],'La quota fixa només s’afegeix una vegada.',`${b}+${a}·${x}=${b+a*x} €.`);}],
      ['comprovar-equivalencia',7,()=>letter('Quines dues expressions són equivalents per a qualsevol x? A: 2(x+3) i 2x+3; B: 2(x+3) i 2x+6; C: x² i 2x; D: 2(x−3) i 2x+6.','B','Distribueix el 2 a tots dos termes.', '2(x+3)=2x+6 per identitat.')],
      ['contraexemple',7,()=>letter('Algú afirma que x² = 2x per a tot x perquè coincideixen quan x = 2. Quin valor demostra que és fals? A: x = 0; B: x = 2; C: x = 3; D: cap.','C','Un sol contraexemple invalida l’afirmació universal.', 'Si x = 3, 9 no és igual a 6.')]
    ])
  ];
  root.MIAlgebraicMasteryExpressions3ESO=bank(tasks);
})(window);
