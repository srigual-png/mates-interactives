(()=>{
"use strict";
const rand=(a,b)=>a+Math.floor(Math.random()*(b-a+1)), pick=a=>a[rand(0,a.length-1)];
const fmt=x=>String(x).replaceAll('-','−').replace('.',','), dec=(n,p)=>fmt((n/10**p).toFixed(p)), eu=x=>fmt(x.toFixed(2))+' €';
function gcd(a,b){while(b)[a,b]=[b,a%b];return Math.abs(a)||1}
function frac(a,b){const g=gcd(a,b);return b/g===1?fmt(a/g):fmt(a/g)+'/'+b/g;}
const cls=a=>Number.isInteger(a)?(a<0?'ℤ':'ℕ'):'ℚ';
const subset=['ℕ','ℤ','ℚ','ℝ'];
const t={
reals4t:['Conjunts numèrics i nombres reals',[
 ['Classificar una arrel exacta','simplificar',()=>{let a=rand(2,12),s=pick([-1,1]),g=s*a;return [`Quin és el conjunt més petit que conté ${s<0?'−':''}√${a*a}?`,cls(g),subset,`L’arrel quadrada principal és ${a}. En aplicar el signe obtenim ${fmt(g)}.`]}],
 ['Veure quan un quocient no és enter','racionals',()=>{let a=rand(2,8),b=rand(3,10),r=rand(0,1);return [`Quin és el conjunt més petit que conté ${(a*b+r)}/${b}?`,r?'ℚ':'ℕ',subset,`Divideix ${a*b+r} entre ${b}: ${r?'queda residu, per tant és un racional no enter':'la divisió és exacta i dona un natural'}.`]}],
 ['Distingir irracionals de decimals periòdics','irracionals',()=>{let a=pick([2,3,5,6,7,8,10,11,12,13,14,15]),b=rand(2,9);return ['Quin d’aquests nombres és irracional?',`√${a}`,[`0,(${b}) periòdic`,`√${b*b}`,`${b}/9`],`L’arrel quadrada d’un enter positiu que no és quadrat perfecte és irracional. Els periòdics, els enters i les fraccions són racionals.`]}],
 ['Llegir les inclusions entre conjunts','mapa',()=>{let k=rand(0,2),a=subset[k],b=subset[k+1];return [`Quin conjunt conté tots els nombres de ${a} i és el més petit dels conjunts de la llista que ho fa estrictament?`,b,[...subset,'Els irracionals'],`Les inclusions són ℕ ⊂ ℤ ⊂ ℚ ⊂ ℝ. El següent conjunt després de ${a} és ${b}.`]}],
 ['Classificar el resultat d’una diferència','operacions',()=>{let a=rand(2,9),b=rand(2,9),r=pick([-1,1])*b;return [`Quin és el conjunt més petit que conté √${a*a} − ${a-r<0?'('+fmt(a-r)+')':a-r}?`,cls(r),subset,`L’arrel és ${a}; la diferència és ${fmt(r)}. Classifica aquest resultat, no els símbols de l’expressió.`]}],
]],
irracionals4t:['Irracionals i recta real',[
 ['Distingir un resultat exacte del seu arrodoniment','exacte',()=>{let a=pick([2,3,5,6,7,8,10,11,12,13,14,15]),r=Math.round(Math.sqrt(a)*100)/100;return [`Quina és l’expressió exacta per a la longitud positiva x que compleix x² = ${a}?`,`√${a}`,[dec(Math.round(r*100),2),frac(a,2),String(a)],`${dec(Math.round(r*100),2)} és una aproximació. L’arrel √${a} conserva el valor exacte.`]}],
 ['Acotar una arrel entre enters consecutius','acotar',()=>{let a=rand(2,12),n=a*a+rand(1,2*a);return [`Entre quins dos enters consecutius cau √${n}?`,`${a} i ${a+1}`,[`${a-1} i ${a}`,`${a+1} i ${a+2}`,`${a+2} i ${a+3}`],`${a*a} < ${n} < ${(a+1)**2}. En prendre arrels, l’ordre es manté.`]}],
 ['Acotar una arrel entre dècimes consecutives','refinar',()=>{let n=pick([2,3,5,6,7,8,10,11,12,13,14,15]),k=Math.floor(Math.sqrt(n)*10),label=j=>`${dec(j,1)} i ${dec(j+1,1)}`;return [`Entre quines dècimes consecutives cau √${n}?`,label(k),[label(k-1),label(k+1),label(k+2)],`${dec(k,1)}² = ${dec(k*k,2)} i ${dec(k+1,1)}² = ${dec((k+1)**2,2)}; ${n} queda entre aquests quadrats.`]}],
 ['Comparar una arrel amb un racional positiu','comparar',()=>{let a=pick([2,3,5,6,7,8,10,11,12,13,14,15]),k=Math.floor(Math.sqrt(a)*10)+rand(0,1);return [`Completa √${a} □ ${dec(k,1)} amb &lt;, = o >.`,100*a>k*k?'>':'<',['<','=','>'],`Són positius. Compara els quadrats: ${a} i ${dec(k*k,2)}; tenen el mateix ordre que els nombres de partida.`]}],
 ['Expressar una longitud geomètrica exacta','geometria',()=>{let a=rand(2,8);return [`Quina és la diagonal exacta d’un quadrat de costat ${a} cm?`,`${a}√2 cm`,[`${2*a} cm`,`${a} cm`,`√${a} cm`],`Pitàgores: d² = ${a}² + ${a}² = ${2*a*a}; d = ${a}√2 cm.`]}],
]],
intervals4t:['Intervals i representació',[
 ['Passar d’una desigualtat a un interval','notacio',()=>{let a=rand(2,9),b=rand(1,8);return [`Quin interval correspon a −${a} < x ≤ ${b}?`,`(−${a}; ${b}]`,[`[−${a}; ${b})`,`[−${a}; ${b}]`,`(−${a}; ${b})`],`El −${a} queda fora i el ${b} queda inclòs.`]}],
 ['Passar d’un interval a una desigualtat','simbols',()=>{let a=rand(2,8),b=a+rand(2,8);return [`Quina desigualtat expressa la pertinença a [${a}; ${b})?`,`${a} ≤ x < ${b}`,[`${a} < x ≤ ${b}`,`${a} ≤ x ≤ ${b}`,`${a} < x < ${b}`],`Claudàtor a ${a}: l’inclous. Parèntesi a ${b}: l’exclous.`]}],
 ['Representar una semirecta cap a l’esquerra','infinit',()=>{let a=rand(2,11),k=rand(0,1);return [`Escriu en forma d’interval la semirecta x ${k?'≤':'<'} ${a}.`,`(−∞; ${a}${k?']':')'}`,[`(−∞; ${a}${k?')':']'}`,`[${a}; +∞)`,`(${a}; +∞)`],`La semirecta va cap a −∞. El ${a} ${k?'hi pertany':'no hi pertany'} i l’infinit mai no es tanca.`]}],
 ['Trobar els enters que pertanyen a un interval','pertinenca',()=>{let a=rand(2,8),b=rand(2,8);return [`Quants enters conté l’interval (−${a}; ${b}]?`,a+b,[a+b+1,a+b-1,a+b+2],`Els enters van de ${1-a} a ${b} inclosos. N’hi ha ${b} − (${1-a}) + 1.`]}],
 ['Comprovar una arrel dins d’un interval','irracionals',()=>{let a=rand(2,8),n=a*a+rand(1,2*a);return [`A quin interval pertany √${n}?`,`(${a}; ${a+1})`,[`(${a-1}; ${a})`,`(${a+1}; ${a+2})`,`(${a+2}; ${a+3})`],`Com que ${a*a} < ${n} < ${(a+1)**2}, l’arrel està estrictament entre ${a} i ${a+1}.`]}],
]],
errors4t:['Aproximacions, precisió i errors',[
 ['Truncar sense arrodonir','truncar',()=>{let a=rand(120,870),b=rand(5,9);return [`Trunca ${dec(10*a+b,3)} a dues xifres decimals.`,dec(a,2),[dec(a+1,2),dec(a-1,2),dec(a+2,2)],`Conserva les dues primeres xifres decimals i elimina la resta sense incrementar-les.`]}],
 ['Arrodonir a les centèsimes','arrodonir',()=>{let a=rand(120,870),b=rand(1,9),r=a+(b>=5?1:0);return [`Arrodoneix ${dec(10*a+b,3)} a les centèsimes.`,dec(r,2),[dec(r-1,2),dec(r+1,2),dec(r+2,2)],`Mira les mil·lèsimes: ${b}. ${b>=5?'Augmenta':'Mantén'} la xifra de les centèsimes.`]}],
 ['Calcular l’error relatiu amb un resultat fixat','relatiu',()=>{let a=20*rand(2,9),p=pick([5,10,15,20]),b=a-a*p/100;return [`El valor de referència és ${a} cm i la lectura és ${b} cm. Quin és l’error relatiu, en percentatge?`,`${p} %`,[`${a-b} %`,`${100-p} %`,`${p+1} %`,`${p-1} %`],`L’error absolut val ${a-b} cm. Divideix-lo pel valor de referència i multiplica per 100.`]}],
 ['Comparar precisions en mesures de mides diferents','comparar',()=>{let a=rand(3,8),d=rand(1,4),flip=rand(0,1),k=pick([3,4]);let small=[10*a,10*a+d],big=[100*a,100*a+k*d],A=flip?big:small,B=flip?small:big;return [`A: valor de referència ${A[0]} cm, lectura ${A[1]} cm. B: valor de referència ${B[0]} cm, lectura ${B[1]} cm. Quina mesura és més precisa segons l’error relatiu?`,flip?'A':'B',[flip?'B':'A','Tenen el mateix error relatiu'],`Els errors relatius són |${A[1]}−${A[0]}|/${A[0]} i |${B[1]}−${B[0]}|/${B[0]}. El de ${flip?'A':'B'} és menor, tot i tenir un error absolut més gran.`]}],
 ['Interpretar la tolerància d’una mesura','interval',()=>{let a=rand(140,650),d=rand(2,12);return [`Una peça mesura ${dec(a,1)} cm amb una tolerància de ±${dec(d,1)} cm. Quin interval tancat conté tots els valors possibles?`,`[${dec(a-d,1)}; ${dec(a+d,1)}]`,[`[${dec(a,1)}; ${dec(a+d,1)}]`,`[${dec(a-d,1)}; ${dec(a,1)}]`,`[${dec(a-2*d,1)}; ${dec(a+2*d,1)}]`],`Resta la tolerància per al mínim i suma-la per al màxim. Tots dos extrems són admissibles.`]}],
]],
};
const bin=(n,k)=>{let r=1;for(let j=1;j<=k;j++)r=r*(n-j+1)/j;return Math.round(r)};
Object.assign(t,{
operacions4t:['Operacions i problemes amb nombres reals',[
 ['Conservar una arrel en el resultat exacte','exacte',()=>{let a=pick([2,3,5,6,7,10,11,13]),b=rand(2,7),r=b*Math.sqrt(a);return [`Quin resultat exacte té ${b} × √${a}?`,`${b}√${a}`,[dec(Math.round(r*100),2),`√${b*a}`,`${b*a}`],`No substitueixis √${a} per un decimal arrodonit. El coeficient ${b} queda fora de l’arrel.`]}],
 ['Respectar la jerarquia en una expressió mixta','jerarquia',()=>{let a=rand(2,7),b=rand(2,5),c=rand(3,8);return [`Calcula √${a*a} − ${b}/2 × ${2*c}.`,a-b*c,[(a-b)*c,a+b*c,a-b*c+1],`Primer calcula l’arrel i el producte. Obtens ${a} − ${b*c}.`]}],
 ['Aplicar la distributiva amb un factor comú','propietats',()=>{let a=pick([2,3,5,6,7,10,11]),b=rand(3,8),c=rand(2,b-1);return [`Simplifica ${b}√${a} − ${c}√${a}.`,b-c===1?`√${a}`:`${b-c}√${a}`,[`${b+c}√${a}`,`${b*c}√${a}`,`${b-c+a}`],`El factor comú és √${a}. Resta només els coeficients: (${b} − ${c})√${a}.`]}],
 ['Acotar un producte de magnituds positives','estimar',()=>{let a=rand(3,7),b=rand(2,6);return [`Sabem que ${a} < x < ${a+1} i ${b} < y < ${b+1}. Quines cotes s’obtenen multiplicant els dos límits inferiors i els dos superiors?`,`(${a*b}; ${(a+1)*(b+1)})`,[`(${a+b}; ${a+b+2})`,`(${a*(b+1)}; ${(a+1)*(b+1)})`,`(${a*b}; ${(a+1)*(b+1)+1})`],`Com que tots dos factors són positius, el producte està entre ${a} × ${b} i ${a+1} × ${b+1}.`]}],
 ['Arrodonir al final d’un càlcul aplicat','arrodonir',()=>{let a=pick([2,3,5,6,7,10,11,13]),b=rand(3,9),r=Math.round(b*Math.sqrt(a)*100);return [`Una cinta està formada per ${b} trossos de √${a} m. Quant mesura en total, arrodonint el resultat final a centèsimes?`,dec(r,2)+' m',[dec(r-1,2)+' m',dec(r+1,2)+' m',dec(Math.round(Math.sqrt(a)*100),2)+' m'],`Calcula ${b} × √${a} sense arrodonir els trossos abans; arrodoneix només el resultat final.`]}],
]],
comptatge4t:['Comptatge i diagrames d’arbre',[
 ['Comptar itineraris amb tres etapes','producte',()=>{let a=rand(2,5),b=rand(2,6),c=rand(3,7);return [`Un recorregut es tria en 3 etapes amb ${a}, ${b} i ${c} opcions independents. Quants recorreguts hi ha?`,a*b*c,[a+b+c,a*b+c,a*b*c+1],`Cada tria d’una etapa es combina amb totes les de les altres. Multiplica ${a} × ${b} × ${c}.`]}],
 ['Sumar branques amb nombres de descendents diferents','arbre',()=>{let a=rand(2,6),b=rand(3,7),c=rand(2,5),d=rand(3,7);return [`Un arbre té dues branques inicials. Per la primera hi ha ${a} camins que es bifurquen en ${b} sortides cadascun. Per la segona hi ha ${c} camins amb ${d} sortides cadascun. Quantes sortides finals hi ha?`,a*b+c*d,[a+b+c+d,(a+c)*(b+d),a*b+c*d+1],`Multiplica dins de cada branca i després suma els dos blocs de sortides: ${a*b} + ${c*d}.`]}],
 ['Comptar codis que admeten repetició','repeticio',()=>{let a=rand(3,7),b=rand(3,5);return [`Un codi té ${b} posicions i ${a} símbols possibles per posició. Els símbols es poden repetir. Quants codis hi ha?`,a**b,[a*b,a**(b-1),a**b+1],`En cadascuna de les ${b} posicions hi ha ${a} opcions: ${a}^${b}.`]}],
 ['Comptar codis quan un símbol no pot anar al començament','restriccions',()=>{let a=rand(4,8),b=rand(3,5),r=(a-1)*a**(b-1);return [`Un codi té ${b} posicions i ${a} símbols possibles. Se’n permet la repetició, però el símbol X no es pot posar a la primera posició. Quants codis hi ha?`,r,[a**b,(a-1)**b,r-1],`A la primera posició hi ha ${a-1} opcions; cadascuna de les ${b-1} altres posicions en té ${a}.`]}],
 ['Recuperar el nombre de branques que falta','inversos',()=>{let a=rand(3,7),b=rand(4,9),c=rand(2,6);return [`Un arbre de 3 etapes independents té ${a*b*c} fulles. Les primeres dues etapes tenen ${a} i ${b} opcions per node. Quantes opcions hi ha a l’última etapa per node?`,c,[a*b,c+1,c-1],`Divideix les fulles pel producte de les primeres dues quantitats: ${a*b*c} ÷ (${a} × ${b}).`]}],
]],
pascal4t:['Combinatòria i triangle de Pascal',[
 ['Construir una entrada interior','construccio',()=>{let n=rand(5,11),k=rand(2,n-2),a=bin(n-1,k-1),b=bin(n-1,k);return [`En el triangle de Pascal, les dues entrades de sobre d’una casella són ${a} i ${b}. Quin nombre va a la casella?`,a+b,[a*b,a+b+1,a+b-1],`Una entrada interior és la suma de les dues de sobre: ${a} + ${b}.`]}],
 ['Aplicar la simetria d’una fila','simetria',()=>{let n=rand(7,13),k=rand(2,Math.floor((n-1)/2));return [`La fila ${n} del triangle de Pascal té posicions numerades de 0 a ${n}. Quina altra posició té el mateix valor que la ${k} per simetria?`,n-k,[k,n-k-1,n-k+1],`Les posicions simètriques sumen l’índex de fila: ${k} + ${n-k} = ${n}.`]}],
 ['Trobar la suma d’una fila','suma',()=>{let n=rand(4,9);return [`Quant sumen totes les entrades de la fila ${n} del triangle de Pascal, si la primera fila és la 0?`,2**n,[n**2,2**(n-1),2**(n+1)],`Cada fila duplica la suma de l’anterior. Com que la fila 0 suma 1, la fila ${n} suma 2^${n}.`]}],
 ['Calcular seleccions sense ordre','seleccions',()=>{let n=rand(5,10),r=bin(n,3);return [`De ${n} persones, en tries tres per fer un equip sense càrrecs diferents. Quants equips es poden fer?`,r,[n*(n-1)*(n-2),bin(n,2),r+1],`Compta tries ordenades, ${n} × ${n-1} × ${n-2}, i divideix-les pels 6 ordres de cada grup de tres.`]}],
 ['Relacionar Pascal amb les tries de dues opcions','pont',()=>{let n=rand(5,10),k=rand(2,n-2),r=bin(n,k);return [`En ${n} llançaments d’una moneda, quantes seqüències diferents tenen exactament ${k} cares?`,r,[n*k,2**n,r+1],`Tria les ${k} posicions que tindran cara. El recompte és C(${n},${k}), la casella ${k} de la fila ${n} del triangle.`]}],
]],
financera4t:['Percentatges, interessos i educació financera',[
 ['Calcular una variació successiva','successius',()=>{let a=20*rand(4,12),p=pick([10,15,20,25]),b=pick([10,20,25,30]),r=a*(100-p)*(100+b)/10000;return [`Un producte val ${a} €. Primer s’aplica un descompte del ${p} % i després un augment del ${b} % sobre el preu rebaixat. Quin preu final en resulta?`,eu(r),[eu(a*(100-p+b)/100),eu(a*(100-p)/100),eu(a*(100+b)/100)],`Multiplica els factors, no sumis els percentatges: ${a} × ${dec(100-p,2)} × ${dec(100+b,2)}.`]}],
 ['Recuperar el preu abans d’una taxa','invers',()=>{let a=50*rand(3,14),p=pick([7,10,15,21,25]),b=a*(100+p)/100;return [`Un preu amb una taxa del ${p} % inclosa és de ${eu(b)}. Quin era el preu abans d’afegir la taxa?`,eu(a),[eu(b),eu(b*(100-p)/100),eu(a+10)],`Divideix el preu final pel factor ${dec(100+p,2)}; no retiris el mateix percentatge directament del preu final.`]}],
 ['Aplicar l’interès simple','interes',()=>{let a=100*rand(6,20),p=pick([2,3,4,5,6]),b=rand(2,5),r=a*(100+p*b)/100;return [`Un capital de ${a} € creix a un interès simple del ${p} % anual durant ${b} anys. Quin capital final hi ha?`,eu(r),[eu(a*p*b/100),eu(a*(1+p/100)**b),eu(a*(100+p)/100)],`Cada any es guanya el ${p} % del capital inicial. Suma ${b} interessos anuals al capital inicial.`]}],
 ['Interpretar el creixement compost','creixement',()=>{let a=100*rand(6,20),p=pick([2,3,4,5,6]),b=rand(2,4),r=Math.round(100*a*(100+p)**b/100**b)/100;return [`Un capital de ${a} € creix un ${p} % anual sobre el saldo de cada any. Quin és el saldo després de ${b} anys, arrodonit a cèntims només al final?`,eu(r),[eu(a*(100+p*b)/100),eu(a*(100+p)/100),eu(r-a)],`Cada any s’aplica el factor ${dec(100+p,2)} sobre el saldo actual: ${a} × (${dec(100+p,2)})^${b}.`]}],
 ['Comparar ofertes amb comissió fixa','decidir',()=>{let a=100*rand(4,12),p=rand(2,5),q=p+1,fee=a/100+pick([-2,2]),netA=a*p/100,netB=a*q/100-fee;return [`Dues ofertes parteixen del mateix capital: ${a} €. A dona un ${p} % sense comissió; B dona un ${q} % i descompta ${fee} € de comissió al final. Quina deixa un guany net més gran?`,netA>netB?'Oferta A':'Oferta B',[netA>netB?'Oferta B':'Oferta A','Deixen el mateix guany'],`Resta la comissió del rendiment de B. El guany net és ${eu(netA)} a A i ${eu(netB)} a B.`]}],
]],
});
const paths={
  "reals4t": "teoria/numeric/nombres-reals-conjunts.html",
  "irracionals4t": "teoria/numeric/irracionals-recta-real.html",
  "intervals4t": "teoria/numeric/intervals-representacio.html",
  "errors4t": "teoria/numeric/aproximacions-errors.html",
  "operacions4t": "teoria/numeric/operacions-nombres-reals.html",
  "comptatge4t": "teoria/numeric/comptatge-diagrames-arbre.html",
  "pascal4t": "teoria/numeric/combinatoria-pascal.html",
  "financera4t": "teoria/numeric/educacio-financera.html"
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
