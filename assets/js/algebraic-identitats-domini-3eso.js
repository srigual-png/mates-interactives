(function(root){
  'use strict';
  const {task,bank,r,num,letter,form}=root.MIAlgebraic3ESO.course('identitats');
  const tasks=[
    task('desenvolupar-quadrat-suma',1,'suma',[
      ['terme-mig',1,()=>{const a=r(2,8);return num(`Quin coeficient té x en (x+${a})²?`,2*a,[a,a*a,4*a],'El terme del mig és el doble del producte dels termes.',`2·x·${a}=${2*a}x.`);}],
      ['quadrat-terme-literal',1,()=>{const a=r(2,6);return num(`Quin coeficient té x² en (${a}x+3)²?`,a*a,[a,2*a,6*a],'Eleva al quadrat també el coeficient del primer terme.',`(${a}x)²=${a*a}x².`);}],
      ['desenvolupament-complet',1,()=>{const a=r(2,8);return form(`Escriu (x+${a})² desenvolupat i ordenat de grau més gran a grau més petit.`,`x^2+${2*a}x+${a*a}`,[`x^2+${a*a}`,`x^2+${a}x+${a*a}`,`x^2-${2*a}x+${a*a}`],'Hi ha quadrat, doble producte i quadrat.',`x²+${2*a}x+${a*a}.`);}]
    ]),
    task('desenvolupar-quadrat-diferencia',1,'diferencia',[
      ['terme-mig-negatiu',2,()=>{const a=r(2,8);return num(`Quin coeficient té x en (x−${a})²?`,-2*a,[2*a,-a,a*a],'El terme del mig és negatiu, no els quadrats.',`−2·x·${a} = −${2*a}x.`);}],
      ['constant-positiva',2,()=>{const a=r(2,8);return num(`Quin terme independent té (x−${a})²?`,a*a,[-a*a,-2*a,a],'El quadrat del segon terme és positiu.',`(−${a})²=${a*a}.`);}],
      ['base-amb-coeficient',2,()=>{const a=r(2,6),b=r(2,7);return num(`Quin coeficient té x en (${a}x−${b})²?`,-2*a*b,[2*a*b,-a*b,-a*a*b],'Multiplica −2 pel coeficient del primer i la constant del segon.',`−2·${a}·${b}=−${2*a*b}.`);}]
    ]),
    task('producte-conjugats',1,'conjugats',[
      ['constant-negativa',3,()=>{const a=r(2,8);return num(`Quin terme independent dona (x+${a})(x−${a})?`,-a*a,[a*a,-a,-2*a],'Els termes lineals es cancel·len i queda una resta de quadrats.',`x²−${a*a}.`);}],
      ['quadrat-del-coeficient',3,()=>{const a=r(2,6),b=r(3,8);return num(`Quin coeficient té x² en (${a}x+${b})(${a}x−${b})?`,a*a,[a,2*a,a*b],'El primer terme es multiplica per si mateix.',`(${a}x)²=${a*a}x².`);}],
      ['dos-termes-diferents',3,()=>letter('Quina expressió és igual a (2x + 3y)(2x − 3y)? A: 4x²−9y²; B: 2x²−3y²; C: 4x²+9y²; D: 4x²−12xy+9y².','A','En els conjugats, els productes creuats desapareixen.', 'Queden (2x)² − (3y)².')]
    ]),
    task('reconeixer-identitat-amb-coeficients',2,'reconeixer',[
      ['deduir-suma',6,()=>{const a=r(2,8);return num(`La forma compacta de x²+${2*a}x+${a*a} és (x+k)². Quant val k?`,a,[2*a,a*a,a+1],'El terme de x ha de ser 2k i la constant k².',`k = ${a}.`);}],
      ['deduir-diferencia',6,()=>{const a=r(2,8);return num(`La forma compacta de x²−${2*a}x+${a*a} és (x−k)² amb k positiva. Quant val k?`,a,[-a,2*a,a*a],'El coeficient de x és −2k; comprova la constant.',`k = ${a}.`);}],
      ['rebutjar-no-perfecte',6,()=>{const a=r(2,8);return num(`Perquè x² + ${2*a}x + c sigui exactament el quadrat d’una suma, quant ha de valdre c?`,a*a,[2*a,a,a*a+1],'El terme lineal fixa k. Ara calcula’n el quadrat.',`Si k = ${a}, c ha de ser ${a*a}.`);}]
    ]),
    task('reconstruir-conjugats',2,'conjugats',[
      ['factor-des-del-terme-independent',7,()=>{const a=r(2,8);return num(`Volem escriure x²−${a*a} com (x+a)(x−a) amb a > 0. Quant val a?`,a,[a*a,2*a,a+1],'Fes l’arrel quadrada del terme que es resta.',`L’arrel de ${a*a} és ${a}.`);}],
      ['coeficient-interior',7,()=>{const a=r(2,7),b=r(3,8);return num(`Per factoritzar ${a*a}x²−${b*b} com (kx+${b})(kx−${b}), quin k positiu cal?`,a,[a*a,b,a+b],'El terme quadràtic és k²x².',`√${a*a} = ${a}.`);}],
      ['rebutjar-conjugats-no-cancel-len',7,()=>letter('Per què (x + 4)(x − 3) no és una suma per diferència? A: perquè totes dues expressions tenen x; B: perquè 4 i 3 no són oposats en els termes independents; C: perquè la constant és negativa; D: perquè els parèntesis estan junts.','B','Cal la mateixa magnitud amb signes oposats.', 'Els termes lineals donen 4x−3x=x i no es cancel·len.')]
    ]),
    task('aplicar-identitats-sense-multiplicar-llarg',2,'reconeixer',[
      ['quadrat-prop-de-centena',8,()=>{const a=r(2,7);return num(`Calcula ${100+a}² usant (100+${a})².`,(100+a)**2,[10000+a*a,10000+100*a+a*a,10000+2*a],'Expandeix el quadrat sense oblidar el doble producte.',`10000+200·${a}+${a*a}=${(100+a)**2}.`);}],
      ['quadrat-per-sota',8,()=>{const a=r(2,7);return num(`Calcula ${100-a}² usant (100−${a})².`,(100-a)**2,[10000-a*a,10000-100*a+a*a,10000-200*a],'Hi ha un terme lineal negatiu i una constant positiva.',`10000−200·${a}+${a*a}=${(100-a)**2}.`);}],
      ['producte-simetric',8,()=>{const a=r(2,8);return num(`Calcula ${50-a} · ${50+a} amb una identitat notable.`,2500-a*a,[2500+a*a,2500-a,2500-2*a],'Els factors són iguals al terme central més o menys el mateix increment.',`50²−${a}² = ${2500-a*a}.`);}]
    ]),
    task('validar-comparacions',2,'idea',[
      ['terme-creuat-omès',5,()=>letter('Per què (x+3)² no és x²+9? A: falta el doble producte 6x; B: falta el quadrat x²; C: el 9 ha de ser negatiu; D: són sempre iguals.','A','Un quadrat d’una suma té tres termes.', 'Falta 2·x·3 = 6x.')],
      ['diferencia-versus-producte',5,()=>letter('Quina parella té expansions diferents? A: (x+2)(x−2) i x²−4; B: (x−2)² i x²−4x+4; C: (x+2)² i x²+4x+4; D: (x−2)² i x²−4.','D','No confonguis el quadrat d’una diferència amb la diferència de quadrats.', '(x−2)² = x²−4x+4, no x²−4.')],
      ['detectar-a-partir-del-signe',5,()=>letter('Un desenvolupament dona x² + 10x + 25. Ningú ha canviat l’ordre dels termes. Quina base elevada al quadrat és compatible? A: x−5; B: x+5; C: x−10; D: x+25.','B','El terme lineal té signe positiu i el doble de la constant de la base.', '2·5 = 10 i 5² = 25.')]
    ])
  ];
  root.MIAlgebraicMasteryIdentitats3ESO=bank(tasks);
})(window);
