/* Dotze famílies validades de Divisibilitat; tres casos per família. */
(function(root){
  'use strict';
  const key='mi.1eso.numeric.divis.domini.v1';
  const D=root.MIDivisibilitat;
  const rnd=(a,b)=>a+Math.floor(Math.random()*(b-a+1));
  function mix(a){const out=a.slice();for(let i=out.length-1;i>0;i--){const j=rnd(0,i);[out[i],out[j]]=[out[j],out[i]];}return out;}
  const range=(a,b)=>Array.from({length:b-a+1},(_,i)=>a+i);
  const sumDigits=n=>[...String(n)].reduce((a,d)=>a+Number(d),0);
  const encode=x=>Array.isArray(x)?x.join('; '):String(x);
  const task=(family,level,rows)=>({id:family,family,level,cases:rows.map(([id,make])=>({id,make}))});
  function ex(q,result,w,h,s,anchor,type,facts,{answer={kind:'integer',value:result},hint}={}){
    const c=encode(result),valid=x=>D.matches(answer,x);
    const reserve=typeof result==='number'?[result+1,Math.max(0,result-1),result+2,result+3]:[];
    const wrong=[...new Set([...w,...reserve].map(encode))].filter(x=>!valid(x));
    if(wrong.length<2)throw new Error('Falten distractors de Divisibilitat');
    return {topicId:'divis',type,question:q,correct:c,options:mix([c,...wrong.slice(0,3)]),guide:[h],solution:Array.isArray(s)?s:[s],
      theoryAnchor:anchor,divisTheory:anchor,divisAnswer:answer,masteryOpenCheck:valid,
      coverageHint:hint||(Array.isArray(result)?'Escriu la llista amb punt i coma entre valors.':'Escriu només la resposta demanada.'),facts};
  }
  const pick=d=>d[rnd(0,d.length-1)];
  const yesno=x=>x?'Sí':'No';
  const choice=(q,r,w,h,s,anchor,type,facts,aliases=[])=>ex(q,r,w,h,s,anchor,type,facts,{answer:{kind:'class',value:r,aliases}});
  const asSet=(q,values,w,h,s,anchor,type,facts)=>ex(q,values,w,h,s,anchor,type,facts,{answer:{kind:'list',values}});
  const pair=(q,n,d,h,anchor='repartiment-exacte')=>{
    const yes=d.map(x=>n%x===0),r=yes.map(yesno),all=[['Sí','Sí'],['Sí','No'],['No','Sí'],['No','No']];
    return ex(q,r,all.filter(x=>encode(x)!==encode(r)),h,d.map((x,i)=>n+' ÷ '+x+': residu '+(n%x)+'. '+r[i]+'.'),anchor,7,
      {oracle:'pair',n,d},{answer:{kind:'pair',values:yes},hint:'Escriu Sí o No per a cada cas, separats per «;».'});
  };
  function factors(q,n,terms,wrong,primeOnly,tip,anchor,type){
    return ex(q,terms.join(' × '),wrong,tip,terms.join(' × ')+' = '+n+'. '+(primeOnly?'Tots els factors són primers.':'Tots dos factors són més grans que 1.'),
      anchor,type,{oracle:primeOnly?'factor':'product',n},{answer:{kind:primeOnly?'factor':'product',n},hint:'Separa els factors amb ×, ·, * o x.'});
  }
  function model(kind,draws,facts,openPrefix=''){
    const a=draws.slice();
    const q=D.generate(kind,(lo,hi)=>{const x=a.shift();if(!Number.isInteger(x)||x<lo||x>hi)throw new Error('Paràmetres no vàlids de '+kind);return x;},
      (correct,wrong)=>mix([correct,...wrong]));
    if(openPrefix){q.question=openPrefix+q.question;q.divisOpenQuestion=openPrefix+q.divisOpenQuestion;}
    return {...q,topicId:'divis',theoryAnchor:q.divisTheory,masteryOpenCheck:x=>D.matches(q.divisAnswer,x),facts};
  }
  const claim=(m,d,prefix='')=>model('F08',[m,range(2,12).filter(n=>n!==m).indexOf(d)],{oracle:'claim',m,d},prefix);
  const findMinimum=(q,a,z,predicate,why,modelFacts)=>{
    const valid=range(a,z).filter(predicate),answer=valid[0];
    if(answer===undefined)throw new Error('No hi ha cap exemple vàlid');
    return ex(q,answer,[...valid.slice(1),Math.max(a,answer-1),answer+1,answer+2],why,
      'Els candidats que compleixen totes les condicions són '+valid.join(', ')+'. El primer és '+answer+'.',
      'divisibilitat-condicions',1001,{oracle:'minimum',a,z,...modelFacts});
  };
  const tasks=[
    task('comprovar-divisibilitat-i-relacio-de-multiples',1,[
      ['reconeixer-un-divisor-del-nombre',()=>{
        const d=rnd(4,8),n=d*13;
        return ex('Quin dels nombres proposats és divisor exacte de <b>'+n+'</b>?',d,[n-1,n-2,n-3],
          'Comprova si el quocient és enter.',n+' ÷ '+d+' = 13 sense residu.','comprovar-divisor',1,{oracle:'divisor',n});
      }],
      ['aplicar-un-criteri-a-quatre-candidats',()=>{
        const m=rnd(6,12),n=m*9;
        return ex('Quin és múltiple de 9?',n,[n-1,n+1,n+2],'Suma les xifres o comprova la divisió per 9.','El nombre '+n+' és 9 × '+m+'.',
          'criteris',2,{oracle:'multiple',d:9});
      }],
      ['comprovar-dues-mides-de-grup',()=>{
        const n=20+rnd(2,8)*10+4;return pair('Amb '+n+' fitxes, podem fer grups exactes de 2? I de 5? Respon en aquest ordre.',n,[2,5],
          'Comprova els dos residus per separat.');
      }]
    ]),
    task('classificar-primer-compost',1,[
      ['reconeixer-primer-amb-dos-divisors',()=>{
        const n=pick([17,19,23,29,31]);return choice('Com es classifica el nombre '+n+'?','Primer',['Compost','Ni primer ni compost','Primer i compost'],
          'Comprova si té algun divisor positiu a part de l’1 i ell mateix.',n+' només té dos divisors positius.','primers',3,{oracle:'class',n},['nombre primer','es primer']);
      }],
      ['reconeixer-compost-amb-divisor-visible',()=>{
        const n=pick([21,27,33,39]);return choice('Com es classifica el nombre '+n+'?','Compost',['Primer','Ni primer ni compost','Primer i compost'],
          'Busca un divisor diferent de l’1 i del nombre.',n+' té 3 com a divisor a part de l’1 i de '+n+'.','primers',3,{oracle:'class',n},['nombre compost','es compost']);
      }],
      ['classificar-lu-segons-la-definicio',()=>choice('Com es classifica el nombre 1?','Ni primer ni compost',['Primer','Compost','Primer i compost'],
        'Un primer té exactament dos divisors positius.','L’1 només té un divisor positiu: ell mateix.','primers',3,{oracle:'class',n:1},['ni es primer ni es compost'])]
    ]),
    task('factoritzar-en-factors-primers',2,[
      ['factoritzar-potencia-dun-sol-primer',()=>{
        const n=pick([16,32,64]);return factors('Descompon '+n+' en factors primers.',n,['2^'+Math.log2(n)],
          ['4 × '+n/4,'2 × '+n/2,'2^'+(Math.log2(n)-1)],true,'Divideix repetidament per 2 fins arribar a 1.','factoritzacio',4);
      }],
      ['factoritzar-amb-dos-primers',()=>{
        const p=pick([3,5,7]),n=4*p;return factors('Descompon '+n+' en factors primers.',n,['2^2',String(p)],
          ['4 × '+p,'2 × '+p,'2^3 × '+p],true,'No et quedis amb el factor 4: encara es pot descompondre.','factoritzacio',4);
      }],
      ['factoritzar-amb-tres-primers',()=>{
        const p=pick([5,7,11]),n=18*p;return factors('Descompon '+n+' en factors primers.',n,['2','3^2',String(p)],
          ['6 × 3 × '+p,'2 × 3 × '+p,'2^2 × 3 × '+p],true,'Comprova que tots els factors siguin primers i que el producte recuperi el nombre.','factoritzacio',4);
      }]
    ]),
    task('auditar-una-factoritzacio',2,[
      ['producte-correcte-factor-compost',()=>{
        const p=pick([5,7,11]),n=6*p;
        return choice('Algú escriu '+n+' = 6 × '+p+' com a factorització en primers. Què falla?','El producte és correcte però 6 no és primer',
          ['El producte és incorrecte i 6 és primer','El producte és incorrecte però els factors són primers','Tot és correcte'],
          'Comprova per separat el producte i si cada factor és primer.',6+' × '+p+' dona '+n+', però 6 = 2 × 3.','factoritzacio','factor-error',
          {oracle:'audit',n,parts:[6,p],tag:'composite'},['el 6 no es primer','6 no es primer']);
      }],
      ['primers-correctes-producte-equivocat',()=>{
        const p=pick([5,7,11]),n=12*p;
        return choice('Algú proposa 2 × 3 × '+p+' com a descomposició en primers de '+n+'. Què falla?','Els factors són primers però el producte és incorrecte',
          ['El producte és correcte però 2 no és primer','Tot és correcte','Ni el producte ni cap factor són correctes'],
          'Multiplica els factors abans de validar la descomposició.','El producte és '+6*p+'; falta un factor 2 per tenir '+n+'.','factoritzacio','factor-error',
          {oracle:'audit',n,parts:[2,3,p],tag:'wrongProduct'},['el producte es incorrecte']);
      }],
      ['triar-factoritzacio-amb-dos-controls',()=>{
        const p=pick([5,7,11]),n=12*p;
        return factors('Quina és una factorització correcta en primers de '+n+'?',n,['2^2','3',String(p)],
          ['4 × 3 × '+p,'2 × 3 × '+p,'2^2 × 3^2 × '+p],true,'La descomposició ha de superar tant la comprovació del producte com la de primalitat.','factoritzacio','factor-error');
      }]
    ]),
    task('construir-i-usar-llistes-de-divisors',2,[
      ['llistar-divisors-dun-quadrat',()=>{
        const n=pick([36,49,64]),values=D.divisors(n),r=Math.sqrt(n);
        return asSet('Escriu tots els divisors positius de '+n+'.',values,[values.filter(x=>x!==r),values.slice(0,-1),[...values,n+1]],
          'Busca parelles de factors; l’arrel del quadrat es compta una sola vegada.','La llista completa és '+values.join(', ')+'.','llistar-divisors','G',{oracle:'divisors',n,filter:'all'});
      }],
      ['filtrar-divisors-parells',()=>{
        const n=pick([24,36,48]),values=D.divisors(n).filter(x=>x%2===0&&x>2);
        return asSet('Escriu els divisors parells de '+n+' més grans que 2.',values,[D.divisors(n),[2,...values],values.slice(0,-1)],
          'Troba els divisors i queda’t només amb els que són parells i superen 2.','Compleixen les dues condicions: '+values.join(', ')+'.','llistar-divisors','G',{oracle:'divisors',n,filter:'even'});
      }],
      ['usar-la-llista-per-comptar-divisors-propis',()=>{
        const n=pick([20,28,40]),all=D.divisors(n);
        return ex('Quants divisors positius té '+n+', <b>sense comptar</b> ni l’1 ni el mateix '+n+'?',all.length-2,[all.length,all.length-1,all.length+1],
          'Fes la llista completa i treu els dos divisors exclosos.','La llista total és '+all.join(', ')+'. En traiem 1 i '+n+'.','llistar-divisors','G',{oracle:'divisorCount',n});
      }]
    ]),
    task('trobar-increment-al-multiple-seguent',2,[
      ['calcular-el-complement-del-residu',()=>{
        const d=rnd(4,8),r=rnd(1,d-1),n=d*rnd(12,21)+r;
        return ex('Quin és el mínim enter no negatiu que cal sumar a '+n+' perquè sigui divisible per '+d+'?',d-r,[r,d,d+1],
          'Troba el residu i completa fins al divisor.',n+' té residu '+r+'; falten '+(d-r)+' per arribar al múltiple següent.','seguent-multiple','H',{oracle:'increment',n,d,strict:false});
      }],
      ['respectar-que-el-nombre-ja-es-multiple',()=>{
        const d=rnd(4,9),n=d*rnd(12,20);
        return ex('Quin és el mínim enter no negatiu que cal sumar a '+n+' perquè sigui múltiple de '+d+'?',0,[d,1,d+1],
          'Comprova si ja compleix la condició abans d’afegir res.',n+' ja és múltiple de '+d+', per tant cal sumar 0.','seguent-multiple','H',{oracle:'increment',n,d,strict:false});
      }],
      ['fer-un-salt-positiu-si-ja-hi-som',()=>{
        const d=rnd(5,9),n=d*rnd(12,20);
        return ex('Si '+n+' és un múltiple de '+d+', quant cal sumar per arribar al múltiple <b>estrictament posterior més proper</b>?',d,[0,1,2*d],
          'El mateix nombre no compta com a posterior.','La separació entre múltiples consecutius és '+d+'.','seguent-multiple','H',{oracle:'increment',n,d,strict:true});
      }]
    ]),
    task('completar-xifres-amb-un-criteri',2,[
      ['ultima-xifra-per-a-divisibilitat-per-cinc',()=>{
        const a=rnd(24,87);return asSet('Escriu totes les xifres que poden completar '+a+'□ perquè sigui divisible per 5.',[0,5],[[0],[5],[2,5]],
          'Per dividir per 5, l’última xifra ha de ser 0 o 5.','Les xifres admissibles són 0 i 5.','xifra-desconeguda','I',{oracle:'digit',a,b:0,pos:'end',d:5});
      }],
      ['xifra-central-per-criteri-del-tres',()=>{
        const a=rnd(2,7),c=rnd(1,9),valid=range(0,9).filter(x=>(100*a+10*x+c)%3===0),no=range(0,9).find(x=>!valid.includes(x));
        return asSet('Quines xifres poden anar a '+a+'□'+c+' perquè el nombre sigui divisible per 3?',valid,[valid.slice(1),[...valid,no],[no]],
          'La suma de les tres xifres ha de ser un múltiple de 3.','La suma és '+(a+c)+' més la xifra desconeguda; les opcions vàlides són '+valid.join(', ')+'.','xifra-desconeguda','I',
          {oracle:'digit',a,b:c,pos:'mid',d:3});
      }],
      ['usar-les-dues-ultimes-xifres-per-a-quatre',()=>{
        const a=rnd(2,8),c=pick([2,4,6,8]),valid=range(0,9).filter(x=>(100*a+10*x+c)%4===0),no=range(0,9).find(x=>!valid.includes(x));
        return asSet('Quines xifres poden anar a '+a+'□'+c+' perquè el nombre sigui divisible per 4?',valid,[valid.slice(1),[...valid,no],[no]],
          'Només cal que les dues últimes xifres formin un múltiple de 4.','Provant la desena amb el '+c+' final, compleixen '+valid.join(', ')+'.','xifra-desconeguda','I',
          {oracle:'digit',a,b:c,pos:'mid',d:4});
      }]
    ]),
    task('divisibilitat-simultania-en-un-interval',2,[
      ['trobar-un-multiple-comu-unic',()=>{
        const n=15*rnd(3,8),a=n-4,z=n+4;
        return ex('Quin enter entre '+a+' i '+z+' és divisible per 3 i per 5?',n,[n-3,n-1,n+2],
          'Busca un múltiple alhora de 3 i de 5.','Només '+n+' compleix els dos criteris en aquest interval.','doble-divisibilitat','F02',{oracle:'interval',a,z,bases:[3,5],want:'one'});
      }],
      ['llistar-tots-els-multiples-comuns',()=>{
        const a=12*rnd(2,5)+1,z=a+30,valid=range(a,z).filter(n=>n%4===0&&n%6===0);
        return asSet('Escriu tots els nombres entre '+a+' i '+z+' inclosos que són divisibles per 4 i per 6.',valid,[valid.slice(1),[...valid,z],[z]],
          'Cal passar tots dos filtres, no n’hi ha prou amb un.','Els múltiples de 12 inclosos són '+valid.join(', ')+'.','doble-divisibilitat','F02',
          {oracle:'interval',a,z,bases:[4,6],want:'list'});
      }],
      ['comptar-els-candidats-amb-ambdos-criteris',()=>{
        const a=18*rnd(2,5),z=a+42,valid=range(a,z).filter(n=>n%2===0&&n%9===0);
        return ex('Quants nombres entre '+a+' i '+z+' inclosos són divisibles per 2 i per 9?',valid.length,[valid.length-1,valid.length+1,valid.length+2],
          'Enumera primer els nombres que compleixen tots dos criteris i després compta’ls.','Els nombres són '+valid.join(', ')+'. N’hi ha '+valid.length+'.','doble-divisibilitat','F02',
          {oracle:'interval',a,z,bases:[2,9],want:'count'});
      }]
    ]),
    task('demostrar-compost-amb-un-producte',2,[
      ['demostrar-un-compost-parell',()=>{
        const p=pick([11,13,17]),n=2*p;return factors('Demostra que '+n+' és compost escrivint un producte de dos naturals més grans que 1.',n,
          ['2',String(p)],['1 × '+n,'2 × '+(p+1),'3 × '+p],false,'Si el nombre és parell i més gran que 2, prova el factor 2.','demostrar-compost','F05');
      }],
      ['demostrar-un-compost-senar',()=>{
        const p=pick([5,7,11]),n=3*p;return factors('Demostra que '+n+' és compost escrivint un producte de dos naturals més grans que 1.',n,
          ['3',String(p)],['1 × '+n,'3 × '+(p+1),'4 × '+p],false,'Ser senar no vol dir ser primer; busca un divisor possible amb els criteris.','demostrar-compost','F05');
      }],
      ['fer-servir-un-quadrat-com-a-prova',()=>{
        const p=pick([6,7,8,9]),n=p*p;return factors('Demostra que el quadrat '+n+' és compost amb un producte de dos naturals més grans que 1.',n,
          [String(p),String(p)],['1 × '+n,p+' × '+(p-1),p+' × '+(p+1)],false,'Si és un quadrat, pots usar dues vegades el seu costat.','demostrar-compost','F05');
      }]
    ]),
    task('minim-amb-condicions-de-divisibilitat',3,[
      ['minim-amb-dos-divisors-i-no-divisor',()=>{
        const a=rnd(21,29),z=a+80,bases=[3,5],avoid=2;
        return findMinimum('Entre '+a+' i '+z+', quin és el menor nombre divisible per 3 i per 5 però <b>no</b> divisible per 2?',a,z,
          n=>bases.every(d=>n%d===0)&&n%avoid!==0,'Busca múltiples comuns i elimina els parells.',{bases,avoid});
      }],
      ['minim-amb-xifra-prohibida',()=>{
        const a=rnd(100,109),z=a+65,bases=[4,3],omit='2';
        return findMinimum('Quin és el menor nombre entre '+a+' i '+z+' divisible per 4 i per 3 que no conté la xifra 2?',a,z,
          n=>bases.every(d=>n%d===0)&&!String(n).includes(omit),'Reuneix les dues divisibilitats i comprova les xifres dels candidats.',{bases,omit});
      }],
      ['minim-amb-dues-condicions-i-xifra-final',()=>{
        const a=rnd(31,40),z=a+100,bases=[3,5],last=5;
        return findMinimum('Quin és el menor nombre entre '+a+' i '+z+' que acaba en 5 i és divisible alhora per 3 i per 5?',a,z,
          n=>n%10===last&&bases.every(d=>n%d===0),'Filtra primer pels nombres acabats en 5 i comprova el criteri del 3.',{bases,last});
      }]
    ]),
    task('diagnosticar-criteri-i-conclusio',3,[
      ['conclusio-certa-criteri-del-tres-mal-aplicat',()=>{
        const n=pick([123,153,183]);return model('F03',[0,n,0],{oracle:'criterion',n,d:3,claimed:true});
      }],
      ['conclusio-falsa-criteri-del-nou-mal-aplicat',()=>{
        const n=pick([239,249,259]);return model('F03',[1,n,0],{oracle:'criterion',n,d:9,claimed:true});
      }],
      ['fals-negatiu-al-confondre-criteris',()=>{
        const n=pick([125,135,155]);return model('F03',[2,n],{oracle:'criterion',n,d:5,claimed:false});
      }]
    ]),
    task('demostrar-o-refutar-afirmacions-sobre-multiples',3,[
      ['justificar-inclusio-de-multiples',()=>claim(12,3)],
      ['trobar-contraexemple-a-un-canvi-de-divisor',()=>claim(6,4)],
      ['refutar-inferencia-a-partir-dun-exemple',()=>claim(10,4,
        'Saps que 20 és múltiple de 10 i també de 4. Aquest sol exemple no resol què passa amb la resta.<br>')]
    ])
  ];
  root.MINumericMasteryDivis=Object.freeze({key,tasks,
    create:()=>root.MIPracticeMastery.create(tasks,{key}),
    restart:()=>{root.MIPracticeMastery.clear(key);return root.MIPracticeMastery.create(tasks,{key});}
  });
})(window);
