/* Problemes amb frequencias de 2n: nuclis didàctics provisionals, amb la classificació revisada. */
(function(root){
  'use strict';
  const key='mi.2eso.estocastic.frequencias.domini.v1',r=(a,b)=>a+Math.floor(Math.random()*(b-a+1));
  const dec=x=>String(Number(x.toFixed(8))).replace('.',',');
  const norm=x=>String(x).trim().toLowerCase().replace(/−/g,'-').replace(/([a-z])\^?2/g,'$1²').replace(/([a-z])\^?3/g,'$1³');
  function mix(a){const out=a.slice();for(let i=out.length-1;i>0;i--){const j=r(0,i);[out[i],out[j]]=[out[j],out[i]];}return out;}
  const task=(id,level,rows)=>({id,family:id,level,cases:rows.map(([caseId,make])=>({id:caseId,make:()=>({...make(),familyId:id,diff:level})}))});
  function ex(type,q,c,wrong,guide,solution,check,facts,openHint,anchor){
    c=String(c);
    const choices=[...new Set(wrong.map(String))].filter(v=>!check(v));
    if(choices.length<3||!check(c))throw Error('Cas no vàlid: '+q);
    return {topicId:'frequencias',course:'2n',type,question:q,correct:c,options:mix([c,...choices.slice(0,3)]),
      guide:[guide],solution:Array.isArray(solution)?solution:[solution],allowOpen:true,coverageOpenCheck:check,facts,openHint,familyAnchor:anchor};
  }
  function num(t,q,v,u,h,s,f,a){
    v=Number(v.toFixed(8));
    const show=x=>dec(x)+(u?' '+u:'');
    const check=x=>{
      const m=norm(x).replace(/^x\s*=\s*/,'').match(/^(-?\d+(?:[,.]\d+)?)\s*([a-z²³%°€/]*)$/);
      return !!m&&Number(m[1].replace(',','.'))===v&&m[2]===u.toLowerCase();
    };
    const wrong=[v+1,v+2,v-1,-v,v+3];
    return ex(t,q,show(v),wrong.map(show),h,s+' Resultat: '+show(v)+'.',check,f,
      u?'Escriu el valor i la unitat '+u+'.':'Escriu només el valor numèric.',a);
  }
  function choice(t,q,opts,i,h,s,f,a){
    const l=['A','B','C','D'];return ex(t,q+'<br>'+opts.map((v,j)=>'<b>'+l[j]+'.</b> '+v).join('<br>')+'<br>Escriu o tria la lletra.',
      l[i],l,h,s,x=>norm(x)===l[i].toLowerCase(),f,'Indica només la lletra.',a);
  }
  const tasks=[];
  const table=(head,rows)=>'<table style="margin:10px auto;max-width:100%;font-size:.91em;text-align:center;border-collapse:collapse"><thead><tr>'+
    head.map(h=>'<th scope="col" style="padding:3px 6px;border:1px solid currentColor">'+h+'</th>').join('')+
    '</tr></thead><tbody>'+rows.map(row=>'<tr>'+row.map(c=>'<td style="padding:3px 6px;border:1px solid currentColor">'+c+'</td>').join('')+'</tr>').join('')+'</tbody></table>';
  function group(id,level,anchor,rows){
    tasks.push(task(id,level,rows.map(([id,t,make,variant])=>[id,()=>{
      const a=r(3,7),b=r(4,8),c=r(2,4),total=20;
      const [q,v,u,g]=make(a,b,c,total);
      return {...num(t,q,v,u,g,g,{id,a,b,c,total},anchor),...(variant?{variantId:variant}:{})};
    }])));
  }
  function options(id,level,anchor,rows){
    tasks.push(task(id,level,rows.map(([id,t,q,opts,i,g])=>[id,()=>choice(t,q,opts,i,g,g,{id},anchor)])));
  }
  group('relacionar-frequencia-i-total',1,'relativa',[
    ['recompte-i-decimal',3,(a,b,c,total)=>['Una resposta surt '+a+' vegades en '+total+' observacions. Quina és la freqüència relativa en decimal?',a/total,'','Divideix el recompte pel nombre total d’observacions.']],
    ['recuperar-recompte-de-percentatge',4,(a,b,c,total)=>['Una categoria representa el '+5*a+'% de '+total+' respostes. Quina és la freqüència absoluta?',a,'','Passa el percentatge a decimal i multiplica pel total.']],
    ['recuperar-total-des-de-fraccio',4,(a,b,c,total)=>['Una categoria té freqüència absoluta '+a+' i relativa '+dec(a/total)+'. Quantes observacions té la mostra?',total,'','Divideix el recompte parcial per la seva fracció del total.']]
  ]);
  group('omplir-frequencia-absent',1,'absoluta',[
    ['absent-amb-total',2,(a,b,c,total)=>['Completa la freqüència absoluta que falta.'+table(['Valor','Freqüència'],[[0,a],[1,'?'],[2,b],['Total',total]]),total-a-b,'','Resta del total les dues freqüències que coneixes.']],
    ['absent-des-de-percentatges',8,(a,b,c,total)=>['Quin percentatge ha d’anar a la fila marcada amb interrogant?'+table(['Valor','Freqüència %'],[[0,5*a],[1,'?'],[2,5*b]]),100-5*(a+b),'%','Les tres categories cobreixen tota la mostra: han de sumar 100%.']],
    ['absent-amb-acumulades',5,(a,b,c,total)=>['Quina és la freqüència absoluta del valor 2?'+table(['Valor','Freq. acumulada'],[[0,a],[1,a+b],[2,total]]),total-a-b,'','Resta l’acumulada anterior de l’acumulada fins al valor 2.']]
  ]);
  group('interpretar-subconjunt',1,'llenguatge',[
    ['com-a-maxim',7,(a,b,c,total)=>['Quantes observacions tenen com a màxim un 1?'+table(['Valor','Freqüència'],[[0,a],[1,b],[2,c]]),a+b,'','«Com a màxim 1» inclou 0 i 1.']],
    ['mes-gran-que',7,(a,b,c,total)=>['Quantes observacions són de valors estrictament superiors a 1?'+table(['Valor','Freqüència'],[[0,a],[1,b],[2,c],[3,b+2]]),c+b+2,'','No comptis el valor 1. Suma les freqüències dels valors 2 i 3.']],
    ['diferencia-entre-dos-valors',10,(a,b,c,total)=>['Quantes observacions més hi ha de valor 2 que de valor 0?'+table(['Valor','Freqüència'],[[0,a],[1,c],[2,a+b]]),b,'','Resta la freqüència del valor 0 de la del valor 2.']]
  ]);
  options('reconstruir-i-comprovar-globalment',1,'exemples',[
    ['reconstruir-la-llista',11,'En una taula, n(0) = 2, n(1) = 1 i n(2) = 2. Quina és la llista ordenada de dades?',['0, 0, 1, 2, 2','0, 1, 1, 2, 2','0, 0, 0, 1, 2','0, 1, 2'],0,'Cada valor s’ha de repetir exactament tantes vegades com indica la seva freqüència.'],
    ['zero-recompte',11,'La taula indica n(1) = 3, n(2) = 0 i n(3) = 2. Quina llista és correcta?',['1, 1, 2, 3, 3','1, 1, 1, 3, 3','1, 2, 3','1, 1, 1, 2, 3'],1,'El 2 té freqüència zero i no ha d’aparèixer.'],
    ['sumar-percentatges',12,'Una taula de tres categories exhaustives mostra 25%, 30% i 30% exactes. Quina comprovació detecta un problema?',['Els percentatges no poden ser iguals','Tots haurien de superar el 30%','La suma és 85%, no 100%','La suma és 100%'],2,'Els percentatges de categories que cobreixen tota la mostra han de sumar 100%.']
  ]);
  group('percentatges-des-dacumulades',2,'acumulada',[
    ['percentatge-duna-fila',6,(a,b,c,total)=>['Quin percentatge d’observacions té exactament valor 1?'+table(['Valor','Freq. acumulada'],[[0,a],[1,a+b],[2,total]]),5*b,'%','Resta les dues acumulades consecutives per obtenir el recompte i divideix pel total.']],
    ['percentatge-per-sobre',6,(a,b,c,total)=>['Quin percentatge té valor estrictament superior a 1?'+table(['Valor','Freq. acumulada'],[[0,a],[1,a+b],[2,total]]),5*(total-a-b),'%','Fes el complement del recompte acumulat fins a 1 i converteix-lo en percentatge.']],
    ['percentatge-amb-dues-fronteres',6,(a,b,c,total)=>['Quin percentatge correspon als valors 1 o 2?'+table(['Valor','Freq. acumulada'],[[0,a],[1,a+b],[2,a+b+c],[3,total]]),5*(b+c),'%','Resta l’acumulada fins a 0 de la que arriba a 2; divideix la diferència pel total.']]
  ]);
  options('diagnosticar-coherencia-de-files',2,'errors',[
    ['coherencia-absoluta-relativa',9,'Hi ha 20 respostes. Per a una categoria la taula indica 4 respostes i 30%. Quina dada percentual hauria de mostrar?',['10%','20%','30%','40%'],1,'4/20 és 0,2: la freqüència relativa és del 20%.'],
    ['coherencia-absolutes-acumulades',9,'Les primeres dues freqüències absolutes són 3 i 5. L’acumulada que hi posa algú a la segona fila és 5. Quina hauria de ser?',['2','3','8','15'],2,'Una acumulada inclou la fila actual i totes les anteriors; 3 + 5.'],
    ['coherencia-final-acumulada',9,'Hi ha 20 dades. Una taula dona acumulades 4, 12 i 18; l’últim valor hauria d’incloure totes les dades. Quina afirmació és correcta?',['18 és correcte perquè s’ha acumulat','L’última acumulada ha de ser 12','L’acumulada només és el percentatge','L’última acumulada ha de ser 20'],3,'Quan s’han inclòs tots els valors, el recompte acumulat ha de ser el total.']
  ]);
  root.MIEstocasticMasteryFrequencias2ESO=Object.freeze({key,tasks,create:()=>root.MIPracticeMastery.create(tasks,{key}),
    restart:()=>{root.MIPracticeMastery.clear(key);return root.MIPracticeMastery.create(tasks,{key});}});
})(window);
