/* Diagrames de sectors (1r ESO): vuit famílies validades, tres casos per família. */
(function(root){
  'use strict';
  const key='mi.1eso.estocastic.sectors.domini.v1';
  const rand=(a,b)=>a+Math.floor(Math.random()*(b-a+1));
  const shuffle=a=>{const out=[...a];for(let i=out.length-1;i>0;i--){const j=rand(0,i);[out[i],out[j]]=[out[j],out[i]];}return out;};
  const normalize=s=>String(s).trim().toLowerCase().normalize('NFD').replace(/\p{Diacritic}/gu,'').replace(/[’']/g,' ').replace(/\s+/g,' ').replace(/[.!?;:]+$/,'');
  const pct=n=>Math.round(n*100)/100;
  const catalan=n=>String(pct(n)).replace('.',',');
  const units={percentatge:'%|per cent',graus:'°|graus?',alumnes:'alumnes?',persones:'persones?',vots:'vots?'};
  function item(question,result,distractors,guide,solution,theoryAnchor,{aliases=[],unit='',hint='',svg=''}={}){
    const number=typeof result==='number';
    const show=x=>number?catalan(x):String(x);
    const correct=show(result),accepted=new Set([correct,...aliases].map(normalize));
    const regex=new RegExp('^([+]?\\d+(?:[.,]\\d+)?)'+(unit?'\\s*(?:'+units[unit]+')?':'')+'$','u');
    const check=value=>{
      const s=normalize(value);
      if(!number)return accepted.has(s);
      const m=s.match(regex);
      return !!m&&Number(m[1].replace(',','.'))===result;
    };
    const options=[...new Set(distractors.map(show))].filter(x=>!check(x));
    if(options.length!==3)throw new Error('Calen tres distractors diferents per a '+question);
    return {topicId:'sectors',question,correct,options:shuffle([correct,...options]),guide,solution,svg,theoryAnchor,
      answer:{val:correct,check},masteryOpenCheck:check,coverageHint:hint||(number?'Escriu el nombre.':'Escriu la categoria o l’opció indicada.')};
  }
  const task=(family,level,rows)=>({id:family,family,level,cases:rows.map(([id,make])=>({id,make}))});
  function pick(q,right,wrong,g,s,anchor,{aliases=[],svg=''}={}){
    const rows=shuffle([right,...wrong]),i=rows.indexOf(right),letter='ABCD'[i];
    return item(q+'<br>'+rows.map((r,j)=>'<b>'+'ABCD'[j]+'.</b> '+r).join('<br>'),letter,[...'ABCD'].filter(x=>x!==letter),g,s,anchor,
      {aliases:[right,`Opció ${letter}`,`Resposta ${letter}`,...aliases],svg,hint:'Escriu la lletra de l’opció.'});
  }
  const palette=['#3d5499','#835296','#16715e','#85532c'];
  function pie(values,labels,{numbers=true}={}){
    let start=-90;
    const point=(r,a)=>[90+r*Math.cos(a*Math.PI/180),88+r*Math.sin(a*Math.PI/180)];
    const paths=values.map((p,i)=>{
      const end=start+3.6*p,middle=(start+end)/2,a=point(62,start),b=point(62,end),[x,y]=point(40,middle);
      start=end;
      const label=labels[i]+(numbers?' '+p+'%':'');
      return `<path d="M90 88 L${a.join(' ')} A62 62 0 ${p>50?1:0} 1 ${b.join(' ')} Z" fill="${palette[i]}" stroke="#fff" stroke-width="2"/><text x="${x}" y="${y+4}" text-anchor="middle" fill="#fff" font-size="10" font-family="system-ui,sans-serif" font-weight="700">${label}</text>`;
    });
    const text=values.map((p,i)=>labels[i]+(numbers?' '+p+'%':''));
    const alt=numbers?'Sectors etiquetats: '+text.join(', ')+'.':'Sectors ordenats de major a menor mida: '+labels.map((l,i)=>[l,values[i]]).sort((a,b)=>b[1]-a[1]).map(x=>x[0]).join(', ')+'.';
    return `<svg class="mi-elements-diagram" viewBox="0 0 180 176" width="180" height="176" role="img" aria-label="${alt}" xmlns="http://www.w3.org/2000/svg">${paths.join(' ')}</svg>`;
  }
  const codes=['A','B','C','D'];
  const tasks=[
    task('lectura-percentatge-sector',1,[
      ['llegir-una-etiqueta',()=>{const v=shuffle([15,20,25,40]),idx=rand(0,3);return item(
        `Quin percentatge hi ha escrit al sector <b>${codes[idx]}</b>?`,v[idx],v.filter((_,i)=>i!==idx),['Busca la lletra indicada i llegeix el percentatge que l’acompanya.'],[`Al sector ${codes[idx]} hi consta ${v[idx]}%.`],'interpretar',{unit:'percentatge',svg:pie(v,codes)});}],
      ['localitzar-la-categoria-a-partir-del-percentatge',()=>{const v=shuffle([10,20,30,40]),idx=rand(0,3);return item(
        `Quin sector duu l’etiqueta <b>${v[idx]}%</b>?`,codes[idx],codes.filter((_,i)=>i!==idx),['Busca el percentatge indicat i llegeix la lletra adjacent.'],[`El ${v[idx]}% apareix al sector ${codes[idx]}.`],'interpretar',{aliases:[`Sector ${codes[idx]}`],svg:pie(v,codes),hint:'Escriu la lletra del sector.'});}],
      ['enllacar-llegenda-i-grafic',()=>{const v=shuffle([15,20,30,35]),k=rand(0,3),names=shuffle(['Teatre','Música','Dansa','Dibuix']);return item(
        `La llegenda és ${codes.map((c,i)=>c+' = '+names[i]).join(' · ')}. Quin percentatge correspon a <b>${names[k]}</b>?`,v[k],v.filter((_,i)=>i!==k),['Tradueix primer l’activitat a la lletra que li assigna la llegenda.'],[`${names[k]} és el sector ${codes[k]}, que indica ${v[k]}%.`],'interpretar',{unit:'percentatge',svg:pie(v,codes)});}]
    ]),
    task('identificar-categoria-mes-frequent',1,[
      ['maxim-a-partir-de-la-mida',()=>{const v=shuffle([15,20,25,40]),k=v.indexOf(40);return item(
        'Quina categoria és la més freqüent segons la <b>mida dels sectors</b> del gràfic?',codes[k],codes.filter((_,i)=>i!==k),['Compara la part de cercle que cobreix cada sector, no l’ordre en què apareix.'],[`El sector ${codes[k]} cobreix la part més gran del diagrama.`],'interpretar',{aliases:[`Sector ${codes[k]}`],svg:pie(v,codes,{numbers:false}),hint:'Escriu la lletra del sector.'});}],
      ['maxim-entre-les-categories-que-compleixen-una-condicio',()=>{const v=shuffle([10,20,30,40]),ex=v.indexOf(40),next=v.indexOf(30);return item(
        `Totes les categories estan dibuixades. <b>Sense comptar la categoria ${codes[ex]}</b>, quina de les altres és la més freqüent?`,codes[next],codes.filter((_,i)=>i!==next),['Descarta la lletra indicada i compara només les tres categories restants.'],[`Després de descartar ${codes[ex]} (40%), el màxim que queda és ${codes[next]} (30%).`],'interpretar',{aliases:[`Sector ${codes[next]}`],svg:pie(v,codes),hint:'Escriu la lletra del sector.'});}],
      ['empat-al-maxim',()=>{const v=shuffle([35,35,20,10]),pair=codes.filter((_,i)=>v[i]===35),right=pair.join(' i ');const [lo,hi]=codes.filter((_,i)=>v[i]!==35);return item(
        'Quines <b>dues categories</b> empaten en la freqüència màxima?',right,[pair[0]+' i '+lo,pair[1]+' i '+hi,lo+' i '+hi],['Pot haver-hi més d’un sector amb la mida màxima.'],[`Els sectors que comparteixen el màxim del 35% són ${right}.`],'interpretar',
        {aliases:[pair.join(', '),pair.join(','),[...pair].reverse().join(' i '),[...pair].reverse().join(', '),[...pair].reverse().join(',')],svg:pie(v,codes),hint:'Escriu les lletres, per exemple A i B.'});}]
    ]),
    task('interpretar-diagrama-sectors',1,[
      ['cercle-complet-percentatge',()=>item('Quin percentatge representa el cercle complet d’un diagrama de sectors?',100,[360,50,1],['El cercle complet representa totes les dades.'],['El total de les categories correspon al 100%.'],'cercle',{unit:'percentatge'})],
      ['cercle-complet-graus',()=>item('En graus, quina és la suma dels angles centrals de tots els sectors?',360,[100,180,90],['Els sectors junts fan una volta sencera al centre.'],['Una volta sencera té 360°.'],'cercle',{unit:'graus'})],
      ['interpretar-percentatge-com-a-part-del-total',()=>{const p=rand(23,39);return pick(
        `En una enquesta cada participant ha triat una opció. El sector d’una activitat marca <b>${p}%</b>. Què vol dir?`,
        `De cada 100 participants, ${p} van triar aquesta activitat, en proporció`,[`Exactament ${p} participants van triar-la, sigui quin sigui el total`,`L’angle central del sector fa ${p}°`,'Totes les persones van triar aquesta activitat'],
        ['El percentatge és una proporció referida al total, no un recompte de persones.'],[`El ${p}% vol dir ${p} de cada 100 en proporció. El recompte real depèn del total de participants.`],'interpretar');}]
    ]),
    task('triar-representacio-estadistica',1,[
      ['composicio-dun-sol-total',()=>item('Cada alumne ha triat un sol esport. Volem que es vegi d’un cop d’ull com es reparteix tota la classe en <b>parts d’un únic cercle</b>. Quina representació fem servir?',
        'Diagrama de sectors',['Gràfic de línies','Diagrama de barres','Taula de freqüències'],['Busca una representació on el cercle complet sigui la totalitat.'],['Un diagrama de sectors reparteix un cercle en parts proporcionals a les categories.'],'estrategia',{aliases:['Sectors','Gràfic de sectors','Gràfic circular','Diagrama circular']})],
      ['mostrar-evolucio-en-el-temps',()=>item('Volem mostrar l’evolució de la temperatura d’una aula durant el matí i <b>unir els valors de les hores consecutives</b>. Quina representació és l’adequada?',
        'Gràfic de línies',['Diagrama de sectors','Diagrama de barres','Taula de freqüències'],['Cada temperatura té una hora i volem mostrar com canvia entre hores.'],['Un gràfic de línies col·loca els valors en ordre temporal i enllaça les mesures. No es reparteix un total.'],'estrategia',{aliases:['Línies','Diagrama de línies','Gràfica de línies']})],
      ['comparar-recomptes-amb-categories-superposades',()=>item('Cada alumne pot apuntar-se a més d’una activitat. Volem comparar visualment <b>els recomptes amb una columna per activitat</b>, sense fingir que cada persona ha triat només una opció. Quina representació fem?',
        'Diagrama de barres',['Diagrama de sectors','Gràfic de línies','Taula de freqüències'],['Les activitats no són parts excloents d’un mateix grup d’alumnes; volem comparar recomptes per separat.'],['Amb una barra per activitat es poden comparar recomptes encara que una mateixa persona aparegui en més d’una categoria.'],'estrategia',{aliases:['Barres','Gràfic de barres','Gràfic de columnes','Diagrama de columnes']})]
    ]),
    task('convertir-percentatge-i-angle',2,[
      ['del-percentatge-a-langle',()=>{const p=5*rand(3,8),a=p*18/5;return item(
        `Una categoria representa <b>${p}%</b> de les dades. Quin angle central té el seu sector?`,a,[p,360-a,2*a],['Aplica el percentatge al cercle complet, que té 360°.'],[`${p} ÷ 100 × 360° = ${a}°.`],'graus',{unit:'graus'});}],
      ['de-langle-al-percentatge',()=>{const p=5*rand(3,8),a=p*18/5;return item(
        `Un sector té <b>${a}°</b> d’angle central. Quin percentatge del total representa?`,p,[a,100-p,p/2],['L’angle és una part de la volta sencera de 360°.'],[`${a} ÷ 360 × 100 = ${p}%.`],'graus',{unit:'percentatge'});}],
      ['diferencia-entre-angles-de-dos-sectors',()=>{const p=5*rand(7,9),q=5*rand(2,3),d=p-q,a=d*18/5;return item(
        `El sector A representa <b>${p}%</b> i el sector B, <b>${q}%</b>. Quants graus més fa l’angle central d’A que el de B?`,a,[d,(p+q)*18/5,p*18/5],['Calcula la diferència de percentatges i transforma-la en graus.'],[`${p} − ${q} = ${d} punts percentuals; ${d} ÷ 100 × 360° = ${a}°.`],'graus',{unit:'graus'});}]
    ]),
    task('convertir-percentatge-i-freq-absoluta',2,[
      ['de-la-fraccio-de-persones-al-percentatge',()=>{const m=rand(4,8),n=20*m,k=rand(4,8),f=k*m,p=k*5;return item(
        `De <b>${n} persones</b>, <b>${f}</b> han triat A. Quin percentatge cal escriure al sector A?`,p,[100-p,p/2,2*p],['La freqüència absoluta es compara amb tot el grup.'],[`${f} ÷ ${n} × 100 = ${p}%.`],'percentatge',{unit:'percentatge'});}],
      ['del-percentatge-al-recompte',()=>{const t=rand(4,8),n=20*t,k=rand(4,8),p=k*5,f=k*t;return item(
        `Un sector representa <b>${p}%</b> en una enquesta de <b>${n} persones</b>. Quantes persones han triat aquesta opció?`,f,[f/2,n-f,2*f],['Multiplica el total per la fracció equivalent al percentatge.'],[`${p} ÷ 100 × ${n} = ${f} persones.`],'inversa',{unit:'persones'});}],
      ['recomptar-la-unio-de-dos-sectors',()=>{const n=20*rand(3,8),p=20,q=15,r=(p+q)*n/100;return item(
        `Han votat <b>${n} persones</b>. Cada persona ha votat una sola opció. A té <b>${p}%</b> i B té <b>${q}%</b>. Quantes persones han votat A <b>o</b> B?`,r,[p*n/100,q*n/100,n-r],['Com que A i B no se superposen, suma primer els percentatges.'],[`(${p} + ${q}) ÷ 100 × ${n} = ${r} persones.`],'inversa',{unit:'persones'});}]
    ]),
    task('comparar-proporcions-sector',2,[
      ['comparar-amb-totals-diferents',()=>{const t=rand(2,3),n=20*t,m=60*t;return pick(
        `El centre Nord té ${n/2} vots a favor de ${n}; el centre Sud, ${m*2/5} de ${m}. En quin centre ocuparia <b>una proporció més gran</b> el sector dels vots a favor?`,
        'Al centre Nord',['Al centre Sud','La proporció és igual','No es poden comparar proporcions de totals diferents'],
        ['Divideix cada recompte pel seu propi total abans de comparar.'],[`Nord: ${n/2}/${n} = 50%. Sud: ${m*2/5}/${m} = 40%. Un recompte més gran no implica una proporció més gran.`],'interpretar',{aliases:['Nord','Centre Nord']});}],
      ['comparar-dues-unitats-de-sector',()=>{const p=rand(36,44),q=5*rand(5,6),n=q*18/5;return pick(
        `En un diagrama el sector Nord ocupa el ${p}% del cercle. En un altre, el sector Sud mesura ${n}° d’angle central. Quin ocupa <b>una part més gran del seu propi cercle</b>?`,
        'El sector Nord',['El sector Sud','Ocupen la mateixa proporció','No es pot comparar un percentatge amb un angle encara que els convertim'],
        ['Transforma els graus en percentatge per fer servir la mateixa unitat.'],[`Sud: ${n} ÷ 360 × 100 = ${q}%. Nord representa ${p}%, que és més gran.`],'graus',{aliases:['Nord','Sector Nord']});}],
      ['mateixa-proporcio-no-mateix-recompte',()=>{const n=20*rand(2,5),m=n*2;return pick(
        `En una classe de ${n} alumnes i en una altra de ${m}, el sector de qui va a peu ocupa un quart del cercle. Quina comparació és certa?`,
        'La proporció és igual, però la classe més gran hi té més alumnes',['La classe més gran té una proporció més gran perquè hi té més alumnes','La proporció i el recompte són iguals en totes dues classes','La classe més petita hi té més alumnes perquè el mateix quart pesa més'],
        ['Separa la part del cercle de la quantitat absoluta de persones.'],[`Un quart és 25% en tots dos grups. Aplicar-lo a ${m} en dona més que aplicar-lo a ${n}.`],'interpretar');}]
    ]),
    task('reconstruir-part-complementaria',2,[
      ['completar-percentatges-fins-al-total',()=>{const a=rand(23,29),b=rand(32,38),r=100-a-b;return item(
        `Un diagrama té exactament tres sectors. Dos indiquen <b>${a}%</b> i <b>${b}%</b>. Quin percentatge indica el tercer?`,r,[a+b,b-a,2*r],['Els tres percentatges han de sumar 100%.'],[`100 − (${a} + ${b}) = ${r}%.`],'interpretar',{unit:'percentatge'});}],
      ['tancar-la-volta-en-graus',()=>{const a=rand(91,100),b=rand(72,81),c=rand(63,70),r=360-a-b-c;return item(
        `Un diagrama té quatre sectors. Tres angles centrals fan <b>${a}°, ${b}° i ${c}°</b>. Quants graus fa l’altre angle?`,r,[a+b+c,360-a-b,r/2],['Suma els angles coneguts i resta’ls d’una volta completa.'],[`360° − (${a}° + ${b}° + ${c}°) = ${r}°.`],'interpretar',{unit:'graus'});}],
      ['reconstruir-percentatge-a-partir-dels-altres-recomptes',()=>{const t=rand(3,6),N=20*t,a=6*t,b=9*t,r=25;return item(
        `Cada una de les <b>${N} persones</b> ha triat exactament una de les tres activitats. A té ${a} vots i B en té ${b}. Quin percentatge correspon al sector C?`,r,[100*b/N,100-r,100*a/N],['Recupera primer els vots que falten i després escriu-los com a part del total.'],[`C té ${N} − ${a} − ${b} = ${N-a-b} vots. Això és ${N-a-b} ÷ ${N} × 100 = ${r}%.`],'percentatge',{unit:'percentatge'});}]
    ])
  ];
  root.MIEstocMasterySectors=Object.freeze({key,tasks,create:()=>root.MIPracticeMastery.create(tasks,{key}),restart:()=>{
    root.MIPracticeMastery.clear(key);return root.MIPracticeMastery.create(tasks,{key});
  }});
})(window);
