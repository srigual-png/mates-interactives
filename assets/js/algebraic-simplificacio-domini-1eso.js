/* Lot 2 de 1r ESO: dues famílies validades, tres casos per família. */
(function(root){
  'use strict';
  const key='mi.1eso.algebraic.simplificacio.domini.v1';
  const rand=(a,b)=>a+Math.floor(Math.random()*(b-a+1));
  function shuffle(items){
    const out=[...items];
    for(let i=out.length-1;i>0;i--){const j=rand(0,i);[out[i],out[j]]=[out[j],out[i]];}
    return out;
  }
  function fmt(a,b=0){
    const x=a?(a<0?'−':'')+(Math.abs(a)===1?'':Math.abs(a))+'x':'';
    return b?(x?x+(b<0?' − ':' + ')+Math.abs(b):String(b).replace('-','−')):x||'0';
  }
  function readReduced(value){
    const input=String(value).trim().toLowerCase().replace(/[−–]/g,'-').replace(/\s+/g,'').replace(/([0-9])[*·×]x/g,'$1x');
    if(!/^[+-]?(?:\d*x|\d+)(?:[+-](?:\d*x|\d+))?$/.test(input))return null;
    const terms=input.match(/[+-]?(?:\d*x|\d+)/g);
    const isX=term=>term.endsWith('x');
    if(terms.length===2&&isX(terms[0])===isX(terms[1]))return null;
    let a=0,b=0;
    for(const term of terms){
      if(isX(term)){
        const coeff=term.slice(0,-1);
        a=coeff===''||coeff==='+'?1:coeff==='-'?-1:Number(coeff);
        if(!a)return null;
      }else{
        b=Number(term);
        if(terms.length===2&&!b)return null;
      }
    }
    return Number.isSafeInteger(a)&&Number.isSafeInteger(b)?[a,b]:null;
  }
  function item(question,result,distractors,guide,solution,theoryAnchor){
    const correct=fmt(...result), check=value=>{const parsed=readReduced(value);return Boolean(parsed&&parsed[0]===result[0]&&parsed[1]===result[1]);};
    const options=[...new Set(distractors.map(pair=>fmt(...pair)))].filter(s=>!check(s));
    if(options.length!==3)throw new Error('Calen tres distractors diferents per a '+question);
    return {topicId:'simplificacio',question,correct,options:shuffle([correct,...options]),guide,solution,svg:'',theoryAnchor,
      answer:{val:correct,check},masteryOpenCheck:check,coverageHint:'Escriu l’expressió reduïda, amb x si encara hi apareix.'};
  }
  const task=(family,level,rows)=>({id:family,family,level,cases:rows.map(([id,make])=>({id,make}))});
  const tasks=[
    task('reduir-termes-sempre-amb-la-mateixa-part-literal',1,[
      ['reunir-grups',()=>{const a=rand(2,7),b=rand(2,7);return item(
        `Un grup té <b>${a}x</b> fitxes i un altre en té <b>${b}x</b>. Escriu l’expressió simplificada del total.`,[a+b,0],[[a-b,0],[a,b],[2*(a+b),0]],
        ['El total és la suma de les dues quantitats.','Suma els coeficients i mantén la x.'],
        [`${a}x + ${b}x = (${a} + ${b})x = ${fmt(a+b)}.`],'x');}],
      ['resultat-amb-signe-negatiu',()=>{const a=rand(2,5),b=a+rand(2,6);return item(
        `Redueix <b>${a}x − ${b}x</b>. No canviïs l’ordre de la resta.`,[a-b,0],[[b-a,0],[a+b,0],[a,-b]],
        ['Resta els coeficients en l’ordre escrit.','Si restes un coeficient més gran, el resultat del coeficient és negatiu.'],
        [`${a}x − ${b}x = (${a} − ${b})x = ${fmt(a-b)}.`],'signes');}],
      ['cancel-lacio-i-coeficient-implicit',()=>{const a=rand(3,8);return item(
        `Simplifica <b>${a}x + x − ${a}x</b>.`,[1,0],[[0,0],[a+1,0],[1-a,0]],
        ['El primer i l’últim terme tenen coeficients oposats.','Quan escrivim x sense un nombre al davant, el coeficient és 1.'],
        [`${a}x i −${a}x s’anul·len; només queda x.`],'x');}]
    ]),
    task('simplificar-expressio-lineal-agrupant-termes',2,[
      ['agrupar-termes-intercalats',()=>{const a=rand(2,6),b=rand(2,6),c=rand(2,6),d=b+rand(2,5);return item(
        `Simplifica <b>${a}x + ${b} + ${c}x − ${d}</b>.`,[a+c,b-d],[[a+c,d-b],[a-c,b-d],[a+c+b-d,0]],
        ['Agrupa els termes amb x i els nombres per separat.','Mantén el signe menys davant de l’últim nombre.'],
        [`Amb x: (${a} + ${c})x = ${fmt(a+c)}.`,`Independents: ${b} − ${d} = ${b-d}. Resultat: ${fmt(a+c,b-d)}.`],'mixta');}],
      ['construir-i-reduir-total',()=>{const a=rand(2,7),b=rand(2,5),c=rand(2,7);return item(
        `Una capsa té <b>${fmt(a,b)}</b> peces, una altra en té <b>x</b> i a la taula n’hi ha <b>${c}</b> de soltes. Escriu el total com una expressió reduïda.`,[a+1,b+c],[[a,b+c],[a+1,b-c],[a+1+c,b]],
        ['Escriu el total com una suma.','El terme x aporta 1 al coeficient; les peces soltes s’afegeixen al terme independent.'],
        [`${fmt(a,b)} + x + ${c} = (${a} + 1)x + (${b} + ${c}) = ${fmt(a+1,b+c)}.`],'mixta');}],
      ['detectar-quan-desapareix-la-variable',()=>{const a=rand(2,8),b=rand(3,8),c=b+rand(2,6);return item(
        `Una alumna diu que el resultat de <b>${a}x + ${b} − ${a}x − ${c}</b> encara porta x. Quina és l’expressió simplificada correcta?`,[0,b-c],[[a,b-c],[0,c-b],[0,b+c]],
        ['Els dos coeficients de x són oposats.','Quan els termes amb x s’anul·len, encara has d’agrupar els termes independents.'],
        [`${a}x − ${a}x = 0. Queda ${b} − ${c} = ${b-c}.`],'signes');}]
    ])
  ];
  root.MIAlgebraMasterySimplificacio=Object.freeze({key,tasks,create:()=>root.MIPracticeMastery.create(tasks,{key}),restart:()=>{
    root.MIPracticeMastery.clear(key);return root.MIPracticeMastery.create(tasks,{key});
  }});
})(window);
