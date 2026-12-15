(()=>{
  'use strict';
  const int=(a,b)=>a+Math.floor(Math.random()*(b-a+1));
  const pick=a=>a[int(0,a.length-1)];
  const str=n=>String(n).replaceAll('-','−');
  const cmp=(a,b)=>a<b?'<':a>b?'>':'=';
  const gcd=(a,b)=>{while(b)[a,b]=[b,a%b];return a;};
  const lcm=(a,b)=>a*b/gcd(a,b);
  const dec=n=>String(n).replace('.',',');
  const cash=n=>n.toFixed(2).replace('.',',')+' €';
  function q(question,answer,wrong,why){
    const choices=[...new Set([answer,...wrong].map(str))].slice(0,4);
    if(choices.length<3)throw new Error('Opcions insuficients: '+question);
    for(let i=choices.length-1;i>0;i--){const j=int(0,i);[choices[i],choices[j]]=[choices[j],choices[i]];}
    return {question,correct:str(answer),choices,solution:[why]};
  }
  const rel=(a,b,why)=>q(`Quin signe hi falta? ${str(a)} □ ${str(b)}`,cmp(a,b),['<','=','>'],why);
  const pcts=[10,20,25,40,50,75];
  const topics={
    naturals:['Nombres naturals',[
      ['Comparar nombres naturals','comparar',()=>{
        const a=int(100,999),b=a+int(-9,9);
        return rel(a,b,a===b?'Els dos nombres són iguals.':`D’esquerra a dreta, la primera xifra diferent determina el signe: ${a} ${cmp(a,b)} ${b}.`);
      }],
      ['Arrodonir a centenes','arrodonir',()=>{
        const h=int(12,89),v=int(11,98),n=h*100+v,r=(h+(v>=50?1:0))*100;
        return q(`Arrodoneix ${n} a la centena més propera.`,r,[r-100,r+100,n],`La xifra de les desenes és ${Math.floor(v/10)}: ${v>=50?'pugem a la centena següent':'ens quedem a la mateixa centena'}. Resultat: ${r}.`);
      }],
      ['Llegir una recta graduada','recta-graduada',()=>{
        const a=int(10,32)*10,s=pick([5,10,20,25]),k=int(2,4),b=a+5*s,r=a+k*s;
        return q(`Una recta va de ${a} a ${b} en 5 intervals iguals. Quin nombre hi ha a la marca situada ${k} intervals a la dreta de ${a}?`,r,[r-s,r+s,a+k],`Cada interval val (${b} − ${a}) ÷ 5 = ${s}. Per tant, ${a} + ${k} × ${s} = ${r}.`);
      }],
      ['Fer un repartiment equitatiu','repartiment-equitatiu',()=>{
        const a=int(4,12),b=int(5,16);
        return q(`Reparteixes ${a*b} fitxes igualment entre ${a} alumnes. Quantes fitxes toca a cadascú?`,b,[b-2,b+1,a*b-a],`${a*b} ÷ ${a} = ${b}. Cadascú en rep ${b} i no en sobra cap.`);
      }],
      ['Completar un patró numèric','patrons-numerics',()=>{
        const a=int(12,64),d=int(3,14),r=a+3*d;
        return q(`Continua el patró: ${a}, ${a+d}, ${a+2*d}, …`,r,[r-1,r+d,r+2],`Cada pas suma ${d}. Així, ${a+2*d} + ${d} = ${r}.`);
      }],
    ]],
    decimal_sys:['Sistema de numeració decimal',[
      ['Identificar el valor d’una xifra','sistema-decimal',()=>{
        const a=int(1,9),b=a%9+1,c=b%9+1,d=c%9+1,n=a*1000+b*100+c*10+d;
        const ds=[a,b,c,d],i=int(0,3),v=ds[i],r=v*10**(3-i);
        return q(`Quin valor té la xifra ${v} en el nombre ${n}?`,r,[v,v*10,v*100,v*1000],`El ${v} ocupa la posició de ${['les unitats de miler','les centenes','les desenes','les unitats'][i]}. El seu valor és ${r}.`);
      }],
      ['Descompondre un nombre','descompondre',()=>{
        const a=int(1,8),b=int(1,8),d=int(1,8),n=a*1000+b*100+d;
        return q(`Quina descomposició correspon a ${n}?`,`${a*1000} + ${b*100} + ${d}`,[`${a*1000} + ${b*10} + ${d}`,`${a*1000} + ${b*100} + ${d*10}`,`${a*100} + ${b*10} + ${d}`],`Hi ha ${a} milers, ${b} centenes, zero desenes i ${d} unitats.`);
      }],
      ['Reconstruir un nombre amb zeros','reconstruir-nombre',()=>{
        const a=int(1,8),b=int(1,8),d=int(1,8),r=a*1000+b*10+d;
        return q(`Quin nombre té ${a} milers, 0 centenes, ${b} desenes i ${d} unitats?`,r,[a*1000+b*100+d,a*1000+b*100+d*10,a*100+b*10+d],`${a} milers valen ${a*1000}; ${b} desenes valen ${b*10}. Hi sumem ${d} unitats: ${r}.`);
      }],
      ['Reagrupar ordres posicionals','equivalencia-ordres-posicionals',()=>{
        const a=int(2,9),k=pick([10,100]);
        return q(`Quantes ${k===10?'desenes':'unitats'} hi ha en ${a} centenes?`,a*k,[a,a*(k===10?100:10),a*k+10],`Una centena són ${k} ${k===10?'desenes':'unitats'}: ${a} × ${k} = ${a*k}.`);
      }],
      ['Detectar un error de posició','auditar-error-de-posicio',()=>{
        const a=int(1,8),b=int(1,8),n=a*1000+b*100;
        return q(`Algú escriu que ${a} milers i ${b} centenes són ${a*1000+b*10}. Quin és el nombre correcte?`,n,[a*1000+b*10,a*1000+b,(a+1)*1000+b*100],`S’han posat les centenes a les desenes. Han de valer ${b*100}, no ${b*10}: ${a*1000} + ${b*100} = ${n}.`);
      }],
    ]],
    ops:['Operacions bàsiques',[
      ['Sumar amb transport','sumar',()=>{
        const a=int(16,87)*10+7,b=int(11,76)*10+8,r=a+b;
        return q(`Calcula ${a} + ${b}.`,r,[r-10,r+10,r-100],`7 + 8 = 15: escrivim 5 unitats i portem 1 desena. El resultat complet és ${r}.`);
      }],
      ['Restar reagrupant','restar',()=>{
        const a=int(52,95)*10+2,b=int(11,45)*10+7,r=a-b;
        return q(`Calcula ${a} − ${b}.`,r,[r-10,r+10,a+b],`Reagrupem una desena: 12 − 7 = 5 unitats. Comprovació: ${r} + ${b} = ${a}.`);
      }],
      ['Multiplicar descomponent','multiplicar',()=>{
        const a=int(13,89),b=int(3,9),t=Math.floor(a/10)*10,u=a%10,r=a*b;
        return q(`Calcula ${a} × ${b}.`,r,[r-b,r+10,a+b],`Descompon ${a} en ${t} + ${u}: ${t} × ${b} + ${u} × ${b} = ${r}.`);
      }],
      ['Interpretar el residu d’una divisió','divisio-entera',()=>{
        const a=int(4,12),b=int(3,16),r=int(1,a-1),n=a*b+r;
        return q(`Amb ${n} llibres omples caixes de ${a} llibres. Quants llibres sobren després d’omplir totes les caixes completes?`,r,[0,r+1,a+1],`${n} = ${a} × ${b} + ${r}. En sobren ${r}, menys dels que calen per omplir una altra caixa.`);
      }],
      ['Calcular una compra i el canvi','cost-i-canvi',()=>{
        const a=int(3,8),b=int(2,6),n=(Math.floor(a*b/10)+1)*10,r=n-a*b;
        return q(`Compres ${a} entrades de ${b} € i pagues amb ${n} €. Quin canvi reps?`,r,[n-b,r-1,r+1],`Primer multiplica: ${a} × ${b} = ${a*b} €. Després resta: ${n} − ${a*b} = ${r} €.`);
      }],
    ]],
    potencies:['Potències i arrels',[
      ['Interpretar la base i l’exponent','base-exponent',()=>{
        const a=int(2,7),b=a===3?4:3;
        return q(`Quin producte representa ${a}<sup>${b}</sup>?`,Array(b).fill(a).join(' × '),[Array(b-1).fill(a).join(' × '),`${a} × ${b}`,Array(a).fill(b).join(' × ')],`La base ${a} es repeteix com a factor ${b} vegades.`);
      }],
      ['Calcular una potència','calcular',()=>{
        const a=int(3,8),b=pick([2,3]),r=a**b;
        return q(`Calcula ${a}<sup>${b}</sup>.`,r,[r-1,r+1,a*b],`${Array(b).fill(a).join(' × ')} = ${r}.`);
      }],
      ['Calcular una arrel exacta','arrels',()=>{
        const a=int(4,15),n=a*a;
        return q(`Quina és l’arrel quadrada de ${n}?`,a,[a-1,a+1,n],`${a} × ${a} = ${n}; per tant, √${n} = ${a}.`);
      }],
      ['Trobar un exponent desconegut','exponent-desconegut',()=>{
        const a=int(2,6),b=int(3,5);
        return q(`Quin exponent falta a ${a}<sup>□</sup> = ${a**b}?`,b,[b-1,b+1,b+2],`${Array(b).fill(a).join(' × ')} = ${a**b}. Hi ha ${b} factors iguals a ${a}.`);
      }],
      ['Situar una arrel no exacta','acotar-arrels',()=>{
        const a=int(4,12),n=a*a+int(1,2*a);
        return q(`Entre quins dos enters consecutius hi ha √${n}?`,`${a} i ${a+1}`,[`${a-1} i ${a}`,`${a+1} i ${a+2}`,`${a+2} i ${a+3}`],`${a}² = ${a*a} i ${a+1}² = ${(a+1)**2}. Com que ${a*a} < ${n} < ${(a+1)**2}, l’arrel és entre ${a} i ${a+1}.`);
      }],
    ]],
    jerarquia:['Jerarquia d’operacions',[
      ['Respectar la prioritat de la multiplicació','multiplicacions',()=>{
        const a=int(2,9),b=int(2,8),c=int(3,7),r=a+b*c;
        return q(`Calcula ${a} + ${b} × ${c}.`,r,[(a+b)*c,a+b+c,r+1],`Primer ${b} × ${c} = ${b*c}. Després ${a} + ${b*c} = ${r}.`);
      }],
      ['Resoldre primer els parèntesis','parentesis',()=>{
        const a=int(3,9),b=int(2,7),c=int(2,6),r=(a+b)*c;
        return q(`Calcula (${a} + ${b}) × ${c}.`,r,[a+b*c,a+b+c,r-1],`Primer el parèntesi: ${a} + ${b} = ${a+b}. Després ${a+b} × ${c} = ${r}.`);
      }],
      ['Operar d’esquerra a dreta','esquerra-dreta',()=>{
        const a=int(12,24),b=int(3,9),c=int(2,8),r=a-b+c;
        return q(`Calcula ${a} − ${b} + ${c}.`,r,[a-(b+c),a-b,r+1],`Suma i resta tenen la mateixa prioritat. D’esquerra a dreta: (${a} − ${b}) + ${c} = ${r}.`);
      }],
      ['Col·locar una potència en l’ordre correcte','potencies',()=>{
        const a=int(2,6),b=int(2,8),r=a*a+b;
        return q(`Calcula ${a}<sup>2</sup> + ${b}.`,r,[(a+b)**2,2*a+b,r+1],`Primer la potència: ${a} × ${a} = ${a*a}. Després suma-hi ${b}: ${r}.`);
      }],
      ['Calcular una expressió combinada','combinades',()=>{
        const a=int(3,9),b=int(3,8),c=int(2,7),d=int(2,5),r=a*b-c*d;
        return q(`Calcula ${a} × ${b} − ${c} × ${d}.`,r,[(a*b-c)*d,a*(b-c)*d,r+1],`Fes els dos productes: ${a*b} i ${c*d}. Després ${a*b} − ${c*d} = ${str(r)}.`);
      }],
    ]],
  };

  const pct=()=>pick([10,20,25,40,50,75]);
  Object.assign(topics,{
    divis:['Divisibilitat',[
      ['Aplicar el criteri del 3','criteris',()=>{
        const a=int(2,8),b=int(2,7),c=(3-(a+b)%3)%3+3,n=100*a+10*b+c;
        return q('Quin d’aquests nombres és divisible per 3?',n,[n-2,n-1,n+1],`${a} + ${b} + ${c} = ${a+b+c}, que és un múltiple de 3.`);
      }],
      ['Reconèixer un divisor','comprovar-divisor',()=>{
        const a=pick([3,5,7]),b=pick([11,13,17,19]),n=a*b;
        return q(`Quin d’aquests nombres és divisor de ${n}?`,a,[2,4,8],`${n} ÷ ${a} = ${b}, sense residu. Els altres són parells i no poden dividir un nombre senar.`);
      }],
      ['Trobar el múltiple següent','seguent-multiple',()=>{
        const a=int(3,12),b=int(3,9),n=a*b+int(1,a-1),r=a*(b+1);
        return q(`Quin és el primer múltiple de ${a} més gran que ${n}?`,r,[a*b,r+a,r+1],`${a} × ${b} = ${a*b} queda per sota de ${n}; ${a} × ${b+1} = ${r} és el múltiple següent.`);
      }],
      ['Reconèixer un nombre primer','primers',()=>{
        const a=pick([17,19,23,29,31,37,41,43,47]),b=pick([3,5,7]),n=b*pick([3,5,7]);
        return q('Quin d’aquests nombres és primer?',a,[n,2*a,2*b],`${a} només té dos divisors: 1 i ${a}. En canvi, ${n} és compost perquè és divisible per ${b}, i els altres són parells i més grans que 2.`);
      }],
      ['Factoritzar en primers','factoritzacio',()=>{
        const a=pick([3,5,7]),b=pick([2,3]),n=2**b*a,left=Array(b).fill(2).join(' × ');
        return q(`Quina és la descomposició en factors primers de ${n}?`,`${left} × ${a}`,[`${2**b} × ${a}`,`${2} × ${a} × ${a}`,`${Array(b-1).fill(2).join(' × ')} × ${a}`],`Divideix per 2 ${b} vegades fins que queda ${a}, que és primer. ${2**b} × ${a} dona ${n}, però ${2**b} encara no és primer.`);
      }],
    ]],
    mcmmcd:['MCD i mcm',[
      ['Calcular el màxim comú divisor','mcd-factors',()=>{
        const d=int(3,12),[a,b]=pick([[2,3],[3,4],[4,5],[5,7]]),x=d*a,y=d*b;
        return q(`Quin és el MCD de ${x} i ${y}?`,d,[d-1,d+1,x],`${x} = ${d} × ${a} i ${y} = ${d} × ${b}. Com que ${a} i ${b} no comparteixen cap divisor més gran que 1, el MCD és ${d}.`);
      }],
      ['Calcular el mínim comú múltiple','mcm-factors',()=>{
        const d=int(2,9),[a,b]=pick([[2,3],[3,4],[4,5],[5,7]]),x=d*a,y=d*b,r=lcm(x,y);
        return q(`Quin és el mcm de ${x} i ${y}?`,r,[x+y,x*y,y],`El MCD és ${gcd(x,y)}. El mcm val (${x} × ${y}) ÷ ${gcd(x,y)} = ${r}.`);
      }],
      ['Escollir entre MCD i mcm','triar-mcd-mcm',()=>{
        const a=int(3,9),b=a+4,g=3*int(2,6);
        if(int(0,1))return q(`Dos llums s’encenen ara alhora. Un ho fa cada ${a} minuts i l’altre cada ${b}. Què cal calcular per saber quan tornaran a coincidir?`,'mcm',['MCD','Resta'],'Busquem el primer temps positiu que és múltiple dels dos períodes: el mcm.');
        return q(`Vols fer el màxim de lots idèntics amb ${2*g} pomes i ${3*g} peres sense sobrants. Què cal calcular per trobar el nombre de lots?`,'MCD',['mcm','Suma'],'El nombre de lots ha de dividir totes dues quantitats. Busquem el divisor comú més gran.');
      }],
      ['Calcular una coincidència','coincidencies',()=>{
        const k=int(2,5),a=2*k,b=3*k,r=lcm(a,b);
        return q(`Dos autobusos surten alhora. Un surt cada ${a} minuts i l’altre cada ${b}. D’aquí a quants minuts coincidiran per primer cop?`,r,[a+b,a*b,b],`${r} és el primer múltiple comú: ${a} × 3 = ${r} i ${b} × 2 = ${r}.`);
      }],
      ['Trobar la longitud màxima d’un tall','talls',()=>{
        const k=int(3,9),a=3*k,b=5*k;
        return q(`Tens cintes de ${a} cm i ${b} cm. Les talles en trossos iguals, tan llargs com sigui possible i sense sobrants. Quants centímetres fa cada tros?`,k,[k+1,a,b-a],`La longitud del tros ha de dividir ${a} i ${b}. La més gran és el MCD: ${k} cm.`);
      }],
    ]],
    enters:['Nombres enters',[
      ['Comparar enters negatius','recta',()=>{const a=-int(2,15);const b=a+pick([-3,-2,0,1]);return q(`Quin signe hi falta? ${str(a)} □ ${str(b)}`,cmp(a,b),['<','=','>'],a===b?'Tots dos ocupen el mateix punt de la recta.':`${str(Math.max(a,b))} queda més a la dreta i és el més gran.`);}],
      ['Calcular el valor absolut','valor-absolut',()=>{
        const a=int(2,24);return q(`Quin és el valor absolut de −${a}?`,a,[-a,0,a+1],`El valor absolut és la distància fins al 0. De −${a} a 0 hi ha ${a} unitats.`);
      }],
      ['Sumar enters de signe diferent','sumar',()=>{
        const a=int(6,24),b=int(2,16),r=-a+b;return q(`Calcula (−${a}) + ${b}.`,r,[-a-b,a+b,r+1],`Parteix de −${a} i avança ${b} posicions a la dreta: arribes a ${str(r)}.`);
      }],
      ['Restar un enter negatiu','restar',()=>{
        const a=int(2,18),b=int(2,14),r=-a+b;return q(`Calcula (−${a}) − (−${b}).`,r,[-a-b,a+b,r+1],`Restar −${b} és sumar ${b}. Per tant, −${a} + ${b} = ${str(r)}.`);
      }],
      ['Interpretar un canvi de temperatura','posicio-canvi',()=>{
        const a=int(2,14),b=int(3,10),r=a+b;return q(`La temperatura passa de −${a} °C a ${b} °C. Quants graus ha pujat?`,r,[Math.abs(a-b),a,b],`De −${a} °C a 0 °C puja ${a} graus, i de 0 °C a ${b} °C en puja ${b} més: ${r} graus.`);
      }],
    ]],
    proporcionalitat:['Proporcionalitat directa',[
      ['Reconèixer una relació proporcional','proporcionalitat',()=>{
        const direct=int(0,1),price=int(3,8),fee=int(2,5);
        const opts=['Tarifa A','Tarifa B','Totes dues'];
        const format=(i)=>opts[i]+' cobra '+price+' € per sessió'+(i===direct?' sense quota fixa.':' més '+fee+' € de quota fixa.');
        return q(format(0)+' '+format(1)+' En quin cas el preu és directament proporcional al nombre de sessions?',opts[direct],opts,`Amb la ${opts[direct].toLowerCase()}, el preu per sessió és constant i no hi ha cap import inicial. A l’altra, doblar les sessions no dobla el total: la quota fixa no canvia.`);
      }],
      ['Trobar la constant de proporcionalitat','constant',()=>{
        const a=int(3,8),b=int(4,12);return q(`Una màquina fa ${a*b} peces en ${a} minuts a ritme constant. Quantes peces fa per minut?`,b,[a*b,b+1,b-1],`Divideix les peces pels minuts: ${a*b} ÷ ${a} = ${b} peces per minut.`);
      }],
      ['Completar una taula proporcional','factor-i-taules',()=>{
        const a=int(2,6),b=int(3,9),m=pick([2,3,4]),n=a*b;
        return q(`En una taula proporcional, a ${a} li correspon ${n}. Quin valor correspon a ${a*m}?`,n*m,[n+m,n+m*a,n*m+1],`De ${a} a ${a*m} multipliquem per ${m}. Fem el mateix amb ${n}: ${n} × ${m} = ${n*m}.`);
      }],
      ['Trobar la quantitat a partir del preu','unitari-dos-sentits',()=>{
        const a=int(3,7),b=int(4,9),p=int(2,6),n=b*p;
        return q(`Si ${a} entrades costen ${a*p} €, quantes entrades iguals pots comprar amb ${n} €?`,b,[b+1,b-1,n],`Cada entrada costa ${a*p} ÷ ${a} = ${p} €. Amb ${n} €, en pots comprar ${n} ÷ ${p} = ${b}.`);
      }],
      ['Comparar preus per unitat','comparar-preus',()=>{
        const a=int(2,5),b=a+2,p=int(2,6),r=int(-1,1);
        const opts=['Paquet A','Costen igual','Paquet B'];
        return q(`El paquet A té ${a} peces i val ${a*p} €. El B té ${b} peces i val ${b*(p+r)} €. Quin surt més barat per peça?`,opts[1-r],opts,`Al paquet A cada peça val ${p} €; al B, ${p+r} €. ${r>0?'És més barat l’A.':r<0?'És més barat el B.':'El preu per peça és el mateix.'}`);
      }],
    ]],
    percentatges:['Percentatges',[
      ['Convertir un percentatge','conversions',()=>{
        const p=pick([5,12,20,25,40,65,75]);
        return q(`Expressa ${p} % com a nombre decimal.`,dec(p/100),[dec(p/10),dec(p),dec(p/1000)],`${p} % vol dir ${p} per cada 100: ${p} ÷ 100 = ${dec(p/100)}.`);
      }],
      ['Calcular un percentatge d’una quantitat','calcular-part',()=>{
        const p=pct(),n=int(2,10)*20,r=n*p/100;
        return q(`Quant és el ${p} % de ${n}?`,r,[n,n-r,r+1],`${n} × ${p} ÷ 100 = ${r}.`);
      }],
      ['Trobar el percentatge que representa una part','percentatge-part',()=>{
        const p=pct(),n=20*int(2,7),a=n*p/100;
        return q(`En un grup de ${n} persones, ${a} porten ulleres. Quin percentatge del grup porta ulleres?`,`${p} %`,[`${p+5} %`,`${100-p} %`,`${a} %`,`${p-5} %`],`Divideix la part pel total i multiplica per 100: ${a} ÷ ${n} × 100 = ${p} %.`);
      }],
      ['Calcular el preu després d’un descompte','complement-percentual',()=>{
        const p=pick([10,20,25,40]),n=int(3,10)*20,d=n*p/100;
        return q(`Unes sabates costen ${n} €. Amb un descompte del ${p} %, quin preu pagues?`,cash(n-d),[cash(d),cash(n+d),cash(n)],`El descompte és ${n} × ${p} ÷ 100 = ${d} €. Pagues ${n} − ${d} = ${n-d} €.`);
      }],
      ['Reconstruir el total','reconstruir-total',()=>{
        const p=pct(),n=int(2,10)*20,a=n*p/100;
        return q(`El ${p} % d’una quantitat és ${a}. Quina és la quantitat total?`,n,[a,a+1,n+10],`Si ${a} és el ${p} %, l’1 % és ${a} ÷ ${p}. Multiplica per 100 per recuperar el total: ${n}.`);
      }],
    ]],
  });
  const register={};
  for(const [id,[label,items]] of Object.entries(topics)){
    register[id]=Object.freeze({label,skills:Object.freeze(items),generate([name,anchor,make]){return {...make(),name,anchor};}});
  }
  window.MIQuickNumericQuestions=Object.freeze(register);

})();
