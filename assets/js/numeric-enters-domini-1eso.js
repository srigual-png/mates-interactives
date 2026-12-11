/* Quinze famílies validades de Nombres enters, amb tres casos cadascuna. */
(function(root){
  'use strict';
  const key='mi.1eso.numeric.enters.domini.v1';
  const E=root.MIEnters;
  const rnd=(a,b)=>a+Math.floor(Math.random()*(b-a+1));
  function mix(a){const out=a.slice();for(let i=out.length-1;i>0;i--){const j=rnd(0,i);[out[i],out[j]]=[out[j],out[i]];}return out;}
  const fmt=n=>String(n).replace(/^-/,'−');
  const sg=n=>n>=0?'+'+n:fmt(n);
  const number=(label,value,unit='')=>({label,value,unit,integer:true});
  const fields=(...f)=>({kind:'fields',fields:f});
  const value=f=>typeof f.value==='number'?fmt(f.value)+(f.unit?' '+f.unit:''):f.value;
  const line=a=>a.map(fmt).join('; ');
  const tot=a=>a.reduce((x,y)=>x+y,0);
  const cmp=(a,b)=>a<b?'<':a>b?'>':'=';
  function ex(q,result,w,h,s,anchor,type,facts,{model,hint,maxOptions=4}={}){
    const c=typeof result==='number'?fmt(result):result;
    const valid=model||fields(number('Resultat',result));
    const check=x=>E.matches(valid,x),reserve=typeof result==='number'?[result+1,result-1,-result,result+2,result+3]:[];
    const wrong=[...new Set([...w,...reserve].map(fmt))].filter(x=>!check(x));
    if(wrong.length<maxOptions-1)throw new Error('Falten distractors d’enters: '+q);
    const ff=valid.fields?.length>1?valid.fields:undefined;
    return {topicId:'enters',type,question:q,correct:c,options:mix([c,...wrong.slice(0,maxOptions-1)]),guide:[h],solution:Array.isArray(s)?s:[s],
      entersAnswer:valid,entersFields:ff,entersOptionLabels:ff?.map(f=>f.label),entersTheory:anchor,theoryAnchor:anchor,
      masteryOpenCheck:check,coverageHint:hint,facts};
  }
  const task=(family,level,rows)=>({id:family,family,level,cases:rows.map(([id,make])=>({id,make}))});
  function comparison(a,b){
    const r=cmp(a,b);return ex('Completa amb &lt;, &gt; o =: <b>('+fmt(a)+') □ ('+fmt(b)+')</b>.',r,['<','>','='],
      'El nombre situat més a la dreta de la recta és més gran.',fmt(a)+' '+(r==='<'?'&lt;':r==='>'?'&gt;':'=')+' '+fmt(b)+'.',
      'recta','E01',{oracle:'cmp',a,b},{model:{kind:'comparison',a,b,relation:r},hint:'Escriu el símbol demanat.',maxOptions:3});
  }
  const sum=(a,b,h)=>ex('Calcula <b>('+fmt(a)+') + ('+fmt(b)+')</b>.',a+b,[a-b,Math.abs(a)+Math.abs(b),b-a],h,
    fmt(a)+' + ('+fmt(b)+') = '+fmt(a+b)+'.','sumar','E02',{oracle:'sum',values:[a,b]});
  const sub=(a,b,h)=>ex('Calcula <b>('+fmt(a)+') − ('+fmt(b)+')</b>.',a-b,[a+b,b-a,a-Math.abs(b)],h,
    'Restar '+fmt(b)+' és sumar '+fmt(-b)+': '+fmt(a)+' + ('+fmt(-b)+') = '+fmt(a-b)+'.','restar','E03',{oracle:'diff',a,b});
  const mul=(a,b,h)=>ex('Calcula <b>('+fmt(a)+') × ('+fmt(b)+')</b>.',a*b,[a+b,-a*b,Math.abs(a)+Math.abs(b)],h,
    '('+fmt(a)+') × ('+fmt(b)+') = '+fmt(a*b)+'.','multiplicar','E04',{oracle:'prod',a,b});
  function movements(q,a,d,anchor,type){
    const r=tot([a,...d]);return ex(q,r,[r-a,a+tot(d.map(Math.abs)),a-tot(d)],
      'Representa cada canvi amb el seu signe i aplica’ls en ordre.',fmt(a)+'; canvis '+d.map(sg).join(', ')+'; final '+fmt(r)+'.',
      anchor,type,{oracle:'sum',values:[a,...d]});
  }
  function net(q,a,d){
    const p=a+tot(d),m=p-a,f=[number('Posició final',p),number('Desplaçament net',m)];
    return ex(q+' Dona la posició final i després el desplaçament net.',f.map(value).join('; '),
      [line([m,p]),line([p,m+1]),line([p+1,m]),line([a,m])],
      'La posició final es compta des de zero; el desplaçament net, des de l’inici.',
      'Final = '+fmt(p)+'; desplaçament net = '+fmt(p)+' − ('+fmt(a)+') = '+fmt(m)+'.','posicio-canvi','E08',
      {oracle:'net',a,d},{model:fields(...f)});
  }
  function svg(start,step,labels,target){
    const marks=Array.from({length:6},(_,i)=>labels.includes(i)?fmt(start+step*i):i===target?'P':'');
    const words=marks.map((m,i)=>'marca '+(i+1)+': '+(m||'sense etiqueta')).join('; ');
    return '<div class="mi-numeric-mastery-visual"><svg viewBox="0 0 330 65" role="img" aria-label="'+words+'" xmlns="http://www.w3.org/2000/svg"><line x1="20" x2="312" y1="27" y2="27" stroke="currentColor"/>'+
      marks.map((m,i)=>'<path d="M'+(30+i*53)+' 20v14" stroke="currentColor"/><text x="'+(30+i*53)+'" y="52" text-anchor="middle" fill="currentColor">'+m+'</text>').join('')+'</svg></div>';
  }
  function diagnose(q,a,b,shown){
    const reason='Ha restat el valor absolut en lloc de sumar l’oposat',options=[reason,'Ha canviat el signe del primer nombre','Ha dividit els dos nombres'];
    const f=[{label:'Motiu de l’error',value:reason,options},number('Resultat correcte',a-b)];
    return ex(q+' Un alumne escriu '+fmt(a)+' − ('+fmt(b)+') = '+fmt(shown)+'. Tria el motiu de l’error i dona el resultat corregit.',f.map(value).join('; '),
      [options[1]+'; '+fmt(a-b),options[2]+'; '+fmt(a-b),reason+'; '+fmt(shown)],
      'En una resta només es canvia el signe del segon nombre quan la convertim en suma.',
      fmt(a)+' − ('+fmt(b)+') = '+fmt(a)+' + '+fmt(-b)+' = '+fmt(a-b)+'.','errors-signes','E15',
      {oracle:'diagnose',a,b,reason},{model:fields(...f)});
  }
  const orders=(a,b,c)=>[[a,b,c],[a,c,b],[b,a,c],[b,c,a],[c,a,b],[c,b,a]];
  function orderCase(a,lo,hi,d,want){
    const o=orders(...d),v=o.filter(paths=>{let p=a;return paths.every(m=>{p+=m;return p>=lo&&p<=hi;});});
    const p='Comences a '+fmt(a)+' i has d’aplicar cadascun dels canvis '+d.map(sg).join(', ')+' una vegada. Cap posició intermèdia o final pot sortir de ['+fmt(lo)+'; '+fmt(hi)+']. ';
    const solution='Ordres vàlids: '+(v.map(x=>x.map(sg).join(' → ')).join(' o ')||'cap')+'.';
    if(want==='one'){
      if(v.length!==1)throw Error('Cal un ordre únic');
      const f=v[0].map((n,i)=>number('Moviment '+(i+1),n));
      return ex(p+'Escriu els tres moviments de l’únic ordre vàlid.',f.map(value).join('; '),o.filter(x=>x!==v[0]).map(line),
        'Controla els límits després de cada moviment, no només al final.',solution,'moviments-limits','E09',{oracle:'orders',a,lo,hi,d,want},{model:fields(...f)});
    }
    return ex(p+'Quants ordres diferents respecten els límits?',v.length,[0,3,6,2],'Comprova les sis permutacions, pas a pas.',solution,
      'moviments-limits','E09',{oracle:'orders',a,lo,hi,d,want});
  }
  const tasks=[
    task('comparar-i-ordenar-enters',1,[
      ['comparar-dos-negatius',()=>comparison(-rnd(9,15),-rnd(2,7))],
      ['comparar-valors-a-banda-i-banda-de-zero',()=>comparison(rnd(2,7),-rnd(2,10))],
      ['ordenar-incloent-el-zero',()=>{
        const a=[-rnd(6,12),-rnd(2,5),0,rnd(2,8)],w=[a.slice().reverse(),[a[1],a[0],a[2],a[3]],[a[0],a[1],a[3],a[2]]];
        return ex('Ordena de menor a major: <b>'+line(mix(a))+'</b>.',a.map(fmt).join(' < '),w.map(v=>v.map(fmt).join(' < ')),
          'Els negatius van abans de zero i el negatiu de mòdul més gran queda més a l’esquerra.',a.map(fmt).join(' &lt; ')+'.','recta','E01',
          {oracle:'order',a},{model:{kind:'order',values:a,separator:'<'},hint:'Separa els nombres amb &lt;.'});
      }]
    ]),
    task('sumar-enters',1,[
      ['dos-negatius',()=>sum(-rnd(3,8),-rnd(3,9),'Suma els mòduls i conserva el signe negatiu.')],
      ['signes-diferents-resultat-negatiu',()=>sum(rnd(2,6),-rnd(8,14),'Resta els mòduls i posa el signe del nombre amb més valor absolut.')],
      ['suma-doposats-es-zero',()=>{const n=rnd(4,11);return sum(-n,n,'Els nombres oposats es compensen.');}]
    ]),
    task('restar-enters',1,[
      ['restar-un-negatiu-dun-positiu',()=>sub(rnd(3,8),-rnd(4,9),'Canvia el signe del nombre que restes i suma.')],
      ['restar-entre-dos-negatius',()=>sub(-rnd(8,13),-rnd(3,7),'Conserva el primer signe i substitueix la resta del negatiu per una suma.')],
      ['restar-un-positiu-i-creuar-el-zero',()=>sub(rnd(2,5),rnd(6,11),'Restar una quantitat més gran et porta a l’esquerra de zero.')]
    ]),
    task('multiplicar-enters',1,[
      ['dos-factors-negatius',()=>mul(-rnd(2,7),-rnd(3,8),'Dos factors negatius donen producte positiu.')],
      ['dos-factors-de-signe-diferent',()=>mul(-rnd(3,8),rnd(4,9),'Amb signes diferents, el producte és negatiu.')],
      ['factor-zero',()=>mul(rnd(3,9)*-1,0,'Qualsevol enter multiplicat per zero dona zero.')]
    ]),
    task('aplicar-un-canvi-signe',1,[
      ['temperatura-que-puja-des-de-negatiu',()=>{
        const a=-rnd(3,7),d=rnd(8,12);return movements('El termòmetre marca '+fmt(a)+' °C i puja '+d+' graus. Quina temperatura marca al final?',a,[d],'moviments','E05');
      }],
      ['baixar-des-del-nivell-positiu',()=>{
        const a=rnd(2,4),d=rnd(5,8);return movements('L’ascensor és a la planta '+a+'. Baixa '+d+' plantes (la planta baixa és 0). A quina planta acaba?',a,[-d],'moviments','E05');
      }],
      ['avancar-cap-a-la-dreta-en-recta',()=>{
        const a=-rnd(9,14),d=rnd(2,6);return movements('A la recta, partim de '+fmt(a)+' i avancem '+d+' unitats cap a la dreta. A quina posició arribem?',a,[d],'moviments','E05');
      }]
    ]),
    task('combinar-canvis-signes',2,[
      ['pujada-i-baixada-de-temperatura',()=>{
        const a=-rnd(4,9),u=rnd(6,11),d=rnd(2,7);return movements('Al matí hi ha '+fmt(a)+' °C. Puja '+u+' graus i després en baixa '+d+'. Quants graus marca al final?',a,[u,-d],'problemes','E06');
      }],
      ['successio-de-carrecs-i-ingres',()=>{
        const a=rnd(10,18),d=rnd(20,27),u=rnd(8,14),w=rnd(3,7);
        return movements('Un saldo de '+a+' € rep un càrrec de '+d+' €, un ingrés de '+u+' € i un últim càrrec de '+w+' €. Quin és el saldo final?',a,[-d,u,-w],'problemes','E06');
      }],
      ['canvis-en-una-recta-amb-tres-moviments',()=>{
        const a=-rnd(3,6),u=rnd(7,11),d=rnd(4,6);return movements('A la recta partim de '+fmt(a)+'. Avancem '+u+' a la dreta, '+d+' a l’esquerra i dues unitats més a l’esquerra. On acabem?',a,[u,-d,-2],'moviments','E06');
      }]
    ]),
    task('valor-absolut-i-distancia',1,[
      ['distancia-des-de-negatiu-fins-a-zero',()=>{
        const a=-rnd(3,11);return ex('Quina distància hi ha entre '+fmt(a)+' i 0?',Math.abs(a),[a,0,Math.abs(a)+1],
          'Una distància no pot ser negativa.','|'+fmt(a)+'| = '+Math.abs(a)+'.','valor-absolut','E07',{oracle:'abs',a});
      }],
      ['distancia-entre-costats-oposats',()=>{
        const a=-rnd(3,8),b=rnd(4,9);return ex('Quina distància separa '+fmt(a)+' de '+b+' a la recta?',Math.abs(b-a),[a+b,a-b,b],
          'Compta les unitats de cada costat de zero.','La distància és |'+b+' − ('+fmt(a)+')| = '+Math.abs(b-a)+'.','distancia-enters','E10',{oracle:'dist',a,b});
      }],
      ['identificar-el-negatiu-a-una-distancia-donada',()=>{
        const d=rnd(5,13);return ex('Quin enter <b>negatiu</b> està a '+d+' unitats de zero?',-d,[d,0,1-d],
          'La distància dona el valor absolut; «negatiu» tria el costat.','El punt és '+fmt(-d)+'.','valor-absolut','E07',{oracle:'negative',d});
      }]
    ]),
    task('posicio-i-desplacament-net',2,[
      ['final-negatiu-amb-canvi-positiu',()=>{
        const a=-rnd(12,17);return net('Partim de '+fmt(a)+', fem +7 i després −2.',a,[7,-2]);
      }],
      ['moviments-que-es-compensen',()=>{
        const a=rnd(2,8);return net('Un ascensor parteix de la planta '+a+', puja sis plantes, en baixa quatre i en baixa dues més.',a,[6,-4,-2]);
      }],
      ['travessar-zero-amb-canvi-negatiu',()=>{
        const a=rnd(2,5);return net('A la recta partim de '+a+', avancem dues posicions a la dreta i després deu a l’esquerra.',a,[2,-10]);
      }]
    ]),
    task('ordenar-moviments-amb-restriccions',3,[
      ['comptar-ordres-en-interval-amb-negatius',()=>orderCase(0,-3,5,[4,-5,2],'count')],
      ['trobar-lunic-ordre-permes',()=>orderCase(1,0,4,[3,-4,2],'one')],
      ['comptar-amb-dos-moviments-negatius',()=>orderCase(3,-1,7,[-5,4,-2],'count')]
    ]),
    task('trobar-oposat-additiu',1,[
      ['oposat-dun-positiu',()=>{
        const a=rnd(3,12);return ex('Quin és l’oposat de '+a+'?',-a,[a,0,1-a],'L’oposat ha de donar zero quan el sumes al nombre.','L’oposat és '+fmt(-a)+'.','oposat','E11',{oracle:'opposite',a});
      }],
      ['oposat-dun-negatiu',()=>{
        const a=-rnd(3,13);return ex('Quin nombre sumat a '+fmt(a)+' dona zero?',-a,[a,0,a-1],'Busca l’enter de signe contrari amb el mateix mòdul.','Sumar '+fmt(-a)+' compensa '+fmt(a)+'.','oposat','E11',{oracle:'opposite',a});
      }],
      ['oposat-de-zero',()=>ex('Quin és l’oposat de 0?',0,['1','−1','2'],'Zero ja és a l’origen i no té signe.','0 + 0 = 0, de manera que zero és el seu mateix oposat.','oposat','E11',{oracle:'opposite',a:0})]
    ]),
    task('llegir-escala-de-recta',1,[
      ['llegir-un-punt-negatiu-a-passos-iguals',()=>{
        const a=-16,d=4,k=2;return ex('Quina coordenada té P?'+svg(a,d,[0,1],k),a+d*k,[a-d*k,a+d*k+1,-a-d*k],
          'El pas és la diferència entre les dues etiquetes.','Cada pas val 4 i P és dos passos a la dreta de −16: −8.','recta-graduada','E12',{oracle:'line',a,d,k});
      }],
      ['deduir-salt-amb-marques-distants',()=>{
        const a=-10,d=5;return ex('Cada parell de marques consecutives té el mateix salt. Quin és aquest salt?'+svg(a,d,[0,4],-1),d,[4,10,20],
          'Divideix la diferència de les etiquetes entre el nombre d’intervals.','Entre −10 i 10 hi ha quatre salts: 20 ÷ 4 = 5.','recta-graduada','E12',
          {oracle:'scale',a,b:a+4*d,k:4});
      }],
      ['llegir-un-punt-a-lesquerra-de-les-etiquetes',()=>{
        const a=-12,d=3,k=1;return ex('Quina coordenada té el punt P?'+svg(a,d,[3,4],k),a+d*k,[-a-d*k,a+d*(k+1),a+d*(k-1)],
          'Primer dedueix l’escala i després segueix-la cap a l’esquerra.','De −3 a P retrocedeixes dos salts de 3: −9.','recta-graduada','E12',{oracle:'line',a,d,k});
      }]
    ]),
    task('reconstruir-operand-additiu',2,[
      ['recuperar-posicio-inicial',()=>{
        const end=-rnd(2,6),d=8;return ex('Després de pujar '+d+' graus, la temperatura final és '+fmt(end)+' °C. Quina era la temperatura inicial?',end-d,[end+d,end,-end],
          'Desfés la pujada amb una baixada igual.','La temperatura inicial és '+fmt(end)+' − '+d+' = '+fmt(end-d)+'.','valor-inicial','E13',{oracle:'diff',a:end,b:d});
      }],
      ['trobar-el-sumand-desconegut',()=>{
        const a=-rnd(7,12),z=rnd(2,6);return ex('Quin enter falta a <b>('+fmt(a)+') + □ = '+z+'</b>?',z-a,[a-z,z+a,z],
          'Resta el primer sumand del resultat.','El valor és '+z+' − ('+fmt(a)+') = '+(z-a)+'.','operacio-incompleta','E14',{oracle:'diff',a:z,b:a});
      }],
      ['trobar-el-subtrahend-desconegut',()=>{
        const a=-rnd(3,9),z=rnd(2,6);return ex('Quin enter falta a <b>('+fmt(a)+') − □ = '+z+'</b>?',a-z,[z-a,a+z,a],
          'El nombre restat és la posició inicial menys el resultat.','El valor és '+fmt(a)+' − '+z+' = '+fmt(a-z)+'.','operacio-incompleta','E14',{oracle:'diff',a,b:z});
      }]
    ]),
    task('diagnosticar-resta-de-negatiu',2,[
      ['diagnosticar-des-dun-positiu',()=>diagnose('Revisa un càlcul amb primer terme positiu.',7,-3,4)],
      ['diagnosticar-entre-dos-negatius',()=>diagnose('Revisa els signes de l’afirmació.',-9,-4,-13)],
      ['diagnosticar-un-calcul-que-hauria-de-creuar-zero',()=>diagnose('Revisa el càlcul: el resultat correcte ha de tenir el signe adequat.',-3,-8,-11)]
    ]),
    task('reflectir-respecte-dun-punt',2,[
      ['reflectir-a-traves-de-zero',()=>{
        const a=-rnd(6,11),p=0,r=2*p-a;return ex('Reflecteix el punt '+fmt(a)+' respecte de zero. A quina coordenada arriba?',r,[a,0,r+1],
          'Mantén la mateixa distància al centre i canvia’n el costat.','El reflex és '+r+'.','simetria','E16',{oracle:'reflection',a,p});
      }],
      ['reflectir-respecte-dun-centre-negatiu',()=>{
        const a=rnd(2,5),p=-rnd(2,5),r=2*p-a;return ex('El centre de simetria és '+fmt(p)+' i el punt original és '+a+'. Quina és la coordenada del reflex?',r,
          [-a,a+p,a-p],'Calcula primer la distància del punt al centre.','El reflex és 2 × ('+fmt(p)+') − '+a+' = '+fmt(r)+'.','simetria','E16',{oracle:'reflection',a,p});
      }],
      ['reflectir-dos-punts-ordenats',()=>{
        const p=3,a=-2,c=6,x=2*p-a,y=2*p-c,f=[number('Reflex del primer punt',x),number('Reflex del segon punt',y)];
        return ex('Reflecteix els punts −2 i 6 respecte de 3. Escriu primer el reflex de −2 i després el de 6.',f.map(value).join('; '),
          [line([y,x]),line([x,y-1]),line([a,c])],
          'Aplica la mateixa construcció a cada punt i respecta l’ordre dels dos resultats.',
          'El reflex de −2 és 8 i el de 6 és 0.','simetria','E16',{oracle:'reflectionPair',a,c,p},{model:fields(...f)});
      }]
    ]),
    task('operacions-combinades-amb-enters',2,[
      ['producte-despres-de-restar-un-negatiu',()=>{
        const a=-3,z=5,c=-2,d=4,r=a*(z-c)+d;
        return ex('Calcula <b>(−3) × [5 − (−2)] + 4</b>.',r,[-a*(z-c)+d,a*(z+c)+d,a*(z-c+d)],
          'Resol la resta del claudàtor abans del producte.','5 − (−2) = 7; (−3) × 7 + 4 = −17.','combinades','E17',{oracle:'combined1',a,z,c,d});
      }],
      ['sumar-abans-de-multiplicar-dins-parentesi',()=>{
        const a=-rnd(5,8),z=rnd(2,4),c=-rnd(2,5),d=rnd(2,7),r=(a+z)*c-d;
        return ex('Calcula <b>[('+fmt(a)+') + '+z+'] × ('+fmt(c)+') − '+d+'</b>.',r,[a+z*c-d,(a+z)*(-c)-d,(a+z)*c+d],
          'Primer suma dins els claudàtors i aplica el signe del producte.','El claudàtor val '+fmt(a+z)+' i el resultat final és '+fmt(r)+'.','combinades','E17',{oracle:'combined2',a,z,c,d});
      }],
      ['producte-amb-negatius-abans-de-la-suma',()=>{
        const a=rnd(4,8),z=-rnd(2,5),c=-rnd(2,4),d=rnd(7,12),r=a+z*c-d;
        return ex('Calcula <b>'+a+' + ('+fmt(z)+') × ('+fmt(c)+') − '+d+'</b>.',r,[(a+z)*c-d,a-z*c-d,a+z*c+d],
          'Fes primer el producte i recorda que dos signes negatius donen positiu.','El producte és '+z+' × '+c+' = '+z*c+'; el resultat final és '+fmt(r)+'.',
          'combinades','E17',{oracle:'combined3',a,z,c,d});
      }]
    ])
  ];
  root.MINumericMasteryEnters=Object.freeze({key,tasks,
    create:()=>root.MIPracticeMastery.create(tasks,{key}),
    restart:()=>{root.MIPracticeMastery.clear(key);return root.MIPracticeMastery.create(tasks,{key});}
  });
})(window);
