(()=>{
const defs={
elements:[
['Distingir recta, segment i semirecta','elements',()=>pick([
['Quin objecte té dos extrems i una longitud finita?','El segment','La recta','La semirecta','Un segment queda limitat pels seus dos extrems.'],
['Quin objecte té origen però continua indefinidament en un sol sentit?','La semirecta','La recta','El segment','Una semirecta comença en un punt i continua en un sentit.']])],
['Identificar posicions relatives','rectes',()=>pick([
['Dues rectes diferents del pla no es tallen mai. Com són?','Paral·leles','Perpendiculars','Secants','Les rectes paral·leles diferents del pla no tenen cap punt en comú.'],
['Dues rectes es tallen i formen quatre angles rectes. Com són?','Perpendiculars','Paral·leles','Coincidents','Dues rectes són perpendiculars si es tallen formant angles de 90°.']])],
['Aplicar el paral·lelisme','compondre',()=>pick([
['Les rectes A i B són paral·leles. La recta C és perpendicular a A. Quina relació té C amb B?','És perpendicular','És paral·lela','És coincident','A i B tenen la mateixa direcció: una perpendicular a A també és perpendicular a B.'],
['Dues rectes diferents del pla són perpendiculars a una mateixa recta. Com són entre elles?','Paral·leles','Perpendiculars','Coincidents','Les dues formen 90° amb una mateixa direcció i, per tant, són paral·leles.']])],
['Localitzar el punt mitjà i la mediatriu','mediatriu',()=>{let x=r(3,14);return [`Un segment fa ${2*x} cm. A quina distància de l’extrem A el creua la seva mediatriu?`,x,2*x,x+1,`La mediatriu talla perpendicularment pel punt mitjà: ${2*x} ÷ 2 = ${x} cm.`]}],
['Dividir un angle amb la bisectriu','bisectriu',()=>{let x=r(16,72);return [`La bisectriu divideix un angle de ${2*x}°. Quants graus fa cada part?`,x,2*x,x+10,`La bisectriu divideix en dos angles iguals: ${2*x}° ÷ 2 = ${x}°.`]}]],
angles:[
['Classificar un angle','tipus',()=>{let [a,b]=pick([[r(20,65),'Agut'],[90,'Recte'],[r(105,165),'Obtús']]);return [`Com es classifica un angle de ${a}°?`,b,...['Agut','Recte','Obtús'].filter(x=>x!==b),`Un angle és agut si fa menys de 90°, recte a 90° i obtús entre 90° i 180°.`]}],
['Calcular el complementari','sumes',()=>{let a=r(14,39);return [`Quants graus fa el complementari de ${a}°?`,90-a,180-a,a,`Els complementaris sumen 90°: 90 − ${a} = ${90-a}.`]}],
['Calcular el suplementari','sumes',()=>{let a=r(26,79);return [`Quants graus fa el suplementari de ${a}°?`,180-a,90-a,a===45?a+1:a,`Els suplementaris sumen 180°: 180 − ${a} = ${180-a}.`]}],
['Reconèixer angles oposats pel vèrtex','oposats',()=>{let a=pick([24,32,36,49,58,68,76]);return [`Dues rectes es tallen. Un dels angles fa ${a}°. Quant fa l’angle oposat pel vèrtex?`,a,180-a,90-a,`Els angles oposats pel vèrtex sempre tenen la mateixa amplitud: ${a}°.`]}],
['Trobar un angle exterior regular','regulars',()=>{let n=pick([3,5,6,10,12]),a=360/n;return [`Quants graus fa un angle exterior d’un polígon regular de ${n} costats?`,a,180-a,a+15,`Una volta completa és 360°. Els angles exteriors són iguals: 360 ÷ ${n} = ${a}°.`]}]],
poligons:[
['Classificar un polígon pel nombre de costats','noms',()=>{let [n,a]=pick([[5,'Pentàgon'],[6,'Hexàgon'],[8,'Octàgon'],[10,'Decàgon']]);return [`Com s’anomena un polígon de ${n} costats?`,a,...['Pentàgon','Hexàgon','Octàgon','Decàgon'].filter(x=>x!==a).slice(0,2),`${a} és el nom del polígon de ${n} costats.`]}],
['Reconèixer un polígon regular','regularitat',()=>pick([
['Què cal perquè un pentàgon sigui regular?','Costats iguals i angles interiors iguals','Només costats iguals','Només angles interiors iguals','Un polígon regular compleix alhora les dues condicions.'],
['Un quadrilàter té quatre angles rectes i dos costats consecutius de longitud diferent. És regular?','No, perquè els costats no són tots iguals','Sí, perquè tots els angles són iguals','Sí, perquè té quatre costats','La regularitat exigeix costats iguals, a més d’angles iguals.']])],
['Reconèixer convexitat i concavitat','definicio',()=>pick([
['Un polígon simple té un angle interior de 210°. Com és?','Còncau','Convex','Regular','Un angle interior superior a 180° indica una entrada al contorn: el polígon és còncau.'],
['Tots els angles interiors d’un polígon simple són estrictament menors de 180°. Com és?','Convex','Còncau','Necessàriament regular','Sense cap angle interior de 180° o més, no hi ha entrades al contorn: és convex.']])],
['Comptar diagonals des d’un vèrtex','diagonals',()=>{let n=r(5,11);return [`Quantes diagonals surten d’un únic vèrtex d’un polígon convex de ${n} costats?`,n-3,n-2,n-1,`Exclou el mateix vèrtex i els dos veïns: ${n} − 3 = ${n-3}.`]}],
['Calcular la suma d’angles interiors','angles',()=>{let n=r(5,11),a=(n-2)*180;return [`Quants graus sumen els angles interiors d’un polígon convex de ${n} costats?`,a,a+180,a-180,`Es divideix en ${n-2} triangles des d’un vèrtex: ${n-2} × 180° = ${a}°.`]}]],
triangles:[
['Classificar segons els costats','classificacio',()=>{let a=r(5,12),b=a+r(1,3);return [`Com és un triangle de costats ${a}, ${a} i ${b} cm segons els costats?`,'Isòsceles','Equilàter','Escalè','Té exactament dos costats iguals: és isòsceles.']}],
['Classificar segons els angles','classificacio',()=>{let a=r(100,135),b=r(15,35);return [`Quin tipus és el triangle amb angles de ${a}°, ${b}° i ${180-a-b}°?`,'Obtusangle','Acutangle','Rectangle',`L’angle de ${a}° supera els 90°: és obtusangle.`]}],
['Calcular l’angle que falta','angles',()=>{let a=r(35,58),b=r(55,75),c=180-a-b;return [`Dos angles d’un triangle fan ${a}° i ${b}°. Quants graus fa el tercer?`,c,a+b===c?c+1:a+b,a+b===c+12?c+13:c+12,`Els tres angles sumen 180°: 180 − ${a} − ${b} = ${c}.`]}],
['Verificar la desigualtat triangular','desigualtat',()=>{let a=r(3,9),b=a+r(2,5);return [`Amb dos costats de ${a} i ${b} cm, quin tercer costat permet formar un triangle?`,a+b-1,a+b,a+b+1,`El tercer costat ha de ser estrictament menor que ${a} + ${b} = ${a+b} i major que ${b-a}.`]}],
['Identificar rectes notables','rectes',()=>pick([
['Quina recta notable va d’un vèrtex al punt mitjà del costat oposat?','La mediana','L’altura','La bisectriu','La mediana uneix el vèrtex i el punt mitjà del costat oposat.'],
['Quina recta notable passa per un vèrtex i és perpendicular al costat oposat o a la seva prolongació?','L’altura','La mediana','La mediatriu','L’altura és la perpendicular al costat oposat que passa pel vèrtex.']])]],
quadrilaters:[
['Reconèixer els costats d’un paral·lelogram','families',()=>pick([
['Quants parells de costats oposats paral·lels té un paral·lelogram?','Dos','Un','Cap','Els dos parells de costats oposats són paral·lels.'],
['Quina propietat tenen els costats oposats d’un paral·lelogram?','Són paral·lels i iguals','Són perpendiculars','Només un parell és paral·lel','Els costats oposats d’un paral·lelogram són paral·lels i tenen igual longitud.']])],
['Distingir rombe, rectangle i quadrat','parallelograms',()=>pick([
['Quin és el nom més específic d’un paral·lelogram amb quatre costats iguals i sense angles rectes?','Rombe','Rectangle','Quadrat','És un rombe; sense angles rectes no pot ser un quadrat.'],
['Com s’anomena un paral·lelogram amb quatre angles rectes i costats consecutius de longitud diferent?','Rectangle','Rombe','Quadrat','Els quatre angles són rectes; amb costats consecutius diferents no és quadrat.']])],
['Reconèixer un trapezi','trapezis',()=>pick([
['Quin quadrilàter té exactament un parell de costats oposats paral·lels?','Trapezi','Paral·lelogram','Trapezoide','Un trapezi té un sol parell de costats paral·lels.'],
['Quin nom reben els dos costats paral·lels d’un trapezi?','Bases','Diagonals','Altures','Els costats paral·lels del trapezi són les seves bases.']])],
['Completar els angles d’un quadrilàter','angles',()=>{let a=r(64,85),b=r(92,112),c=r(68,88),d=360-a-b-c;return [`Tres angles d’un quadrilàter fan ${a}°, ${b}° i ${c}°. Quants graus fa el quart?`,d,d+15,d-12,`En total fan 360°: 360 − ${a} − ${b} − ${c} = ${d}.`]}],
['Distingir propietats de les diagonals','diagonals',()=>pick([
['Com són les diagonals d’un rectangle?','Iguals i es tallen al punt mitjà','Sempre perpendiculars','No es tallen mai','Les diagonals del rectangle tenen la mateixa longitud i es parteixen per la meitat.'],
['Quina propietat tenen les diagonals d’un rombe?','Són perpendiculars','Sempre tenen la mateixa longitud','Sempre són paral·leles','Al rombe, les diagonals es tallen formant 90°.']])]],
cercle:[
['Distingir cercle i circumferència','diferencia',()=>pick([
['Quin terme descriu la regió interior i la seva vora?','Cercle','Circumferència','Arc','El cercle és la regió del pla delimitada per la circumferència, que n’és la vora.'],
['Quin nom rep la línia tancada formada pels punts a la mateixa distància del centre?','Circumferència','Cercle','Sector','La circumferència és la línia; el cercle inclou l’interior.']])],
['Relacionar radi i diàmetre','radi-diametre',()=>{let a=r(3,19);return [`Una circumferència té ${2*a} cm de diàmetre. Quin radi té, en cm?`,a,2*a,4*a,`El radi és la meitat del diàmetre: ${2*a} ÷ 2 = ${a}.`]}],
['Identificar corda, arc i sector','elements',()=>pick([
['Quin nom rep el segment que uneix dos punts d’una circumferència?','Corda','Arc','Radi','Una corda és un segment recte entre dos punts de la circumferència.'],
['Com s’anomena una porció de la línia de la circumferència entre dos punts?','Arc','Corda','Sector','L’arc recorre la vora; la corda uneix els punts amb un segment recte.']])],
['Calcular la longitud en funció de π','longitud',()=>{let a=r(3,13);return [`Una circumferència té radi ${a} cm. Quina és la seva longitud exacta?`,`${2*a}π cm`,`${a}π cm`,`${a*a}π cm`,`La longitud és 2πr = ${2*a}π cm.`]}],
['Interpretar què representa π','pi',()=>pick([
['Quin quocient val π en qualsevol circumferència?','Longitud ÷ diàmetre','Diàmetre ÷ radi','Longitud ÷ radi','La longitud és π vegades el diàmetre. El quocient entre longitud i radi és 2π.'],
['Si una circumferència té longitud 20π cm, quin diàmetre té?','20 cm','10 cm','40 cm','De L = πd resulta que d = 20π ÷ π = 20 cm.']])]],
visualitzacio:[
['Comptar caselles d’un rectangle','rectangles',()=>{let a=r(3,8),b=r(4,9);return [`Un mosaic rectangular té ${a} files de ${b} rajoles. Quantes rajoles hi ha?`,a*b,a+b,a*b+b,`Es repeteix una fila de ${b} rajoles ${a} vegades: ${a} × ${b} = ${a*b}.`]}],
['Descompondre una figura rectangular','distributiva',()=>{let a=r(2,8),b=r(3,7),c=r(4,9);return [`Dues parts contigües tenen ${a} files cadascuna. Una té ${b} columnes i l’altra ${c}. Quantes caselles hi ha en total?`,a*(b+c),a*b+c,a*(b+c)+a,`Multiplica les files per totes les columnes: ${a} × (${b} + ${c}) = ${a*(b+c)}.`]}],
['Recuperar el costat d’un quadrat','quadrats',()=>{let a=r(5,14);return [`Amb ${a*a} fitxes es forma un quadrat sense sobrants. Quantes fitxes hi ha a cada costat?`,a,a+1,a-1,`Com que ${a} × ${a} = ${a*a}, hi ha ${a} fitxes per costat.`]}],
['Trobar quantes peces afegeix un patró','senars',()=>{let a=r(3,11);return [`Un patró creix d’un quadrat de ${a} × ${a} fitxes a un de ${a+1} × ${a+1}. Quantes fitxes noves calen?`,2*a+1,2*a,a+1,`Afegeixes una fila i una columna i comptes el cantó una sola vegada: ${a} + ${a} + 1 = ${2*a+1}.`]}],
['Llegir la fracció d’un mosaic','fraccions',()=>{let a=r(3,8),b=r(3,8);return [`Un mosaic rectangular té ${a} files de ${b} caselles. Es pinta només una fila sencera. Quina fracció del total es pinta?`,`1/${a}`,`1/${a+1}`,`2/${a}`,`Es pinta una de les ${a} files, que són iguals: 1/${a}.`]}]]
};
function r(a,b){return a+Math.floor(Math.random()*(b-a+1));}
function pick(a){return a[r(0,a.length-1)];}
const labels=['Elements geomètrics bàsics','Angles','Polígons','Triangles','Quadrilàters','Circumferència i cercle','Visualització i modelització'];
window.MIQuickSenseQuestions=Object.freeze(Object.fromEntries(Object.entries(defs).map(([id,skills],i)=>[id,Object.freeze({
label:labels[i],skills:Object.freeze(skills),generate([name,anchor,make]){
const [question,right,wrong1,wrong2,why]=make();
const correct=String(right),choices=[correct,String(wrong1),String(wrong2)];
for(let j=choices.length-1;j>0;j--){const k=r(0,j);[choices[j],choices[k]]=[choices[k],choices[j]];}
return {name,anchor,question,correct,choices,solution:[why]};
}
})])));
})();
