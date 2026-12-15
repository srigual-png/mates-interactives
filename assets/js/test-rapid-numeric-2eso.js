(()=>{
'use strict';
const i=(a,b)=>a+Math.floor(Math.random()*(b-a+1));
const pick=a=>a[i(0,a.length-1)];
const f=x=>String(x).replaceAll('-','−').replace('.',',');
const eu=(x,p=2)=>x.toFixed(p).replace('.',',')+' €';
function gcd(a,b){a=Math.abs(a);b=Math.abs(b);while(b)[a,b]=[b,a%b];return a||1;}
function fr(a,b){const d=gcd(a,b),s=b<0?-1:1;return b===0?'indefinit':b/d===s?f(a*s/d):f(a*s/d)+'/'+(Math.abs(b)/d);}
function cmp(a,b){return a===b?'=':a<b?'<':'>';}
function q(question,answer,wrong,why){
 const correct=f(answer),choices=[...new Set([correct,...wrong.map(f)])].slice(0,4);
 if(choices.length<3)throw new Error('Opcions insuficients: '+question);
 for(let j=choices.length-1;j>0;j--){const k=i(0,j);[choices[j],choices[k]]=[choices[k],choices[j]];}
 return {question,correct,choices,solution:[why]};
}
const t={
racionals:['Nombres racionals',[
['Passar d’una fracció a decimal','fraccio-a-decimal',()=>{
 const b=pick([4,8,20,25]),a=pick([1,3,7,9]),v=a/b;
 return q(`Quin decimal és igual a ${a}/${b}?`,v,[v*10,v/10,b/a>1?1:2],`Divideix ${a} entre ${b}: ${f(v)}.`);
}],
['Reduir un decimal a una fracció','decimal-a-fraccio',()=>{
 const a=pick([12,24,35,48,55,72,84,95]);
 return q(`Quina fracció irreductible equival a ${f(a/100)}?`,fr(a,100),[fr(a,10),fr(a+1,100),fr(100,a)],`Escriu ${a}/100 i divideix numerador i denominador pel seu MCD.`);
}],
['Relacionar fracció i percentatge','fraccio-a-percentatge',()=>{
 const a=pick([1,3,5,7,9]),b=pick([4,5,20,25]),n=a*100/b;
 return q(`Expressa ${a}/${b} en percentatge.`,f(n)+' %',[f(100/b)+' %',f(n/10)+' %',f(n+5)+' %'],`${a} ÷ ${b} × 100 = ${f(n)}.`);
}],
['Comparar un racional negatiu amb un decimal','comparar-fraccio-decimal',()=>{
 const a=i(1,9),u=pick([-1,0,1]),b=-2*a+u;
 return q(`Quin signe hi falta? −${a}/5 □ ${f(b/10)}`,cmp(-2*a,b),['<','=','>'],`La fracció −${a}/5 és ${f(-2*a/10)}. Compara dos decimals a la mateixa recta numèrica.`);
}],
['Trobar un valor intermedi','valor-intermedi',()=>{
 const a=i(3,14),b=a+4,v=a+2;
 return q(`Quin valor es troba estrictament entre ${f(a/10)} i ${f(b/10)}?`,v/10,[a/10,b/10,(a-1)/10],`${f(a/10)} < ${f(v/10)} < ${f(b/10)}. Els dos extrems no es compten.`);
}],
]],
fraccionsSentit:['Fraccions amb sentit',[
['Interpretar la fracció com a divisió','divisio-repartiment',()=>{
 const a=pick([3,5,7]),b=pick([4,8,10]);
 return q(`Reparteixes ${a} pizzes iguals entre ${b} alumnes a parts iguals. Quina fracció d’una pizza rep cadascú?`,fr(a,b),[fr(b,a),fr(1,b),fr(a,b+1)],`La fracció representa el quocient: reparteix ${a} pizzes entre ${b} persones.`);
}],
['Aplicar una fracció com a operador','operador-ajuda',()=>{
 const b=pick([5,7,8]),a=i(2,b-2),k=i(3,14),n=b*k;
 return q(`En una colla de ${n} persones, ${a}/${b} van a peu. Quantes hi van?`,a*k,[k,n-a*k,a*k+1,n+a],`Primer troba una part: ${n} ÷ ${b} = ${k}. Després pren-ne ${a}: ${a*k}.`);
}],
['Reconstruir el total','reconstruir-total',()=>{
 const b=pick([5,7,8]),a=i(2,b-2),k=i(3,14),n=a*k;
 return q(`Els ${a}/${b} d’un grup són ${n} alumnes. Quants alumnes hi ha en total?`,b*k,[n,k,b*k+1,n*b],`${n} ÷ ${a} = ${k} és una part; el total té ${b} parts, o sigui ${b*k}.`);
}],
['Expressar una raó entre dos grups','rao-entre-grups',()=>{
 const a=i(2,7),b=a+i(1,5);
 return q(`Hi ha ${a} llibretes blaves i ${b} de verdes. Quina és la raó blaves:verdes en forma de fracció?`,fr(a,b),[fr(b,a),fr(a,a+b),fr(b,a+b)],`Compara la quantitat de blaves amb la de verdes, en aquest ordre: ${a}/${b}.`);
}],
['Calcular la fracció d’allò que queda','fraccions-successives',()=>{
 const n=pick([24,36,48,60,72]),a=pick([2,4]),b=pick([2,3]),r=(n-n/a)/b;
 return q(`Un dipòsit conté ${n} l. Primer gastes 1/${a} del total i després 1/${b} del que quedava. Quants litres gastes en el segon pas?`,r,[n/b,n/a,r+1,n-r],`Després del primer pas queden ${n} − ${n/a} = ${n-n/a} l. El segon pas en gasta una de cada ${b} parts: ${f(r)} l.`);
}],
]],
operacionsRacionals:['Operacions amb racionals',[
['Sumar fraccions amb denominadors diferents','op-suma-resta-fraccions',()=>{
 const a=pick([1,3,5]),b=pick([1,5,7]);
 return q(`Calcula ${a}/4 + ${b}/6.`,fr(3*a+2*b,12),[fr(a+b,10),fr(a+b,12),fr(3*a+b,12)],`Un denominador comú és 12. Suma ${3*a}/12 i ${2*b}/12.`);
}],
['Multiplicar fraccions amb signe','op-producte-fraccions',()=>{
 const a=i(2,6),b=i(7,10),c=i(2,4);
 return q(`Calcula (−${a}/${b}) × ${c}/5.`,fr(-a*c,b*5),[fr(a*c,b*5),fr(-a*c,b+5),fr(-a*5,b*c)],`Els signes són diferents, i el resultat és negatiu. Multiplica els numeradors entre ells i els denominadors entre ells.`);
}],
['Dividir dues fraccions','op-divisio-fraccions',()=>{
 const a=i(1,5),b=i(6,9),c=i(2,4),d=i(5,8);
 return q(`Calcula ${a}/${b} ÷ ${c}/${d}.`,fr(a*d,b*c),[fr(a*c,b*d),fr(b*c,a*d),fr(a*d,b*c+1)],`Dividir per ${c}/${d} és multiplicar per la inversa ${d}/${c}.`);
}],
['Aplicar la jerarquia en enters','op-jerarquia-enters',()=>{
 const a=i(2,9),b=i(2,7),c=i(2,8);
 return q(`Calcula ${a} − ${b} × (−${c}).`,a+b*c,[a-b*c,(b-a)*c,a+b*c+1],`Primer ${b} × (−${c}) = −${b*c}. Restar un negatiu és sumar-ne l’oposat.`);
}],
['Trobar un sumand desconegut','op-sumand',()=>{
 const a=i(2,8),b=i(11,28),r=(b-a)/10;
 return q(`Quin nombre cal posar a □ perquè ${f(a/10)} + □ = ${f(b/10)}?`,r,[(a+b)/10,(b-a)/100,b/10],`Resta ${f(a/10)} a ${f(b/10)}: ${f(r)}.`);
}],
]],
potencies:['Potències',[
['Distingir el signe de la base','negatives',()=>{
 const a=i(2,5),b=pick([2,4]);
 return q(`Calcula (−${a})<sup>${b}</sup>.`,a**b,[-(a**b),a*b,a**b+1],`Hi ha ${b} factors negatius. Com que l’exponent és parell, el resultat és positiu.`);
}],
['Elevar una fracció','racionals',()=>{
 const a=i(2,4),b=i(5,8),p=pick([2,3]);
 return q(`Calcula (${a}/${b})<sup>${p}</sup>.`,fr(a**p,b**p),[fr(a,b**p),fr(a**p,b),fr(a*p,b*p)],`Eleva tant ${a} com ${b} a l’exponent ${p}, i simplifica el resultat si cal.`);
}],
['Interpretar l’exponent negatiu','zero-negatiu',()=>{
 const a=i(2,6),b=pick([1,2,3]);
 return q(`Calcula ${a}<sup>−${b}</sup>.`,fr(1,a**b),[fr(-1,a**b),a**b,fr(1,a**b+1)],`Un exponent negatiu indica l’invers de la potència positiva: 1/${a**b}.`);
}],
['Multiplicar potències d’una mateixa base','propietats',()=>{
 const a=i(2,5),b=i(2,5),c=i(2,5);
 return q(`Amb el producte ${a}<sup>${b}</sup> × ${a}<sup>${c}</sup>, quin exponent tindrà la potència resultant de base ${a}?`,b+c,[b*c,b+c+1,Math.abs(b-c)],`En multiplicar potències de la mateixa base, sumem els exponents: ${b} + ${c} = ${b+c}.`);
}],
['Aplicar potències a un creixement repetit','aplicacions',()=>{
 const a=i(2,5),b=i(3,6),s=i(2,4),r=s*a**b;
 return q(`Un patró comença amb ${s} peces. En cada etapa, el total es multiplica per ${a}. Quantes peces hi ha després de ${b} etapes?`,r,[s*a*b,s*a**(b-1),r+1],`Cal multiplicar ${s} per ${a} un total de ${b} cops: ${s} × ${a}^${b} = ${r}.`);
}],
]],
};
Object.assign(t,{
aproximacions:['Aproximacions i errors',[
['Arrodonir a les dècimes','arrodonir',()=>{
 const a=i(21,190),b=i(1,9),n=(a*10+b)/100,r=(a+(b>=5?1:0))/10;
 return q(`Arrodoneix ${f(n)} a les dècimes.`,r,[a/10,(a+1)/10,(a+2)/10],`La xifra de les centèsimes és ${b}: ${b>=5?'augmentem':'mantenim'} les dècimes. Resultat: ${f(r)}.`);
}],
['Aproximar per defecte','exc-def',()=>{
 const a=i(11,80),b=i(1,9),n=(10*a+b)/10;
 return q(`Quina és l’aproximació per defecte de ${f(n)} a les unitats?`,a,[a+1,a-1,a+2],`El més gran dels enters que no supera ${f(n)} és ${a}.`);
}],
['Calcular l’error absolut','error-absolut',()=>{
 const a=i(11,98),d=i(1,8),b=a+pick([-1,1])*d;
 return q(`Un valor de referència és ${a} cm i la mesura obtinguda és de ${b} cm. Quin és l’error absolut?`,d,[0,a+b,d+1],`Pren el valor absolut de la diferència: |${b} − ${a}| = ${d} cm.`);
}],
['Calcular l’error relatiu en percentatge','error-relatiu',()=>{
 const a=20*i(2,7),p=pick([5,10,15,20]),b=a*p/100;
 return q(`El valor de referència és ${a} g i l’error absolut és ${b} g. Quin és l’error relatiu en percentatge?`,p+' %',[b+' %',(100-p)+' %',f(p/100)+' %',(p+5)+' %'],`${b} ÷ ${a} × 100 = ${p} %.`);
}],
['Interpretar un marge d’error','interval',()=>{
 const a=i(30,75),b=i(2,8),lo=a-b,hi=a+b;
 return q(`Una mesura val ${a} cm, amb un error màxim de ${b} cm. Entre quins valors pot estar el valor real, incloent-hi els extrems?`,`${lo} i ${hi} cm`,[`${a} i ${hi} cm`,`${lo} i ${a} cm`,`${lo} i ${hi+1} cm`],`Resta i suma l’error màxim: de ${lo} a ${hi} cm.`);
}],
]],
proporcionalitat:['Proporcionalitat directa',[
['Detectar una quota no proporcional','no-proporcional',()=>{
 const a=i(2,8),b=i(5,12),z=i(0,1),x=['El servei A','El servei B'];
 const offer=(idx)=>`${x[idx]} cobra ${b} € per hora${z===idx?' sense quota fixa':` més ${a} € de quota fixa`}.`;
 return q(`${offer(0)} ${offer(1)} En quin servei el preu és directament proporcional al temps?`,x[z],[x[1-z],'En tots dos','En cap dels dos'],`Només ${x[z].toLowerCase()} té una raó preu/temps constant: ${b} € per hora i cap import inicial.`);
}],
['Trobar el preu unitari','unitat',()=>{
 const a=i(3,8),b=pick([125,175,225,250,375]),r=b/100;
 return q(`Un lot de ${a} llibretes iguals val ${eu(a*b/100)}. Si cada llibreta té el mateix preu, quant val una?`,eu(r),[eu(a*b/100),eu(r+0.5),eu(r-0.5)],`Divideix el preu total per ${a}: ${eu(r)} per llibreta.`);
}],
['Completar una proporció','proporcio',()=>{
 const a=i(3,7),b=i(2,8),k=i(2,5);
 return q(`Completa la proporció: ${a}/${b} = ${a*k}/□.`,b*k,[b+k,b,a*k+b,b*k+1],`El numerador s’ha multiplicat per ${k}; fes el mateix al denominador: ${b} × ${k} = ${b*k}.`);
}],
['Trobar el factor d’escala d’una taula','factor',()=>{
 const a=i(5,11),b=i(12,21),k=i(2,6);
 return q(`En una taula proporcional, ${a} correspon a ${b}. Per quin factor has de multiplicar la primera columna per passar de ${a} a ${a*k}?`,k,[a*k-a,k+1,k-1],`El factor és ${a*k} ÷ ${a} = ${k}; a la segona columna també hi aplicaríem el mateix factor.`);
}],
['Repartir segons una raó','repartiment',()=>{
 const a=i(2,4),b=i(5,8),k=i(3,12),n=(a+b)*k;
 return q(`Reparteixes ${n} fitxes entre l’Aina i en Biel en la raó ${a}:${b}, respectivament. Quantes fitxes rep l’Aina?`,a*k,[b*k,n,k],`En total hi ha ${a+b} parts. Cada part val ${n} ÷ ${a+b} = ${k}, i l’Aina en rep ${a}: ${a*k}.`);
}],
]],
percentatges:['Percentatges',[
['Calcular una part percentual','part',()=>{
 const n=20*i(3,9),p=pick([15,20,25,40,65,75]),a=n*p/100;
 return q(`Quant és el ${p} % de ${n}?`,a,[n-a,n+a,a+1],`Calcula ${n} × ${p} ÷ 100 = ${a}.`);
}],
['Calcular el percentatge que representa una part','percentatge',()=>{
 const n=20*i(3,9),p=pick([15,20,25,40,65,75]),a=n*p/100;
 return q(`En una biblioteca hi ha ${n} llibres, dels quals ${a} són còmics. Quin percentatge són còmics?`,p+' %',[(100-p)+' %',f(p/100)+' %',(p+5)+' %'],`Divideix ${a} entre ${n} i multiplica per 100: ${p} %.`);
}],
['Recuperar el preu inicial abans d’un descompte','total',()=>{
 const n=20*i(3,9),p=pick([10,20,25,40]),a=n*(100-p)/100;
 return q(`Després d’un descompte del ${p} %, una motxilla costa ${a} €. Quant costava abans?`,eu(n),[eu(a),eu(a*(100-p)/100),eu(n+5)],`${a} € són el ${100-p} % del preu inicial. Divideix ${a} per ${f((100-p)/100)}: ${eu(n)}.`);
}],
['Calcular la taxa de variació','variacio',()=>{
 const n=20*i(3,9),p=pick([-25,-15,10,20,30]),a=n*(100+p)/100;
 return q(`El nombre d’inscrits passa de ${n} a ${a}. Quina és la variació percentual respecte al valor inicial?`,f(p)+' %',[f(-p)+' %',f(100+p)+' %',f(p+5)+' %'],`Calcula la diferència ${a} − ${n}, divideix-la pel valor inicial ${n} i multiplica per 100.`);
}],
['Aplicar dos percentatges successius','successius',()=>{
 const n=20*i(3,9),p=pick([10,20,25]),t=pick([10,15,20]),u=(100-p)*(100+t),a=n*u/10000;
 return q(`Un article costa ${n} €. Primer en rebaixen el preu un ${p} % i després apugen el nou preu un ${t} %. Quin és el preu final?`,eu(a),[eu(n*(100-p+t)/100),eu(n*(100-p)/100),eu(n*(100+t)/100)],`Aplica dos factors successius: ${n} × ${f((100-p)/100)} × ${f((100+t)/100)} = ${eu(a)}.`);
}],
]],
recomptes:['Recomptes sistemàtics',[
['Comptar combinacions amb dues tries','producte',()=>{
 const a=i(3,8),b=i(3,7);
 return q(`Pots triar entre ${a} tipus d’entrepà i ${b} begudes. Si tries un entrepà i una beguda, quants menús diferents pots fer?`,a*b,[a+b,a*b+1,a*b-1],`Hi ha ${b} begudes per a cadascun dels ${a} entrepans: ${a} × ${b} = ${a*b}.`);
}],
['Comptar tria ordenada sense repetició','ordre',()=>{
 const n=i(4,9),r=n*(n-1);
 return q(`En una cursa hi ha ${n} participants. De quantes maneres poden quedar primer i segon, sense empats?`,r,[n*n,r/2,2*n],`Per al primer lloc hi ha ${n} tries. Un cop triat, en queden ${n-1} per al segon. L’ordre importa.`);
}],
['Comptar quan es pot repetir','repeticio',()=>{
 const n=i(3,6),k=pick([3,4]);
 return q(`Un codi té ${k} posicions i en cadascuna pots posar un de ${n} símbols. Es poden repetir. Quants codis hi ha?`,n**k,[n*k,n**(k-1),n**k+1],`Cada posició té ${n} opcions, independentment de la resta. Multiplica ${n} per si mateix ${k} cops.`);
}],
['Comptar parelles sense tenir en compte l’ordre','llistes',()=>{
 const n=i(4,9),r=n*(n-1)/2;
 return q(`De ${n} persones, en tries dues per formar una parella. Quantes parelles diferents hi ha si l’ordre no importa?`,r,[2*r,r+1,n-1],`Si comptes ${n} × ${n-1}, cada parella apareix dues vegades. Divideix per 2: ${r}.`);
}],
['Restar combinacions no permeses','restriccions',()=>{
 const n=i(4,8),k=i(4,7),r=n*k-1;
 return q(`A l’app hi ha ${n} icones i ${k} colors. Tries una icona i un color, però una sola combinació concreta està bloquejada. Quants dissenys pots fer?`,r,[n*k,n*k-n,n*k-k,r+1],`D’entrada hi ha ${n*k} combinacions. En treus l’única de bloquejada i en queden ${r}.`);
}],
]],
});
const paths={
  "racionals": "teoria/numeric/nombres-racionals.html",
  "fraccionsSentit": "teoria/numeric/fraccions-amb-sentit.html",
  "operacionsRacionals": "teoria/numeric/operacions-racionals.html",
  "potencies": "teoria/numeric/potencies.html",
  "aproximacions": "teoria/numeric/aproximacions-errors.html",
  "proporcionalitat": "teoria/numeric/proporcionalitat-directa.html",
  "percentatges": "teoria/numeric/percentatges.html",
  "recomptes": "teoria/numeric/recomptes-sistematics.html"
};
const bank={};
for(const [id,[label,skills]] of Object.entries(t))bank[id]=Object.freeze({label,theoryPath:paths[id],skills:Object.freeze(skills),generate([name,anchor,make]){return {...make(),name,anchor};}});
window.MIQuickSenseQuestions=Object.freeze(bank);
})();
