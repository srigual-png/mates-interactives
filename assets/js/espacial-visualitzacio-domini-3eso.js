/* Visualització i modelització de 3r: 7 famílies / 21 casos. */
(function(root){
  'use strict';
  const id='visualitzacio',key='mi.3eso.espacial.visualitzacio.domini.v1';
  const r=(a,b)=>a+Math.floor(Math.random()*(b-a+1));
  const nz=()=>[r(-5,-1),r(1,5)][r(0,1)];
  const p=(a,b)=>'('+a+'; '+b+')';
  const norm=s=>String(s).trim().toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[−–]/g,'-').replace(/\s+/g,'');
  const mix=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=r(0,i);[a[i],a[j]]=[a[j],a[i]];}return a;};
  function pair(question,x,y,others,guide,solution){
    const c=p(x,y);
    const coverageOpenCheck=raw=>{
      const v=norm(raw);if(v.startsWith('(')!==v.endsWith(')'))return false;
      const m=/^([+-]?\d+)[,;]([+-]?\d+)$/.exec(v.replace(/^\(|\)$/g,''));
      return Boolean(m)&&Number(m[1])===x&&Number(m[2])===y;
    };
    const pool=[...new Set([...others,[x+1,y],[x,y+1],[x-1,y],[x,y-1]].map(([a,b])=>p(a,b)))].filter(s=>!coverageOpenCheck(s));
    if(pool.length<3||!coverageOpenCheck(c))throw Error(question);
    return {question,correct:c,options:mix([c,...pool.slice(0,3)]),guide:[guide],solution:[solution],openHint:'Escriu les dues components amb «;», com ara (2; −1).',coverageOpenCheck};
  }
  function letter(question,correct,guide,solution){
    return {question,correct,options:mix(['A','B','C','D']),guide:[guide],solution:[solution],openHint:'Escriu A, B, C o D.',coverageOpenCheck:x=>norm(x)===norm(correct)};
  }
  const task=(name,level,anchor,rows)=>({id:name,family:name,level,cases:rows.map(([variant,type,make])=>({id:variant,make:()=>({...make(),type,topicId:id,course:'3r',familyAnchor:anchor,allowOpen:true})}))});
  function num(question,n,others,guide,solution,angle=true){
    const c=String(n),alts=[...new Set([...others,n+1,n-1,n+2])].filter(v=>v>=0&&v!==n).slice(0,3).map(String);
    if(alts.length!==3)throw Error(question);
    return {question,correct:c,options:mix([c,...alts]),guide:[guide],solution:[solution],openHint:angle?'Escriu el nombre de graus.':'Escriu només el nombre.',coverageOpenCheck:s=>/^\d+$/.test(norm(s).replace(angle?/°$/g:/$^/,''))&&Number(norm(s).replace(angle?/°$/g:/$^/,''))===n};
  }
  const value=(q,n,w,g,s)=>num(q,n,w,g,s,false);
  const ax=(question,k,guide,solution)=>{
    const c='x = '+k,others=['y = '+k,'x = '+(k+1),'x = '+(k-1)];
    return {question,correct:c,options:mix([c,...others]),guide:[guide],solution:[solution],openHint:'Escriu l’equació de la recta.',coverageOpenCheck:a=>norm(a)===norm(c)||norm(a)===norm(k+' = x')};
  };
  function lines(a,b,c,d){
    const W=270,X=x=>135+21*x,Y=y=>135-21*y;
    const axis=Array.from({length:11},(_,i)=>i-5).map(k=>
       `<path d="M${X(k)} 25V245M25 ${Y(k)}H245" stroke="#64748b" stroke-opacity=".4"/><text x="${X(k)}" y="151" font-size="9" text-anchor="middle" fill="#334155">${k||''}</text><text x="127" y="${Y(k)+4}" font-size="9" text-anchor="end" fill="#334155">${k||''}</text>`).join('');
    const line=(m,n,col)=>`<path clip-path="url(#mi3vclip)" d="M25 ${Y(m*(-110/21)+n)} L245 ${Y(m*(110/21)+n)}" fill="none" stroke="${col}" stroke-width="2.7"/>`;
    return `<div><svg role="img" aria-label="Pla de coordenades. Recta porpra: y = ${a}x + (${b}). Recta verda: y = ${c}x + (${d})." viewBox="0 0 ${W} 270" style="width:min(270px,100%);height:auto;background:#fff;border-radius:8px"><defs><clipPath id="mi3vclip"><rect x="25" y="25" width="220" height="220"/></clipPath></defs>${axis}<path d="M25 135H245M135 25V245" stroke="#1e293b" stroke-width="1.7"/>${line(a,b,'#7c3aed')}${line(c,d,'#047857')}</svg></div>`;
  }
  const tasks=[
    task('llegir-coordenades-grafiques',1,'visual',
      [
       ['interseccio-visible',1,()=>{const x=r(1,3),y=r(1,3),b=y-x,d=y+x;return pair(`Llegeix el punt on es tallen les dues rectes. ${lines(1,b,-1,d)}`,x,y,[[y,x],[-x,y],[x,-y]],'L’abscissa es llegeix a l’eix horitzontal i l’ordenada al vertical.',`El punt comú és ${p(x,y)}.`);}],
       ['ordenada-a-lorigen',1,()=>{const b=r(1,4);return pair(`On talla l’eix vertical la recta porpra? ${lines(1,b,-1,-2)}`,0,b,[[b,0],[0,-b],[-b,0]],'Sobre l’eix vertical, x = 0.',`La recta passa per ${p(0,b)}.`);}],
       ['abscissa-a-lorigen',1,()=>{const b=r(1,4);return pair(`On talla l’eix horitzontal la recta porpra? ${lines(1,b,-1,-2)}`,-b,0,[[b,0],[0,-b],[0,b]],'Sobre l’eix horitzontal, y = 0.',`La recta passa per ${p(-b,0)}.`);}]
      ]),
    task('comptar-solucions',1,'regles',[
      ['rectes-secants',2,()=>letter('Una recta té pendent 2 i una altra pendent −1. Quantes interseccions tenen en el pla? A: cap; B: una; C: dues; D: infinites.','B','Les dues direccions són diferents.', 'Dues rectes no paral·leles es tallen un sol cop.')],
      ['rectes-paralleles',3,()=>letter('Compara y = 2x + 1 i y = 2x + 4. Quantes solucions té el sistema? A: cap; B: una; C: dues; D: infinites.','A','Tenen la mateixa pendent i ordenades a l’origen diferents.', 'Són paral·leles i diferents: no es tallen.')],
      ['rectes-coincidents',2,()=>letter('Les dues equacions són y = 2x + 3 i y = x + x + 3. Quantes solucions tenen en comú? A: cap; B: una; C: dues; D: infinites.','D','Simplifica la segona expressió.', 'És la mateixa recta; tots els seus punts són comuns.')]
    ]),
    task('llegir-forma-de-corba',1,'regles',[
      ['punt-parabola',6,()=>{const x=r(2,7);return pair(`Dona el punt de la paràbola y = x² amb abscissa x = ${x}.`,x,x*x,[[x,2*x],[x,-x*x],[x*x,x]],'Substitueix x a la fórmula. No intercanviïs les coordenades.',`y = ${x}² = ${x*x}.`);}],
      ['eix-de-la-parabola',7,()=>{const a=nz(),b=nz();return ax(`Una paràbola vertical té vèrtex V${p(a,b)}. Quina equació té l’eix de simetria?`,a,'L’eix és una recta vertical que passa pel vèrtex.',`Manté x igual a ${a} a totes les altures.`);}],
      ['punt-hiperbola',8,()=>{const a=r(2,6),b=r(3,8);return pair(`Quin punt de la hipèrbola y = ${a*b}/x té x = ${a}?`,a,b,[[a,a*b],[a,0],[-a,b]],'Divideix el numerador pel valor d’x.',`y = ${a*b} ÷ ${a} = ${b}.`);}]
    ]),
    task('trobar-regla-del-patro',2,'modelitzar',[
      ['afegir-punts-en-quadrat',5,()=>{const n=r(3,8);return value(`Un patró de punts passa d’un quadrat de costat ${n} a un de costat ${n+1}. Quants punts s’hi afegeixen?`,2*n+1,[2*n,n*n,n+1],'Resta el nombre de punts del quadrat antic al nou.',`${n+1}² − ${n}² = ${2*n+1}.`);}],
      ['afegir-fila-triangular',4,()=>{const n=r(4,9);return value(`Una figura triangular té files d’1, 2, ..., ${n} punts. En passar a la figura següent, quants punts nous hi afegim?`,n+1,[n,n*(n+1)/2,2*n+1],'La figura nova afegeix només una fila: la que té un punt més que l’anterior.',`La fila nova té ${n+1} punts.`);}],
      ['inferir-constant',9,()=>{const a=r(2,6),b=r(3,8);return value(`La figura 1 té ${a+b} punts, la 2 en té ${2*a+b} i la 3 en té ${3*a+b}. Si el model és f(n) = ${a}n + b, quant val b?`,b,[a,a+b,2*a+b],'Resta a f(1) l’increment per cada etapa.',`b = ${a+b} − ${a} = ${b}.`);}]
    ]),
    task('interpretar-interseccio-en-context',2,'modelitzar',[
      ['dos-preus',10,()=>{const x=r(2,7),a=r(1,3),b=a+r(1,4);return value(`El preu A és ${b} € per ús, i B cobra una quota de ${(b-a)*x} € més ${a} € per ús. Amb quants usos coincideixen els preus?`,x,[a,b,(b-a)*x],'Per trobar la intersecció, iguala els costos dels dos plans.',`${b}x = ${(b-a)*x} + ${a}x. El resultat és x = ${x}.`);}],
      ['i-el-valor-comu',10,()=>{const x=r(2,7),a=r(1,3),b=a+r(1,4);return value(`A costa ${b} € per ús; B, ${(b-a)*x} € de quota més ${a} € per ús. Quant es paga, en euros, just quan tots dos preus coincideixen?`,b*x,[x,a*x,(b-a)*x],'Calcula primer els usos de la intersecció i després l’ordenada corresponent.',`Coincideixen amb ${x} usos i un cost comú de ${b*x} €.`);}],
      ['interpretar-interseccio-negativa',10,()=>letter('Dues gràfiques de preu per nombre d’usos es tallen quan x = −3. Què implica per a l’encàrrec si el nombre d’usos ha de ser no negatiu? A: hi ha un preu igual a tres usos; B: la intersecció existeix però no és una coincidència vàlida de costos; C: les rectes són paral·leles; D: cal canviar només el signe de x.','B','Contrasta el resultat matemàtic amb les restriccions del context.', 'Un nombre negatiu d’usos no és admissible.')]
    ]),
    task('interpretar-i-contrastar-corbes',2,'modelitzar',[
      ['simetria-amb-vertex',7,()=>{const a=nz(),b=nz(),d=r(2,5);return pair(`Una paràbola vertical té vèrtex ${p(a,b)}. Sabem que el punt ${p(a+d,b+d*d)} hi pertany. Quin altre punt de la paràbola té exactament la mateixa ordenada?`,a-d,b+d*d,[[a+d,b-d*d],[-a-d,b+d*d],[a-d,b]],'Reflecteix el punt respecte de la recta vertical que passa pel vèrtex.',`L’eix és x = ${a}; el punt simètric és ${p(a-d,b+d*d)}.`);}],
      ['model-invers',8,()=>{const k=r(2,4),t=r(2,6);return value(`Per fer una feina, x màquines idèntiques triguen y hores, amb y = ${4*k*t}/x. Si dupliquem el nombre de màquines de ${k} a ${2*k}, quantes hores es triguen ara?`,2*t,[4*t,t,8*t],'En una proporcionalitat inversa, multiplicar x per 2 divideix y per 2.',`${4*k*t} ÷ ${2*k} = ${2*t} hores.`);}],
      ['rebutjar-dada-fora-de-domini',8,()=>letter('En una hipèrbola y = 12/x, quina dada de la taula és impossible abans de fer cap càlcul? A: x = 3; B: x = −3; C: x = 0; D: x = 12.','C','No es pot dividir per zero.', 'L’origen de les abscisses queda fora del domini.')]
    ]),
    task('validar-representacio',2,'modelitzar',[
      ['patro-guany-constant-o-no',9,()=>letter('Una successió de figures té 1, 4, 9 i 16 punts. Es proposa seguir sumant sempre 3. Què ho refuta? A: entre 4 i 9 s’afegeixen 5 punts; B: entre 1 i 4 s’afegeixen 3; C: 1 és l’inici; D: tots els nombres són positius.','A','Comprova més d’un salt, no només el primer.', 'Els increments són 3, 5 i 7; no una quantitat constant.')],
      ['punt-objecte-de-dues-condicions',10,()=>letter('P(2; 5) pertany a la recta y = 2x + 1. Com comproves si és la intersecció amb y = 3x − 1? A: substitueix x i comprova també el segon valor de y; B: compara només les pendents; C: mira si y és positiva; D: n’hi ha prou que compleixi una de les equacions.','A','Una intersecció ha de pertànyer a totes dues rectes.', '3·2 − 1 = 5, de manera que també satisfà la segona.')],
      ['distingir-relacio-visual',8,()=>letter('Quan x es duplica, y es redueix a la meitat, i això es compleix per tots els x positius. Quina forma pot tenir la gràfica? A: una recta horitzontal; B: la branca d’una hipèrbola y = k/x; C: el quadrat y = x²; D: una recta de pendent positiva.','B','Busca un model en què el producte x·y es manté constant.', 'Aquesta és la regla de la proporcionalitat inversa.')]
    ])
  ];
  root.MIEspacialMasteryVisualitzacio3ESO=Object.freeze({tasks,create:()=>root.MIPracticeMastery.create(tasks,{key}),restart(){root.MIPracticeMastery.clear(key);return this.create();}});
})(window);
