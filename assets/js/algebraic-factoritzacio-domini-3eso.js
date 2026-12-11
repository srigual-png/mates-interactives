(function(root){
  'use strict';
  const {task,bank,r,num,letter,form}=root.MIAlgebraic3ESO.course('factoritzacio');
  const tasks=[
    task('treure-factor-comu',1,'factor-comu',[
      ['factor-numeric',1,()=>{const a=r(2,7),b=r(3,8);return num(`Quin és el factor numèric comú màxim de ${a}x + ${a*b}?`,a,[b,a*b,1],'Busca el màxim divisor comú dels coeficients.',`${a} divideix tots dos termes i no n’hi ha cap de més gran.`);}],
      ['potencia-minima',1,()=>{const n=r(2,6);return num(`De ${n}x³ + ${2*n}x², quin exponent té x al factor monomi comú màxim?`,2,[1,3,4],'Agafa l’exponent més petit present a tots els termes.',`El factor màxim és ${n}x².`);}],
      ['constant-dins-parentesi',1,()=>{const a=r(2,7),b=r(3,8);return num(`En escriure ${a}x + ${a*b} com ${a}(x+k), quin valor té k?`,b,[a,a*b,a+b],'Divideix el terme constant pel factor comú.',`${a*b} ÷ ${a} = ${b}.`);}]
    ]),
    task('factoritzar-quadrat-perfecte',1,'quadrats',[
      ['quadrat-positiu',2,()=>{const a=r(2,8);return form(`Factoritza x²+${2*a}x+${a*a} com un quadrat.`,`(x+${a})^2`,[`(x-${a})^2`,`(x+${2*a})^2`,`x^2+${a*a}`],'La constant és k² i el terme lineal és 2kx.',`(x+${a})².`,[`(${a}+x)^2`]);}],
      ['quadrat-negatiu',2,()=>{const a=r(2,8);return form(`Factoritza x²−${2*a}x+${a*a} com un quadrat.`,`(x-${a})^2`,[`(x+${a})^2`,`(x-${2*a})^2`,`x^2-${a*a}`],'El terme lineal és negatiu i la constant positiva.',`(x−${a})².`,[`(${a}-x)^2`]);}],
      ['coeficient-principal-quadrat',2,()=>{const a=r(2,6),b=r(2,7);return num(`Si ${a*a}x²+${2*a*b}x+${b*b}=(kx+${b})² amb k positiu, quant val k?`,a,[a*a,b,a+b],'Fes l’arrel quadrada del coeficient principal.',`k²=${a*a}; per tant k=${a}.`);}]
    ]),
    task('factoritzar-diferencia-quadrats',1,'diferencia',[
      ['conjugats-senzills',3,()=>{const a=r(2,8);return form(`Factoritza x²−${a*a} com un producte de conjugats.`,`(x+${a})(x-${a})`,[`(x-${a})^2`,`(x+${a})^2`,`(x+${a})(x+${a})`],'Escriu el producte de la suma i la diferència de les arrels.',`(x+${a})(x−${a}).`,[`(x-${a})(x+${a})`,`(${a}+x)(x-${a})`,`(x-${a})(${a}+x)`]);}],
      ['factor-amb-coeficient',3,()=>{const a=r(2,6),b=r(3,8);return num(`En factoritzar ${a*a}x²−${b*b} com (kx+${b})(kx−${b}), quin k positiu cal?`,a,[a*a,b,a+b],'El primer quadrat és (kx)².',`k = √${a*a} = ${a}.`);}],
      ['no-confondre-amb-suma',3,()=>letter('Quina expressió és una diferència de quadrats? A: x²+16; B: x²−16; C: x²−4x+16; D: x²+4x.','B','Cal una resta entre dos quadrats purs.', 'x²−16 = x²−4².')]
    ]),
    task('triar-ordre-de-factoritzacio',2,'estrategia',[
      ['comu-i-conjugats',4,()=>{const a=r(2,6),b=r(3,8);return form(`Factoritza completament ${a}x² − ${a*b*b}, extraient primer el factor numèric positiu.`,`${a}(x+${b})(x-${b})`,[`${a}(x+${b})^2`,`(x+${b})(x-${b})`,`${a}(x-${b})`],'Extreu el factor comú i factoritza després la diferència de quadrats.',`${a}(x²−${b*b}) = ${a}(x+${b})(x−${b}).`,[`${a}(x-${b})(x+${b})`]);}],
      ['comu-i-quadrat-perfecte',4,()=>{const a=r(2,6),b=r(3,8);return num(`En factoritzar ${a}x²+${2*a*b}x+${a*b*b} com ${a}(x+k)², quant val k?`,b,[a,a*b,2*a*b],'Extreu el coeficient comú i compara el trinomi que queda.',`A dins queda x²+${2*b}x+${b*b}, de manera que k=${b}.`);}],
      ['diverses-passades',4,()=>letter('Quina és la factorització completa de 3x³−27x? A: 3x(x²−9); B: 3x(x−3)(x+3); C: 3(x−3)(x+3); D: 3x(x−3)².','B','Primer factor comú 3x; després encara pots descompondre el binomi.', 'Queden tres factors algebraics, a més de la constant 3.')]
    ]),
    task('reconstruir-parelles-de-factors',2,'estrategia',[
      ['suma-i-producte-positius',5,()=>{const a=r(2,5),b=r(6,9);return num(`x² + ${a+b}x + ${a*b} es factoritza com (x+a)(x+b), a i b enters positius. Quant val el menor dels dos?`,a,[b,a+b,a*b],'Busca la parella amb la suma i el producte indicats.',`La parella és ${a}, ${b}.`);}],
      ['constant-negativa',5,()=>{const a=r(2,5),b=r(6,9);return num(`x² + ${b-a}x − ${a*b} es factoritza com (x−a)(x+b), a i b positius. Quant val b?`,b,[a,b-a,a*b],'Quan el producte és negatiu, els termes independents tenen signes contraris.',`b−a = ${b-a} i ab = ${a*b}; b=${b}.`);}],
      ['recuperar-constant-desconeguda',5,()=>{const a=r(2,5),b=r(6,9);return num(`x²+${a+b}x+k té com a factor x+${b}; l’altre és x+${a}. Quant ha de valdre k?`,a*b,[a+b,b,a],'La constant del producte és el producte de les constants dels factors.',`k = ${a} · ${b} = ${a*b}.`);}]
    ]),
    task('comprovar-factoritzacio',2,'idea',[
      ['detectar-factor-omès',6,()=>letter('Per què 6x²−18x no equival a 6(x−3)? A: falta el factor x fora del parèntesi; B: el 6 no divideix 18; C: falta convertir a decimal; D: el terme 18x ha de ser positiu.','A','Desenvolupa la proposta i compara els graus.','El producte correcte és 6x(x−3).')],
      ['revisar-per-distributiva',6,()=>letter('Quina proposta desenvolupa x²−7x+12? A: (x+3)(x+4); B: (x−2)(x−6); C: (x−3)(x−4); D: (x−3)(x+4).','C','Fes servir la suma −7 i el producte 12.', '−3−4=−7 i (−3)(−4)=12.')],
      ['factor-i-valor-anul-lat',6,()=>{const a=r(2,6),b=r(6,9);return num(`Per a quin valor positiu de x s’anul·la el producte (x−${a})(x+${b})?`,a,[-a,b,a+b],'Un producte és zero si almenys un factor és zero.',`El factor x−${a} és zero quan x=${a}.`);}]
    ])
  ];
  root.MIAlgebraicMasteryFactoritzacio3ESO=bank(tasks);
})(window);
