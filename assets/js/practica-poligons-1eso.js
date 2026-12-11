/* Nou famílies auditades de Polígons, tres casos acreditables per família. */
(function(root){
  'use strict';
  const key='mi.1eso.espacial.poligons.domini.v1';
  const randomInt=(a,b)=>a+Math.floor(Math.random()*(b-a+1));
  const pick=a=>a[randomInt(0,a.length-1)];
  const shuffle=a=>{const out=[...a];for(let i=out.length-1;i>0;i--){const j=randomInt(0,i);[out[i],out[j]]=[out[j],out[i]];}return out;};
  const normalize=s=>String(s).toLowerCase().normalize('NFD').replace(/\p{Diacritic}/gu,'').replace(/[’']/g,' ').replace(/[.,;:!?–—-]/g,' ').replace(/\s+/g,' ').trim();
  const names={3:'Triangle',4:'Quadrilàter',5:'Pentàgon',6:'Hexàgon',7:'Heptàgon',8:'Octàgon',9:'Nonàgon',10:'Decàgon'};
  const span=[5,6,7,8,9,10];
  const L='ABCDEFGHIJKL';
  function item(question,correct,wrong,guide,solution,{svg='',aliases=[],unit='',hint=''}={}){
    const number=typeof correct==='number', answer=number?correct+(unit==='graus'?'°':''):correct;
    const valid=new Set([answer,...aliases].map(normalize));
    const systems={graus:'(?:°|graus?)',costats:'costats?',diagonals:'diagonals?',triangles:'triangles?'};
    const pattern=new RegExp('^([+]?[0-9]+(?:[.,][0-9]+)?)\\s*'+(systems[unit]?'(?:'+systems[unit]+')?':'')+'$','iu');
    const check=number?value=>{const m=String(value).trim().match(pattern);return !!m&&Number(m[1].replace(',','.'))===correct;}:value=>valid.has(normalize(value));
    const distractors=[...new Set(wrong.filter(x=>x!==correct&&(!number||x>=0)))];
    if(distractors.length<3)throw new Error('Falten distractors: '+question);
    return {topicId:'poligons',question,correct:answer,options:shuffle([answer,...distractors.slice(0,3).map(x=>number?x+(unit==='graus'?'°':''):x)]),
      guide,solution,svg,answer:{val:answer,check},masteryOpenCheck:check,coverageHint:hint||(number?(unit==='graus'?'Escriu la mesura en graus. Pots ometre el símbol °.':'Escriu un nombre.'): 'Escriu el terme geomètric.')};
  }
  const task=(family,level,rows)=>({id:family,family,level,cases:rows.map(([id,make])=>({id,make}))});
  const line=(a,b,dash=false)=>`<line x1="${a[0]}" y1="${a[1]}" x2="${b[0]}" y2="${b[1]}"${dash?' stroke-dasharray="6 4" stroke-width="3"':''}/>`;
  const label=(x,y,t)=>`<text x="${x}" y="${y}" text-anchor="middle" fill="currentColor" stroke="none">${t}</text>`;
  const poly=(ps,fill='none')=>`<polygon points="${ps.map(p=>p.join(',')).join(' ')}" fill="${fill}"/>`;
  const coords=(n,cx=145,cy=80,r=56)=>Array.from({length:n},(_,i)=>[Math.round(cx+r*Math.sin(2*Math.PI*i/n)),Math.round(cy-r*Math.cos(2*Math.PI*i/n))]);
  const art=(description,items)=>`<svg class="mi-elements-diagram" viewBox="0 0 300 160" role="img" aria-label="${description}" xmlns="http://www.w3.org/2000/svg"><g fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round">${items.join('')}</g></svg>`;
  const vertexLabels=(ps,cx=145,cy=80)=>ps.map(([x,y],i)=>label(x+(x-cx)*.23,y+(y-cy)*.19+5,L[i]));
  const fan=(ps,start=0)=>{
    const n=ps.length;
    return Array.from({length:n-3},(_,i)=>line(ps[start],ps[(start+i+2)%n],true));
  };
  const confusions=['Costat','Vèrtex','Diagonal','Angle interior'];
  const element=(q,a,description,ps,markers,why)=>item(q,a,confusions,['Relaciona el que està marcat amb la seva posició a la figura.'],[why],{svg:art(description,[poly(ps),...vertexLabels(ps),...markers]),aliases:[`un ${a}`,`una ${a}`,`el ${a}`,`la ${a}`]});
  const concave=[[45,27],[245,27],[245,125],[145,70],[45,125]];
  const convexShape=[[45,39],[208,23],[257,76],[207,125],[68,120]];
  const regular=(question,correct,why)=>item(question,correct,['Regular','Irregular','Només si és un triangle','No es pot saber'],['Comprova si es compleixen alhora la igualtat de costats i la d’angles.'],[why],{aliases:[`Polígon ${correct}`,`És ${correct}`,`És un polígon ${correct}`]});
  const convexity=(question,correct,why,svg='')=>item(question,correct,['Convex','Còncau','Només si és regular','No es pot saber'],['No cal que sigui regular: pensa si alguna diagonal pot sortir del contorn.'],[why],{svg,aliases:[`Polígon ${correct}`,`És ${correct}`,`És un polígon ${correct}`]});
  const sum=n=>180*(n-2);
  const inward=n=>sum(n)/n;
  const centre=n=>360/n;
  const tasks=[
    task('nom-i-costats-poligon',1,[
      ['nom-des-de-costats',()=>{const n=pick(span),a=names[n];return item(`Com s’anomena un polígon de <b>${n} costats</b>?`,a,shuffle(span.map(x=>names[x])),['El nom depèn del nombre de costats, no de la mida.'],[`Un polígon de ${n} costats és un ${a.toLowerCase()}.`],{aliases:[`Un ${a}`,...(n===9?['Enneàgon','Un enneàgon']:[])]});}],
      ['costats-des-del-nom',()=>{const n=pick(span);return item(`Quants costats té un <b>${names[n].toLowerCase()}</b>?`,n,[n-1,n+1,n-2,n+2],['Recorda quin nombre de costats indica el nom.'],[`${names[n]} vol dir polígon de ${n} costats.`],{unit:'costats'});}],
      ['nom-des-del-contorn',()=>{const flip=randomInt(0,1),n=flip?5:6,ps=flip?convexShape:[[72,29],[204,30],[247,73],[209,126],[111,116],[45,74]],a=names[n];
        return item('Com s’anomena el polígon del dibuix segons el nombre de costats?',a,['Quadrilàter','Pentàgon','Hexàgon','Heptàgon'],['Segueix el contorn fins al punt de sortida i compta només els segments.'],[`El contorn té ${n} segments: és un ${a.toLowerCase()}.`],{svg:art(`Contorn tancat amb vèrtexs ${[...L.slice(0,n)].join(', ')} en ordre.`,[poly(ps),...vertexLabels(ps)]),aliases:[`Un ${a}`]});}]
    ]),
    task('elements-poligon',1,[
      ['reconeixer-diagonal',()=>{const ps=coords(5);return element('Quin element és el segment discontinu AC?','Diagonal','Pentàgon amb vèrtexs A B C D E en ordre. Segment interior discontinu entre A i C.',ps,[line(ps[0],ps[2],true)],'A i C no són consecutius; el segment AC és una diagonal.');}],
      ['reconeixer-costat',()=>{const ps=coords(6);return element('Quin element del polígon és AB?','Costat','Hexàgon: A i B són dos vèrtexs consecutius; AB forma part del contorn.',ps,[],'AB uneix dos vèrtexs consecutius i forma part del contorn.');}],
      ['reconeixer-vertex',()=>{const ps=coords(5);return element('Quin element del polígon és el punt A?','Vèrtex','Pentàgon amb el punt A marcat on es troben dos costats.',ps,[`<circle cx="${ps[0][0]}" cy="${ps[0][1]}" r="4" fill="currentColor"/>`],'A és el punt comú de dos costats; per tant, és un vèrtex.');}]
    ]),
    task('regularitat-poligons',1,[
      ['costats-iguals-no-prou',()=>regular('Un rombe té els quatre costats iguals, però els seus angles són de 60°, 120°, 60° i 120°. És regular o irregular?','Irregular','Els costats són iguals però els angles no: és irregular.')],
      ['angles-iguals-no-prou',()=>regular('Un rectangle de 3 cm per 5 cm té tots els angles rectes. És regular o irregular?','Irregular','Els angles són iguals, però els costats fan 3 cm o 5 cm: és irregular.')],
      ['dues-condicions',()=>regular('En un pentàgon, tots els costats mesuren 4 cm i tots els angles interiors mesuren 108°. És regular o irregular?','Regular','Compleix les dues condicions: mateixa longitud a cada costat i mateixa amplitud a cada angle.')]
    ]),
    task('convexitat-poligons',1,[
      ['diagonal-exterior',()=>convexity('La diagonal EC passa en part fora del polígon. El polígon és convex o còncau?','Còncau','Només cal una diagonal que surti del polígon per saber que és còncau.',art('Pentàgon amb una entrada entre E i C. La diagonal discontínua EC passa fora del polígon.',[poly(concave),...vertexLabels(concave),line(concave[4],concave[2],true)]))],
      ['contorn-sense-entrada',()=>convexity('Observa el contorn: com es classifica aquest polígon segons la convexitat?','Convex','El contorn no té cap angle entrant; totes les diagonals queden a dins.',art('Pentàgon que sobresurt cap enfora a tots els cinc vèrtexs i no té cap entrant.',[poly(convexShape)]))],
      ['angle-entrant',()=>convexity('Un angle interior d’un polígon fa <b>220°</b>. El polígon és convex o còncau?','Còncau','Un angle interior que supera els 180° forma un entrant: el polígon és còncau.')]
    ]),
    task('diagonals-des-dun-vertex',1,[
      ['comptar-amb-n',()=>{const n=pick(span);return item(`Quantes diagonals diferents pots traçar des <b>d’un sol vèrtex</b> d’un polígon de ${n} costats?`,n-3,[n-2,n-1,n,n+1],['Exclou el vèrtex de sortida i els dos vèrtexs del costat.'],[`${n} − 3 = ${n-3} diagonals des d’aquest vèrtex.`],{unit:'diagonals'});}],
      ['llegir-traços',()=>{const n=pick([5,6,7]),ps=coords(n);return item('Quantes diagonals surten d’A en el dibuix? No hi comptis els costats.',n-3,[n-2,n-1,n],['Les diagonals són discontínues i no formen part del contorn.'],[`Hi ha ${n-3} traços discontinus amb origen a A.`],{svg:art(`Polígon amb vèrtexs ${[...L.slice(0,n)].join(', ')} en ordre. Línies discontínues d’A a ${[...L.slice(2,n-1)].join(', ')}.`,[poly(ps),...fan(ps),...vertexLabels(ps)]),unit:'diagonals'});}],
      ['recuperar-costats',()=>{const d=randomInt(2,7);return item(`Des d’un vèrtex d’un polígon es poden traçar exactament <b>${d} diagonals</b>. Quants costats té?`,d+3,[d,d+1,d+2,d+4],['Compta també el punt de sortida i els seus dos veïns, que no són extrems d’aquestes diagonals.'],[`${d} + 3 = ${d+3} vèrtexs, i hi ha el mateix nombre de costats.`],{unit:'costats'});}]
    ]),
    task('triangulacio-des-dun-vertex',1,[
      ['partir-des-dun-vertex',()=>{const n=pick(span);return item(`Dividim un polígon convex de <b>${n} costats</b> traçant totes les diagonals possibles des d’un mateix vèrtex. Quants triangles hi queden?`,n-2,[n-3,n-1,n,n+1],['No comptis les diagonals: compta les regions entre dos traços consecutius.'],[`La triangulació des d’un vèrtex forma ${n} − 2 = ${n-2} triangles.`],{unit:'triangles'});}],
      ['distingir-triangles-de-diagonals',()=>{const n=pick([6,7,8]),ps=coords(n);const p=ps[0];return item('Quants triangles petits, sense sumar-ne de contigus, formen el polígon dibuixat?',n-2,[n-3,n-1,n,n+1],['Compta les regions interiors, no les línies discontínues.'],[`Les ${n-3} diagonals des d’A separen ${n-2} regions triangulars.`],{svg:art(`Polígon amb vèrtexs ${[...L.slice(0,n)].join(', ')} en ordre; hi ha traços interiors d’A cap a ${[...L.slice(2,n-1)].join(', ')}.`,[poly(ps,'rgba(108,99,216,0.12)'),...fan(ps),label(p[0],p[1]-7,'A')]),unit:'triangles'});}],
      ['recuperar-costats-dels-triangles',()=>{const t=randomInt(3,8);return item(`En dividir un polígon convex des d’un sol vèrtex, queden exactament <b>${t} triangles</b> que cobreixen tota la figura. Quants costats té?`,t+2,[t,t+1,t+3,t+4],['En aquesta triangulació hi ha dos triangles menys que costats.'],[`Cal sumar dos: ${t} + 2 = ${t+2} costats.`],{unit:'costats'});}]
    ]),
    task('suma-angles-interiors',2,[
      ['sumar-des-del-nombre-de-costats',()=>{const n=pick(span);return item(`Quant sumen <b>tots els angles interiors</b> d’un polígon de ${n} costats?`,sum(n),[180*(n-3),180*(n-1),180*n,360],['Troba el nombre de triangles i recorda que cadascun aporta 180°.'],[`(${n} − 2) × 180° = ${sum(n)}°.`],{unit:'graus'});}],
      ['invertir-la-suma',()=>{const n=pick([5,6,7,8,9]);return item(`La suma dels angles interiors d’un polígon és <b>${sum(n)}°</b>. Quants costats té?`,n,[n-2,n-1,n+1,n+2],['Divideix la suma per 180° per saber en quants triangles es descompon.','Recupera els costats a partir del nombre de triangles.'],[`${sum(n)}° ÷ 180° = ${n-2} triangles.`,`${n-2} + 2 = ${n} costats.`],{unit:'costats'});}],
      ['angle-desconegut-irregular',()=>{const a=randomInt(100,109),b=110,c=115,d=100,x=540-a-b-c-d;return item(`En un pentàgon, quatre angles interiors mesuren <b>${a}°, ${b}°, ${c}° i ${d}°</b>. Quant mesura el cinquè?`,x,[540-a-b-c,360-a,b,180-a],['Un pentàgon es pot dividir en tres triangles.','Resta la suma dels quatre angles coneguts.'],['(5 − 2) × 180° = 540°.',`540° − (${a}° + ${b}° + ${c}° + ${d}°) = ${x}°.`],{unit:'graus'});}]
    ]),
    task('angle-interior-regular',2,[
      ['repartir-suma-interior',()=>{const n=pick([5,6,8,9,10]);return item(`Quants graus fa <b>un angle interior</b> d’un ${names[n].toLowerCase()} regular?`,inward(n),[centre(n),180,90,120,135],['Calcula la suma interior i reparteix-la entre tots els angles iguals.'],[`(${n} − 2) × 180° = ${sum(n)}°; ${sum(n)}° ÷ ${n} = ${inward(n)}°.`],{unit:'graus'});}],
      ['comparar-dos-poligons',()=>{const [m,n]=pick([[5,6],[6,8],[8,10],[5,8]]);const x=inward(n)-inward(m);return item(`Quants graus <b>més</b> fa un angle interior d’un ${names[n].toLowerCase()} regular que un d’un ${names[m].toLowerCase()} regular?`,x,[inward(n),inward(m),n-m,180-x],['Calcula una amplitud interior per a cadascun dels dos polígons.','Resta les dues amplituds, no les sumes totals.'],[`${names[n]}: ${sum(n)}° ÷ ${n} = ${inward(n)}°.`,`${names[m]}: ${sum(m)}° ÷ ${m} = ${inward(m)}°.`,`La diferència és ${inward(n)}° − ${inward(m)}° = ${x}°.`],{unit:'graus'});}],
      ['reconstruir-des-del-gir-exterior',()=>{const n=pick([6,8,9,10]),x=centre(n);return item(`En recórrer el contorn d’un polígon regular, els girs exteriors de dos vèrtexs consecutius sumen <b>${2*x}°</b>. Quant mesura un angle interior del polígon?`,180-x,[x,180-2*x,360-x,180+x],['En un polígon regular, tots els girs exteriors són iguals.','El gir exterior i l’angle interior del mateix vèrtex són suplementaris.'],[`Cada gir exterior fa ${2*x}° ÷ 2 = ${x}°.`,`L’angle interior mesura 180° − ${x}° = ${180-x}°.`],{unit:'graus'});}]
    ]),
    task('repartir-volta-poligon-regular',2,[
      ['angle-central-entre-consecutius',()=>{const n=pick([5,6,8,9,10]),ps=coords(n);return item(`Quin és l’angle central AOB del polígon regular de ${n} costats que es veu dibuixat?`,centre(n),[inward(n),180/n,180,360/n+10],['A i B són consecutius i O és el centre: parteix la volta sencera en sectors iguals.'],[`360° ÷ ${n} = ${centre(n)}°.`],{svg:art(`Polígon de ${n} costats amb O al centre i dos radis cap a A i B, que són consecutius.`,[poly(ps),line([145,80],ps[0]),line([145,80],ps[1]),label(135,99,'O'),...vertexLabels(ps).slice(0,2)]),unit:'graus'});}],
      ['costats-des-de-langle-central',()=>{const n=pick([5,6,8,9,10]);return item(`L’angle central entre dos vèrtexs consecutius d’un polígon regular és de <b>${centre(n)}°</b>. Quants costats té?`,n,[n-2,n-1,n+1,n+2],['Compta quants sectors d’aquesta mida caben en 360°.'],[`360° ÷ ${centre(n)}° = ${n} sectors; per tant, ${n} costats.`],{unit:'costats'});}],
      ['saltar-sectors',()=>{const [n,k]=pick([[6,2],[8,3],[9,3],[10,2],[10,3]]),a=centre(n),x=k*a;return item(`En un polígon regular de <b>${n} costats</b>, passem d’un vèrtex a un altre avançant <b>${k} costats</b> en el mateix sentit. Quants graus gira el radi que va del centre al vèrtex?`,x,[a,(k-1)*a,(k+1)*a,360-x],['Calcula l’angle que correspon a un costat.','Multiplica’l pel nombre de costats que avances.'],[`Un costat correspon a 360° ÷ ${n} = ${a}°.`,`${k} passos fan ${k} × ${a}° = ${x}°.`],{unit:'graus'});}]
    ])
  ];
  root.MIPoligonsMastery=Object.freeze({key,tasks,create:()=>root.MIPracticeMastery.create(tasks,{key}),restart:()=>{
    root.MIPracticeMastery.clear(key);return root.MIPracticeMastery.create(tasks,{key});
  }});
})(window);
