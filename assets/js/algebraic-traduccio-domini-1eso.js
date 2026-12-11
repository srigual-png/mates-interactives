/* Sis famílies auditades de Traducció, tres casos acreditables per família. */
(function(root){
  'use strict';
  const key='mi.1eso.algebraic.traduccio.domini.v1';
  const rand=(a,b)=>a+Math.floor(Math.random()*(b-a+1));
  const shuffle=a=>{const out=[...a];for(let i=out.length-1;i>0;i--){const j=rand(0,i);[out[i],out[j]]=[out[j],out[i]];}return out;};
  const text=s=>String(s).toLowerCase().normalize('NFD').replace(/\p{Diacritic}/gu,'').replace(/[’'.,;:!?–—-]/g,' ').replace(/\s+/g,' ').trim().replace(/^(?:es|representa) /,'');
  const constant=n=>new Map([['0,0',n]]);
  const coeff=(p,k)=>p.get(k)||0;
  function add(p,q,sign=1){
    const r=new Map(p);for(const [k,v] of q)r.set(k,coeff(r,k)+sign*v);return r;
  }
  function mul(p,q){
    const r=new Map();
    for(const [k,v] of p)for(const [m,w] of q){
      if(!v||!w)continue;
      const [x,y]=k.split(',').map(Number),[a,b]=m.split(',').map(Number);
      if(x+y+a+b>6)throw Error('grau');
      const j=(x+a)+','+(y+b);
      r.set(j,coeff(r,j)+v*w);
    }
    return r;
  }
  function parse(input){
    const src=String(input).trim().toLowerCase().replace(/²/g,'^2').replace(/³/g,'^3')
      .replace(/[−–]/g,'-').replace(/[·×⋅]/g,'*').replace(/÷/g,'/').replace(/,/g,'.')
      .replace(/\s+/g,'');
    if(!src||src.length>120)return null;
    const tokens=src.match(/\d+(?:\.\d+)?|\.\d+|[xy()+*/^-]/g)||[];
    if(tokens.join('')!==src)return null;
    let i=0;
    const numeric=t=>/^\d|^\.\d/.test(t||'');
    function atom(){
      const t=tokens[i++];let p;
      if(t==='('){p=sum();if(tokens[i++]!==')')throw Error('parèntesi');}
      else if(t==='x'||t==='y')p=new Map([[t==='x'?'1,0':'0,1',1]]);
      else if(numeric(t))p=constant(Number(t));
      else throw Error('terme');
      if(tokens[i]==='^'){
        i++;const k=Number(tokens[i++]);
        if(!Number.isInteger(k)||k<0||k>6)throw Error('potència');
        const base=p;p=constant(1);for(let n=0;n<k;n++)p=mul(p,base);
      }
      return p;
    }
    function signed(){
      if(tokens[i]==='+'||tokens[i]==='-'){
        const sign=tokens[i++]==='+'?1:-1;return mul(constant(sign),signed());
      }
      return atom();
    }
    function product(){
      let p=signed();
      while(['*','/','x','y','('].includes(tokens[i])){
        if(tokens[i]==='*'){i++;p=mul(p,signed());}
        else if(tokens[i]==='/'){
          i++;const q=signed(),v=coeff(q,'0,0');
          if(!v||[...q].some(([k,w])=>k!=='0,0'&&w!==0))throw Error('denominador');
          p=mul(p,constant(1/v));
        }else p=mul(p,atom());
      }
      return p;
    }
    function sum(){let p=product();while(tokens[i]==='+'||tokens[i]==='-'){const sign=tokens[i++]==='+'?1:-1;p=add(p,product(),sign);}return p;}
    try {const p=sum();return i===tokens.length&&[...p.values()].every(Number.isFinite)?p:null;}catch{return null;}
  }
  function equivalent(p,q){
    if(!p||!q)return false;
    return [...new Set([...p.keys(),...q.keys()])].every(k=>Math.abs(coeff(p,k)-coeff(q,k))<1e-10);
  }
  function item(theoryAnchor,question,correct,wrong,guide,solution,{kind='formula',aliases=[]}={}){
    const answer=String(correct),valid=new Set([answer,...aliases].map(text)),poly=kind==='formula'?parse(answer):null;
    const check=kind==='formula'?v=>equivalent(poly,parse(v)):kind==='numeric'?v=>{
      const s=String(v).trim().replace(/[−–]/g,'-').replace(/,/g,'.');
      return /^[+-]?\s*(?:\d+(?:\.\d+)?|\.\d+)$/.test(s)&&Number(s.replace(/\s/g,''))===correct;
    }:v=>valid.has(text(v));
    const values=[...new Set(wrong.map(String))].filter(v=>!check(v));
    if(values.length<3)throw new Error('Falten distractors: '+question);
    return {topicId:'traduccio',theoryAnchor,question,correct:answer,options:shuffle([answer,...values.slice(0,3)]),
      guide,solution,svg:'',answer:{val:answer,check},masteryOpenCheck:check,
      coverageHint:kind==='formula'?'Escriu només l’expressió algebraica, sense el signe «=».':kind==='numeric'?'Escriu el resultat numèric.':'Expressa-ho amb paraules.'};
  }
  const task=(family,level,rows)=>({id:family,family,level,cases:rows.map(([id,make])=>({id,make}))});
  const direct=(phrase,correct,wrong,clue,why)=>item('traduir',`Amb x com a nombre desconegut, escriu l’expressió per a «<b>${phrase}</b>».`,correct,wrong,[clue],[why]);
  const read=(formula,correct,wrong,clue,why,aliases)=>item('llegir',`Què representa <b>${formula}</b> en paraules?`,correct,wrong,[clue],[why],{kind:'text',aliases});
  const context=(question,correct,wrong,clue,why)=>item('context',question,correct,wrong,[clue],[why]);
  const grouped=(phrase,correct,wrong,clue,why)=>item('estrategia',`Amb x com a nombre, tradueix «<b>${phrase}</b>».`,correct,wrong,[clue],[why]);
  const number=(question,correct,wrong,clue,why)=>item('valor',question,correct,wrong,[clue],[why],{kind:'numeric'});
  const tasks=[
    task('traduir-frase-a-expressio',1,[
      ['triple',()=>direct('El triple d’un nombre','3x',['x + 3','x / 3','2x'],'«Triple» indica un producte, no una suma.','Cal multiplicar x per 3: 3x.')],
      ['meitat',()=>direct('La meitat d’un nombre','x / 2',['2x','x − 2','2 / x'],'«Meitat» vol dir repartir en dues parts iguals.','Cal dividir x entre 2: x / 2.')],
      ['quadrat',()=>direct('El quadrat d’un nombre','x²',['2x','x + 2','x³'],'Un nombre al quadrat es multiplica per si mateix.','x · x és x², no 2x.')],
    ]),
    task('interpretar-expressio-en-paraules',1,[
      ['llegir-resta',()=>read('x − 3','Un nombre menys tres',['Tres menys un nombre','Un nombre més tres','El triple d’un nombre'],
        'La x va primer; després es resta 3.','El punt de partida és x. En restem tres, no a l’inrevés.',
        ['x menys 3','x menys tres','un nombre menys 3','un numero menys tres','un numero menys 3','nombre menys tres','nombre menys 3','restar tres a un nombre','restar 3 a un nombre','restar tres a x','restem tres a un nombre','a un nombre li restem tres','la diferencia entre un nombre i tres','la diferencia entre x i 3','a x li restem 3','un valor disminuit en tres','un nombre al qual restem tres'])],
      ['llegir-producte',()=>read('4x','El quàdruple d’un nombre',['Un nombre més quatre','Un nombre dividit entre quatre','El quadrat d’un nombre'],
        'Un coeficient davant de la lletra multiplica la quantitat.','4x és quatre vegades x; no vol dir que afegim 4.',
        ['quadruple d un nombre','el quadruple d x','el quadruple de x','quatre vegades un nombre','4 vegades un nombre','quatre vegades x','4 vegades x','quatre per x','4 per x','x multiplicat per quatre','x multiplicada per 4','x multiplicat per 4','multiplicar x per quatre','multiplicar x per 4','un nombre multiplicat per quatre','un nombre multiplicat per 4','el producte de quatre i un nombre','el producte de 4 i x'])],
      ['llegir-quocient',()=>read('x / 3','Un nombre dividit entre tres',['Tres dividit entre un nombre','El triple d’un nombre','Un nombre menys tres'],
        'Llegeix quin terme és el dividend i quin és el divisor.','Dividim el nombre x entre tres; n’obtenim una tercera part.',
        ['un terc d un nombre','un terc de x','la tercera part d un nombre','la tercera part de x','x dividit entre 3','x dividida entre 3','x dividit entre tres','x dividit per tres','x dividit per 3','un nombre partit per tres','un nombre dividit per tres','un nombre dividit per 3','un nombre dividit entre 3','dividir x entre 3','dividir x per tres','dividir un nombre entre tres'])],
    ]),
    task('modelitzar-relacio-contextual-simple',1,[
      ['afegir-unitats-a-les-que-ja-hi-ha',()=>{
        const a=rand(4,9);
        return context(`A la biblioteca hi havia <b>x llibres</b> en un prestatge i n’hi han afegit <b>${a}</b>. Escriu quants n’hi ha ara.`,`x + ${a}`,[`x − ${a}`,`${a}x`,`x / ${a}`],
          'Comença amb la quantitat inicial, x, i incorpora els llibres nous.',`Ara hi ha x + ${a} llibres.`);
      }],
      ['comptar-grups-iguals',()=>{
        const a=rand(3,8);
        return context(`En cadascuna de <b>${a} capses</b> hi ha <b>x llapis</b>. Escriu quants llapis hi ha en total.`,`${a}x`,[`x + ${a}`,`x / ${a}`,`x − ${a}`],
          'El mateix nombre de llapis, x, apareix en cada capsa.',`Sumar x tants cops com capses hi ha és el mateix que multiplicar: ${a}x.`);
      }],
      ['quantitat-fixa-menys-despesa-variable',()=>{
        const a=rand(20,40);
        return context(`Tens <b>${a} €</b> i et gastes <b>x €</b>. Escriu quants diners et queden.`,`${a} − x`,[`x − ${a}`,`${a} + x`,`${a}x`],
          'La quantitat inicial és fixa; el que es resta és la despesa x.',`Dels ${a} € inicials en restem x: ens queden ${a} − x euros.`);
      }],
    ]),
    task('avaluar-expressio-per-substitucio',1,[
      ['un-valor-positiu',()=>{
        const a=rand(3,6),b=rand(2,7),x=rand(3,8);
        return number(`Calcula <b>${a}x + ${b}</b> quan <b>x = ${x}</b>.`,a*x+b,[a*(x+b),a*x,x+b,a*x-b],
          'Substitueix x i fes el producte abans de sumar.',`${a} · ${x} + ${b} = ${a*x} + ${b} = ${a*x+b}.`);
      }],
      ['un-valor-negatiu',()=>{
        const a=rand(3,5),b=rand(2,6),x=rand(3,7);
        return number(`Calcula <b>${a}x − ${b}</b> quan <b>x = −${x}</b>.`,-a*x-b,[a*x-b,-a*x+b,a*x+b,-a*x],
          'Quan substitueixis un nombre negatiu, escriu-lo entre parèntesis.',`${a} · (−${x}) − ${b} = −${a*x} − ${b} = −${a*x+b}.`);
      }],
      ['dues-variables-diferents',()=>{
        const a=rand(3,5),x=rand(4,6),y=rand(7,11);
        return number(`Calcula <b>${a}x + y</b> quan <b>x = ${x}</b> i <b>y = ${y}</b>.`,a*x+y,[a*y+x,a*(x+y),a*x,x+y],
          'Substitueix cada lletra pel seu propi valor.',`${a} · ${x} + ${y} = ${a*x} + ${y} = ${a*x+y}.`);
      }],
    ]),
    task('modelitzar-relacio-contextual-composta',2,[
      ['dos-preus-per-unitat',()=>{
        const a=rand(2,4),b=rand(5,8);
        return context(`Compres <b>x quaderns a ${a} € cadascun</b> i <b>y carpetes a ${b} € cadascuna</b>. Escriu el cost total.`,`${a}x + ${b}y`,[`${b}x + ${a}y`,`${a}x + y`,`${a+b}(x + y)`],
          'Calcula el cost de cada grup amb el seu preu i la seva quantitat; després suma els dos subtotals.',`Els quaderns costen ${a}x i les carpetes ${b}y. En total: ${a}x + ${b}y.`);
      }],
      ['un-pagament-fix-i-un-de-variable',()=>{
        const a=rand(3,7),b=rand(2,6);
        return context(`Una empresa paga <b>${a} € per cada paquet lliurat</b>, però cobra <b>${b} € de gestió en total</b>. Escriu què rep net un repartidor que lliura <b>x paquets</b>.`,`${a}x − ${b}`,[`${a}x + ${b}`,`${b} − ${a}x`,`(${a} − ${b})x`,`x − ${a+b}`],
          'La gestió és una despesa fixa única: no cal restar-la a cada paquet.',`El pagament brut és ${a}x. En restem ${b} una sola vegada: ${a}x − ${b}.`);
      }],
      ['perimetre-amb-costats-vinculats',()=>{
        const a=rand(2,7);
        return context(`Un rectangle fa <b>x metres d’amplada</b> i la llargada fa <b>${a} metres més que l’amplada</b>. Escriu el perímetre, no l’àrea.`,`2x + 2(x + ${a})`,[`x + (x + ${a})`,`4x + ${a}`,`x(x + ${a})`],
          'Expressa la llargada com x més l’augment. Al perímetre hi ha dues amplades i dues llargades.',`Les amplades sumen 2x i les llargades 2(x + ${a}). Així, el perímetre és 2x + 2(x + ${a}) = 4x + ${2*a}.`);
      }],
    ]),
    task('traduir-expressio-amb-agrupacio',2,[
      ['multiplicar-tota-una-suma',()=>{
        const a=rand(3,7);
        return grouped(`El triple de la suma d’un nombre i ${a}`,`3(x + ${a})`,[`3x + ${a}`,`x + ${3*a}`,`3(x − ${a})`],
          'El triple afecta la suma sencera. Escriu la suma abans de multiplicar.',`Primer x + ${a}, després el triple: 3(x + ${a}) = 3x + ${3*a}.`);
      }],
      ['dividir-tota-una-suma',()=>{
        const a=2*rand(2,5);
        return grouped(`La meitat de la suma d’un nombre i ${a}`,`(x + ${a}) / 2`,[`x / 2 + ${a}`,`x + ${a} / 2`,`2(x + ${a})`],
          'La meitat s’aplica a la quantitat agrupada, no només a un terme.',`Cal dividir entre 2 tota la suma, (x + ${a}) / 2, que també és x / 2 + ${a/2}.`);
      }],
      ['restar-una-quantitat-agrupada',()=>{
        const a=rand(4,8),b=rand(14,22);
        return grouped(`A ${b}, resta-hi la suma d’un nombre i ${a}`,`${b} − (x + ${a})`,[`${b} − x + ${a}`,`(x + ${a}) − ${b}`,`${b} + (x + ${a})`],
          'Dels diners o unitats inicials, es resta tot el contingut del parèntesi.',`La quantitat que restem és x + ${a}. Per tant, ${b} − (x + ${a}) = ${b-a} − x.`);
      }],
    ]),
  ];
  root.MIAlgebraMasteryTraduccio=Object.freeze({key,tasks,create:()=>root.MIPracticeMastery.create(tasks,{key}),restart:()=>{
    root.MIPracticeMastery.clear(key);return root.MIPracticeMastery.create(tasks,{key});
  }});
})(window);
