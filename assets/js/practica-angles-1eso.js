/* Sis famílies reals; tres casos de raonament per família. Només pràctica. */
(function(root){
  'use strict';
  const key='mi.1eso.espacial.angles.domini.v1';
  const rand=(a,b)=>a+Math.floor(Math.random()*(b-a+1));
  const shuffle=a=>{const out=[...a];for(let i=out.length-1;i>0;i--){const j=rand(0,i);[out[i],out[j]]=[out[j],out[i]];}return out;};
  const normalize=s=>String(s).trim().toLowerCase().normalize('NFD').replace(/\p{Diacritic}/gu,'').replace(/[.,;:!?–—-]/g,' ').replace(/\s+/g,' ').trim();
  function item(question,correct,wrong,guide,solution,{svg='',aliases=[],hint='',unit='°'}={}){
    const number=typeof correct==='number', answer=number?correct+unit:correct;
    const valid=new Set([answer,...aliases].map(normalize));
    const check=number?value=>{
      const match=String(value).trim().match(unit? /^([+-]?\d+(?:[.,]\d+)?)\s*(?:°|graus?)?$/iu : /^([+-]?\d+(?:[.,]\d+)?)\s*(?:costats?)?$/iu);
      return !!match&&Number(match[1].replace(',','.'))===correct;
    }:value=>valid.has(normalize(value));
    const distractors=[...new Set(wrong.filter(x=>x!==correct&&(!number||x>=0&&x<=360)))];
    if(distractors.length<3)throw new Error('Calen tres distractors plausibles per a '+question);
    return {topicId:'angles',question,correct:answer,options:shuffle([answer,...distractors.slice(0,3).map(x=>number?x+unit:x)]),
      guide,solution,svg,answer:{val:answer,check},masteryOpenCheck:check,
      coverageHint:hint||(number?'Escriu la mesura en graus. Pots ometre el símbol °.':'Escriu el nom de l’angle.')};
  }
  const task=(family,level,rows)=>({id:family,family,level,cases:rows.map(([id,make])=>({id,make}))});
  const line=(x,y,a,b)=>`<line x1="${x}" y1="${y}" x2="${a}" y2="${b}"/>`;
  const label=(x,y,t)=>`<text x="${x}" y="${y}" fill="currentColor" stroke="none">${t}</text>`;
  const path=d=>`<path d="${d}"/>`;
  const art=(description,items)=>`<svg class="mi-elements-diagram" viewBox="0 0 300 150" role="img" aria-label="${description}" xmlns="http://www.w3.org/2000/svg"><g fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">${items.join('')}</g></svg>`;
  const types=['Agut','Recte','Obtús','Pla'];
  const classify=(question,correct,svg='')=>item(question,correct,types,['Compara l’obertura amb un quart i amb mitja volta.'],
    ['Agut: entre 0° i 90°. Recte: 90°. Obtús: entre 90° i 180°. Pla: 180°.',`La descripció correspon a un angle ${correct.toLowerCase()}.`],
    {svg,aliases:[`angle ${correct}`,`un angle ${correct}`]});
  const sums=(sum,name,a,question,svg='')=>item(question,sum-a,[a,90-a,180-a,360-a,sum+a,sum-a+10,sum-a-10],
    [`Quants graus sumen els angles ${name}?`,'Resta la mesura coneguda de la suma total.'],
    [`Els angles ${name} sumen ${sum}°.`,`${sum}° − ${a}° = ${sum-a}°.`],{svg});
  const cross=(a,x)=>art(`Dues rectes secants. Les regions enfrontades porten les etiquetes ${a} graus i ${x}.`,[
    line(38,75,264,75),line(111,13,189,137),label(158,58,a+'°'),label(135,99,x)]);
  const parallel=(a,kind)=>{
    const targets={altern:[107,104,'interior inferior a l’esquerra'],corresponent:[184,132,'exterior inferior a la dreta'],conjugat:[164,104,'interior inferior a la dreta']};
    const [x,y,where]=targets[kind];
    return art(`Dues rectes horitzontals paral·leles amb una transversal inclinada. L’angle de ${a} graus és interior superior a la dreta; x és ${where}.`,
      [line(37,39,261,39),line(37,112,261,112),line(120,12,168,137),label(159,72,a+'°'),label(x,y,'x')]);
  };
  const names={3:'triangle',4:'quadrat',5:'pentàgon',6:'hexàgon',8:'octàgon',9:'enneàgon',10:'decàgon',12:'dodecàgon'};
  const interior=n=>180-360/n;
  const polygon=n=>{
    const xy=Array.from({length:n},(_,i)=>[150+57*Math.cos(2*Math.PI*i/n-Math.PI/2),76+57*Math.sin(2*Math.PI*i/n-Math.PI/2)]);
    const [ax,ay]=xy[0], [bx,by]=xy[1], [cx,cy]=xy.at(-1);
    const pt=(x,y)=>[ax+(x-ax)*.38,ay+(y-ay)*.38];
    const [x1,y1]=pt(bx,by),[x2,y2]=pt(cx,cy);
    return art(`Polígon regular de ${n} costats amb un angle interior assenyalat prop d’un vèrtex.`,
      [`<polygon points="${xy.map(p=>p.join(',')).join(' ')}"/>`,path(`M${x1} ${y1} Q150 ${ay+24} ${x2} ${y2}`)]);
  };
  const tasks=[
    task('classificar-amplitud-angle',1,[
      ['interval',()=>{const a=rand(25,70)+(rand(0,1)?0:90);return classify(`Un angle mesura <b>${a}°</b>. Com es classifica segons l’amplitud?`,a<90?'Agut':'Obtús');}],
      ['angle-recte-amb-marca',()=>classify('Quin tipus d’angle marca el quadradet?', 'Recte',art('Dues semirectes formen una cantonada amb un quadradet al vèrtex.',[line(85,109,245,109),line(85,109,85,23),path('M104 109 V90 H85')]))],
      ['mitja-volta',()=>classify('Des d’una direcció inicial, una fletxa gira <b>mitja volta</b>. Quin tipus d’angle ha recorregut?', 'Pla')]
    ]),
    task('angle-que-falta',1,[
      ['complement',()=>{const a=rand(20,40);return sums(90,'complementaris',a,`Dos angles són complementaris. Si un mesura <b>${a}°</b>, quant mesura l’altre?`);}],
      ['recta',()=>{const a=rand(54,76);return sums(180,'suplementaris',a,'Els angles dibuixats són adjacents i els seus costats exteriors formen una recta. Quant val x?',art(`Una recta i una semirecta surten del vèrtex O. Els dos angles adjacents estan marcats amb ${a} graus i x.`,[line(26,104,274,104),line(150,104,185,26),label(190,86,a+'°'),label(113,86,'x')]));}],
      ['volta',()=>{const a=rand(215,255);return sums(360,'explementaris',a,`Una fletxa ha girat <b>${a}°</b>. Quants graus li falten per completar una volta sencera en el mateix sentit?`);}]
    ]),
    task('oposats-pel-vertex',1,[
      ['mesura-coneguda',()=>{const a=rand(48,72);return item(`Quant mesura l’angle oposat pel vèrtex a un angle de <b>${a}°</b>?`,a,[180-a,360-a,90-a],['Fixa’t que diu «oposat», no «adjacent».'],[`Els angles oposats pel vèrtex són iguals: ${a}°.`]);}],
      ['identificar-parella',()=>item('Quin angle és oposat pel vèrtex a A?', 'C',['A','B','D'],['Busca l’angle que queda al davant d’A, sense compartir cap costat.'],['A i C estan enfrontats; B i D són adjacents a A.'],{svg:art('Dues rectes secants. En sentit horari: A a dalt, B a la dreta, C a baix i D a l’esquerra.',[line(55,25,245,127),line(55,127,245,25),label(145,53,'A'),label(189,81,'B'),label(145,110,'C'),label(103,81,'D')]),aliases:['angle C','l’angle C'],hint:'Escriu la lletra.'})],
      ['detectar-error',()=>{const a=rand(105,125);return item(`Algú afirma que els angles enfrontats del dibuix han de sumar 180°. Quina és realment la mesura de x?`,a,[180-a,360-a,a-15],['La suma de 180° correspon als adjacents que formen una recta.'],[`El dibuix marca dos angles oposats pel vèrtex, així que x = ${a}°.`],{svg:cross(a,'x')});}]
    ]),
    task('completar-volta-amb-tres-angles',2,[
      ['tres-mesures',()=>{const a=rand(61,74),b=rand(82,96),c=rand(49,58),x=360-a-b-c;
        return item(`Quatre angles completen la volta al voltant d’un punt. Tres mesuren <b>${a}°</b>, <b>${b}°</b> i <b>${c}°</b>. Quant mesura el quart?`,x,[360-a-b,360-b-c,360-a-c,180-a],['Suma només els tres angles coneguts.','Resta el resultat de la volta sencera.'],[`Els tres coneguts sumen ${a+b+c}°.`,`360° − ${a+b+c}° = ${x}°.`]);}],
      ['dues-parts-iguals',()=>{const a=2*rand(22,28),b=2*rand(40,47),x=(360-a-b)/2;return item(`Quatre angles omplen una volta: dos mesuren <b>${a}°</b> i <b>${b}°</b>. Els altres dos són iguals. Quant mesura cadascun?`,x,[2*x,180-a,a+b,180-b],['Calcula quants graus falten un cop sumats els dos angles coneguts.','Reparteix els graus que falten entre els dos angles iguals.'],[`Queden 360° − ${a}° − ${b}° = ${2*x}°.`,`${2*x}° ÷ 2 = ${x}°.`]);}],
      ['dos-rectes-i-un-angle',()=>{const a=rand(31,51),x=180-a;return item(`Al voltant d’un punt, quatre sectors cobreixen tota la volta. Dos sectors són rectes i un tercer fa <b>${a}°</b>. Quant mesura el quart?`,x,[360-a,270-a,90-a,180+a],['Un angle recte fa 90°.','Compta els dos angles rectes abans de restar l’altre angle conegut.'],[`Els dos angles rectes fan 180° en total.`,`360° − 180° − ${a}° = ${x}°.`]);}]
    ]),
    task('relacions-angles-paral-leles',2,[
      ['alterns-interns',()=>{const a=rand(62,78);return item('Quina és la mesura de x? Els dos angles marcats són interiors i a costats oposats de la transversal.',a,[180-a,90,360-a],['La posició interior i en costats oposats indica alterns interns.'],[`Els alterns interns són iguals: x = ${a}°.`],{svg:parallel(a,'altern')});}],
      ['corresponents',()=>{const a=rand(58,74);return item('Al dibuix, els angles marcats ocupen la mateixa posició relativa a cada encreuament. Quant val x?',a,[180-a,90,360-a],['La mateixa posició en els dos encreuaments indica angles corresponents.'],[`Els corresponents són iguals: x = ${a}°.`],{svg:parallel(a,'corresponent')});}],
      ['conjugats-interns',()=>{const a=rand(58,76);return item('Quina és la mesura de x? Els dos angles assenyalats són entre les paral·leles i al mateix costat de la transversal.',180-a,[a,90,360-a],['Aquests angles són conjugats interns. No són alterns interns.'],[`Els conjugats interns sumen 180°: 180° − ${a}° = ${180-a}°.`],{svg:parallel(a,'conjugat')});}]
    ]),
    task('angle-interior-regular',2,[
      ['calcular-interior',()=>{const n=[5,6,8,10][rand(0,3)],x=interior(n);return item(`Quant mesura l’angle interior marcat en aquest <b>${names[n]} regular</b>?`,x,[360/n,180,90,108,120,135],['Calcula la suma interior amb (n − 2) × 180°.','Divideix-la pel nombre de costats.'],[`(${n} − 2) × 180° = ${(n-2)*180}°.`,`${(n-2)*180}° ÷ ${n} = ${x}°.`],{svg:polygon(n)});}],
      ['trobar-poligon',()=>{const n=[5,6,8,10][rand(0,3)],x=interior(n),c=[5,6,8,10];return item(`Quants costats té un polígon regular si cada angle interior fa <b>${x}°</b>?`,n,c.filter(m=>m!==n),['Calcula l’angle exterior amb 180° menys l’angle interior.','En recórrer el polígon, els girs exteriors iguals sumen 360°.'],[`A cada vèrtex, el gir exterior és 180° − ${x}° = ${180-x}°.`,`Una volta completa és 360°: 360° ÷ ${180-x}° = ${n} costats.`],{hint:'Escriu el nombre de costats.',unit:''});}],
      ['distingir-central',()=>{const n=[6,8,9,12][rand(0,3)],x=interior(n);return item(`En un polígon regular de <b>${n} costats</b> s’ha calculat 360° ÷ ${n}. Això dona l’angle central. Quin és l’angle <b>interior</b>, que es mesura al vèrtex?`,x,[360/n,180,90],['L’angle interior s’obté repartint la suma dels angles interiors, no la volta al centre.'],[`La suma interior és (${n} − 2) × 180° = ${(n-2)*180}°.`,`Cada angle interior fa ${(n-2)*180}° ÷ ${n} = ${x}°.`]);}]
    ])
  ];
  root.MIAnglesMastery=Object.freeze({key,tasks,create:()=>root.MIPracticeMastery.create(tasks,{key}),restart:()=>{
    root.MIPracticeMastery.clear(key);return root.MIPracticeMastery.create(tasks,{key});
  }});
})(window);
