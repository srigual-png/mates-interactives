(function(root){
  'use strict';
  const {task,bank,r,num,roots,letter}=root.MIAlgebraic3ESO.course('equacions2');
  const tasks=[
    task('identificar-forma-i-coeficients',1,'forma',[
      ['coeficient-principal',1,()=>{const a=r(2,7),b=r(3,8);return num(`Escrita com ax² + bx + c = 0, quin és el coeficient a de ${a}x²−${b}x+1=0?`,a,[-b,1,b],'El coeficient principal multiplica x².',`a = ${a}.`);}],
      ['terme-absent',1,()=>{const a=r(2,7),b=r(3,8);return num(`Quin coeficient b té ${a}x²−${b}=0?`,0,[a,-b,b],'Si no hi ha terme lineal, el coeficient és zero.', 'b = 0.');}],
      ['passar-els-termes',1,()=>{const a=r(2,7),b=r(3,8);return num(`Porta ${a}x² + 3x = ${b} a la forma ax²+bx+c=0 sense canviar el coeficient de x². Quin valor té c?`,-b,[b,a,3],'Resta el terme del membre dret als dos membres.',`c = −${b}.`);}]
    ]),
    task('resoldre-incompletes',1,'incompletes',[
      ['quadrats-igualats',2,()=>{const a=r(2,8);return roots(`Resol x² = ${a*a}. Escriu les dues arrels.`,-a,a,[[a,a],[-a,-a],[0,a]],'Una arrel quadrada positiva dona dos signes possibles en aquesta equació.',`Les dues arrels són −${a} i ${a}.`);}],
      ['factor-comu-x',2,()=>{const a=r(2,8);return roots(`Resol x²−${a}x=0. Escriu les dues arrels.`,0,a,[[0,-a],[a,a],[-a,a]],'Treu factor comú x.',`x(x−${a})=0, per tant x = 0 o x = ${a}.`);}],
      ['no-solucio-real',2,()=>{const a=r(2,8);return num(`Quantes solucions reals té x² + ${a*a} = 0?`,0,[1,2,4],'El quadrat d’un nombre real no és negatiu.', 'x² hauria de ser negatiu, cosa impossible en els reals.');}]
    ]),
    task('resoldre-amb-factors',1,'factoritzacio',[
      ['dos-factors-oposats',3,()=>{const a=r(2,5),b=r(6,9);return roots(`Resol (x−${a})(x+${b})=0.`,-b,a,[[-a,b],[a,b],[-a,-b]],'Un producte és zero si com a mínim un factor és zero.',`x = ${a} o x = −${b}.`);}],
      ['a-partir-del-trinomi',3,()=>{const a=r(2,5),b=r(6,9);return roots(`Resol x²−${a+b}x+${a*b}=0.`,a,b,[[-a,-b],[a,-b],[0,b]],'Troba dos factors amb suma dels termes independents −'+(a+b)+' i producte '+a*b+'.',`(x−${a})(x−${b})=0; les arrels són ${a} i ${b}.`);}],
      ['arrel-doble',3,()=>{const a=r(2,8);return num(`Quina és l’única arrel real de (x+${a})²=0?`,-a,[a,0,2*a],'El mateix factor apareix dues vegades però només té una arrel distintiva.',`x = −${a}.`);}]
    ]),
    task('aplicar-formula-general',2,'formula',[
      ['calcular-discriminant',4,()=>{const a=r(2,5),b=r(6,9);return num(`Quin discriminant té x²−${a+b}x+${a*b}=0?`,(b-a)**2,[(a+b)**2,a*b,a+b],'Aplica Δ = b² − 4ac.',`Δ = (${a+b})² − 4·${a*b} = ${(b-a)**2}.`);}],
      ['denominador-coeficient-no-unitari',4,()=>{const a=r(2,5),b=r(6,9),k=r(2,4);return roots(`Resol ${k}x²−${k*(a+b)}x+${k*a*b}=0.`,a,b,[[-a,-b],[a*k,b*k],[a,-b]],'En la fórmula general, divideix per 2a; també és vàlid simplificar primer l’equació.',`Dividint per ${k} queda (x−${a})(x−${b})=0.`);}],
      ['signar-b',4,()=>{const a=r(2,5),b=r(6,9);return num(`En la fórmula general per x²+${a+b}x+${a*b}=0, quin valor aporta el terme −b del numerador?`,-(a+b),[a+b,-a*b,a*b],'Pren l’oposat del coeficient lineal, no de la constant.',`b = ${a+b}, per tant −b = −${a+b}.`);}]
    ]),
    task('interpretar-discriminant',2,'formula',[
      ['discriminant-zero',5,()=>{const a=r(2,7);return num(`Quantes arrels reals diferents té x²−${2*a}x+${a*a}=0?`,1,[0,2,3],'Si Δ és zero, el més i el menys donen el mateix valor.', 'El trinomi és un quadrat perfecte: té una arrel doble.');}],
      ['discriminant-negatiu',5,()=>{const a=r(2,7);return num(`Quantes arrels reals té x²+${2*a}x+${a*a+1}=0?`,0,[1,2,3],'Compara b² amb 4ac.', 'Δ = −4; no hi ha arrel quadrada real del discriminant.');}],
      ['discriminant-positiu',5,()=>{const a=r(2,7);return num(`Quantes arrels reals diferents té x²+${2*a}x+${a*a-1}=0?`,2,[0,1,3],'Amb discriminant positiu, el ± dona dues respostes diferents.', 'Δ = 4, així que hi ha dues arrels reals diferents.');}]
    ]),
    task('modelar-i-triar-arrel',2,'problemes',[
      ['rectangle-amb-diferencia',7,()=>{const a=r(3,8),d=r(2,5);return num(`Un rectangle té llargada ${d} cm més gran que l’amplada i àrea ${a*(a+d)} cm². Quina n’és l’amplada positiva?`,a,[a+d,-a,a*(a+d)],'Planteja x(x+d)=àrea i descarta longituds negatives.',`${a} · ${a+d} = ${a*(a+d)}, així que l’amplada és ${a} cm.`);}],
      ['interpretar-quadrat',7,()=>{const a=r(3,8);return num(`Una plaça quadrada té àrea ${a*a} m². L’equació x² = ${a*a} té dues arrels reals, però quina longitud de costat és admissible?`,a,[-a,a*a,2*a],'Una longitud ha de ser positiva.',`L’únic valor físic és ${a} m.`);}],
      ['cap-arrel-admissible',7,()=>letter('En formular una amplada x apareixen dues arrels reals: −2 i −6. Quina es pot fer servir com a amplada? A: −2; B: −6; C: totes dues; D: cap.','D','Resoldre l’equació no garanteix que la solució sigui vàlida en el context.', 'Una amplada no pot ser negativa.')]
    ]),
    task('comprovar-solucions',2,'resum',[
      ['substitucio-arrel',6,()=>letter('Quin valor és arrel de x²−5x+6=0? A: −2; B: 0; C: 2; D: 6.','C','Substitueix a l’expressió fins que doni zero.', '4−10+6=0.' )],
      ['residu-no-nul',6,()=>{const a=r(2,5),b=r(6,9);return num(`Substituïm x = ${a+1} a x²−${a+b}x+${a*b}. Quin residu obtenim?`,a+1-b,[0,b-a,a+b],'Avalua l’expressió, o usa (x−a)(x−b).',`El primer factor val 1 i el segon ${a+1-b}.`);}],
      ['no-dividir-i-perdre-arrel',6,()=>letter('Si en x²−3x=0 divideixes els dos membres per x sense comprovar res, quina arrel es perd? A: x=3; B: x=−3; C: x=1; D: x=0.','D','No es pot dividir per zero i x podria ser zero.', 'Extreure factor comú x mostra que 0 també és arrel.')]
    ])
  ];
  root.MIAlgebraicMasteryEquacions23ESO=bank(tasks);
})(window);
