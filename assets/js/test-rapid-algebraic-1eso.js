(()=>{
const R=(a,b)=>a+Math.floor(Math.random()*(b-a+1));
const wait=(name,anchor,make)=>({name,anchor,make});
const num=(q,a,why)=>[q,a,[a-1,a+1,a+2],why];
const terms=(a,b)=>a+'x '+(b<0?'− '+(-b):'+ '+b);
const topics={
traduccio:['Traducció al llenguatge algebraic',[
wait('Reconèixer la variable','variable',()=>{let x=['n','p','t'][R(0,2)],a=R(2,9);return [`Quina lletra fa de variable en ${a}${x} + 1?`,x,['Sense variable','x','y'],`La lletra ${x} representa el nombre que pot variar.`]}),
wait('Traduir amb parèntesis','traduir',()=>{let a=R(2,6);return [`Com escrius el doble de la suma de x i ${a}?`,`2(x + ${a})`,[`2x + ${a}`,`x + ${2*a}`,`2(x − ${a})`],'Primer s’obté la suma i després es multiplica tota per dos.']}),
wait('Llegir una expressió','llegir',()=>{let a=R(2,9);return [`Què vol dir x − ${a}?`,`Restar ${a} a x`,[`Restar x a ${a}`,`Sumar ${a} a x`,`Multiplicar x per ${a}`],`El signe menys indica que treus ${a} del nombre x.`]}),
wait('Substituir un valor','valor',()=>{let a=R(2,5),b=R(3,8);return num(`Quant val ${a}x + 1 quan x = ${b}?`,a*b+1,`Substitueix x per ${b}: ${a} × ${b} + 1 = ${a*b+1}.`)}),
wait('Expressar un cost total','context',()=>{let a=R(2,5),b=R(6,9);return [`Quin és el cost de x entrades de ${a} € cadascuna i ${b} € fixos de gestió?`,terms(a,b),[terms(b,a),terms(a,-b),`${a+b}x`],`El cost de les entrades és ${a}x; els ${b} € fixos es compten una sola vegada.`]})
]],
patrons:['Patrons numèrics i geomètrics',[
wait('Reconèixer una regla','patro',()=>{let a=R(5,13),d=R(2,6);return [`Quina regla segueix ${a}, ${a+d}, ${a+2*d}, ${a+3*d}, …?`,`Sumar ${d}`, [`Sumar ${d+1}`,`Restar ${d}`,`Multiplicar per ${d}`],`La diferència entre cada parella consecutiva és ${d}.`]}),
wait('Continuar un patró additiu','additius',()=>{let a=R(22,40),d=R(2,5);return num(`Quin terme continua ${a}, ${a-d}, ${a-2*d}, …?`,a-3*d,`Cada terme baixa ${d}; cal restar ${d} a ${a-2*d}.`)}),
wait('Continuar un patró multiplicatiu','multiplicatius',()=>{let a=R(2,5),d=R(2,4);return num(`Quin terme continua ${a}, ${a*d}, ${a*d*d}, …?`,a*d**3,`Cada terme es multiplica per ${d}.`)}),
wait('Completar un buit','buits',()=>{let a=R(6,20),d=R(2,7);return num(`Quin terme falta en el patró de pas constant ${a}, □, ${a+2*d}, ${a+3*d}?`,a+d,`El pas és ${d}, la meitat de la distància entre el primer i el tercer terme.`)}),
wait('Interpretar un patró geomètric','geometrics',()=>{let a=R(3,6),b=R(2,4);return num(`La primera figura té ${a} punts. A cada figura nova s’afegeixen ${b} punts. Quants punts té la cinquena?`,a+4*b,`De la primera a la cinquena hi ha quatre passos: ${a} + 4 × ${b}.`)})
]],
monomis:['Expressions: termes i coeficients',[
wait('Comptar termes','termes',()=>{let a=R(2,7),b=R(2,7);return num(`Quants termes té ${a}x − ${b}y + 3?`,3,'Els termes són el de x, el de y i el nombre 3.')}), 
wait('Identificar el coeficient amb signe','coeficient',()=>{let a=R(2,8);return [`Quin és el coeficient de x en 5 − ${a}x?`,-a,[a,0,1],`El terme és −${a}x: el coeficient inclou el signe menys.`]}),
wait('Identificar el terme independent','independent',()=>{let a=R(3,7),b=R(1,9);return num(`Quin és el terme independent de ${a}x + ${b}?`,b,`${b} no conté cap lletra.`)}),
wait('Triar un terme semblant','semblants',()=>{let a=R(2,6);return [`Quin terme és semblant a ${a}x?`,`${a+1}x`,[`${a}y`,`${a}x²`,`${a}`],'Els termes semblants tenen la mateixa part literal, amb les mateixes lletres i exponents.']}),
wait('Reduir dos termes semblants','reduir',()=>{let a=R(3,7),b=R(2,5);return [`Redueix ${a}x + ${b}x.`,`${a+b}x`,[`${a*b}x²`,`${a+b}x²`,`${a+b+1}x`],`Conserva x i suma els coeficients: ${a} + ${b} = ${a+b}.`]})
]],
simplificacio:['Simplificació d’expressions',[
wait('Agrupar termes semblants','idea',()=>{let a=R(2,7),b=R(2,8);return [`Quina parella es pot agrupar en ${a}x + ${b}y + x?`,`${a}x i x`,[`${a}x i ${b}y`,`${b}y i x`],'Només es poden agrupar els dos termes amb la mateixa part literal x.']}),
wait('Sumar termes amb coeficient implícit','x',()=>{let a=R(3,7);return [`Simplifica ${a}x + x.`,`${a+1}x`,[`${a}x`,`${a-1}x`,`${a+1}x²`],'x té coeficient 1: se suma 1 al coeficient de l’altre terme.']}),
wait('Agrupar lletres i constants per separat','mixta',()=>{let a=R(3,7),b=R(2,4);return [`Simplifica ${a}x + ${b} + 2x + 3.`,terms(a+2,b+3),[terms(a,b+5),terms(a+5,b),terms(a+2,b-3)],'Suma per separat els coeficients de x i els nombres sense lletra.']}),
wait('Restar termes amb signe','signes',()=>{let a=R(5,9),b=R(2,3);return [`Simplifica ${b}x − ${a}x.`,`−${a-b}x`,[`${a-b}x`,`−${a+b}x`,`${a+b}x`],`Els coeficients donen ${b} − ${a}, que és negatiu.`]}),
wait('Comprovar substituint','valor',()=>{let a=R(3,7),b=R(2,4);return num(`Quin valor dona ${a}x + x − 2 quan x = ${b}?`,(a+1)*b-2,`L’expressió es redueix a ${a+1}x − 2. Substitueix x per ${b}.`)})
]],
equacions:['Equacions de primer grau',[
wait('Aïllar la incògnita en una suma','inverses',()=>{let a=R(3,8),b=R(4,9);return num(`Resol x + ${a} = ${a+b}.`,b,`Resta ${a} als dos membres.`)}),
wait('Aïllar la incògnita en un producte','tipus',()=>{let a=R(3,8),b=R(2,7);return num(`Resol ${a}x = ${a*b}.`,b,`Divideix els dos membres per ${a}.`)}),
wait('Resoldre en dos passos','resoldre',()=>{let a=R(3,7),b=R(3,6),c=R(2,5);return num(`Resol ${a}x − ${b} = ${a*c-b}.`,c,`Suma ${b} als dos membres i, després, divideix per ${a}.`)}),
wait('Plantejar una equació','problemes',()=>{let a=R(2,5),b=R(6,9),c=a*R(2,5)+b;return [`Compres ${a} llibretes de preu x € i un estoig de ${b} €. Pagues ${c} €. Quina equació ho representa?`,`${terms(a,b)} = ${c}`,[`${terms(b,a)} = ${c}`,`${terms(a,-b)} = ${c}`,`x + ${a+b} = ${c}`],`Les llibretes costen ${a}x, més els ${b} € de l’estoig.`]}),
wait('Comprovar una solució','comprovar',()=>{let a=R(3,6),b=R(2,7);return [`Per comprovar si x = ${b} resol ${a}x + 2 = ${a*b+2}, quin càlcul faries?`,`${a} × ${b} + 2`,[`${a} + ${b} + 2`,`${a} × ${b} − 2`,`${a} × (${b} + 2)`],`Substitueix x per ${b} i compara el resultat amb l’altre membre.`]})
]],
computacional:['Pensament computacional',[
wait('Seguir instruccions en ordre','algorisme',()=>{let a=R(2,5),b=R(2,5);return num(`Comences a ${a}, hi sumes ${b} i dobles el resultat. Quin nombre obtens?`,2*(a+b),`Segueix l’ordre indicat: primer ${a} + ${b}, després multiplica per dos.`)}),
wait('Descompondre una tasca','descompondre',()=>{let a=R(2,5),b=R(2,5);return [`Has de calcular el cost de ${a} llibretes i ${b} bolígrafs sabent els dos preus unitaris. Com dividiries la tasca?`,'Calcula cada cost parcial i suma’ls',['Suma les quantitats i usa només el preu de la llibreta','Divideix els dos preus entre el nombre total d’objectes'],'Calcula cada quantitat amb el seu preu i suma els dos subtotals.']}),
wait('Aplicar una iteració','iteracio',()=>{let a=R(5,12),b=R(2,5),c=R(3,6);return num(`Comença a ${a} i repeteix ${c} vegades «suma ${b}». Quin resultat obtens?`,a+b*c,`Sumes ${b} un total de ${c} vegades: ${a} + ${c} × ${b}.`)}),
wait('Aplicar una condició','condicio',()=>{let a=R(3,10),b=R(4,8);return num(`Tens ${a}. Si és més gran que ${b}, suma-hi 2; si no, resta-hi 1. Quin resultat obtens?`,a>b?a+2:a-1,a>b?`${a} és més gran que ${b}; hi sumes 2.`:`${a} no és més gran que ${b}; hi restes 1.`)}),
wait('Depurar un bucle','depuracio',()=>{let a=R(4,8),b=R(2,5);return [`Volem comptar de ${a} en ${a} un total de ${b} vegades. El programa, començant a 0, suma ${a} durant ${b+1} repeticions. Què has de corregir?`,`Repetir ${b} vegades`,[`Sumar ${a+1} cada vegada`,`Començar a ${a}`,`Repetir ${b+2} vegades`],'La instrucció de sumar és bona; sobra una repetició.']})
]]
};
const registry={};
for(const [id,[label,skills]] of Object.entries(topics))registry[id]={label,skills,generate({name,anchor,make}){
 const [question,a,wrong,why]=make(),correct=String(a),choices=[...new Set([a,...wrong].map(String))];
 for(let i=choices.length-1;i>0;i--){const j=R(0,i);[choices[i],choices[j]]=[choices[j],choices[i]];}
 return {name,anchor,question,correct,choices,solution:[why]};
}};
window.MIQuickSenseQuestions=Object.freeze(registry);
})();
