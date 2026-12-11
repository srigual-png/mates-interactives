/* Onze famílies validades en 1r; Patrons es practica al Sentit Algebraic. */
(function(root){
  'use strict';
  const key='mi.1eso.numeric.naturals.domini.v1';
  const rnd=(a,b)=>a+Math.floor(Math.random()*(b-a+1));
  function mix(a){const out=a.slice();for(let i=out.length-1;i>0;i--){const j=rnd(0,i);[out[i],out[j]]=[out[j],out[i]];}return out;}
  const format=n=>String(n).replace(/\B(?=(\d{3})+(?!\d))/g,'.');
  function integer(v){
    const s=String(v).trim();
    if(/^\d+$/.test(s))return Number(s);
    if(/^\d{1,3}(?:[.\s]\d{3})+$/.test(s))return Number(s.replace(/[.\s]/g,''));
    return NaN;
  }
  const parseList=v=>String(v).trim().replace(/\s*(?:<|>|→)\s*/g,';').split(/\s*(?:;|,|\bi\b)\s*/).map(integer);
  const items=a=>a.map(format).join('; ');
  const card=a=>'<b>'+items(a)+'</b>';
  const labels={
    'comparar-ordenar':[1,'comparar'],'arrodonir-directament':[3,'arrodonir'],'repartiment-equitatiu':[4,'repartiment-equitatiu'],
    'recta-graduada':['recta-graduada','recta-graduada'],'producte-i-suma':[5,'producte-i-suma'],
    'dividend-desconegut':['dividend-desconegut','dividend-desconegut'],'producte-descomposicio':['producte-descomposicio','producte-descomposicio'],
    'operacions-valor-desconegut':['operacions-valor-desconegut','operacions-valor-desconegut'],
    'interval-arrodoniment':['interval-arrodoniment','interval-arrodoniment'],'paquets-exactes':[1001,'paquets-exactes'],
    'nombres-amb-condicions':['nombres-amb-condicions','nombres-amb-condicions']
  };
  function item(question,result,distractors,guide,solution,{svg='',facts}={}){
    const multiple=Array.isArray(result),numeric=typeof result==='number';
    const encode=x=>Array.isArray(x)?items(x):typeof x==='number'?format(x):x;
    const correct=encode(result);
    const check=multiple?x=>{const a=parseList(x);return a.length===result.length&&a.every((n,i)=>n===result[i]);}:
      numeric?x=>integer(x)===result:x=>String(x).trim()===correct;
    const reserve=numeric?[result+1,Math.max(0,result-1),result+2,result+3]:[];
    const wrong=[...new Set([...distractors,...reserve].filter(x=>typeof x!=='number'||Number.isSafeInteger(x)&&x>=0).map(encode))].filter(x=>!check(x));
    if(wrong.length<2)throw new Error('Falten distractors de naturals');
    return {topicId:'naturals',question:svg?question+'<div class="mi-numeric-mastery-visual">'+svg+'</div>':question,
      correct,options:mix([correct,...wrong.slice(0,3)]),guide:[guide],solution:[solution],masteryOpenCheck:check,
      coverageHint:multiple?'Escriu els valors en l’ordre demanat, separats per punt i coma.':numeric?'Escriu un nombre natural.':'Escriu el símbol demanat.',facts};
  }
  const task=(family,level,rows)=>({id:family,family,level,cases:rows.map(([id,make])=>({id,make:()=>{
    const [type,theoryAnchor]=labels[family];return {...make(),type,theoryAnchor};
  }}))});
  const round=(n,p)=>Math.floor((n+p/2)/p)*p;
  const roundItem=(n,p,name,h)=>item('Arrodoneix <b>'+format(n)+'</b> '+name+'.',round(n,p),
    [Math.floor(n/p)*p,Math.ceil(n/p)*p,n,round(n,p)+p],h,'El múltiple més proper amb el criteri habitual és '+format(round(n,p))+'.',
    {facts:{oracle:'round',n,p}});
  function line(first,step,marks,target){
    const x=i=>30+54*i,has=new Map(marks.map(i=>[i,first+i*step]));
    const aria='Recta de '+Array.from({length:6},(_,i)=>'marca '+(i+1)+': '+(has.has(i)?format(has.get(i)):i===target?'punt P':'sense etiqueta')).join('; ')+'.';
    return '<svg viewBox="0 0 330 76" role="img" aria-label="'+aria+'" xmlns="http://www.w3.org/2000/svg"><line x1="20" x2="312" y1="30" y2="30" stroke="currentColor" stroke-width="2"/>'+
      Array.from({length:6},(_,i)=>'<path d="M'+x(i)+' 23v14" stroke="currentColor"/>'+(has.has(i)?'<text x="'+x(i)+'" y="55" text-anchor="middle" fill="currentColor">'+format(has.get(i))+'</text>':'')).join('')+
      (target>=0?'<circle cx="'+x(target)+'" cy="30" r="4" fill="currentColor"/><text x="'+x(target)+'" y="17" text-anchor="middle" fill="currentColor">P</text>':'')+'</svg>';
  }
  function packages(total,small,large){
    const rows=[];
    for(let b=1;b*large<total;b++){
      const left=total-b*large;if(left>=small&&left%small===0)rows.push([left/small,b]);
    }
    return rows.sort((a,b)=>a[0]+a[1]-b[0]-b[1]);
  }
  const tasks=[
    task('comparar-ordenar',1,[
      ['comparar-per-primera-xifra-distinta',()=>{
        const t=rnd(2,8)*1000,a=t+197,b=t+203;return item('Quin dels símbols &lt;, = o &gt; va al mig? <b>'+format(a)+' □ '+format(b)+'</b>.','<',['>','='],
          'Compara les xifres d’esquerra a dreta. Tria el símbol d’ordre o igualtat.','La centena d’esquerra és 1 i la de dreta és 2: '+format(a)+' és més petit que '+format(b)+'.',
          {facts:{oracle:'symbol',a,b}});
      }],
      ['ordenar-tres-nombres',()=>{
        const t=rnd(2,8)*1000,a=[t+10,t+100,t+101];return item('Ordena <b>de més gran a més petit</b> aquests nombres: '+card(mix(a))+'.',
          a.slice().reverse(),[a,[a[2],a[0],a[1]],[a[1],a[2],a[0]]],
          'Compara primer la xifra de les centenes i després les altres posicions.','L’ordre descendent és '+items(a.slice().reverse())+'.',{facts:{oracle:'order',a}});
      }],
      ['triar-un-nombre-entre-extrems',()=>{
        const t=rnd(2,8)*1000,a=t+40,b=t+50,c=t+44;
        return item('Quin nombre és més gran que <b>'+format(a)+'</b> i més petit que <b>'+format(b)+'</b>?',c,[a,b,b+1],
          'No s’hi inclou cap dels dos extrems.','Es compleix '+format(a)+' < '+format(c)+' < '+format(b)+'.',{facts:{oracle:'bounds',a,b,c}});
      }]
    ]),
    task('arrodonir-directament',1,[
      ['arrodonir-empat-a-desena',()=>roundItem(rnd(12,86)*10+5,10,'a les desenes','Si la xifra de les unitats és 5, arrodoneix a la desena superior.')],
      ['arrodonir-amb-canvi-de-miler',()=>roundItem(rnd(2,8)*1000-rnd(21,48),100,'a les centenes','Compara la distància a la centena inferior i al miler següent.')],
      ['arrodonir-xifra-gran-a-miler',()=>roundItem(rnd(12,25)*1000+rnd(112,480),1000,'als milers','La part que queda per sota de 500 s’arrodoneix cap al miler inferior.')]
    ]),
    task('repartiment-equitatiu',1,[
      ['quocient-per-persona',()=>{
        const g=rnd(4,8),q=rnd(3,9),n=g*q;return item('Es reparteixen '+n+' fitxes entre '+g+' alumnes a parts iguals. Quantes fitxes toca a cadascú?',q,[g,n,q+2],
          'Divideix la quantitat total pel nombre de persones.','Cada alumne rep '+n+' ÷ '+g+' = '+q+' fitxes.',{facts:{oracle:'divide',n,g}});
      }],
      ['comptar-grups-de-mida-donada',()=>{
        const g=rnd(5,9),q=rnd(4,8),n=g*q;return item('Tens '+n+' llibres. Cada caixa n’ha de portar '+g+' i no en sobra cap. Quantes caixes necessites?',q,[g,n,q-1],
          'La mida del grup és coneguda; busca el nombre de grups.','Hi caben '+n+' ÷ '+g+' = '+q+' caixes plenes.',{facts:{oracle:'divide',n,g}});
      }],
      ['repartir-i-interpretar-residu',()=>{
        const g=rnd(4,7),q=rnd(5,9),r=rnd(1,g-1),n=g*q+r;return item('Reparteix '+n+' adhesius entre '+g+' persones a parts iguals, sense partir cap adhesiu. Escriu <b>quants per persona i després quants sobren</b>.',[q,r],[[g,r],[q+1,r],[q,g-r],[q-1,r]],
          'Busca la divisió entera: quocient i residu.','Com que '+n+' = '+g+' × '+q+' + '+r+', toca '+q+' a cadascú i en sobren '+r+'.',{facts:{oracle:'remainder',n,g}});
      }]
    ]),
    task('recta-graduada',1,[
      ['llegir-una-marca-endavant',()=>{
        const a=rnd(2,7)*10,d=5,k=3;
        return item('Quin nombre representa el punt <b>P</b>?',a+d*k,[a+d*(k-1),a+d*(k+1),a+d],
          'Observa la distància entre les dues primeres etiquetes i avança fins a P.','Cada salt és '+d+' i P queda '+k+' salts després de '+a+'.',
          {svg:line(a,d,[0,1],k),facts:{oracle:'line',a,d,k}});
      }],
      ['deduir-salt-amb-marques-separades',()=>{
        const a=rnd(2,7)*10,d=rnd(2,5)*2;
        return item('Quantes unitats hi ha entre dues marques consecutives?',d,[3*d,2*d,a],
          'Entre les dues marques etiquetades hi ha tres salts iguals.','La diferència és '+(3*d)+' i la dividim entre 3: cada salt és '+d+'.',
          {svg:line(a,d,[0,3],-1),facts:{oracle:'step',a,b:a+3*d,k:3}});
      }],
      ['llegir-cap-enrere',()=>{
        const a=rnd(2,7)*20,d=10,k=1;
        return item('Quin nombre representa el punt <b>P</b>, situat a l’esquerra de les etiquetes?',a+d*k,[a+d*(k+1),a+d*(k+2),a+d*5],
          'Segueix l’escala cap enrere des de les marques conegudes.','Des de la quarta marca retrocedim dos salts de 10 fins a P.',
          {svg:line(a,d,[3,4],k),facts:{oracle:'line',a,d,k}});
      }]
    ]),
    task('producte-i-suma',2,[
      ['afegir-cost-fix-despres',()=>{
        const a=rnd(3,8),b=rnd(5,9),c=rnd(2,4);return item('Compres '+a+' entrades a '+b+' € cadascuna i pagues '+c+' € en total de gestió. Quant pagues en euros?',
          a*b+c,[a+b+c,(a+c)*b,a*b],'Fes primer el producte i afegeix la taxa una vegada.',a+' × '+b+' + '+c+' = '+(a*b+c)+' €.',{facts:{oracle:'pa',a,b,c}});
      }],
      ['afegir-dos-elements-a-cada-grup',()=>{
        const a=rnd(3,6),b=rnd(4,7),c=rnd(2,3);return item('Hi ha '+a+' bosses. <b>Cada</b> bossa conté '+b+' peces blaves i '+c+' verdes. Quantes peces hi ha en total?',
          a*(b+c),[a*b+c,b+c,a*c+b],'Suma els dos recomptes d’una bossa abans de multiplicar pel nombre de bosses.',a+' × ('+b+' + '+c+') = '+a*(b+c)+'.',{facts:{oracle:'group',a,b,c}});
      }],
      ['sumar-dos-productes-distints',()=>{
        const a=rnd(3,7),b=rnd(4,8),c=rnd(2,5),d=rnd(9,12);return item('Quants articles hi ha en '+a+' caixes de '+b+' articles i '+c+' caixes de '+d+' articles?',
          a*b+c*d,[a*b+d,a*b,(a+c)*(b+d)],'Cada tipus de caixa té una mida diferent: calcula els dos totals per separat.',a+' × '+b+' + '+c+' × '+d+' = '+(a*b+c*d)+'.',{facts:{oracle:'two',a,b,c,d}});
      }]
    ]),
    task('dividend-desconegut',2,[
      ['reconstruir-divisio-exacta',()=>{
        const g=rnd(3,8),q=rnd(4,11);return item('Una divisió exacta per '+g+' dona quocient '+q+'. Quin era el dividend?',g*q,[g+q,q,g],
          'Desfés la divisió multiplicant.','El dividend és '+g+' × '+q+' = '+g*q+'.',{facts:{oracle:'dividend',g,q,r:0}});
      }],
      ['reconstruir-amb-residu',()=>{
        const g=rnd(5,9),q=rnd(4,11),r=rnd(1,g-1);return item('Una divisió té divisor '+g+', quocient '+q+' i residu '+r+'. Quin és el dividend?',g*q+r,[g*q,g+q+r,g*q-r],
          'Multiplica divisor i quocient i afegeix el residu.','Dividend = '+g+' × '+q+' + '+r+' = '+(g*q+r)+'.',{facts:{oracle:'dividend',g,q,r}});
      }],
      ['reconstruir-dos-repartiments-i-comparar',()=>{
        const g=rnd(4,7),q=rnd(4,7),r=rnd(1,g-1);return item('Dues classes reparteixen fitxes en grups de '+g+'. La classe A fa '+(q+1)+' grups exactes; B en fa '+q+' i li sobren '+r+'. <b>Quantes fitxes més</b> tenia A que B?',
          g-r,[g,r,g+r],'Reconstrueix els dos totals amb els grups plens i les fitxes sobrants.',
          'A tenia '+(g*(q+1))+'; B tenia '+(g*q+r)+'. La diferència és '+(g-r)+'.',{facts:{oracle:'difference',a:g*(q+1),b:g*q+r}});
      }]
    ]),
    task('producte-descomposicio',2,[
      ['descompondre-en-desenes-i-unitats',()=>{
        const a=rnd(4,8),b=rnd(2,5)*10+rnd(2,5);return item('Calcula <b>'+a+' × '+b+'</b> descomponent '+b+' en desenes i unitats.',a*b,[a*Math.floor(b/10)*10,a*(b%10),a+b],
          'Fes dos productes parcials i suma’ls.',a+' × '+(b-b%10)+' + '+a+' × '+(b%10)+' = '+a*b+'.',{facts:{oracle:'pa',a,b,c:0}});
      }],
      ['completar-producte-parcial',()=>{
        const a=rnd(3,7),u=rnd(2,6),d=rnd(2,4)*10;return item('Si '+a+' × '+(d+u)+' = '+a+' × '+d+' + □, quin nombre ha d’anar al requadre?',a*u,[u,a*d,d+u],
          'El requadre representa el producte per les unitats.','El producte que falta és '+a+' × '+u+' = '+a*u+'.',{facts:{oracle:'pa',a,b:u,c:0}});
      }],
      ['compensar-cap-a-la-desena',()=>{
        const a=rnd(4,7),d=rnd(3,5)*10,b=d-1;
        return item('Per calcular '+a+' × '+b+', primer fas '+a+' × '+d+'. <b>Quant has de restar</b> del resultat?',a,[1,d,b],
          'Has comptat una unitat de més en cadascun dels grups.','Com que '+b+' = '+d+' − 1, cal restar '+a+' × 1 = '+a+'.',{facts:{oracle:'pa',a,b:1,c:0}});
      }]
    ]),
    task('operacions-valor-desconegut',2,[
      ['desfer-multiplicacio-i-suma',()=>{
        const x=rnd(4,12),a=rnd(3,6),b=rnd(2,5),out=a*x+b;
        return item('Penso un nombre, el multiplico per '+a+' i després hi sumo '+b+'. Obtingut: '+out+'. Quin nombre havia pensat?',x,[out/a,out-b,x+b],
          'Desfés les operacions en ordre invers.','Resta '+b+' i divideix per '+a+': ('+out+' − '+b+') ÷ '+a+' = '+x+'.',{facts:{oracle:'undo',out,a,b}});
      }],
      ['desfer-repartir-i-restar',()=>{
        const x=rnd(5,12),d=rnd(2,5),r=rnd(2,4),start=(x+r)*d;
        return item('Divideixo un nombre per '+d+' i després resto '+r+' del quocient. El resultat és '+x+'. Quin era el nombre inicial?',start,[x*d,(x-r)*d,x+r],
          'Recupera el quocient abans de desfer la divisió.','El quocient era '+x+' + '+r+'. El dividend és '+(x+r)+' × '+d+' = '+start+'.',{facts:{oracle:'group',a:d,b:x,c:r}});
      }],
      ['desfer-una-cadena-tres-passos',()=>{
        const x=rnd(6,13),s=3,k=4,tail=5,out=k*(x-s)+tail;
        return item('Resto '+s+' a un nombre, multiplico per '+k+' i hi sumo '+tail+'. Arribo a '+out+'. Quin nombre havia pensat?',x,[x+s,x-s,out-tail],
          'Fes tres passes inverses, començant per l’última.','Resta '+tail+', divideix per '+k+' i suma '+s+': (( '+out+' − '+tail+') ÷ '+k+') + '+s+' = '+x+'.',{facts:{oracle:'undoplus',out,k,tail,s}});
      }]
    ]),
    task('interval-arrodoniment',2,[
      ['trobar-extrem-inferior',()=>{
        const t=rnd(15,38)*100,p=100,a=t-p/2;return item('Quin és el <b>menor</b> nombre natural que, arrodonit a les centenes, dona '+format(t)+'?',a,[a-1,a+1,t],
          'El punt mitjà inferior sí que s’arrodoneix cap amunt.','Cal començar a '+format(t)+' − 50 = '+format(a)+'.',{facts:{oracle:'roundEdge',t,p,side:'low'}});
      }],
      ['trobar-extrem-superior-excloent-empat',()=>{
        const t=rnd(4,12)*1000,p=1000,b=t+p/2-1;
        return item('Quin és el <b>major</b> natural que, arrodonit als milers, dona '+format(t)+'?',b,[b+1,t,b-2],
          'El punt mitjà superior ja pertany al miler següent.','El màxim es troba una unitat abans de '+format(b+1)+': '+format(b)+'.',{facts:{oracle:'roundEdge',t,p,side:'high'}});
      }],
      ['escriure-dos-extrems-inclosos',()=>{
        const t=rnd(20,50)*10,p=10,a=t-5,b=t+4;
        return item('Quin interval de naturals s’arrodoneix a '+t+' en arrodonir a les desenes? Escriu <b>primer el mínim i després el màxim</b>, ambdós inclosos.',[a,b],[[a,b+1],[a+1,b],[a+1,b+1]],
          'Comprova el comportament dels dos empats.','Entra '+a+' però '+(b+1)+' ja s’arrodoneix a '+(t+10)+'. L’interval va de '+a+' a '+b+'.',{facts:{oracle:'roundEdge',t,p,side:'both'}});
      }]
    ]),
    task('paquets-exactes',3,[
      ['minimitzar-recompte-total',()=>{
        const [small,large,total]=[3,7,[37,41,44,47][rnd(0,3)]],rows=packages(total,small,large),r=rows[0],answer=r[0]+r[1];
        return item('Empaquetes <b>'+total+'</b> cromos amb paquets de '+small+' i de '+large+'. Has de fer servir els dos formats i no en pot sobrar cap. Quin és el mínim de paquets?',
          answer,[answer+1,answer+2,answer-1],'Prova paquets grans, reserva’n almenys un de petit i comprova les restes exactes.',
          'Amb '+r[1]+' paquets grans i '+r[0]+' de petits es completa el total amb '+answer+' paquets. Cap combinació exacta amb els dos formats en fa servir menys.',
          {facts:{oracle:'packages',total,small,large,kind:'total'}});
      }],
      ['triar-la-combinacio-minima',()=>{
        const [small,large,total]=[3,8,[46,49,52][rnd(0,2)]],rows=packages(total,small,large),[a,b]=rows[0];
        return item('Cal guardar '+total+' peces amb paquets de 3 i de 8, com a mínim un de cada. Per utilitzar el mínim total de paquets, escriu <b>quants de petits i després quants de grans</b>.',
          [a,b],[...rows.slice(1),[b,a],[a+1,b],[a,b+1]],'Descarta les parelles que no donen el total exacte. Entre les que queden, compta els paquets.',
          a+' × 3 + '+b+' × 8 = '+total+'. Això dona el mínim de '+(a+b)+' paquets.',
          {facts:{oracle:'packages',total,small,large,kind:'pair'}});
      }],
      ['comptar-les-combinacions-valides',()=>{
        const [small,large,total]=[4,7,[52,56,60,64][rnd(0,3)]],rows=packages(total,small,large);
        return item('Amb '+total+' llapis volem fer paquets de 4 i de 7, sense sobrants i almenys un de cada mida. <b>Quantes combinacions</b> de quantitats de paquets són possibles?',
          rows.length,[0,3,4],'Canvia el nombre de paquets grans d’un en un i exigeix que la resta sigui un múltiple positiu de 4.',
          'Les parelles vàlides (petits; grans) són '+rows.map(v=>'('+items(v)+')').join(', ')+'. N’hi ha '+rows.length+'.',
          {facts:{oracle:'packages',total,small,large,kind:'count'}});
      }]
    ]),
    task('nombres-amb-condicions',3,[
      ['relacio-doble-i-suma-xifres',()=>{
        const a=rnd(2,6),b=rnd(1,8),c=rnd(1,4),d=2*c,sum=a+b+c+d,answer=1000*a+100*b+10*c+d;
        return item('Un nombre té milers '+a+' i centenes '+b+'. Les unitats dupliquen les desenes i la suma de les quatre xifres és '+sum+'. Quin és el nombre?',
          answer,[1000*a+100*b+10*d+c,answer+1,answer+10],'Resta de la suma els milers i les centenes. Les dues xifres restants valen tres vegades la de desenes.',
          'Desenes '+c+' i unitats '+d+' compleixen la relació i sumen '+(sum-a-b)+': '+format(answer)+'.',
          {facts:{oracle:'digits',answer,sum,known:[[0,a],[1,b]],relation:'double'}});
      }],
      ['trobar-dues-xifres-amb-diferencia',()=>{
        const a=rnd(2,7),d=rnd(1,9),c=rnd(1,6),b=c+2,sum=a+b+c+d,answer=1000*a+100*b+10*c+d;
        return item('Un nombre de quatre xifres té milers '+a+', unitats '+d+' i suma de xifres '+sum+'. Les centenes són 2 més que les desenes. Quin nombre és?',
          answer,[1000*a+100*c+10*b+d,answer+100,answer+10],'Troba dues xifres que sumin el que queda i que difereixin en 2.',
          'Centenes '+b+' i desenes '+c+' sumen '+(b+c)+' i es diferencien en 2: '+format(answer)+'.',
          {facts:{oracle:'digits',answer,sum,known:[[0,a],[3,d]],relation:'diff2'}});
      }],
      ['resoldre-dues-condicions-i-ordre',()=>{
        const a=rnd(2,7),d=rnd(1,9),b=rnd(1,5),c=b+4,sum=a+b+c+d,answer=1000*a+100*b+10*c+d;
        return item('Un nombre de quatre xifres comença per '+a+' i acaba en '+d+'. Les dues xifres del mig difereixen en 4; la de les centenes és la més petita. La suma de les quatre xifres és '+sum+'. Quin és?',
          answer,[1000*a+100*c+10*b+d,answer+100,answer+10],'Restringeix la suma de les xifres del mig i fes servir l’ordre per descartar l’altra permutació.',
          'Les xifres del mig són '+b+' i '+c+'. Van en aquest ordre perquè les centenes són les més petites: '+format(answer)+'.',
          {facts:{oracle:'digits',answer,sum,known:[[0,a],[3,d]],relation:'diff4'}});
      }]
    ])
  ];
  root.MINumericMasteryNaturals=Object.freeze({key,tasks,
    create:()=>root.MIPracticeMastery.create(tasks,{key}),
    restart:()=>{root.MIPracticeMastery.clear(key);return root.MIPracticeMastery.create(tasks,{key});}
  });
})(window);
