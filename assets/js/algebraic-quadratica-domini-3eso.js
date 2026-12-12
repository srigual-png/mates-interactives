(function(root){
  'use strict';
  const {task,bank,r,p,num,pair,roots,letter}=root.MIAlgebraic3ESO.course('quadratica');
  const tasks=[
    task('identificar-forma-i-obertura',1,'forma',[
      ['oberta-cap-amunt',1,()=>letter('Quina oberta cap amunt és una paràbola? A: y=−2x²+3; B: y=2x²+3; C: y=3x+2; D: y=2/x.','B','Una funció de segon grau s’obre cap amunt si el coeficient quadràtic és positiu.', 'A y=2x²+3 el coeficient és 2 > 0.')],
      ['oberta-cap-avall',1,()=>letter('Quina obertura té y=−3x²+2x−4? A: cap amunt; B: cap a la dreta; C: cap avall; D: no té obertura.','C','Fixa’t en el signe que multiplica x².', 'El coeficient −3 és negatiu.')],
      ['distingir-afina',1,()=>letter('Quina expressió no és quadràtica? A: y=−x²+x; B: y=x²+2; C: y=3(x−1)²; D: y=4x−3.','D','Una funció quadràtica té un terme de grau dos amb coeficient no nul.', '4x−3 té grau 1 i és afí.')]
    ]),
    task('vertex-i-eix',1,'vertex',[
      ['vertex-en-forma-canònica',2,()=>{const h=r(2,7),k=r(2,7);return pair(`Quin és el vèrtex de y=(x−${h})²+${k}?`,h,k,[[-h,k],[h,-k],[k,h]],'El quadrat s’anul·la quan x=h i llavors y=k.',`El vèrtex és ${p(h,k)}.`);}],
      ['forma-canonica-desplacament-negatiu',2,()=>{const h=r(2,7),k=r(2,7);return pair(`Quin és el vèrtex de y=−(x+${h})²−${k}?`,-h,-k,[[h,-k],[-h,k],[h,k]],'El quadrat interior és zero a x=−h.',`El vèrtex és ${p(-h,-k)}.`);}],
      ['abscissa-de-leix',2,()=>{const h=r(2,7),k=r(2,7);return num(`Quin valor de x defineix l’eix de simetria de y=(x−${h})²+${k}?`,h,[-h,k,0],'L’eix vertical passa pel vèrtex.',`L’eix és x = ${h}.`);}]
    ]),
    task('trobar-talls-directes',1,'talls',[
      ['tall-vertical',3,()=>{const a=r(2,5),b=r(3,8),c=r(2,7);return pair(`On talla l’eix Y la paràbola y=${a}x²−${b}x+${c}?`,0,c,[[c,0],[0,-b],[0,a]],'A l’eix Y tenim x=0.',`El punt és ${p(0,c)}.`);}],
      ['zeros-des-de-factors',3,()=>{const a=r(2,5),b=r(6,9);return roots(`Quines abscisses tenen els talls amb X de y=(x−${a})(x+${b})?`,-b,a,[[-a,b],[a,b],[-a,-b]],'Un tall amb l’eix X té y=0; fes zero cadascun dels factors.',`x=−${b} o x=${a}.`);}],
      ['tocament-de-leix',3,()=>{const a=r(2,7);return num(`En quants punts diferents talla o toca l’eix X la paràbola y=(x−${a})²?`,1,[0,2,3],'Quan el quadrat és zero, l’únic valor d’x és a.',`Toca X al vèrtex ${p(a,0)}.`);}]
    ]),
    task('vertex-des-de-forma-general',2,'vertex',[
      ['trobar-abscissa',4,()=>{const a=r(2,4),h=r(2,7),k=r(3,8);return num(`Quina abscissa té el vèrtex de y=${a}x²−${2*a*h}x+${a*h*h+k}?`,h,[-h,2*h,k],'Aplica xᵥ = −b/(2a).',`−(−${2*a*h})/(2·${a})=${h}.`);}],
      ['trobar-ordenada',4,()=>{const a=r(2,4),h=r(2,7),k=r(3,8);return num(`El vèrtex de y=${a}x²−${2*a*h}x+${a*h*h+k} té x=${h}. Quina és la seva ordenada?`,k,[a*h*h+k,a*h*h,-k],'Substitueix l’abscissa del vèrtex a la funció.',`${a}·${h}²−${2*a*h}·${h}+${a*h*h+k}=${k}.`);}],
      ['eix-des-de-dos-talls',4,()=>{const a=r(2,5),b=a+2*r(2,4);return num(`Els talls amb X d’una paràbola són x=${a} i x=${b}. Quin valor d’x defineix l’eix de simetria?`,(a+b)/2,[a+b,b-a,b],'Els dos zeros són simètrics respecte de l’eix vertical.',`xᵥ=(${a}+${b})/2=${(a+b)/2}.`);}]
    ]),
    task('interpretar-extrem-i-variacio',2,'creixement',[
      ['minim-global',5,()=>{const a=r(2,7),b=r(2,7);return num(`Quin és el valor mínim de y=(x−${a})²+${b}?`,b,[a,-b,0],'El quadrat és sempre ≥0 i pot ser zero.',`El mínim és ${b}, quan x=${a}.`);}],
      ['maxim-global',5,()=>{const a=r(2,7),b=r(2,7);return num(`Quin és el valor màxim de y=−(x+${a})²+${b}?`,b,[-a,-b,0],'El menys davant del quadrat fa que y no superi b.',`El màxim és ${b}, quan x=−${a}.`);}],
      ['canvi-de-creixement',5,()=>letter('La paràbola y=(x−3)²+2 s’obre cap amunt. Com varia en passar per x=3? A: creix abans i després; B: decreix abans i després; C: decreix abans de 3 i creix després; D: creix abans de 3 i decreix després.','C','El seu vèrtex és un mínim.', 'S’hi arriba baixant i se’n surt pujant.')]
    ]),
    task('validar-talls-i-simetria',2,'lectura',[
      ['sense-zeros',6,()=>letter('Quina d’aquestes paràboles no talla l’eix X en cap punt? A: y=x²+3; B: y=x²−3; C: y=x²; D: y=−x²+3.','A','Una paràbola oberta cap amunt amb mínim positiu queda tota per sobre de X.', 'x²+3 és sempre almenys 3.')],
      ['parella-simetrica',6,()=>{const a=r(2,7),b=r(2,7),d=r(2,4);return pair(`P${p(a+d,d*d+b)} és a la paràbola y=(x−${a})²+${b}. Troba el segon punt amb la mateixa ordenada.`,a-d,d*d+b,[[a+d,d*d+b],[a-d,b],[-a-d,d*d+b]],'Reflecteix el punt respecte de x=a.',`La nova abscissa és ${a}−${d}; l’ordenada es conserva.`);}],
      ['recuperar-terme-independent',6,()=>{const a=r(2,5),x=r(2,6),c=r(2,7);return num(`La gràfica de y=${a}x²+c passa per ${p(x,a*x*x+c)}. Quant val c?`,c,[a*x*x,a*x*x+c,a+c],'Substitueix el punt i aïlla la constant.',`c=${a*x*x+c}−${a}·${x}²=${c}.`);}]
    ]),
    task('modelar-amb-una-parabola',2,'exemple-resolt',[
      ['altura-maxima',7,()=>{const a=r(2,6),b=r(5,12);return num(`L’altura d’un objecte és h(t)=−(t−${a})²+${b}. A quants segons s’assoleix l’altura màxima?`,a,[b,-a,0],'El màxim és al vèrtex, on desapareix el quadrat.',`t = ${a} segons.`);}],
      ['valor-maxim-contextual',7,()=>{const a=r(2,6),b=r(5,12);return num(`El model h(t)=−(t−${a})²+${b} dona una altura en metres. Quina altura màxima prediu?`,b,[a,-b,0],'A la part superior de la paràbola, el quadrat és zero.',`L’altura màxima és ${b} m.`);}],
      ['instant-admissible',7,()=>letter('En un model físic t és el temps transcorregut des de l’inici. Una equació dona t = −1 i t = 5. Quin instant és admissible? A: només −1; B: només 5; C: tots dos; D: cap.','B','El temps transcorregut ha de ser no negatiu.', 'Dels dos valors calculats, només 5 segons encaixa amb el context.')]
    ])
  ];
  root.MIAlgebraicMasteryQuadratica3ESO=bank(tasks);
})(window);
