/* Sis famílies de Mitjana aritmètica, amb tres casos acreditables per família. */
(function(root){
  'use strict';
  const key='mi.1eso.estocastic.mitjana.domini.v1';
  const rand=(a,b)=>a+Math.floor(Math.random()*(b-a+1));
  const shuffle=a=>{const out=[...a];for(let i=out.length-1;i>0;i--){const j=rand(0,i);[out[i],out[j]]=[out[j],out[i]];}return out;};
  const text=s=>String(s).trim().toLowerCase().normalize('NFD').replace(/\p{Diacritic}/gu,'').replace(/[’'.,;:!?–—-]/g,' ').replace(/\s+/g,' ').trim();
  const shown=n=>String(Number(n.toFixed(5))).replace('-', '−').replace('.',',');
  const list=a=>a.map(shown).join(' · ');
  const total=a=>a.reduce((s,v)=>s+v,0);
  const average=a=>total(a)/a.length;
  const approx=(a,b)=>Math.abs(a-b)<1e-10;
  const fmt=v=>typeof v==='number'?shown(v):String(v);
  function nValue(v,units){
    const re=new RegExp('^([+-]?\\s*(?:\\d+(?:[.,]\\d+)?|[.,]\\d+))(?:\\s*(?:'+units+'))?$','iu');
    const m=String(v).trim().replace(/[−–]/g,'-').match(re);
    if(m)return Number(m[1].replace(/\s/g,'').replace(',','.'));
    const f=String(v).trim().match(/^([+-]?\d+)\s*\/\s*(\d+)$/);
    return f&&Number(f[2])?Number(f[1])/Number(f[2]):NaN;
  }
  function item(theoryAnchor,question,correct,wrong,guide,solution,{aliases=[],table='',units='punts?|minuts?|hores?|llibres?|clients?|peces?|dades?|euros?|€|graus?|°(?:c)?',hint}={}){
    const numeric=typeof correct==='number', answer=fmt(correct);
    const valid=new Set([answer,...aliases].map(text));
    const check=numeric?v=>approx(nValue(v,units),correct):v=>valid.has(text(v));
    const wrongs=[...new Set(wrong.filter(v=>typeof v!=='number'||Number.isFinite(v)).map(fmt))].filter(v=>!check(v));
    if(wrongs.length<3)throw new Error('Falten distractors: '+question);
    return {topicId:'mitjana',theoryAnchor,question:table?question+'<br>'+table:question,correct:answer,options:shuffle([answer,...wrongs.slice(0,3)]),
      guide,solution,svg:'',answer:{val:answer,check},masteryOpenCheck:check,coverageHint:hint||(numeric?'Escriu el nombre. Pots posar coma o punt decimal.':'Escriu el resultat en paraules.')};
  }
  const task=(family,level,rows)=>({id:family,family,level,cases:rows.map(([id,make])=>({id,make}))});
  const tab=(v,f,label='Freqüència absoluta')=>'<table class="ex-table"><thead><tr><th scope="col">Valor</th><th scope="col">'+label+'</th></tr></thead><tbody>'+v.map((x,i)=>'<tr><th scope="row">'+x+'</th><td>'+f[i]+'</td></tr>').join('')+'</tbody></table>';
  const gp=['Grup A','Grup B','Són iguals','No es pot saber'];
  const compare=(q,correct,g,s,aliases)=>item('interpretar',q,correct,gp,g,s,{aliases,hint:'Escriu «Grup A», «Grup B» o «Són iguals».'});
  const tasks=[
    task('calcular-mitjana-llista',1,[
      ['mitjana-enter-no-es-central',()=>{
        const m=rand(7,11),d=[m-4,m-1,m+1,m+4];
        return item('calcular',`Calcula la mitjana d’aquestes quatre dades: <b>${list(shuffle(d))}</b>.`,m,[4*m,m+1,m-1,m+4,m+2],
          ['Suma les quatre dades i divideix la suma entre quatre.'],[`La suma és ${total(d)} i hi ha 4 dades. ${total(d)} ÷ 4 = ${m}.`]);
      }],
      ['calcular-una-mitjana-decimal',()=>{
        const k=rand(4,8),d=[k-1,k,k+1,k+3],n=average(d);
        return item('calcular',`Les dades són <b>${list(d)}</b>. Quina és la mitjana exacta, sense arrodonir?`,n,[k,k+0.5,k+1,total(d)],
          ['La suma no ha de donar necessàriament un quocient enter.'],[`${total(d)} ÷ ${d.length} = ${shown(n)}. Aquest valor no ha de coincidir amb cap dada.`]);
      }],
      ['comptar-repeticions-i-zeros',()=>{
        const a=6*rand(1,3),d=[0,0,a,a,a,2*a],n=average(d);
        return item('calcular',`Quina és la mitjana de la llista <b>${list(shuffle(d))}</b>? Compta totes les observacions.`,n,[5*a/4,a,5*a/3,total(d),a/2],
          ['El zero no afegeix res a la suma, però compta com una dada. Les repeticions també compten.'],[`${total(d)} ÷ ${d.length} = ${shown(n)}. Hi ha ${d.length} observacions, incloent-hi els dos zeros.`]);
      }],
    ]),
    task('recuperar-suma-des-de-mitjana',1,[
      ['invertir-des-de-mitjana-entera',()=>{
        const a=rand(5,9),n=rand(6,11),s=a*n;
        return item('suma',`La mitjana de <b>${n} dades</b> és <b>${a}</b>. Quina és la suma de totes les dades?`,s,[a+n,a,n,s+a,s-n],
          ['Per recuperar la suma, desfés la divisió pel nombre de dades.'],[`${a} × ${n} = ${s}.`]);
      }],
      ['mitjana-no-entera-suma-exacta',()=>{
        const a=rand(4,9)+0.25,n=4*rand(2,4),s=a*n;
        return item('suma',`Hi ha <b>${n} registres</b> amb una mitjana de <b>${shown(a)}</b>. Quina és la suma exacta sense arrodonir la mitjana?`,s,[Math.floor(a)*n,Math.ceil(a)*n,a+n,s+n],
          ['Multiplica la mitjana exacta, no la seva part entera ni el valor arrodonit.'],[`${shown(a)} × ${n} = ${shown(s)}.`]);
      }],
      ['total-per-interval-amb-recompte-implicit',()=>{
        const a=rand(3,8),n=5,s=a*n;
        return item('suma',`De <b>dilluns a divendres</b> s’ha fet un recompte de peces cada dia. La mitjana d’aquests dies és de <b>${a} peces al dia</b>. Quantes peces s’han comptat en total?`,s,[4*a,6*a,7*a,a+5],
          ['Determina primer quants recomptes hi ha: n’hi ha un cada dia, ambdós extrems inclosos.'],[`De dilluns a divendres hi ha 5 recomptes. ${a} × 5 = ${s} peces.`]);
      }],
    ]),
    task('reconstruir-dada-des-de-mitjana',2,[
      ['restar-les-dades-conegudes-del-total',()=>{
        const m=rand(8,12),d=[m-4,m-2,m+1,m+2],x=5*m-total(d);
        return item('manquant',`La mitjana de <b>5 dades</b> és <b>${m}</b>. Quatre dades són <b>${list(d)}</b>. Quina dada falta?`,x,[m,m-1,total(d),5*m,x+4],
          ['Calcula la suma que haurien de fer les cinc dades i resta’n les quatre conegudes.'],
          [`La suma total és 5 × ${m} = ${5*m}.`,`Resta la suma coneguda: ${5*m} − ${total(d)} = ${x}.`]);
      }],
      ['deduir-la-dada-afegida-amb-dues-mitjanes',()=>{
        const n=rand(3,6),m=rand(4,7),delta=1,x=(n+1)*(m+delta)-n*m;
        return item('manquant',`Un conjunt de <b>${n} dades</b> té mitjana <b>${m}</b>. Hi afegim una dada i la mitjana de les <b>${n+1} dades</b> és <b>${m+delta}</b>. Quina dada hem afegit?`,x,
          [m+delta,delta*(n+1),n*(m+delta)-n*m,(n+1)*(m+delta),x+2],
          ['Calcula la suma abans i després d’afegir la dada. La diferència és la dada nova.'],
          [`Suma inicial: ${n} × ${m} = ${n*m}. Suma nova: ${n+1} × ${m+delta} = ${(n+1)*(m+delta)}.`,`La dada afegida és ${(n+1)*(m+delta)} − ${n*m} = ${x}.`]);
      }],
      ['reconstruir-un-registre-corregit',()=>{
        const n=6,m=rand(5,8),old=rand(2,5),delta=0.5,x=old+n*delta;
        return item('manquant',`La mitjana de <b>${n} registres</b> era <b>${m}</b>. S’ha corregit només el registre que deia <b>${old}</b> i ara la mitjana és <b>${shown(m+delta)}</b>. Quin és el valor corregit d’aquell registre?`,x,
          [old+n,old+delta,n*delta,x+1],['El nombre de dades no canvia. La diferència entre les dues sumes totals és l’augment del registre corregit.'],
          [`La suma total ha augmentat (${shown(m+delta)} − ${m}) × ${n} = ${n*delta}.`,`El registre corregit és ${old} + ${n*delta} = ${x}.`]);
      }],
    ]),
    task('mitjana-ponderada-frequencies',2,[
      ['ponderar-tres-valors',()=>{
        const k=rand(2,6),v=[k,k+2,k+6],f=[2,3,5],s=total(v.map((x,i)=>x*f[i])),n=total(f),m=s/n;
        return item('taula','Calcula la mitjana a partir d’aquesta taula de freqüències absolutes.',m,
          [average(v),s,s/v.length,k+3,k+4],
          ['Multiplica cada valor per la seva freqüència i divideix la suma de productes pel nombre d’observacions.'],
          [`Suma ponderada: ${v.map((x,i)=>x+' × '+f[i]).join(' + ')} = ${s}.`,`${s} ÷ ${n} = ${shown(m)}.`],{table:tab(v,f)});
      }],
      ['incloure-el-zero-com-a-observacio',()=>{
        const a=rand(2,4),v=[0,a,2*a],f=[4,4,2],s=8*a,n=10,m=s/n;
        return item('taula','La taula indica el nombre de llibres llegits. Quina és la mitjana, incloent-hi qui no n’ha llegit cap?',m,
          [a,s/6,2*a,s,m+1],['Les persones de la fila 0 compten en el denominador, encara que aportin 0 al numerador.'],
          [`S’han llegit 0 × 4 + ${a} × 4 + ${2*a} × 2 = ${s} llibres.`,`Divideix entre les 10 persones: ${s} ÷ ${n} = ${shown(m)}.`],{table:tab(v,f)});
      }],
      ['ponderar-amb-frequencies-percentuals',()=>{
        const a=rand(3,6),v=[a,a+2,a+6],h=[0.25,0.5,0.25],m=a+2.5;
        return item('taula','La taula dona les freqüències relatives. Quina és la mitjana dels valors?',m,
          [average(v),a+2,a+6,m*100,m+1],['Converteix els percentatges en decimals i multiplica cada valor per la part del total que representa.'],
          [`La mitjana és ${v[0]} × ${shown(h[0])} + ${v[1]} × ${shown(h[1])} + ${v[2]} × ${shown(h[2])} = ${shown(m)}.`],{table:tab(v,['25%','50%','25%'],'Percentatge')});
      }],
    ]),
    task('comparar-mitjanes',2,[
      ['grups-igual-de-grans',()=>{
        const a=rand(4,8),d1=[a-2,a,a+3],d2=[a-1,a+1,a+5];
        return compare(`Quin grup té la mitjana més alta?<br><b>Grup A:</b> ${list(d1)}<br><b>Grup B:</b> ${list(d2)}`,'Grup B',
          ['Si els grups són igual de grans, el que té la suma més alta també té la mitjana més alta.'],
          [`Els dos grups tenen 3 dades. La suma del grup A és ${total(d1)}, i la del B és ${total(d2)}. La mitjana del B és més alta.`],['B','El grup B','El B']);
      }],
      ['grups-de-mida-diferent',()=>{
        const a=rand(5,8),d1=[a+1,a+2,a+3],d2=[a-1,a,a,a+1,a+1];
        return compare(`Quin grup té la mitjana més alta? Els grups no tenen la mateixa mida.<br><b>Grup A:</b> ${list(d1)}<br><b>Grup B:</b> ${list(d2)}`,'Grup A',
          ['Compara mitjanes i no totals: divideix cada suma pel nombre de dades del seu grup.'],
          [`A: ${total(d1)} ÷ ${d1.length} = ${shown(average(d1))}; B: ${total(d2)} ÷ ${d2.length} = ${shown(average(d2))}. Malgrat sumar menys, A té la mitjana més alta.`],['A','El grup A','El A']);
      }],
      ['empat-amb-distribucions-diferents',()=>{
        const a=rand(5,9),d1=[a-3,a+3],d2=[a-2,a-1,a+1,a+2];
        return compare(`Les dades dels dos grups no coincideixen. Tenen mitjanes iguals, o n’hi ha un que la té més alta?<br><b>Grup A:</b> ${list(d1)}<br><b>Grup B:</b> ${list(d2)}`,'Són iguals',
          ['La mitjana pot coincidir encara que hi hagi dades diferents o el nombre de dades no sigui el mateix.'],
          [`A: ${total(d1)} ÷ 2 = ${a}; B: ${total(d2)} ÷ 4 = ${a}. Tenen la mateixa mitjana.`],['Iguals','Igual','Les dues són iguals','Mateixa mitjana','Tenen la mateixa mitjana','Empat']);
      }],
    ]),
    task('interpretar-efecte-extrem-mitjana',2,[
      ['afegir-un-valor-molt-alt',()=>{
        const a=rand(5,8),d=[a-1,a,a,a+1],x=a+20;
        return item('interpretar',`Un conjunt de 4 dades té mitjana <b>${a}</b> i valors <b>${list(d)}</b>. Hi afegim un valor molt alt: <b>${x}</b>. Quina és ara la mitjana?`,
          a+4,[a,a+5,x,total(d)+x,a+3],
          ['Suma el valor nou al total i divideix ara entre cinc. No el divideixis entre quatre.'],
          [`La nova suma és ${total(d)} + ${x} = ${total(d)+x}.`,`La mitjana puja a ${total(d)+x} ÷ 5 = ${a+4}.`]);
      }],
      ['treure-un-valor-extrem-baix',()=>{
        const a=rand(6,10),low=a-5,d=[low,a-1,a+1,a+3];
        return item('interpretar',`Les dades són <b>${list(d)}</b>. Si traiem la dada més baixa, <b>${low}</b>, què passa amb la mitjana?`,
          'Augmenta',['Disminueix','No canvia','No es pot saber'],
          ['Si treus un valor per sota de la mitjana, el grup restant tendeix cap als valors més grans.'],
          [`La mitjana inicial és ${shown(average(d))}. Sense ${low}, és ${total(d.slice(1))} ÷ 3 = ${a+1}. Per tant, augmenta.`],
          {aliases:['Puja','Augmentar','Pujar','La mitjana augmenta','La mitjana puja','Es fa més alta'],hint:'Escriu si augmenta, disminueix o no canvia.'});
      }],
      ['substituir-un-valor-per-un-altre-extrem',()=>{
        const a=rand(4,8),d=[a-2,a-1,a,a+1,a+2],x=a+12,old=a+2,delta=(x-old)/d.length;
        return item('interpretar',`En la llista <b>${list(d)}</b>, canviem només el valor més alt, <b>${old}</b>, pel valor extrem <b>${x}</b>. Quant <b>augmenta</b> la mitjana?`,delta,
          [x-old,x/d.length,old/d.length,a+delta,delta+1],
          ['Fixa’t que no s’afegeix una dada: només n’augmenta una de les cinc.'],[`La suma puja ${x} − ${old} = ${x-old}. L’augment de la mitjana és ${x-old} ÷ 5 = ${shown(delta)}.`]);
      }],
    ]),
  ];
  root.MIEstocMasteryMitjana=Object.freeze({key,tasks,create:()=>root.MIPracticeMastery.create(tasks,{key}),restart:()=>{
    root.MIPracticeMastery.clear(key);return root.MIPracticeMastery.create(tasks,{key});
  }});
})(window);
