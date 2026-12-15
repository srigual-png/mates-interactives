(()=>{
"use strict";
const rand=(a,b)=>a+Math.floor(Math.random()*(b-a+1)), pick=a=>a[rand(0,a.length-1)];
const fmt=x=>String(x).replaceAll('-','−').replace('.',','), dec=(n,p)=>fmt((n/10**p).toFixed(p)), eu=x=>fmt(x.toFixed(2))+' €';
function gcd(a,b){while(b)[a,b]=[b,a%b];return Math.abs(a)||1}
function frac(a,b){const g=gcd(a,b);return b/g===1?fmt(a/g):fmt(a/g)+'/'+b/g;}
const sign=(a,b)=>a===b?'=':a>b?'>':'<';
const t={
racionals3r:['Nombres racionals',[
 ['Comparar racionals en formes diferents','comparar',()=>{let a=rand(1,9),b=2*a+pick([-1,0,1]);return [`Quin signe hi falta? −${a}/5 □ ${dec(-b,1)}`,sign(b,2*a),['<','=','>'],`Escriu −${a}/5 com ${dec(-2*a,1)} i compara els dos decimals.`]}],
 ['Dividir racionals','operacions',()=>{let a=rand(1,7),b=rand(8,12),c=rand(2,5),d=rand(6,9);return [`Calcula (−${a}/${b}) ÷ (${c}/${d}).`,frac(-a*d,b*c),[frac(a*d,b*c),frac(-a*c,b*d),frac(-a*d,b*c+1)],`Multiplica la primera fracció per ${d}/${c}, la inversa de la segona. Conserva el signe negatiu.`]}],
 ['Respectar la jerarquia amb fraccions','jerarquia',()=>{let a=rand(1,5),b=rand(2,7),c=rand(1,4);return [`Calcula ${a}/6 − ${b}/3 × ${c}/2.`,frac(a-b*c,6),[frac((a-2*b)*c,12),frac(a+b*c,6),frac(a-b*c+1,6)],`Primer, ${b}/3 × ${c}/2 = ${b*c}/6. Després resta amb denominador comú.`]}],
 ['Acotar un producte sense calcular-lo exactament','estimar',()=>{let a=rand(3,8),b=rand(2,6);return [`Sense calcular el producte exacte: si ${a} < x < ${a+1} i y = ${b}, quin interval conté x × y?`,`(${a*b}, ${((a+1)*b)})`,[`(${(a-1)*b}, ${a*b})`,`(${(a+1)*b}, ${(a+2)*b})`,`(0, ${a*b})`],`Com que ${b} és positiu, multiplica els dos límits per ${b} sense invertir les desigualtats.`]}],
 ['Interpretar una diferència en context','problemes',()=>{let a=rand(3,14),b=rand(3,11);return [`Una temperatura puja de ${dec(-a,1)} °C a ${dec(b,1)} °C. Quin augment hi ha?`,dec(a+b,1),[dec(b-a,1),dec(a-b,1),dec(a+b+1,1)],`Calcula valor final menys valor inicial: ${dec(b,1)} − (${dec(-a,1)}) = ${dec(a+b,1)} °C.`]}],
]],
generatriu3r:['Decimals i fracció generatriu',[
 ['Distingir decimals exactes, purs i mixtos','classificar',()=>{let a=rand(1,9),b=rand(1,9),k=rand(0,2);let pre=k===1?'':String(a),suffix=k===0?String(b):`(${b})`;return [`Classifica 0,${pre}${suffix}${k===0?'':', on els parèntesis indiquen el període'}.`,['Exacte','Periòdic pur','Periòdic mixt'][k],['Exacte','Periòdic pur','Periòdic mixt'],k===0?'Té un nombre finit de xifres decimals.':k===1?'La repetició comença just després de la coma.':'Hi ha una xifra decimal que no forma part del període.']}],
 ['Obtenir la fracció d’un decimal exacte','exacte',()=>{let a=rand(14,86),b=rand(1,8),n=10*a+b;return [`Quina és la fracció irreductible de ${dec(n,3)}?`,frac(n,1000),[frac(n,100),frac(n+1,1000),frac(n,999)],`Escriu ${n}/1000 perquè hi ha tres xifres decimals; després simplifica.`]}],
 ['Obtenir la fracció d’un periòdic pur','pur',()=>{let a=pick(Array.from({length:75},(_,i)=>i+12).filter(n=>n%11!==0));return [`Quina fracció equival a 0,(${a}), on els parèntesis indiquen el període?`,frac(a,99),[frac(a,100),frac(a,90),frac(a+1,99)],`Si x = 0,(${a}), 100x − x = ${a}. Per tant x = ${a}/99.`]}],
 ['Obtenir la fracció d’un periòdic mixt','mixt',()=>{let a=rand(1,8),b=pick([1,2,3,4,5,6,7,8].filter(n=>n!==a));return [`Quina fracció equival a 0,${a}(${b}), on els parèntesis indiquen el període?`,frac(9*a+b,90),[frac(10*a+b,99),frac(10*a+b,100),frac(9*a+b,99)],`Fes 100x − 10x per eliminar la cua periòdica: 90x = ${10*a+b} − ${a}.`]}],
 ['Predir el tipus decimal d’una fracció','comprovar',()=>{let n=pick([4,8,20,25,11,15,21,28]),ans=n===11||n===21?'Periòdic pur':n===15||n===28?'Periòdic mixt':'Exacte';return [`Com és el decimal que resulta de dividir 1 entre ${n}?`,ans,['Exacte','Periòdic pur','Periòdic mixt'],ans==='Exacte'?'El denominador només té factors primers 2 i/o 5.':ans==='Periòdic pur'?'El denominador no té factors 2 ni 5: el període comença tot seguit.':'El denominador conté un factor 2 o 5 i també un altre primer: hi ha avantperíode.']}],
]],
reals3r:['Nombres reals i intervals',[
 ['Identificar un irracional','irracionals',()=>{let a=pick([2,3,5,6,7,8,10,11,12,13,14,15]),b=rand(2,9);return ['Quin d’aquests nombres és irracional?',`√${a}`,[`${b}/9`,String(-b),`√${b*b}`],`${a} no és un quadrat perfecte, per tant √${a} té un decimal infinit no periòdic.`]}],
 ['Situar una arrel a la recta','recta',()=>{let a=rand(2,9),b=a*a+rand(1,2*a);return [`Entre quins dos enters consecutius hi ha √${b}?`,`${a} i ${a+1}`,[`${a-1} i ${a}`,`${a+1} i ${a+2}`,`${a+2} i ${a+3}`],`${a*a} < ${b} < ${(a+1)**2}. Com que l’arrel creix, ${a} < √${b} < ${a+1}.`]}],
 ['Traduir desigualtats a intervals','intervals',()=>{let a=rand(1,8),b=a+rand(3,8);return [`Quin interval correspon a ${a} ≤ x < ${b}?`,`[${a}, ${b})`,[`(${a}, ${b}]`,`[${a}, ${b}]`,`(${a}, ${b})`],`El ${a} hi pertany (claudàtor); el ${b} en queda fora (parèntesi).`]}],
 ['Escriure una semirecta d’un interval infinit','semirectes',()=>{let a=rand(2,11),b=rand(0,1);return [`Escriu en forma d’interval la semirecta x ${b?'≥':'>'} ${a}.`,`${b?'[':'('}${a}, +∞)`,[`${b?'(':'['}${a}, +∞)`,`(−∞, ${a}]`,`(−∞, ${a})`],`La semirecta va a la dreta; ${a} ${b?'queda inclòs':'no queda inclòs'} i l’infinit mai queda inclòs.`]}],
 ['Comprovar la pertinença a dos intervals','pertinenca',()=>{let a=rand(2,9);return [`Quin enter pertany alhora a (${a}, ${a+5}] i a [${a+3}, ${a+4})?`,a+3,[a+2,a+4,a+5],`La part comuna és [${a+3}, ${a+4}). Entre aquests extrems, només hi entra l’enter ${a+3}.`]}],
]],
aproximacions3r:['Aproximacions i precisió',[
 ['Arrodonir un decimal a les centèsimes','arrodonir',()=>{let a=rand(120,870),b=rand(1,9),r=a+(b>=5?1:0);return [`Arrodoneix ${dec(10*a+b,3)} a les centèsimes.`,dec(r,2),[dec(r-1,2),dec(r+1,2),dec(r+2,2)],`Mira les mil·lèsimes: ${b}. ${b>=5?'Augmenta':'Mantén'} la xifra de les centèsimes.`]}],
 ['Aproximar per excés','defecte-exces',()=>{let a=rand(120,870),b=rand(1,9);return [`Quina és l’aproximació per excés a les centèsimes de ${dec(10*a+b,3)}?`,dec(a+1,2),[dec(a,2),dec(a+2,2),dec(a-1,2)],`Tria el menor nombre amb dues xifres decimals que no sigui inferior a la mesura.`]}],
 ['Interpretar la resolució d’una lectura','precisio',()=>{let d=rand(1,4),n=rand(234,789);return [`Una lectura és ${dec(n,d)} m i l’última xifra mostrada indica la resolució. Quant val una unitat d’aquesta última xifra?`,dec(1,d)+' m',[dec(1,d+1)+' m',dec(1,d-1)+' m',dec(5,d)+' m'],`Mostra ${d} xifres decimals. Una unitat de l’última posició val ${dec(1,d)} m.`]}],
 ['Donar un interval amb un marge d’error','interval',()=>{let a=rand(150,520),e=rand(2,19);return [`Una mesura val ${dec(a,1)} cm amb un error màxim de ${dec(e,1)} cm. Quin interval tancat conté tots els valors possibles?`,`[${dec(a-e,1)}; ${dec(a+e,1)}]`,[`[${dec(a,1)}; ${dec(a+e,1)}]`,`[${dec(a-e,1)}; ${dec(a,1)}]`,`[${dec(a-2*e,1)}; ${dec(a+2*e,1)}]`],`Resta i suma l’error màxim a la lectura. Els extrems també són possibles.`]}],
 ['Comparar errors absoluts','error',()=>{let a=rand(150,520),e=rand(2,15),k=rand(0,1),x=a+(k?e+1:e),y=a-(k?e:e+1);return [`El valor de referència és ${dec(a,1)} m. Quina mesura és més precisa respecte d’aquest valor: A = ${dec(x,1)} m o B = ${dec(y,1)} m?`,k?'B':'A',[k?'A':'B','Tenen el mateix error'],`Els errors absoluts són ${dec(x-a,1)} m (A) i ${dec(a-y,1)} m (B). Tria el més petit.`]}],
]],
};
const p10=e=>'10'+String(e).split('').map(x=>({'-':'⁻','0':'⁰','1':'¹','2':'²','3':'³','4':'⁴','5':'⁵','6':'⁶','7':'⁷','8':'⁸','9':'⁹'})[x]).join('');
const sci=(a,e)=>fmt(a)+' × '+p10(e);
Object.assign(t,{
potencies3r:['Potències d’exponent enter',[
 ['Aplicar l’exponent zero','zero',()=>{let a=rand(2,7),b=rand(8,13);return [`Calcula (−${a}/${b})<sup>0</sup>.`,1,[0,frac(-a,b),-1],`Tota base no nul·la elevada a 0 dona 1. Aquí la base −${a}/${b} no és zero.`]}],
 ['Invertir una base racional amb exponent negatiu','negatiu',()=>{let a=rand(2,5),b=rand(6,9),c=rand(2,3);return [`Calcula (${a}/${b})<sup>−${c}</sup>.`,frac(b**c,a**c),[frac(a**c,b**c),frac(-(b**c),a**c),frac(b**c,a**c+1)],`Inverteix la base i aplica l’exponent positiu ${c}: (${b}/${a})^${c}.`]}],
 ['Dividir potències d’una mateixa base','propietats',()=>{let a=rand(2,7),b=rand(1,4),c=rand(5,9);return [`Quin exponent queda a la potència de base ${a} que resulta de ${a}<sup>${b}</sup> ÷ ${a}<sup>${c}</sup>?`,b-c,[c-b,b+c,b*c],`Amb la mateixa base i una divisió, restem els exponents: ${b} − ${c}.`]}],
 ['Reconèixer l’efecte d’una potència sobre una altra','exemples',()=>{let a=rand(2,7),b=rand(2,5),c=rand(2,5);return [`Expressa (${a}<sup>${b}</sup>)<sup>${c}</sup> com una sola potència de base ${a}. Quin és l’exponent?`,b*c,[b+c,b*c+1,b*c-1],`Multiplica els exponents: ${b} × ${c}.`]}],
 ['Distingir parèntesis i signe','signes',()=>{let a=rand(2,6),b=pick([2,4,6]);return [`Quant val −${a}<sup>${b}</sup>, sense parèntesis?`,-(a**b),[a**b,-a*b,-(a**b)-1],`La potència afecta ${a}, no el signe: −(${a}^${b}). Amb parèntesis, (−${a})^${b} seria positiu.`]}],
]],
notacio3r:['Notació científica i ordre de magnitud',[
 ['Convertir un nombre petit','convertir',()=>{let d=rand(12,89),e=rand(3,6);return [`Escriu ${dec(d,e+1)} en notació científica normalitzada.`,sci(d/10,-e),[sci(d/10,e),sci(d/10,-e-1),sci(d,-e)],`La mantissa és ${dec(d,1)} i el nombre original és menor que 1: exponent ${fmt(-e)}.`]}],
 ['Normalitzar la mantissa','normalitzar',()=>{let a=rand(23,89),e=rand(2,7);return [`Normalitza l’expressió ${a} × ${p10(e)}.`,sci(a/10,e+1),[sci(a/10,e-1),sci(a/10,e),sci(a,e+1)],`Divideix ${a} per 10 perquè la mantissa quedi entre 1 i 10; compensa sumant 1 a l’exponent.`]}],
 ['Multiplicar nombres en notació científica','producte',()=>{let a=rand(3,7),b=rand(4,8),n=rand(3,7),m=rand(1,5),r=a*b,e=n-m+1;return [`Calcula (${a} × ${p10(n)}) × (${b} × ${p10(-m)}). Dona el resultat normalitzat.`,sci(r/10,e),[sci(r/10,e-1),sci(r/10,n+m+1),sci(r,e)],`Multiplica mantisses (${r}) i suma exponents (${n-m}). Normalitza: ${sci(r/10,e)}.`]}],
 ['Sumar nombres amb exponents diferents','suma',()=>{let a=rand(2,8),b=rand(2,8),e=rand(3,7);return [`Suma ${a} × ${p10(e)} + ${b} × ${p10(e-1)} en notació científica.`,sci((10*a+b)/10,e),[sci((a+b)/10,e+1),sci((10*a+b)/10,e-1),sci((a+b)/10,e)],`Amb el mateix exponent ${e}, el segon terme és ${dec(b,1)} × ${p10(e)}. Ara suma les mantisses.`]}],
 ['Llegir l’ordre de magnitud en forma normalitzada','ordre',()=>{let a=rand(12,89),e=pick([-6,-5,-4,3,4,5,6]);return [`Quina potència de 10 indica l’ordre de magnitud de ${sci(a/10,e)}, segons l’exponent de la forma normalitzada?`,p10(e),[p10(e-1),p10(e+1),p10(-e)],`Ja està normalitzat. L’exponent que acompanya el 10 és ${fmt(e)}.`]}],
]],
proporcionalitat3r:['Proporcionalitat directa i inversa',[
 ['Distingir quan no hi ha proporcionalitat','no',()=>{let a=rand(2,10),b=rand(2,8);return [`Un servei costa ${a} € de sortida i ${b} € per quilòmetre. Quina relació hi ha entre els quilòmetres i el preu total?`,'No proporcional',['Directament proporcional','Inversament proporcional'],`La quota fixa de ${a} € fa que el preu no es dobli quan es doblen els quilòmetres; tampoc no és un producte constant.`]}],
 ['Trobar la constant de proporcionalitat directa','directa',()=>{let a=rand(3,9),b=rand(2,12);return [`En una relació directament proporcional y = kx, a x = ${a} li correspon y = ${a*b}. Quant val k?`,b,[a*b,a*(a*b),b+1],`Divideix y entre x: ${a*b} ÷ ${a} = ${b}.`]}],
 ['Resoldre una situació inversament proporcional','inversa',()=>{let a=rand(3,6),h=2*rand(3,9);return [`Amb ${a} màquines iguals, una feina es fa en ${h} h. Amb ${2*a} màquines al mateix ritme, quantes hores calen?`,h/2,[h,2*h,h/2+1],`El treball total és el mateix. Doblant les màquines, el temps es redueix a la meitat.`]}],
 ['Reconèixer el producte constant d’una taula','taules',()=>{let a=rand(2,7),b=rand(3,9);return [`Una taula inversament proporcional conté els parells (${a}, ${2*b}) i (${2*a}, ${b}). Quin producte x × y es conserva?`,2*a*b,[a*b,4*a*b,2*a*b+1],`${a} × ${2*b} i ${2*a} × ${b} donen el mateix resultat.`]}],
 ['Repartir en una raó de tres termes','repartiments',()=>{let a=rand(2,4),b=rand(5,7),c=rand(8,10),k=rand(3,8);return [`Es reparteixen ${(a+b+c)*k} punts entre A, B i C en la raó ${a}:${b}:${c}. Quants punts rep B?`,b*k,[a*k,c*k,k],`Hi ha ${a+b+c} parts. Cadascuna val ${k} punts i B en rep ${b}.`]}],
]],
recomptes3r:['Recompte i combinatòria',[
 ['Aplicar el principi additiu','additiu',()=>{let a=rand(3,9),b=rand(4,12);return [`Pots participar en exactament un taller: hi ha ${a} tallers de ciència i ${b} d’art, sense tallers comuns. Quantes opcions hi ha?`,a+b,[a*b,a+b+1,a+b-1],`Són dues llistes de tries excloents. Suma ${a} i ${b}.`]}],
 ['Comptar amb repetició i ordre','repeticio',()=>{let a=rand(3,6),b=rand(3,5);return [`Un codi té ${b} posicions. Hi ha ${a} símbols disponibles per a cada posició i es poden repetir. Quants codis hi ha?`,a**b,[a*b,a**(b-1),a**b+1],`Per a cada posició hi ha ${a} tries. Multiplica ${a} per si mateix ${b} vegades.`]}],
 ['Comptar una tria ordenada sense repetició','ordre',()=>{let a=rand(5,10);return [`Entre ${a} corredors, quants podis diferents de tres llocs ordenats hi pot haver, sense empats?`,a*(a-1)*(a-2),[a**3,a*(a-1),a*(a-1)*(a-2)/6],`Per al primer lloc hi ha ${a} opcions, després ${a-1} i després ${a-2}.`]}],
 ['Comptar parelles sense ordre','sistematic',()=>{let a=rand(5,11),r=a*(a-1)/2;return [`Un grup té ${a} persones. Quantes parelles diferents es poden formar? L’ordre no importa.`,r,[2*r,a*a,r+1],`Les tries ordenades serien ${a} × ${a-1}; divideix per dos perquè cada parella apareix en tots dos ordres.`]}],
 ['Aplicar una restricció en un arbre de tries','restriccions',()=>{let a=rand(4,8),b=rand(4,7),c=rand(1,b-2),r=a*b-c;return [`Al menjador pots triar entre ${a} plats i ${b} postres. Amb un plat concret no pots triar ${c} de les postres; la resta de combinacions són possibles. Quants menús hi ha?`,r,[a*b,a*(b-c),r+1],`Sense restricció hi ha ${a*b} menús. Elimina només les ${c} branques prohibides que surten d’aquell plat.`]}],
]],
});
const paths={
  "racionals3r": "teoria/numeric/nombres-racionals.html",
  "generatriu3r": "teoria/numeric/decimals-fraccio-generatriu.html",
  "reals3r": "teoria/numeric/nombres-reals-intervals.html",
  "aproximacions3r": "teoria/numeric/aproximacions-precisio.html",
  "potencies3r": "teoria/numeric/potencies-exponent-enter.html",
  "notacio3r": "teoria/numeric/notacio-cientifica.html",
  "proporcionalitat3r": "teoria/numeric/proporcionalitat-directa-inversa.html",
  "recomptes3r": "teoria/numeric/recompte-combinatoria.html"
};
const bank={};
for(const [id,[label,skills]] of Object.entries(t)){
 bank[id]=Object.freeze({label,theoryPath:paths[id],skills:Object.freeze(skills),generate([name,anchor,make]){
 const [question,answer,wrong,why]=make(),correct=fmt(answer);
 const choices=[...new Set([correct,...wrong.map(fmt)])].slice(0,4);
 if(choices.length<3)throw new Error('Opcions insuficients: '+question);
 for(let j=choices.length-1;j>0;j--){const k=rand(0,j);[choices[j],choices[k]]=[choices[k],choices[j]];}
 return {name,anchor,question,correct,choices,solution:[why]};
 }});
}
window.MIQuickSenseQuestions=Object.freeze(bank);
})();
