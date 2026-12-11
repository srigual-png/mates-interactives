/* Onze famílies validades del tema MCD i mcm. */
(function(root){
  'use strict';
  const key='mi.1eso.numeric.mcmmcd.domini.v1';
  const M=root.MIMcdMcm,D=root.MIDivisibilitat;
  const rnd=(a,b)=>a+Math.floor(Math.random()*(b-a+1));
  const pick=a=>a[rnd(0,a.length-1)];
  const range=(a,b)=>Array.from({length:b-a+1},(_,i)=>a+i);
  function mix(a){const out=a.slice();for(let i=out.length-1;i>0;i--){const j=rnd(0,i);[out[i],out[j]]=[out[j],out[i]];}return out;}
  const gcd=(a,b)=>b?gcd(b,a%b):a;
  const lcm=(a,b)=>a/gcd(a,b)*b;
  const task=(family,level,rows)=>({id:family,family,level,cases:rows.map(([id,make])=>({id,make}))});
  const number=(label,value,unit)=>({label,value,unit});
  const list=(label,value)=>({label,value,list:true});
  const factor=(label,value)=>({label,value,factor:true});
  const choice=(label,value,options)=>({label,value,options});
  function factorText(n){
    if(n===1)return '1';
    const a=[];
    for(let d=2;d<=n;d++){
      let e=0;while(n%d===0){n/=d;e++;}
      if(e)a.push(e===1?String(d):d+'^'+e);
    }
    return a.join(' × ');
  }
  const value=f=>f.list?f.value.join(', '):f.factor?factorText(f.value):String(f.value)+(f.unit?' '+f.unit[0]:'');
  const output=a=>a.map(value).join('; ');
  function ex(q,fields,w,h,s,anchor,type,facts){
    const c=output(fields),check=x=>M.matches(fields,x),alternatives=[];
    fields.forEach((f,i)=>{
      if(f.options){for(const v of f.options)if(v!==f.value)alternatives.push(output(fields.map((x,j)=>i===j?{...x,value:v}:x)));}
      else if(f.list){alternatives.push(output(fields.map((x,j)=>i===j?{...x,value:[...x.value,Math.max(...x.value)+1]}:x)));}
      else for(const delta of [1,2,3])alternatives.push(output(fields.map((x,j)=>i===j?{...x,value:x.value+delta}:x)));
    });
    const wrong=[...new Set([...w,...alternatives].map(v=>Array.isArray(v)?output(v):String(v)))].filter(x=>!check(x));
    if(wrong.length<3)throw new Error('Falten distractors de MCD i mcm');
    return {topicId:'mcmmcd',type,question:q,correct:c,options:mix([c,...wrong.slice(0,3)]),guide:[h],solution:Array.isArray(s)?s:[s],
      mcmFields:fields,mcmOptionLabels:fields.map(f=>f.label),mcmTheory:anchor,theoryAnchor:anchor,masteryOpenCheck:check,facts};
  }
  const pair=(a,b)=>[number('MCD',gcd(a,b)),number('mcm',lcm(a,b))];
  function gcFactors(a,kind,step){
    const g=a.reduce(kind==='MCD'?gcd:lcm),anchor=kind==='MCD'?'mcd-factors':'mcm-factors',type=kind==='MCD'?'A1':'A2';
    const q='Calcula el '+kind+' de '+a.join('; ')+'. Indica el producte de factors primers i el seu valor.'+
      (g===1?' Si no hi ha factors comuns, escriu 1 com a producte.':'')+
      '<br>'+a.map(n=>n+' = '+factorText(n)).join('<br>');
    return ex(q,[factor('Factors primers',g),number(kind,g)],[[factor('Factors',g+1),number(kind,g+1)],
      [factor('Factors',a[0]),number(kind,a[0])],[factor('Factors',g),number(kind,g+1)]],
      step,[...a.map(n=>n+' = '+factorText(n)),kind+' = '+factorText(g)+' = '+g+'.'],anchor,type,{oracle:'factors',a,kind});
  }
  function context(a,b,sync){
    const kind=sync?'mcm':'MCD',n=sync?lcm(a,b):gcd(a,b);
    const reason=sync?'Primer múltiple positiu comú':'Divisor comú més gran';
    const options=['Divisor comú més gran','Primer múltiple positiu comú','Qualsevol divisor comú'];
    const q=sync?'Dues alarmes comencen alhora. Una sona cada '+a+' minuts i l’altra cada '+b+' minuts. D’aquí a quants minuts coincidiran per primer cop?':
      'Volem repartir '+a+' fitxes blaves i '+b+' de verdes en el màxim nombre de lots iguals, sense sobrants. Quants lots podem fer?';
    return {q,kind,n,reason,options};
  }
  function solveKinds(a,b,sync,q){
    const c=context(a,b,sync),other=sync?'MCD':'mcm',alt=c.options.find(x=>x!==c.reason);
    return ex((q||c.q)+' Indica també l’operació i la raó abans del resultat.',
      [choice('Operació',c.kind,['MCD','mcm']),choice('Per què?',c.reason,c.options),number('Resultat',c.n)],
      [other+'; '+alt+'; '+c.n,c.kind+'; '+alt+'; '+c.n,c.kind+'; '+c.reason+'; '+(c.n+1)],
      'La raó depèn de si busques un divisor o un múltiple compartit.','Cal el '+c.kind+' perquè busquem el '+c.reason.toLowerCase()+': el resultat és '+c.n+'.',
      'triar-mcd-mcm','P4',{oracle:'choose',a,b,sync});
  }
  function shifted(a,startA,b,startB,after,clock=false){
    const first=range(Math.max(startA,startB,after+1),Math.max(startA,startB,after+1)+lcm(a,b)).find(t=>(t-startA)%a===0&&(t-startB)%b===0);
    if(first===undefined)throw new Error('No hi ha coincidència');
    const q='A comença al minut '+startA+' i es repeteix cada '+a+' minuts; B comença al minut '+startB+' i es repeteix cada '+b+' minuts. '+
      (clock?'Quants minuts falten des del minut '+after+' fins a la primera coincidència estrictament posterior?':
        'En quin minut coincidiran per primer cop estrictament després del minut '+after+'?');
    const result=clock?first-after:first;
    return ex(q,[number(clock?'Minuts que falten':'Minut de coincidència',result,['minuts'])],
      [lcm(a,b),first+a,first+b,result+1].map(String),'Enumera els minuts de cada sèrie a partir del seu inici, no des del minut zero.',
      'La primera coincidència estrictament posterior és el minut '+first+(clock?'; això és '+result+' minuts després del llindar.':'.'),
      'coincidencies-desfasades','A6',{oracle:'shift',a,startA,b,startB,after,clock});
  }
  const tasks=[
    task('llistar-divisors-comuns',1,[
      ['trobar-tota-la-interseccio',()=>{
        const a=pick([18,24,30]),b=18===a?30:36,v=D.divisors(a).filter(x=>b%x===0);
        return ex('Llista tots els divisors positius comuns de '+a+' i '+b+'.',[list('Divisors comuns',v)],
          [[list('',v.slice(1))],[list('',D.divisors(a))],[list('',[...v,a+b])]],'Troba els divisors de cada nombre i conserva només els compartits.',
          'La intersecció és '+v.join(', ')+'.','divisors-comuns','P1',{oracle:'commonDiv',a,b,proper:false});
      }],
      ['excloure-un-extrem-del-recompte',()=>{
        const a=pick([30,42,66]),b=a*2,v=D.divisors(a).filter(x=>x!==1);
        return ex('Llista tots els divisors comuns de '+a+' i '+b+', <b>exceptuant l’1</b>.',[list('Divisors comuns diferents d’1',v)],
          [[list('',D.divisors(a))],[list('',v.slice(1))],[list('',[...v,b])]],'Si un nombre divideix l’altre, tots els divisors del petit són comuns; treu l’1.',
          'La llista que es demana és '+v.join(', ')+'.','divisors-comuns','P1',{oracle:'commonDiv',a,b,proper:true});
      }],
      ['reconeixer-cap-divisor-comu-excepte-u',()=>{
        const a=pick([7,11,13]),b=a+1;
        return ex('Quants divisors positius tenen en comú '+a+' i '+b+'?', [number('Nombre de divisors comuns',1)],
          ['0','2','3'],'Són consecutius: qualsevol divisor comú també hauria de dividir la diferència 1.',
          'Només tenen l’1 en comú.','divisors-comuns','P1',{oracle:'commonCount',a,b});
      }]
    ]),
    task('llistar-multiples-comuns-positius',1,[
      ['llistar-fins-a-limit-inclusiu',()=>{
        const a=4,b=6,lim=12*rnd(2,4),v=range(1,lim).filter(n=>n%a===0&&n%b===0);
        return ex('Llista els múltiples comuns <b>positius</b> de 4 i 6 fins a '+lim+', inclòs.',[list('Múltiples comuns',v)],
          [[list('',[0,...v])],[list('',v.slice(0,-1))],[list('',[...v,lim+12])]],
          'El zero no compta i el límit sí que hi pot entrar.','Els admissibles són '+v.join(', ')+'.','multiples-comuns','P2',{oracle:'commonMult',a,b,lo:1,hi:lim});
      }],
      ['llistar-en-un-interval-amb-inici-no-nul',()=>{
        const a=3,b=5,lo=pick([16,17,18]),hi=61,v=range(lo,hi).filter(n=>n%a===0&&n%b===0);
        return ex('Llista els múltiples comuns de 3 i 5 entre '+lo+' i '+hi+', inclosos.',[list('Múltiples comuns dins l’interval',v)],
          [[list('',[15,...v])],[list('',v.slice(1))],[list('',[...v,75])]],'Cal comprovar també l’extrem inferior: 15 queda fora.','Hi entren '+v.join(', ')+'.','multiples-comuns','P2',
          {oracle:'commonMult',a,b,lo,hi});
      }],
      ['comptar-coincidencies-positives',()=>{
        const a=5,b=7,hi=35*rnd(2,4)+4,n=Math.floor(hi/35);
        return ex('Quants múltiples comuns positius tenen 5 i 7 fins a '+hi+'?',[number('Quantitat',n)],
          [n+1,n-1,hi],'Troba cada coincidència fins al límit i no comptis el zero.','Surten cada 35 unitats; n’hi ha '+n+'.','multiples-comuns','P2',
          {oracle:'commonMultCount',a,b,hi});
      }]
    ]),
    task('reconeixer-relacions-especials-mcd-mcm',1,[
      ['un-operand-multiple-de-laltre',()=>{
        const a=rnd(4,9),b=a*rnd(2,5);
        return ex(b+' és múltiple de '+a+'. Indica el MCD i el mcm sense factoritzar.',pair(a,b),[[number('MCD',b),number('mcm',a)],'1; '+b,a+'; '+a*b],
          'El petit divideix el gran i el gran ja és múltiple dels dos.','El MCD és '+a+' i el mcm és '+b+'.','casos-especials','P3',{oracle:'pair',a,b});
      }],
      ['parella-de-coprimers',()=>{
        const a=pick([5,7,9]),b=a+1;return ex(a+' i '+b+' només tenen l’1 com a divisor comú. Escriu el MCD i el mcm.',pair(a,b),
          ['1; '+(a+b),a+'; '+a*b,b+'; '+a],'Si són coprimers, el mcm és el producte.','MCD = 1, mcm = '+a+' × '+b+' = '+a*b+'.','casos-especials','P3',{oracle:'pair',a,b});
      }],
      ['dos-operands-iguals',()=>{
        const n=rnd(7,15);return ex('Quins són el MCD i el mcm de dos nombres que valen tots dos '+n+'?',pair(n,n),['1; '+n,n+'; '+(2*n),n+'; '+n*n],
          'El nombre mateix és alhora el divisor més gran i el primer múltiple positiu.','Tots dos resultats són '+n+'.','casos-especials','P3',{oracle:'pair',a:n,b:n});
      }]
    ]),
    task('calcular-mcd-amb-factors-primers',2,[
      ['aplicar-exponent-minim-en-dos-factors',()=>gcFactors(pick([[36,48],[24,54],[18,72]]),'MCD','Conserva els factors comuns amb l’exponent més petit.')],
      ['excloure-un-factor-primer-no-comu',()=>gcFactors(pick([[20,28],[45,63],[50,70]]),'MCD','Descarta els factors primers que només apareixen en un dels nombres.')],
      ['producte-buit-de-dos-coprimers',()=>gcFactors(pick([[8,27],[16,49],[25,81]]),'MCD','No hi ha cap primer comú: el producte buit és 1.')]
    ]),
    task('calcular-mcm-amb-factors-primers',2,[
      ['unir-primer-exclusiu-i-exponent-major',()=>gcFactors(pick([[12,20],[18,28],[24,30]]),'mcm','Inclou cada primer amb l’exponent més gran.')],
      ['combinar-tres-operands',()=>gcFactors(pick([[12,18,20],[8,12,15],[9,12,14]]),'mcm','Compara cada exponent entre els tres nombres, no només entre dos.')],
      ['reconstruir-mcm-amb-exponents-distribuits',()=>gcFactors(pick([[72,108],[48,108],[80,100]]),'mcm','El màxim exponent de cada primer pot venir d’un nombre diferent.')]
    ]),
    task('sincronitzar-inicis-simultanis',2,[
      ['dues-alarmes-des-del-mateix-inici',()=>{
        const a=pick([4,6,8]),b=10,n=lcm(a,b);return ex('Dues alarmes sonen juntes ara i després cada '+a+' o '+b+' minuts respectivament. Quan tornaran a coincidir per primer cop?',
          [number('Minuts fins a coincidir',n,['minuts'])],[String(gcd(a,b)),String(a+b),String(n*2)],'Des de l’inici comú, busca el primer múltiple comú positiu.','mcm('+a+', '+b+') = '+n+' minuts.','coincidencies','A3',
          {oracle:'sync',a:[a,b],offset:0});
      }],
      ['tres-esdeveniments-coincidents',()=>{
        const a=pick([[4,6,10],[3,4,10],[5,6,8]]),n=a.reduce(lcm);
        return ex('Tres avisos comencen junts i es repeteixen cada '+a.join(', ')+' minuts. Quants minuts passaran fins que tornin a coincidir tots tres?',
          [number('Minuts',n,['minuts'])],[String(lcm(a[0],a[1])),String(a.reduce((x,y)=>x+y)),String(n*2)],
          'La coincidència ha de ser múltiple dels tres períodes.','El mcm dels tres és '+n+'.','coincidencies','A3',{oracle:'sync',a,offset:0});
      }],
      ['calcular-minut-de-rellotge-des-duna-referencia',()=>{
        const offset=pick([3,5,7]),a=6,b=8,n=offset+lcm(a,b);
        return ex('Dues rutes surten alhora al minut '+offset+' d’un cronòmetre i es repeteixen cada 6 i 8 minuts. En quin minut del cronòmetre tornaran a sortir juntes per primer cop?',
          [number('Minut del cronòmetre',n)],['24',String(offset+6+8),String(n+6)],'Busca el temps que dura l’espera i suma’l al minut inicial.',
          'El mcm és 24 minuts; '+offset+' + 24 = '+n+'.','coincidencies','A3',{oracle:'sync',a:[a,b],offset});
      }]
    ]),
    task('maximitzar-repartiment-o-tall',2,[
      ['formar-lots-i-coneixer-ne-el-contingut',()=>{
        const g=rnd(3,8),a=g*3,b=g*5;
        return ex('Amb '+a+' fitxes blaves i '+b+' de verdes, volem fer tants lots idèntics com sigui possible i sense sobrants. Dona el nombre de lots i les fitxes de cada color per lot.',
          [number('Lots',g),number('Blaves per lot',3),number('Verdes per lot',5)],['1; '+a+'; '+b,g+'; 5; 3',a+'; 1; '+b],
          'El nombre de lots ha de dividir les dues quantitats.','El MCD és '+g+'; cada lot conté 3 blaves i 5 verdes.','lots','A4',{oracle:'maxGroup',a,b,kind:'all'});
      }],
      ['tallar-igual-i-comptar-total-de-trossos',()=>{
        const g=rnd(4,9),a=g*5,b=g*7;
        return ex('Tallem dues cordes de '+a+' i '+b+' cm en trossos iguals tan llargs com sigui possible, sense sobrants. Quants trossos hi haurà en total?',
          [number('Trossos',12,['trossos'])],[String(g),'5','7'],'Busca la longitud màxima comuna i després suma els trossos de cada corda.',
          'La longitud és '+g+' cm; s’obtenen 5 + 7 = 12 trossos.','talls','A5',{oracle:'maxGroup',a,b,kind:'pieces'});
      }],
      ['repartir-tres-quantitats-al-mateix-temps',()=>{
        const g=rnd(3,8),a=g*4,b=g*6,c=g*9;
        return ex('Repartim '+a+' retoladors, '+b+' llapis i '+c+' bolígrafs en lots idèntics i sense sobrants. Quin és el nombre màxim de lots si cada lot té articles dels tres tipus?',
          [number('Lots',g,['lots'])],[String(2*g),String(3*g),String(a+b+c)],'El nombre de lots ha de dividir les tres quantitats.',
          'El màxim divisor comú de les tres quantitats és '+g+'.','lots','A4',{oracle:'threeGroups',a,b,c});
      }]
    ]),
    task('triar-i-justificar-mcd-o-mcm',2,[
      ['justificar-per-que-cal-mcm',()=>solveKinds(8,12,true)],
      ['justificar-per-que-cal-mcd',()=>solveKinds(24,36,false)],
      ['decidir-una-quantitat-minima-de-grups-alternatius',()=>solveKinds(6,9,true,
        'Un club vol el mateix nombre de persones per poder formar equips exactes de 6 o de 9, sense ningú fora. Quin és el mínim de persones?')]
    ]),
    task('diagnosticar-seleccio-de-factors',2,[
      ['detectar-maxim-usat-en-lloc-de-minim',()=>{
        const reason='Ha pres l’exponent més gran del factor 2',options=[reason,'Ha oblidat el factor 3','Ha sumat els dos operands'];
        return ex('18 = 2 × 3² i 12 = 2² × 3. Algú calcula que el MCD és 2² × 3. Quin error ha fet i quin és el MCD correcte?',
          [choice('Error',reason,options),number('MCD correcte',6)],[options[1]+'; 6',options[2]+'; 6',reason+'; 12'],
          'Per al MCD es pren l’exponent més petit dels factors comuns.','Cal 2¹ × 3¹ = 6.','errors-factors','P6',{oracle:'diagnose',a:18,b:12,kind:'MCD',reason});
      }],
      ['detectar-factor-exclusiu-omes',()=>{
        const reason='Hi falta el factor 5',options=[reason,'S’ha usat l’exponent més gran del 2','S’hi ha afegit un 7'];
        return ex('12 = 2² × 3 i 20 = 2² × 5. Algú calcula que el mcm és 2² × 3. Quin error hi ha i quin és el mcm correcte?',
          [choice('Error',reason,options),number('mcm correcte',60)],[options[1]+'; 60',options[2]+'; 60',reason+'; 12'],
          'El mcm necessita factors de tots dos nombres.','Cal afegir el factor 5: 2² × 3 × 5 = 60.','errors-factors','P6',{oracle:'diagnose',a:12,b:20,kind:'mcm',reason});
      }],
      ['detectar-factor-exclusiu-inclos-al-mcd',()=>{
        const reason='El factor 3 no és comú',options=[reason,'El 2 no és un factor primer','Cal usar l’exponent més gran del 2'];
        return ex('12 = 2² × 3 i 20 = 2² × 5. Algú calcula que el MCD és 2² × 3. Quin error hi ha i quin és el MCD correcte?',
          [choice('Error',reason,options),number('MCD correcte',4)],[options[1]+'; 4',options[2]+'; 4',reason+'; 12'],
          'Per al MCD compten només els factors que comparteixen.','El 3 només apareix a 12. El MCD és 2² = 4.','errors-factors','P6',{oracle:'diagnose',a:12,b:20,kind:'MCD',reason});
      }]
    ]),
    task('coincidencies-periodiques-desfasades',3,[
      ['respectar-el-llindar-estricte',()=>shifted(6,0,4,2,6)],
      ['reconstruir-el-temps-que-falta',()=>shifted(5,1,7,3,18,true)],
      ['detectar-que-no-hi-ha-coincidencia',()=>{
        const no='No coincidiran',opts=[no,'Coincidiran al minut 12','Coincidiran al minut 13','Coincidiran al minut 24'];
        return ex('A comença al minut 0 i es repeteix cada 6 minuts. B comença al minut 1 i es repeteix cada 4 minuts. Es trobaran en algun moment?',
          [choice('Coincidència',no,opts)],opts.slice(1),'Fixa’t si cada sèrie produeix minuts parells o senars.',
          'A sempre sona en minuts parells; B, en minuts senars. Mai no coincideixen.','coincidencies-desfasades','A6',{oracle:'noShift',a:6,startA:0,b:4,startB:1});
      }]
    ]),
    task('reconstruir-operand-amb-mcd-o-mcm',3,[
      ['trobar-operand-per-un-mcd-donat',()=>{
        const a=12,target=6,lo=13,hi=25,n=18;
        return ex('Quin enter de '+lo+' a '+hi+' té MCD '+target+' amb '+a+'?',[number('Operand',n)],['24','12','20'],
          'L’operand és múltiple del MCD; després cal verificar el valor exacte del MCD amb 12.',
          'Els candidats múltiples de 6 són 18 i 24. MCD(12, 18)=6, però MCD(12, 24)=12.','operand-desconegut','P5',{oracle:'operand',a,target,lo,hi,kind:'MCD'});
      }],
      ['trobar-operand-per-un-mcm-donat',()=>{
        const a=12,target=36,lo=10,hi=20,n=18;
        return ex('Quin enter de '+lo+' a '+hi+' té mcm '+target+' amb '+a+'?',[number('Operand',n)],['12','16','20'],
          'L’operand ha de ser divisor de 36; comprova el mcm dels candidats.','Els candidats són 12 i 18. Només mcm(12, 18) = 36.','operand-desconegut','P5',
          {oracle:'operand',a,target,lo,hi,kind:'mcm'});
      }],
      ['usar-mcd-i-mcm-a-la-vegada',()=>{
        const g=rnd(3,6),a=2*g,n=3*g,l=6*g;
        return ex('Dos nombres tenen MCD '+g+' i mcm '+l+'. Un dels nombres és '+a+'. Quin és l’altre?', [number('Operand',n)],
          [String(g),String(l),String(a)],'Per a dos enters positius, producte dels operands = MCD × mcm.','L’operand és ('+g+' × '+l+') ÷ '+a+' = '+n+'.','operand-desconegut','P5',
          {oracle:'inverse',a,g,l});
      }]
    ])
  ];
  root.MINumericMasteryMcd=Object.freeze({key,tasks,
    create:()=>root.MIPracticeMastery.create(tasks,{key}),
    restart:()=>{root.MIPracticeMastery.clear(key);return root.MIPracticeMastery.create(tasks,{key});}
  });
})(window);
