/* Deu famílies validades d’Operacions bàsiques. */
(function(root){
  'use strict';
  const key='mi.1eso.numeric.ops.domini.v1';
  const rnd=(a,b)=>a+Math.floor(Math.random()*(b-a+1));
  function mix(a){const out=a.slice();for(let i=out.length-1;i>0;i--){const j=rnd(0,i);[out[i],out[j]]=[out[j],out[i]];}return out;}
  const fmt=n=>String(n).replace(/\B(?=(\d{3})+(?!\d))/g,'.');
  const b=n=>'<b>'+fmt(n)+'</b>';
  const sum=d=>d.reduce((a,x)=>a+x,0);
  const number=input=>{
    const v=String(input).trim().replace(/\s*(?:euros?|€)$/i,'');
    if(!/^\d+$/.test(v)&&!/^\d{1,3}(?:[.\s]\d{3})+$/.test(v))return NaN;
    return Number(v.replace(/[.\s]/g,''));
  };
  const display=x=>Array.isArray(x)?x.map(display).join('; '):typeof x==='number'?fmt(x):String(x);
  function operation(left,op,right){
    return (op==='+'||op==='×')&&left>right?[right,op,left]:[left,op,right];
  }
  function ex(q,result,wrong,guide,solution,theoryAnchor,type,facts,{opsAnswer,hint}={}){
    const c=display(result),n=typeof result==='number',array=Array.isArray(result);
    const check=input=>{
      if(opsAnswer?.type==='operation'){
        const m=String(input).trim().match(/^(.+?)\s*([+−\-×xX·*÷/:])\s*(.+)$/);
        if(!m)return false;
        const left=number(m[1]),right=number(m[3]),op=m[2].replace(/[xX·*]/,'×').replace(/[/:]/,'÷').replace('−','-');
        return Number.isFinite(left)&&Number.isFinite(right)&&String(operation(left,op,right))===String(opsAnswer.value);
      }
      if(array){
        const p=String(input).trim().split(';').map(x=>x.trim());
        return p.length===result.length&&p.every((x,i)=>typeof result[i]==='string'?x.toUpperCase()===result[i]:number(x)===result[i]);
      }
      return n?number(input)===result:String(input).trim()===c;
    };
    const reserve=n?[result+1,Math.max(0,result-1),result+2,result+3]:[];
    const wrongs=[...new Set([...wrong,...reserve].filter(x=>typeof x!=='number'||Number.isSafeInteger(x)&&x>=0).map(display))].filter(x=>!check(x));
    if(wrongs.length<3)throw new Error('Falten distractors d’Operacions');
    return {topicId:'ops',type,question:q,correct:c,options:mix([c,...wrongs.slice(0,3)]),guide:[guide],solution:Array.isArray(solution)?solution:[solution],theoryAnchor,
      masteryOpenCheck:check,coverageHint:hint||(array?'Escriu quocient i residu, en aquest ordre, separats per punt i coma.':'Escriu el nombre que es demana.'),facts,opsAnswer};
  }
  const task=(family,level,rows)=>({id:family,family,level,cases:rows.map(([id,make])=>({id,make}))});
  function addition(a,prompt,tip){
    const total=sum(a);return ex(prompt||'Calcula '+b(a[0])+' + '+b(a[1])+'.',total,[total+10,total-100,total-1],tip,
      a.map(fmt).join(' + ')+' = '+fmt(total)+'.','sumar',1,{oracle:'sum',a});
  }
  function difference(a,z,prompt,tip){
    return ex(prompt||'Calcula '+b(a)+' − '+b(z)+'.',a-z,[a+z,a-z+10,a-z-9],tip,
      fmt(a)+' − '+fmt(z)+' = '+fmt(a-z)+'.','restar',2,{oracle:'diff',a,z});
  }
  function product(a,z,prompt,tip){
    return ex(prompt||'Calcula '+b(a)+' × '+b(z)+'.',a*z,[a+z,a*(z-1),a*z+10],tip,
      fmt(a)+' × '+fmt(z)+' = '+fmt(a*z)+'.','multiplicar',3,{oracle:'product',a,z});
  }
  function pick(q,a,op,c,h,s){
    const word=o=>fmt(a)+' '+o+' '+fmt(c),ops=['+','−','×','÷'],correct=word(op);
    return ex(q+' Escriu l’operació, no el resultat.',correct,ops.filter(x=>x!==op).map(word),h,s,'problemes','triar-operacio',
      {oracle:'operation',a,op,c},{opsAnswer:{type:'operation',value:operation(a,op==='−'?'-':op,c)},hint:'Escriu els dos nombres i el símbol de l’operació.'});
  }
  function minCost(a,z,pa,pz,need,exact,both){
    const candidates=[];
    for(let i=both?1:0;i<=Math.ceil(need/a)+1;i++)for(let j=both?1:0;j<=Math.ceil(need/z)+1;j++){
      if(exact?i*a+j*z===need:i*a+j*z>=need)candidates.push({i,j,c:i*pa+j*pz});
    }
    return candidates.sort((v,w)=>v.c-w.c);
  }
  function buying(a,z,pa,pz,need,exact,both,why){
    const options=minCost(a,z,pa,pz,need,exact,both),best=options[0];
    const q='Els paquets A tenen '+a+' peces i costen '+pa+' €; els B, '+z+' peces i '+pz+' €. Cal aconseguir '+(exact?'exactament ':'almenys ')+
      need+' peces'+(both?', comprant almenys un paquet de cada tipus':'')+'. Quin és el <b>cost mínim</b> en euros?';
    return ex(q,best.c,[...options.slice(1).map(x=>x.c),best.c+pa,best.c+pz,best.c+pa+pz],why,
      ['La compra de '+best.i+' paquets A i '+best.j+' paquets B dona '+(best.i*a+best.j*z)+' peces i costa '+best.c+' €.',
        'Si es comparen les compres que compleixen la condició, cap té un cost menor.'],'compra-minima',1001,{oracle:'cost',a,z,pa,pz,need,exact,both});
  }
  function ranges(g,q,k,r,{removed=0,parity=null}={}){
    const a=g*q,z=a+g-1,c=k*r+removed,d=c+k-1,matches=[];
    for(let n=Math.max(a,c);n<=Math.min(z,d);n++)if(parity===null||n%2===parity)matches.push(n);
    if(matches.length!==1)throw Error('Intersecció no unívoca');
    const exact=matches[0];
    return ex('Amb peces en grups de '+g+' en surten '+q+' de complets. '+(removed?'Traiem '+removed+' peces; després, amb':'Amb')+
      ' grups de '+k+' en surten '+r+' de complets. Sempre es fan tots els grups complets possibles.'+(parity===1?' El total inicial és senar.':'')+
      ' Quin era el total inicial?',exact,[exact+1,exact-1,a-1],
      'Tradueix cada agrupament en un interval de totals possibles i busca on coincideixen.',
      'El primer agrupament limita el total inicial de '+a+' a '+z+' i el segon, de '+c+' a '+d+'. '+
      (parity===1?'El valor comú senar':'L’únic valor comú')+' és '+exact+'.',
      'reconstruir-total','reconstruir-total',{oracle:'range',g,q,k,r,removed,parity});
  }
  const tasks=[
    task('suma-directa',1,[
      ['sumar-amb-portades',()=>addition([rnd(2,8)*100+87,rnd(2,7)*100+68],null,'Alinea unitats, desenes i centenes; revisa els traspassos.')],
      ['sumar-nombres-de-longitud-diferent',()=>addition([rnd(3,7)*1000+95,rnd(3,8)*10+9],null,'Les unitats van sota les unitats, encara que un nombre tingui menys xifres.')],
      ['sumar-tres-termes',()=>{
        const a=[rnd(16,25),rnd(25,36),rnd(42,59)];
        return addition(a,'Calcula <b>'+a.join(' + ')+'</b>.','Pots sumar dos termes i després afegir el tercer.');
      }]
    ]),
    task('resta-directa',1,[
      ['restar-amb-prestec',()=>difference(rnd(4,8)*100+32,rnd(1,3)*100+57,null,'Si una columna no arriba, reagrupa una unitat del lloc immediatament superior.')],
      ['restar-travessant-zeros',()=>difference(rnd(2,8)*1000,rnd(2,8)*100+57,null,'El reagrupament comença als milers perquè hi ha zeros a les altres posicions.')],
      ['competar-distancia-a-un-total',()=>{
        const a=rnd(5,9)*100,z=a-rnd(21,83);
        return difference(a,z,'En un repte cal arribar a '+a+' punts. En tens '+z+'. Quants en falten?','Resta del total necessari els punts que ja tens.');
      }]
    ]),
    task('multiplicacio-directa',1,[
      ['multiplicar-amb-portada',()=>product(rnd(3,8)*10+7,rnd(3,8),null,'Multiplica les unitats i desenes, i aplica els traspassos.')],
      ['multiplicar-per-desena-sencera',()=>product(rnd(23,67),rnd(2,7)*10,null,'Multiplica primer pel nombre de desenes i després per deu.')],
      ['multiplicar-factors-de-dues-xifres',()=>product(rnd(13,28),rnd(12,26),null,'Fes el producte per unitats i per desenes, i suma els resultats parcials.')]
    ]),
    task('triar-operacio',1,[
      ['representar-grups-iguals',()=>{
        const a=rnd(3,8),z=rnd(4,9);return pick('Hi ha '+a+' files de '+z+' seients. Quina operació dona el nombre total de seients?',a,'×',z,'Hi ha la mateixa quantitat a cada fila.','Cal multiplicar el nombre de files pels seients de cada fila.');
      }],
      ['representar-repartiment',()=>{
        const z=rnd(3,6),a=z*rnd(5,9);return pick('Es reparteixen '+a+' cartes entre '+z+' persones a parts iguals. Quina operació dona les cartes per persona?',a,'÷',z,'Quan es reparteix a parts iguals, el total es divideix.','La quantitat per persona és '+a+' ÷ '+z+'.');
      }],
      ['representar-comparacio',()=>{
        const a=rnd(24,36),z=rnd(12,21);return pick('Un equip té '+a+' punts i l’altre '+z+'. Quina operació dona quants punts més té el primer?',a,'−',z,'«Quants més» demana la diferència.','Cal fer '+a+' − '+z+'.');
      }]
    ]),
    task('divisio-quocient-residu',2,[
      ['donar-quocient-i-residu',()=>{
        const d=rnd(4,9),q=rnd(8,15),r=rnd(1,d-1),n=d*q+r;
        return ex('Calcula el <b>quocient enter i el residu</b> de '+n+' ÷ '+d+'.',[q,r],[[q+1,r],[q,r+1],[q-1,r+d]],
          'Busca el múltiple de '+d+' més gran que no superi el dividend.',n+' = '+d+' × '+q+' + '+r+'.','divisio-entera',4,
          {oracle:'division',n,d,reason:null},{opsAnswer:{type:'pair',value:[q,r],division:[n,d]}});
      }],
      ['arrodonir-cap-amunt-per-capses',()=>{
        const d=rnd(4,9),q=rnd(5,11),r=rnd(1,d-1),n=d*q+r;
        return ex('Vols guardar els '+n+' gots en capses de fins a '+d+' gots. Quantes capses necessites <b>com a mínim</b> si no en pot quedar cap fora?',q+1,[q,q+2,r],
          'Si la divisió deixa residu, cal una capsa més.',q+' capses plenes i una més per als '+r+' gots sobrants: '+(q+1)+'.','capses','capses',{oracle:'ceil',n,d});
      }],
      ['diagnosticar-i-corregir-una-divisio',()=>{
        const d=rnd(4,12),q=rnd(8,16),r=rnd(1,d-1),n=d*q+r,reason=rnd(0,1)?'A':'B',shownQ=reason==='A'?q+1:q-1,shownR=reason==='A'?r:r+d;
        const other=reason==='A'?'B':'A';
        return ex('Algú escriu <b>'+n+' = '+d+' × '+shownQ+' + '+shownR+'</b> com a divisió. Tria el motiu de l’error i dona quocient i residu correctes.'+
          '<br>A. La igualtat no reconstrueix el dividend.<br>B. El residu és igual o superior al divisor.',
          [reason,q,r],[[other,q,r],[reason,shownQ,shownR],[other,shownQ,shownR]],'Comprova la igualtat i la condició 0 ≤ residu < divisor.',
          [(reason==='A'?'El costat dret no val '+n:shownR+' és massa gran per ser un residu')+'.',n+' = '+d+' × '+q+' + '+r+'.'],
          'comprovar-divisio','diagnosticar-divisio',{oracle:'division',n,d,reason,shownQ,shownR},
          {opsAnswer:{type:'diagnosis',value:[reason,q,r],division:[n,d]},hint:'Selecciona el motiu i escriu el quocient i el residu separats per punt i coma.'});
      }]
    ]),
    task('cost-i-canvi',2,[
      ['un-producte-i-canvi',()=>{
        const a=rnd(3,6),p=rnd(3,7),money=50,r=money-a*p;
        return ex('Compres '+a+' articles a '+p+' € cadascun. Si pagues amb '+money+' €, quin canvi reps?',r,[a*p,money-p,money-a],
          'Calcula primer el cost total.',money+' − '+a+' × '+p+' = '+r+' €.','cost-i-canvi',5,{oracle:'payment',money,rows:[[a,p]]});
      }],
      ['dos-productes-i-canvi',()=>{
        const a=rnd(2,4),p=rnd(4,7),z=rnd(2,4),c=rnd(2,4),money=50,r=money-a*p-z*c;
        return ex('Compres '+a+' articles de '+p+' € i '+z+' de '+c+' €. Si pagues amb '+money+' €, quin canvi reps?',r,[money-a*p,money-z*c,a*p+z*c],
          'Calcula els dos costos i resta’ls del pagament.',money+' − ('+a+' × '+p+' + '+z+' × '+c+') = '+r+' €.','cost-i-canvi',5,{oracle:'payment',money,rows:[[a,p],[z,c]]});
      }],
      ['reconstruir-el-preu-unitari-des-del-canvi',()=>{
        const a=rnd(3,6),p=rnd(3,7),money=50,r=money-a*p;
        return ex('Has pagat amb '+money+' € una compra de '+a+' articles del mateix preu. T’han tornat '+r+' €. Quants euros costava cada article?',p,[money-r,a,r],
          'Primer recupera el cost total i després divideix per la quantitat.', '('+money+' − '+r+') ÷ '+a+' = '+p+' €.','cost-i-canvi',5,{oracle:'price',money,r,a});
      }]
    ]),
    task('produccio-per-torns',2,[
      ['sumar-produccio-de-torns-desiguals',()=>{
        const a=rnd(4,7),p=rnd(11,17),z=rnd(3,5),c=rnd(18,25),n=a*p+z*c;
        return ex('Un torn fa '+p+' peces per hora durant '+a+' hores. Un altre en fa '+c+' per hora durant '+z+' hores. Quantes peces fan junts?',n,[a*p,z*c,(p+c)*(a+z)],
          'Fes un producte per torn i suma.','El total és '+a+' × '+p+' + '+z+' × '+c+' = '+n+'.','produccio-per-torns',6,{oracle:'production',rows:[[a,p],[z,c]]});
      }],
      ['recuperar-hores-dun-torn',()=>{
        const a=rnd(3,6),p=rnd(10,16),z=rnd(3,5),c=rnd(17,21),n=a*p+z*c;
        return ex('Dos torns fan '+n+' peces. El primer fa '+p+' peces per hora durant '+a+' hores. El segon en fa '+c+' per hora. Quantes hores treballa el segon?',z,
          [a,c,n-a*p],'Resta el primer torn i divideix la producció del segon per la seva taxa.', '('+n+' − '+a+' × '+p+') ÷ '+c+' = '+z+'.','produccio-per-torns',6,{oracle:'hours',n,a,p,c});
      }],
      ['comparar-quantitat-produida',()=>{
        const h=rnd(3,7),a=rnd(10,15),z=a+rnd(2,5);
        return ex('Dos torns duren '+h+' hores cadascun. El primer fa '+a+' peces per hora i el segon '+z+'. Quantes peces <b>més</b> fa el segon en total?',h*(z-a),[z-a,h*z,h*(a+z)],
          'La diferència per hora es repeteix cada hora.',h+' × ('+z+' − '+a+') = '+h*(z-a)+'.','produccio-per-torns',6,{oracle:'prodDiff',h,a,z});
      }]
    ]),
    task('compensacio-sumands',2,[
      ['compensar-un-augment',()=>{
        const x=100*rnd(3,8),d=rnd(2,8),a=x-d,z=rnd(30,75);
        return ex('En '+a+' + '+z+', arrodonim el primer sumand a '+x+'. Quin segon sumand conserva el total?',z-d,[z,z+d,z-2*d],
          'Si el primer sumand puja, el segon ha de baixar igual.',a+' + '+z+' = '+x+' + '+(z-d)+'.','compensacio','compensacio',{oracle:'compensate',a,z,x});
      }],
      ['compensar-una-reduccio',()=>{
        const x=100*rnd(3,8),d=rnd(2,8),a=x+d,z=rnd(30,75);
        return ex('En '+a+' + '+z+', substituïm el primer sumand per '+x+'. Quin segon sumand manté la mateixa suma?',z+d,[z,z-d,z+2*d],
          'Si el primer sumand baixa, el segon ha de pujar igual.',a+' + '+z+' = '+x+' + '+(z+d)+'.','compensacio','compensacio',{oracle:'compensate',a,z,x});
      }],
      ['transferir_del-segon-al-primer',()=>{
        const x=rnd(34,58),z=rnd(61,95),target=60;
        return ex('Volem escriure '+x+' + '+z+' amb primer sumand 60, sense canviar el resultat. Quant hem de <b>treure del segon sumand</b>?',target-x,[target,x,z+x-target],
          'El desplaçament cap al primer és 60 menys el sumand anterior.','El primer augmenta en '+(target-x)+'; cal treure aquesta mateixa quantitat del segon.','compensacio','compensacio',{oracle:'transfer',target,x});
      }]
    ]),
    task('compra-combinada-minim',3,[
      ['minimitzar-amb-sobrants-permesos',()=>buying(4,7,5,8,[17,20,23][rnd(0,2)],false,false,'Compara quant costa arribar com a mínim a l’objectiu amb cada nombre de paquets grans.')],
      ['cost-minim-amb-quantitat-exacta',()=>buying(3,7,5,10,[37,41,44][rnd(0,2)],true,false,'Descarta cada combinació que no doni exactament el total i compara les que queden.')],
      ['cost-minim-amb-un-paquet-de-cada',()=>buying(5,8,7,10,[16,19,24][rnd(0,2)],false,true,'Reserva un paquet de cada tipus abans de comparar les compres possibles.')]
    ]),
    task('reconstruir-total-agrupaments',3,[
      ['interseccio-de-dos-intervals',()=>{
        const q=7*rnd(1,4)+1;return ranges(6,q,7,Math.floor(6*q/7));
      }],
      ['desplacar-linterval-despres-de-treure-peces',()=>{
        const q=7*rnd(1,4)+3;return ranges(5,q,7,Math.floor((5*q-2)/7),{removed:2});
      }],
      ['resoldre-un-empat-amb-paritat',()=>{
        const q=3*rnd(3,7)+1;return ranges(4,q,6,Math.floor(4*q/6),{parity:1});
      }]
    ])
  ];
  root.MINumericMasteryOps=Object.freeze({key,tasks,
    create:()=>root.MIPracticeMastery.create(tasks,{key}),
    restart:()=>{root.MIPracticeMastery.clear(key);return root.MIPracticeMastery.create(tasks,{key});}
  });
})(window);
