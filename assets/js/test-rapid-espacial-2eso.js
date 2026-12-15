(()=>{
'use strict';
const R=(a,b)=>a+Math.floor(Math.random()*(b-a+1)), P=a=>a[R(0,a.length-1)];
const triple=()=>P([[3,4,5],[5,12,13],[8,15,17],[7,24,25],[9,12,15]]);
const Q=(q,c,a,b,s)=>({question:q,correct:String(c),choices:[c,a,b].map(String),solution:[s]});
const num=(q,c,s,a=c+1,b=c+2)=>Q(q,c,a,b,s);
const scenario=(a)=>()=>Q(...P(a));
const bank={
semblanca:['Semblança i congruència',[
['Distingir semblança i congruència','congruencia',scenario([
['Una figura és una ampliació al doble d’una altra. Són congruents?','No, però són semblants','Sí, i són semblants','No, tampoc són semblants','L’ampliació conserva la forma, però no la mida.'],
['Si dues figures són congruents, també són semblants?','Sí, amb raó 1','Sí, només amb raó 2','No, mai','La congruència conserva forma i mida; els costats corresponents són iguals.']])],
['Calcular la raó de semblança','rao',()=>{let a=R(3,12),k=R(2,5);return num(`Un costat de ${a} cm passa a ${a*k} cm en una ampliació. Quina és la raó nova/original?`,k,`Divideix la longitud nova per l’original: ${a*k} ÷ ${a} = ${k}.`)}],
['Trobar el costat corresponent','rao',()=>{let a=R(3,8),b=a+R(2,6),k=R(2,4);return num(`Dos triangles són semblants. Un costat de ${a} cm correspon a ${a*k} cm. A quants cm correspon un altre costat de ${b} cm del triangle petit?`,b*k,`La raó és ${k}: multiplica també ${b} cm per ${k}.`)}],
['Relacionar angles corresponents','que-vol-dir',()=>{let a=R(25,75);return num(`En dues figures semblants, un angle mesura ${a}°. Quants graus fa l’angle corresponent?`,a,`La semblança conserva les amplituds: l’angle corresponent també mesura ${a}°.`)}],
['Comprovar proporcions entre rectangles','exemples',()=>{let a=R(2,6),b=a+R(1,4),k=R(2,4);return Q(`Quin rectangle és semblant a un de ${a} × ${b} cm?`,`${a*k} × ${b*k}`,`${a*k} × ${b*k+1}`,`${a*k} × ${b*k+2}`,`Totes dues dimensions han d’augmentar pel mateix factor ${k}.`)}]
]],
tales:['Tales, escales i mesures indirectes',[
['Completar proporcions de Tales','tales',()=>{let a=R(2,7),b=a+R(1,6),k=R(2,4);return num(`Tres paral·leles tallen dues secants. A la primera, els trams consecutius fan ${a} i ${b} cm. A la segona, el primer fa ${a*k} cm. Quants cm fa el segon?`,b*k,`Els trams corresponents són proporcionals. La raó és ${k}: ${b} × ${k} = ${b*k}.`)}],
['Escollir una condició de Tales','tales',scenario([
['En un triangle ABC, D és a AB i E és a AC. Quina condició garanteix AD/AB = AE/AC?','DE és paral·lel a BC','DE és perpendicular a BC','DE té la mateixa llargada que AB','La recta DE paral·lela al costat BC determina un triangle semblant a ABC.'],
['Per aplicar Tales a tres rectes que tallen dues secants, com han de ser les tres rectes?','Paral·leles entre elles','Perpendiculars entre elles','Coincidents amb les secants','El paral·lelisme és la hipòtesi que garanteix la proporcionalitat dels trams.']])],
['Interpretar una escala cartogràfica','escales',()=>{let a=R(2,8),k=P([100,200,500]);return num(`En un plànol a escala 1:${k}, una longitud fa ${a} cm. Quants metres fa en realitat?`,a*k/100,`${a} × ${k} = ${a*k} cm reals. Divideix per 100 per passar a metres.`)}],
['Representar una distància en una maqueta','escales',()=>{let a=R(2,8),k=P([20,25,50]);return num(`Una longitud real és de ${a*k} cm. Quants cm farà en una maqueta a escala 1:${k}?`,a,`Divideix la mesura real pel denominador de l’escala: ${a*k} ÷ ${k} = ${a}.`)}],
['Calcular una altura a partir d’ombres','indirectes',()=>{let a=R(2,4),b=R(5,9),k=R(2,4);return num(`En el mateix moment i sobre terreny pla, un pal de ${a*k} m projecta una ombra de ${a} m. Un arbre té una ombra de ${b} m. Quina altura té l’arbre, en metres?`,b*k,`Entre altura i ombra la raó és la mateixa: ${a*k} ÷ ${a} = ${k}. L’arbre fa ${b} × ${k} = ${b*k} m.`)}]
]],
pitagores:['Teorema de Pitàgores',[
['Identificar la hipotenusa','triangle',()=>{let a=P(['A','B','C']),[b,c]=['A','B','C'].filter(x=>x!==a);return Q(`El triangle ABC té l’angle recte al vèrtex ${a}. Quin costat és la hipotenusa?`,b+c,a+b,a+c,`La hipotenusa és el costat oposat a l’angle recte del vèrtex ${a}.`)}],
['Calcular la hipotenusa','trobar',()=>{let [a,b,c]=triple();return num(`En un triangle rectangle els catets fan ${a} cm i ${b} cm. Quants cm fa la hipotenusa?`,c,`Suma els quadrats dels catets i pren l’arrel: √(${a}² + ${b}²) = ${c}.`)}],
['Recuperar un catet','trobar',()=>{let [a,b,c]=triple();return num(`En un triangle rectangle la hipotenusa fa ${c} cm i un catet fa ${a} cm. Quants cm fa l’altre catet?`,b,`El catet que falta és √(${c}² − ${a}²) = ${b}.`)}],
['Aplicar el recíproc de Pitàgores','reciproc',()=>{let [a,b,c]=triple();return Q(`Amb costats de ${a} i ${b} cm, quin tercer costat, en cm, dona un triangle rectangle amb la hipotenusa com a tercer costat?`,c,c+1,c+2,`El recíproc permet comprovar-ho: ${a}² + ${b}² = ${c}².`)}],
['Interpretar el teorema amb àrees','demostracio',()=>{let [a,b,c]=triple();return num(`Els quadrats construïts sobre els dos catets tenen àrees de ${a*a} i ${b*b} cm². Quina àrea, en cm², té el quadrat sobre la hipotenusa?`,c*c,`Suma les dues àrees: ${a*a} + ${b*b} = ${c*c} cm².`)}]
]],
};
Object.assign(bank,{
cossos:['Poliedres i cossos rodons',[
['Identificar poliedres','poliedres',scenario([
['Quin cos està limitat únicament per cares planes que són polígons?','Un prisma triangular','Un cilindre','Un con','Un prisma és un poliedre; cilindre i con tenen superfície corba.'],
['Quin cos no és un poliedre?','Una esfera','Un cub','Una piràmide','L’esfera té superfície corba, no cares poligonals.']])],
['Comptar cares d’un prisma','prismes',()=>{let n=R(4,9);return num(`Quantes cares té un prisma de base de ${n} costats?`,n+2,`Té dues bases i ${n} cares laterals: ${n+2} cares.`)}],
['Comptar vèrtexs d’una piràmide','piramides',()=>{let n=R(4,9);return num(`Quants vèrtexs té una piràmide amb una base de ${n} costats?`,n+1,`Compta els ${n} vèrtexs de la base i el vèrtex superior.`)}],
['Comptar arestes d’un prisma','prismes',()=>{let n=R(4,8);return num(`Quantes arestes té un prisma de base de ${n} costats?`,3*n,`Compta ${n} arestes en cada base i ${n} laterals: 3 × ${n} = ${3*n}.`)}],
['Distingir els cossos rodons','rodons',scenario([
['Quin cos rodó té dues bases circulars iguals i paral·leles?','Cilindre','Con','Esfera','El cilindre té dues bases circulars; el con només en té una i l’esfera no en té.'],
['Quin cos rodó té una base circular i s’estreny fins a un vèrtex?','Con','Cilindre','Esfera','El con té una sola base circular i un vèrtex.']])]]
],
visual3d:['Desenvolupaments i visualització 3D',[
['Reconèixer les peces d’un desenvolupament','desenvolupaments',scenario([
['Quines peces té el desenvolupament d’un prisma triangular recte?','Dos triangles i tres rectangles','Un triangle i tres rectangles','Dos triangles i dos rectangles','Dues bases triangulars i una cara rectangular per cada costat de la base.'],
['Quines peces té el desenvolupament d’una piràmide de base quadrada?','Un quadrat i quatre triangles','Dos quadrats i quatre rectangles','Quatre quadrats i un triangle','La base és un quadrat i hi ha una cara lateral triangular per cada costat.']])],
['Trobar una cara oposada plegant','desenvolupaments',()=>{let l=P([['A','B','C','D'],['P','Q','R','S'],['E','F','G','H']]);return Q(`En un desenvolupament de cub, quatre quadrats en fila formen una banda: ${l.join(', ')}. En plegar, quina cara d’aquesta banda queda oposada a ${l[0]}?`,l[2],l[1],l[3],`La banda forma quatre cares laterals del cub. Les cares separades per dos passos, ${l[0]} i ${l[2]}, queden oposades.`)}],
['Llegir la planta d’un apilament','vistes',()=>{let alturas=Array.from({length:R(2,5)},()=>R(2,6)),n=alturas.length;return num(`Hi ha piles verticals de cubs sobre caselles diferents. Les altures de totes les piles, una per una, són: ${alturas.join('; ')} cubs. Quants quadrats ocupats es veuen des de dalt?`,n,'Des de dalt, cada casella amb una pila compta una sola vegada, sigui quina sigui l’altura.',alturas.reduce((a,b)=>a+b),n+1)}],
['Comptar cubs incloent-hi els amagats','cubs',()=>{let a=R(2,5),b=R(2,5);return num(`Una construcció de cubs té ${a} columnes de ${b} cubs d’altura, sense buits. Quants cubs inclou?`,a*b,`Cada columna contribueix amb ${b} cubs, encara que només en vegis alguns: ${a} × ${b} = ${a*b}.`)}],
['Reconstruir una vista frontal','reconstruir',()=>{let a=R(1,3),b=R(4,6);return num(`Dues piles de cubs estan una darrere l’altra, sobre el mateix eix de la vista frontal. Les altures són ${a} i ${b} cubs. Quants cubs d’altura té la silueta d’aquesta columna vista de front?`,b,`Les piles se superposen a la vista; s’hi veu l’altura màxima, ${b}.`,a+b,a)}]]
],
coordenades:['Coordenades cartesianes',[
['Interpretar abscissa i ordenada','coordenades',()=>{let a=R(1,6),b=R(2,7);return Q(`Quina abscissa té el punt (${a}; −${b})?`,a,-b,b===a?a+1:b,`L’abscissa és la primera coordenada: ${a}.`)}],
['Determinar el quadrant','quadrants',()=>{let [x,y,a]=P([[1,1,'I'],[-1,1,'II'],[-1,-1,'III'],[1,-1,'IV']]),bx=x*R(1,6),by=y*R(1,6);return Q(`A quin quadrant és el punt (${bx}; ${by})?`,a,...['I','II','III','IV'].filter(v=>v!==a).slice(0,2),`Els signes de les coordenades del punt indiquen el quadrant ${a}.`)}],
['Mesurar un segment horitzontal','distancies',()=>{let a=R(2,7),b=R(2,9),h=R(1,5);return num(`Quina distància hi ha entre els punts (−${a}; ${h}) i (${b}; ${h})?`,a+b,`Tenen la mateixa ordenada. La distància és ${b} − (−${a}) = ${a+b}.`)}],
['Trobar el punt mig horitzontal','distancies',()=>{let a=R(2,7),d=R(2,5),h=R(0,7);return Q(`Quin és el punt mig del segment entre (${a}; ${h}) i (${a+2*d}; ${h})?`,`(${a+d}; ${h})`,`(${a+2*d}; ${h})`,`(${a+d}; ${h+1})`,`L’abscissa del mig és ${a} + ${d} = ${a+d}; l’ordenada queda igual.`)}],
['Identificar una recta horitzontal o vertical','rectes',()=>{let a=R(1,9);return P([Q(`Quina recta passa pels punts (0; ${a}) i (4; ${a})?`,`y = ${a}`,`x = ${a}`,'y = 0','Les dues ordenades són iguals: la recta és horitzontal.'),Q(`Quina recta passa pels punts (${a}; 0) i (${a}; 4)?`,`x = ${a}`,`y = ${a}`,'x = 0','Les dues abscisses són iguals: la recta és vertical.')])}]]
],
modelitzacio:['Modelització i connexions geomètriques',[
['Triar l’eina del problema','triar',scenario([
['Coneixes l’amplada i la llargada d’una sala rectangular. Quina eina permet trobar-ne la diagonal?','Teorema de Pitàgores','Relació radi-diàmetre','Suma dels angles interiors','La diagonal i els dos costats formen un triangle rectangle.'],
['Coneixes el plànol i l’escala d’una sala. Quina eina relaciona directament les longituds del dibuix amb les reals?','Raó d’escala','Suma dels angles interiors','Perímetre d’un cercle','La raó d’escala relaciona la mateixa longitud al dibuix i a la realitat.']])],
['Passar del dibuix al perímetre real','passos',()=>{let a=R(2,4),b=R(5,8),k=P([100,200,300]);return num(`En un plànol a escala 1:${k}, un rectangle fa ${a} cm per ${b} cm. Quin perímetre real té, en metres?`,2*(a+b)*k/100,`El perímetre del dibuix és 2(${a} + ${b}) cm. Multiplica’l per ${k} i divideix per 100 per passar a metres.`)}],
['Traduir el perímetre a una expressió','connexions',()=>{let d=R(2,7),x=R(3,8),per=4*x+2*d;return num(`La llargada d’un rectangle supera l’amplada en ${d} cm i el perímetre fa ${per} cm. Quina és l’amplada en cm?`,x,`Si l’amplada és x, la llargada és x + ${d}. Així, 4x + ${2*d} = ${per}, i x = ${x}.`)}],
['Interpretar un model d’àrea','interpretar',()=>{let a=R(4,8),b=R(8,12),c=R(2,3),d=R(2,4);return num(`Un pati de ${a} × ${b} m té un parterre rectangular de ${c} × ${d} m. Quants m² cal pavimentar si no es cobreix el parterre?`,a*b-c*d,`Resta la superfície del parterre de la superfície total: ${a*b} − ${c*d} = ${a*b-c*d} m².`)}],
['Validar una longitud del model','validar',()=>{let [a,b,c]=triple();return Q(`Un passadís rectangular fa ${a} m per ${b} m. Quina de les tres mesures és plausible per a la longitud de la diagonal i és exacta?`,c,Math.min(a,b),a+b,`La diagonal ha de ser més llarga que cada costat i menor que la suma. Pitàgores dona √(${a}² + ${b}²) = ${c}.`)}]]
]
});
window.MIQuickSenseQuestions=Object.freeze(Object.fromEntries(Object.entries(bank).map(([id,[label,skills]])=>[id,Object.freeze({
label,skills:Object.freeze(skills),generate([name,anchor,make]){
const q=make();for(let i=q.choices.length-1;i>0;i--){let j=R(0,i);[q.choices[i],q.choices[j]]=[q.choices[j],q.choices[i]];}
return {...q,name,anchor};
}
})])));
})();
