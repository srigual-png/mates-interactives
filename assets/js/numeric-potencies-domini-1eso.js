/* Quatre famílies N1, quatre N2, dues N3; tres casos cadascuna. */
(function(root){
  'use strict';
  const key='mi.1eso.numeric.potencies.domini.v1';
  const rnd=(a,b)=>a+Math.floor(Math.random()*(b-a+1));
  function mix(a){const out=a.slice();for(let i=out.length-1;i>0;i--){const j=rnd(0,i);[out[i],out[j]]=[out[j],out[i]];}return out;}
  const fmt=n=>String(n).replace(/\B(?=(\d{3})+(?!\d))/g,'.');
  const label=(a,e)=>'<b>'+a+'<sup>'+e+'</sup></b>';
  const safeInt=s=>{const t=String(s).trim();return /^\d+$/.test(t)||/^\d{1,3}(?:[.\s]\d{3})+$/.test(t)?Number(t.replace(/[.\s]/g,'')):NaN;};
  const powerText=(a,e)=>a+'^'+e;
  const supers='⁰¹²³⁴⁵⁶⁷⁸⁹';
  function power(s){
    const t=String(s).trim().replace(/\s+/g,'').replace(/[⁰¹²³⁴⁵⁶⁷⁸⁹]+/g,m=>'^'+[...m].map(x=>supers.indexOf(x)).join(''));
    const m=t.match(/^(\d+)\^(\d+|\(\d+\))$/);
    return m?[Number(m[1]),Number(m[2].replace(/[()]/g,''))]:[];
  }
  const tuple=(s,e)=>{const a=String(s).trim().split(/\s*[;,]\s*/);return a.length===e.length&&e.every((x,i)=>typeof x==='number'?safeInt(a[i])===x:x===a[i].toUpperCase());};
  const prod=(a,e)=>Array(e).fill(a).join(' × ');
  function ex(q,result,w,h,s,anchor,type,facts,{check,hint}={}){
    const c=Array.isArray(result)?result.join('; '):typeof result==='number'?fmt(result):result;
    const valid=check||(Array.isArray(result)?x=>tuple(x,result):typeof result==='number'?x=>safeInt(x)===result:x=>String(x).trim()===result);
    const reserve=typeof result==='number'?[result+1,Math.max(0,result-1),result+2,result+3]:[];
    const wrong=[...new Set([...w,...reserve].filter(x=>typeof x!=='number'||Number.isSafeInteger(x)&&x>=0).map(x=>Array.isArray(x)?x.join('; '):typeof x==='number'?fmt(x):x))].filter(x=>!valid(x));
    if(wrong.length<3)throw new Error('Falten distractors de potències');
    return {topicId:'potencies',type,question:q,correct:c,options:mix([c,...wrong.slice(0,3)]),guide:[h],solution:Array.isArray(s)?s:[s],
      theoryAnchor:anchor,masteryOpenCheck:valid,coverageHint:hint||(Array.isArray(result)?'Separa els dos valors amb un punt i coma.':'Escriu només la resposta demanada.'),facts};
  }
  const task=(family,level,rows)=>({id:family,family,level,cases:rows.map(([id,make])=>({id,make}))});
  function equality(q,a,e){
    const n=a**e,c=powerText(a,e)+' = '+fmt(n);
    const hints='Escriu una igualtat com 2^3 = 8. També pots usar ² o ³.';
    const matches=s=>{
      const sides=String(s).split('=');
      if(sides.length!==2)return false;
      const eq=(x,y)=>{const [b,k]=power(x);return b===a&&k===e&&safeInt(y)===n;};
      return eq(sides[0],sides[1])||eq(sides[1],sides[0]);
    };
    return ex(q+' Escriu la potència i el seu resultat en una igualtat.',c,
      [powerText(a,e+1)+' = '+fmt(a**(e+1)),powerText(a+1,e)+' = '+fmt((a+1)**e),powerText(a,e)+' = '+a*e,powerText(a,e)+' = '+fmt(n+1)],
      'Compta un factor igual a la base per cada capa, tria o ronda.',prod(a,e)+' = '+c+'.','recompte-multiplicatiu','recompte-multiplicatiu',
      {oracle:'equal',a,e,n},{check:matches,hint:hints});
  }
  function twoSquares(a,gap,q,want='large'){
    const z=a+gap,total=a*a+z*z,result=want==='large'?z*z:want==='smallSide'?a:z;
    return ex(q+' Junts són '+total+' rajoles i els costats es diferencien en '+gap+'. '+(want==='large'?'Quantes rajoles té el mosaic gran?':want==='smallSide'?'Quantes rajoles mesura el costat del mosaic petit?':'Quantes rajoles mesura el costat del mosaic gran?'),
      result,[want==='large'?a*a:a+1,want==='large'?z:total,want==='large'?total:z+1],
      'Prova parelles de costats amb la diferència indicada i comprova la suma dels quadrats.',a+'² + '+z+'² = '+a*a+' + '+z*z+' = '+total+'. El resultat que es demana és '+result+'.',
      'quadrats-en-context','dos-quadrats-invers',{oracle:'squares',total,gap,want});
  }
  function diagnostic(q,reason,n,wrongN,tip,solution,kind){
    return ex(q+' Dona la lletra de la regla i el menor contraexemple que compleixi l’enunciat.'+
      '<br>A. L’exponent indica quants factors iguals es multipliquen.'+
      '<br>B. L’arrel quadrada d’un quadrat exacte desfà elevar al quadrat.'+
      '<br>C. En dues bases naturals diferents, elevar-les a un mateix exponent positiu manté l’ordre.',
      [reason,n],[['A',n],['B',n],['C',n],[reason,wrongN]],tip,solution,'errors-tipics','diagnosticar-potencia-arrel',
      {oracle:'diagnostic',kind,reason,n},{hint:'Escriu la lletra i el nombre, separats per «;».'});
  }
  const tasks=[
    task('identificar-base-exponent',1,[
      ['llegir-la-base',()=>{
        const a=rnd(5,9),e=rnd(2,4);return ex('A '+label(a,e)+', quina és la base?',a,[e,a*e,a+e],'És el nombre que es repeteix com a factor.',
          'La base és '+a+'; l’exponent és '+e+'.','base-exponent',1,{oracle:'base',a,e});
      }],
      ['llegir-lexponent',()=>{
        const a=rnd(5,9),e=rnd(2,4);return ex('A '+label(a,e)+', quin és l’exponent?',e,[a,a*e,e+1],'L’exponent diu quantes vegades tenim el factor.',
          'L’exponent és el nombre escrit a dalt: '+e+'.','base-exponent',2,{oracle:'exponent',a,e});
      }],
      ['identificar-base-i-exponent-en-ordre',()=>{
        const a=rnd(2,5),e=rnd(6,8);return ex('A '+label(a,e)+', escriu <b>primer la base i després l’exponent</b>.',[a,e],[[e,a],[a,a],[e,e]],
          'La base és el factor; l’exponent és el nombre de factors.','La parella és '+a+'; '+e+'.','base-exponent',1,{oracle:'baseExp',a,e});
      }]
    ]),
    task('representar-producte-potencia',1,[
      ['del-producte-a-la-potencia',()=>{
        const a=rnd(5,9),e=rnd(3,4);return ex('Escriu el producte <b>'+prod(a,e)+'</b> com una potència, sense calcular-la.',powerText(a,e),
          [powerText(e,a),powerText(a,e+1),String(a*e)],'Compta els factors repetits.','Tenim '+e+' factors de base '+a+'.','producte',3,
          {oracle:'power',a,e},{check:x=>String(power(x))===String([a,e]),hint:'Pots escriure una potència com 3^4.'});
      }],
      ['de-la-potencia-al-producte',()=>{
        const a=rnd(3,7),e=rnd(2,4);return ex('Escriu '+label(a,e)+' com un producte de factors iguals, sense calcular-lo.',prod(a,e),
          [prod(a,e+1),prod(e,e),prod(a+1,e),String(a**e)],'Repeteix la base tantes vegades com diu l’exponent.',
          prod(a,e)+' és el producte associat.','producte',4,{oracle:'factors',a,e},
          {check:x=>{const terms=String(x).split(/[×xX·*]/).map(safeInt);return terms.length===e&&terms.every(y=>y===a);},hint:'Separa els factors amb ×, ·, * o x.'});
      }],
      ['representar-un-cub-com-potencia',()=>{
        const a=rnd(4,8),e=3;return ex('Escriu <b>'+a+' al cub</b> en notació de potència.',powerText(a,e),[powerText(a,2),powerText(3,a),String(a*3)],
          '«Al cub» vol dir tres factors iguals.','La base és '+a+' i l’exponent és 3.','producte',3,{oracle:'power',a,e},
          {check:x=>String(power(x))===String([a,e]),hint:'Pots escriure una potència com 3^4.'});
      }]
    ]),
    task('calcular-potencia',1,[
      ['calcular-una-potencia-per-productes',()=>{
        const a=rnd(2,5),e=rnd(3,5);return ex('Calcula '+label(a,e)+'.',a**e,[a*e,a**(e-1),(a+1)**e],
          'Multiplica els factors, no la base per l’exponent.',prod(a,e)+' = '+fmt(a**e)+'.','calcular',5,{oracle:'powValue',a,e});
      }],
      ['base-deu-i-nombre-de-zeros',()=>{
        const e=rnd(4,6),n=10**e;return ex('Escriu en xifres '+label(10,e)+'.',n,[n/10,n*10,10*e],
          'Una potència de base deu és un 1 seguit de tants zeros com marca l’exponent.',e+' zeros darrere de l’1 donen '+fmt(n)+'.','base-deu','base-deu-regularitat',{oracle:'powValue',a:10,e});
      }],
      ['contrastar-quadrat-i-cub',()=>{
        const a=rnd(2,5),e=3,n=a**3-a**2;return ex('Calcula quantes unitats més fa '+label(a,3)+' que '+label(a,2)+'.',n,[a**3,a**2,a],
          'Calcula les dues potències abans de restar.',fmt(a**3)+' − '+fmt(a**2)+' = '+fmt(n)+'.','calcular',5,{oracle:'powDiff',a,e});
      }]
    ]),
    task('arrel-exacta-i-relacio-inversa',1,[
      ['trobar-larrel-dun-quadrat',()=>{
        const n=rnd(4,13);return ex('Calcula <b>√'+n*n+'</b>.',n,[n*n,n*n/2,n+1],
          'Quin natural, multiplicat per si mateix, dona el radicand?',n+'² = '+n*n+'; per tant √'+n*n+' = '+n+'.','arrels',6,{oracle:'root',n});
      }],
      ['recuperar-el-radicand',()=>{
        const n=rnd(4,12);return ex('Si <b>√□ = '+n+'</b>, quin nombre hi va al requadre?',n*n,[2*n,n,(n+1)*(n+1)],
          'Desfés l’arrel elevant el resultat al quadrat.','El radicand és '+n+'² = '+n*n+'.','inverses',7,{oracle:'powValue',a:n,e:2});
      }],
      ['costat-dun-quadrat-conegut',()=>{
        const n=rnd(5,13);return ex('Un mosaic quadrat té '+n*n+' rajoles, amb el mateix nombre de rajoles a cada fila i columna. Quantes rajoles té cada costat?',n,
          [n*n,n*n/2,n-1],'La quantitat buscada, al quadrat, dona el total.',n+' × '+n+' = '+n*n+'; hi ha '+n+' rajoles per costat.','inverses',6,{oracle:'root',n});
      }]
    ]),
    task('exponent-desconegut',2,[
      ['provar-productes-cada-vegada-mes-grans',()=>{
        const a=rnd(2,6),e=rnd(4,6);return ex('Quin exponent ha de tenir la base '+a+' perquè la potència valgui '+fmt(a**e)+'?',e,[e-1,e+1,a*e],
          'Comença amb la base i afegeix factors fins que arribis al resultat.',prod(a,e)+' = '+fmt(a**e)+'. Hi ha '+e+' factors.','exponent-desconegut','exponent-desconegut',{oracle:'log',a,n:a**e});
      }],
      ['deduir-exponent-amb-base-deu',()=>{
        const e=rnd(4,7);return ex('Quin exponent falta en <b>10^□ = '+fmt(10**e)+'</b>?',e,[e-1,e+1,10],
          'Compta els zeros darrere de l’1.','Hi ha '+e+' zeros, per tant l’exponent és '+e+'.','exponent-desconegut','exponent-desconegut',{oracle:'log',a:10,n:10**e});
      }],
      ['comparar-dues-bases-per-reconstruir',()=>{
        const a=rnd(2,3),e=rnd(4,5),z=a*a,n=z**e;return ex('Sabem que '+label(z,e)+' = '+fmt(n)+'. Quin exponent ha de tenir la base '+a+' perquè doni el mateix?',2*e,[e-1,e,e+1],
          'Substitueix cada factor '+z+' per dos factors '+a+'.','Amb '+e+' parelles de factors '+a+' tenim '+(2*e)+' factors iguals.','exponent-desconegut','exponent-desconegut',{oracle:'log',a,n});
      }]
    ]),
    task('acotar-arrel',2,[
      ['donar-dos-enters-consecutius',()=>{
        const n=rnd(4,10),r=n*n+rnd(2,2*n);return ex('Entre quins dos enters consecutius es troba <b>√'+r+'</b>? Escriu primer el petit.',[n,n+1],[[n+1,n+2],[n-1,n],[n*n,(n+1)*(n+1)]],
          'Busca els quadrats perfectes immediatament per sota i per sobre.',n*n+' &lt; '+r+' &lt; '+(n+1)*(n+1)+', de manera que '+n+' &lt; √'+r+' &lt; '+(n+1)+'.',
          'acotar-arrels','acotar-arrel',{oracle:'bounds',r,want:'pair'});
      }],
      ['trobar-lenter-inferior',()=>{
        const n=rnd(8,14),r=(n+1)*(n+1)-1;
        return ex('Quin és el <b>més gran</b> dels enters que són més petits que √'+r+'?',n,[n-1,n+1,r],
          'El quadrat del candidat ha de quedar per sota del radicand.',n+'² és inferior a '+r+', però '+(n+1)+'² és superior.','acotar-arrels','acotar-arrel',{oracle:'bounds',r,want:'lower'});
      }],
      ['triar-radicand-amb-arrel-entre-dos-enters',()=>{
        const n=rnd(3,7),r=n*n+n;
        return ex('Quin radicand fa que l’arrel estigui <b>estrictament</b> entre '+n+' i '+(n+1)+'?',r,[n*n,(n+1)*(n+1),(n+1)*(n+1)+1],
          'El radicand ha d’estar entre els dos quadrats, sense incloure els extrems.',n*n+' &lt; '+r+' &lt; '+(n+1)*(n+1)+'.','acotar-arrels','acotar-arrel',{oracle:'radicand',n,r});
      }]
    ]),
    task('recompte-multiplicatiu-contextual',2,[
      ['codis-amb-repeticio',()=>{
        const a=rnd(3,5),e=rnd(2,4);return equality('Un codi de '+e+' posicions admet '+a+' símbols per posició. Es poden repetir i les tries són independents. Quants codis hi ha?',a,e);
      }],
      ['creixement-en-rondes',()=>{
        const a=rnd(2,4),e=rnd(3,5);return equality('Comencem amb un brot. En cadascuna de les '+e+' rondes, cada brot actiu es reemplaça per '+a+' de nous. Quants brots actius hi ha al final?',a,e);
      }],
      ['camins-en-un-arbre-de-decisions',()=>{
        const a=rnd(2,4),e=rnd(2,4);return equality('En un arbre de decisions hi ha '+e+' nivells de tria. Cada node obre '+a+' branques i no es tornen a ajuntar. Quants camins complets diferents hi ha?',a,e);
      }]
    ]),
    task('comptar-quadrat-sense-solapament',2,[
      ['una-fila-i-una-columna',()=>{
        const n=rnd(5,9),r=2*n-1;return ex('En una graella quadrada de '+n+' × '+n+' pintem una fila i una columna completes. Quantes caselles diferents queden pintades?',r,[2*n,n*n,n],
          'La casella de la intersecció no s’ha de comptar dues vegades.','Hi ha '+n+' + '+n+' − 1 = '+r+' caselles pintades.','quadrats-en-context','fila-columna',{oracle:'paint',n,a:1,c:1,rest:false});
      }],
      ['dues-files-i-una-columna',()=>{
        const n=rnd(5,9),r=3*n-2;return ex('En una graella de '+n+' × '+n+' pintem dues files diferents i una columna completa. Quantes caselles diferents queden pintades?',r,[3*n,3*n-1,n*n],
          'Hi ha dues interseccions, una per cada fila pintada.','Hi ha 2 × '+n+' + '+n+' − 2 = '+r+' caselles pintades.','quadrats-en-context','fila-columna',{oracle:'paint',n,a:2,c:1,rest:false});
      }],
      ['comptar-caselles-que-queden-sense-pintar',()=>{
        const n=rnd(5,9),r=n*n-(2*n-1);return ex('En una graella de '+n+' × '+n+', pintem una fila i una columna. Quantes caselles queden <b>sense pintar</b>?',r,[2*n-1,n*n-2*n,n*n],
          'Compta quantes s’han pintat sense repetir la intersecció i resta-les del total.','En queden '+n*n+' − '+(2*n-1)+' = '+r+'.','quadrats-en-context','fila-columna',{oracle:'paint',n,a:1,c:1,rest:true});
      }]
    ]),
    task('reconstruir-dos-quadrats',3,[
      ['trobar-area-del-quadrat-gran',()=>twoSquares(rnd(4,8),2,'Dos mosaics quadrats es construeixen amb rajoles iguals.')],
      ['reconstruir-costat-petit',()=>twoSquares(rnd(4,7),3,'Dos mosaics quadrats es construeixen amb rajoles iguals.','smallSide')],
      ['reconstruir-costat-gran',()=>twoSquares(rnd(5,8),4,'Dos mosaics quadrats es construeixen amb rajoles iguals.','largeSide')]
    ]),
    task('diagnosticar-potencies-i-arrels',3,[
      ['distingir-quadrat-i-doble',()=>diagnostic('Un alumne afirma que n² = 2 × n per a tots els naturals de 2 a 8.', 'A',3,4,'Prova 2 i després 3, i compara els dos càlculs.',
        'Per a 2 dona 4 en tots dos costats. Per a 3, 3² = 9 i 2 × 3 = 6: és el primer contraexemple.','double')],
      ['distingir-arrel-i-meitat',()=>diagnostic('Un alumne afirma que √n = n ÷ 2 per a tots els quadrats perfectes entre 4 i 36.', 'B',9,16,
        'Revisa els quadrats perfectes per ordre.','Amb 4 tots dos costats valen 2. Amb 9, √9 = 3 i 9 ÷ 2 = 4,5; 9 és el primer contraexemple.','halving')],
      ['detectar-quan-sinverteix-lordre',()=>diagnostic('Un alumne afirma que, per a totes les bases naturals 2, 3, 4 i 5, n² és menor o igual que 3². Troba el menor n que ho contradiu.', 'C',4,5,
        'Elevar al quadrat conserva l’ordre per a nombres naturals positius.','Els quadrats de 2 i 3 no superen 9. El de 4 és 16 i ja supera 9.','order')]
    ])
  ];
  root.MINumericMasteryPotencies=Object.freeze({key,tasks,
    create:()=>root.MIPracticeMastery.create(tasks,{key}),
    restart:()=>{root.MIPracticeMastery.clear(key);return root.MIPracticeMastery.create(tasks,{key});}
  });
})(window);
