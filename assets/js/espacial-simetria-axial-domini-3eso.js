/* Simetria axial de 3r: 7 famílies / 21 casos. */
(function(root){
  'use strict';
  const id='simetriaAxial',key='mi.3eso.espacial.simetriaAxial.domini.v1';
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
  function axis(question,v,k,guide,solution){
    const c=v+' = '+k,others=[v+' = '+(k+1),v+' = '+(k-1),(v==='x'?'y':'x')+' = '+k];
    return {question,correct:c,options:mix([c,...others]),guide:[guide],solution:[solution],openHint:'Escriu l’equació de la recta, com ara x = 2.',coverageOpenCheck:a=>norm(a)===norm(c)||norm(a)===norm(k+' = '+v)};
  }
  const tasks=[
    task('identificar-eix-i-perpendicular',1,'idea-clau',[
      ['extrems-a-costats',8,()=>letter('En una simetria axial, en quina posició queda el punt mitjà entre P i P′ quan no coincideixen? A: sobre l’eix; B: sempre a l’origen; C: fora del segment; D: depèn del sentit.','A','Els dos punts queden a la mateixa distància de l’eix.','La recta que fa de mirall talla el segment just al punt mitjà.')],
      ['segment-normal',5,()=>letter('Si l’eix de simetria és vertical, com és el segment que uneix dos punts simètrics diferents? A: vertical; B: horitzontal; C: qualsevol direcció; D: no es pot dibuixar.','B','L’eix i el segment que uneix els punts són perpendiculars.','La perpendicular a una recta vertical és horitzontal.')],
      ['fix-al-mirall',8,()=>letter('Quina condició ha de satisfer un punt perquè no es mogui en una simetria respecte de y = 3? A: x = 3; B: x = 0; C: y = 3; D: y = 0.','C','Els punts de la mateixa recta mirall són els que queden fixos.','El punt ha de ser sobre la recta y = 3.')]
    ]),
    task('reflectir-en-eixos-coordenats',1,'regles',[
      ['eix-x',1,()=>{const x=nz(),y=nz();return pair(`Reflecteix P${p(x,y)} respecte de l’eix X.`,x,-y,[[-x,y],[-x,-y],[y,x]],'En reflectir respecte de X, només es canvia el signe de y.',`P′ = ${p(x,-y)}.`);}],
      ['eix-y',2,()=>{const x=nz(),y=nz();return pair(`Reflecteix P${p(x,y)} respecte de l’eix Y.`,-x,y,[[x,-y],[-x,-y],[y,x]],'En reflectir respecte de Y, només es canvia el signe de x.',`P′ = ${p(-x,y)}.`);}],
      ['eix-x-vertex-fix',7,()=>{const x=nz();return pair(`El vèrtex A${p(x,0)} d’un triangle és sobre l’eix X. On queda A′ quan el triangle es reflecteix respecte d’aquest eix?`,x,0,[[-x,0],[0,x],[0,-x]],'Un punt sobre l’eix de simetria és fix.',`A′ continua a ${p(x,0)}.`);}]
    ]),
    task('eixos-duna-figura',1,'idea-clau',[
      ['rectangle-no-quadrat',9,()=>letter('Quants eixos de simetria té un rectangle no quadrat? A: cap; B: un; C: dos; D: quatre.','C','Prova les dues rectes que passen pels punts mitjans de costats oposats; les diagonals no funcionen en aquest cas.','Té dos eixos, un per cada parell de costats oposats.')],
      ['triangle-escalè',9,()=>letter('Quants eixos de simetria té un triangle escalè, amb tres costats de longituds diferents? A: cap; B: un; C: dos; D: tres.','A','Un eix obligaria a fer correspondre dos costats de la mateixa longitud.','En un escalè no hi ha aquest parell de costats.')],
      ['quadrat-diagonals',9,()=>letter('Quines rectes són eixos d’un quadrat? A: només una diagonal; B: només les rectes dels punts mitjans; C: només les diagonals; D: totes dues diagonals i totes dues rectes dels punts mitjans de costats oposats.','D','Prova tant les línies dels costats com les que passen per vèrtexs oposats.','El quadrat té quatre eixos.')]
    ]),
    task('reflectir-en-eix-desplacat',2,'exemple',[
      ['recta-vertical',3,()=>{const k=nz(),y=nz(),d=r(2,6);return pair(`Reflecteix P${p(k+d,y)} respecte de x = ${k}.`,k-d,y,[[k+d,-y],[k-d,-y],[-k-d,y]],'La coordenada y queda fixa i x′ és a la mateixa distància a l’altre costat de k.',`P és a ${d} unitats a la dreta. P′ = ${p(k-d,y)}.`);}],
      ['recta-horitzontal',4,()=>{const k=nz(),x=nz(),d=r(2,6);return pair(`Reflecteix P${p(x,k-d)} respecte de y = ${k}.`,x,k+d,[[-x,k+d],[x,k-d],[x,-k+d]],'Conserva x i col·loca y′ a l’altre costat de k.',`P és ${d} unitats per sota; P′ = ${p(x,k+d)}.`);}],
      ['preimatge-mirall',3,()=>{const k=nz(),y=nz(),d=r(2,6);return pair(`Després de reflectir respecte de x = ${k}, la imatge és P′${p(k-d,y)}. On era P abans?`,k+d,y,[[k-d,-y],[k+d,-y],[-k+d,y]],'Repetir la mateixa reflexió desfà el moviment.',`P era ${p(k+d,y)}.`);}]
    ]),
    task('deduir-equacio-eix',2,'eix',[
      ['eix-vertical',5,()=>{const k=nz(),y=nz(),d=r(2,6);return axis(`P${p(k-d,y)} i P′${p(k+d,y)} són diferents i simètrics. Quina equació té l’eix?`,'x',k,'El segment horitzontal exigeix un eix vertical pel seu punt mig.',`El punt mitjà té x = ${k}.`);}],
      ['eix-horitzontal',6,()=>{const k=nz(),x=nz(),d=r(2,6);return axis(`P${p(x,k-d)} i P′${p(x,k+d)} són diferents i simètrics. Quina equació té l’eix?`,'y',k,'El segment vertical exigeix un eix horitzontal pel seu punt mig.',`El punt mitjà té y = ${k}.`);}],
      ['component-fixa-indica-direccio',5,()=>letter('P(−1; 3) i P′(5; 3) són simètrics respecte d’una recta. Quin primer pas és correcte? A: l’eix és horitzontal perquè les dues y coincideixen; B: l’eix és vertical perquè PP′ és horitzontal; C: l’eix té pendent 1 perquè els signes difereixen; D: l’eix és y = 0.','B','L’eix és la mediatriu, no la recta que uneix els punts.', 'PP′ és horitzontal i la seva mediatriu és vertical.')]
    ]),
    task('dues-reflexions',2,'regles',[
      ['mateix-eix',8,()=>{const x=nz(),y=nz(),k=nz();return pair(`Reflecteix P${p(x,y)} dues vegades seguides respecte de y = ${k}. Quin punt final resulta?`,x,y,[[-x,-y],[x,2*k-y],[-x,y]],'La segona reflexió desfà la primera.',`P torna a ${p(x,y)}.`);}],
      ['eixos-perpendiculars',7,()=>{const x=nz(),y=nz();return pair(`Reflecteix P${p(x,y)} primer respecte de X i després de Y. On queda?`,-x,-y,[[x,-y],[-x,y],[x,y]],'En el primer pas canvia y; en el segon canvia x.',`(x; y) → (x; −y) → (−x; −y): ${p(-x,-y)}.`);}],
      ['eixos-parallels',4,()=>{const x=nz(),y=nz(),k=r(2,5);return pair(`Reflecteix P${p(x,y)} primer respecte de x = 0 i després de x = ${k}. On queda?`,x+2*k,y,[[-x+2*k,y],[x+k,y],[-x,y]],'Calcula primer x₁ = −x i després x₂ = 2k − x₁.',`El resultat és ${p(x+2*k,y)}.`);}]
    ]),
    task('validar-reflexio',2,'eix',[
      ['distancies-distintes',10,()=>letter('P(1; 0) i Q(7; 0) són a costats diferents de x = 3. Per què Q no és el reflex de P en aquesta recta? A: tenen la mateixa y; B: P és a 2 unitats i Q a 4 de la recta; C: el mirall és vertical; D: P i Q són enters.','B','Els punts simètrics han de ser equidistants de l’eix.', 'Les distàncies 2 i 4 són diferents.')],
      ['distancia-presa-amb-direccio-incorrecta',10,()=>letter('Un alumne reflecteix P(4; 1) respecte de y = 0 i obté (−4; 1). Quina coordenada no hauria d’haver canviat? A: x; B: y; C: totes dues; D: cap.','A','En una reflexió horitzontal només cal canviar la posició vertical.', 'x es conserva: el punt correcte és (4; −1).')],
      ['orientacio-revertida',10,()=>letter('Un triangle està ordenat en sentit horari. Què passa amb aquest ordre quan el reflectim una vegada? A: sempre horari; B: el triangle deixa de ser congruent; C: el sentit s’inverteix; D: el triangle desapareix si no toca l’eix.','C','Una reflexió és un moviment rígid que capgira l’orientació.', 'Es conserven longituds però s’inverteix el sentit de recorregut.')]
    ])
  ];
  root.MIEspacialMasterySimetriaAxial3ESO=Object.freeze({tasks,create:()=>root.MIPracticeMastery.create(tasks,{key}),restart(){root.MIPracticeMastery.clear(key);return this.create();}});
})(window);
