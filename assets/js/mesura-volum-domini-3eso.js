/* Volum i capacitat de 3r ESO: 8 famílies / 24 casos. */
(function(root){
  'use strict';
  const id='volum',key='mi.3eso.mesura.volum.domini.v1';
  const r=(a,b)=>a+Math.floor(Math.random()*(b-a+1));
  const f=n=>String(Number(n.toFixed(7))).replace('.',',');
  const norm=s=>String(s).trim().toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[−–]/g,'-').replace(/\s+/g,'');
  const mix=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=r(0,i);[a[i],a[j]]=[a[j],a[i]];}return a;};
  function ex(question,correct,others,guide,solution,hint,check=x=>norm(x)===norm(correct)){
    const wrong=[...new Set(others)].filter(s=>!check(s));if(wrong.length<3||!check(correct))throw Error(question);
    return {question,correct,options:mix([correct,...wrong.slice(0,3)]),guide:[guide],solution:[solution],openHint:hint,coverageOpenCheck:check};
  }
  function num(q,n,unit,others,g,s){
    const c=f(n),v=Number(c.replace(',','.'));
    const step=v===0?1:10**(Math.floor(Math.log10(Math.abs(v)))-1);
    const u=norm(unit),plain=u.replace(/³/g,'3');
    const check=x=>{
      let z=norm(x);for(const suffix of [u,plain])if(suffix&&z.endsWith(suffix)){z=z.slice(0,-suffix.length);break;}
      return /^-?\d+(?:[.,]\d+)?$/.test(z)&&Number(z.replace(',','.'))===v;
    };
    return ex(q,c,[...others,v+step,v-step,v+2*step,v*10].map(f),g,s,'Dona el valor en '+unit+'; pots escriure’n només el nombre.',check);
  }
  function compare(q,i,g,s){const opts=['Més petit','Igual','Més gran','No es pot comparar'];
    return ex(q,opts[i],opts,g,s,'Escriu «més petit», «igual» o «més gran».',x=>[norm(opts[i]),['menor','=','major'][i]].includes(norm(x)));
  }
  const task=(name,level,anchor,rows)=>({id:name,family:name,level,cases:rows.map(([variant,type,make])=>({id:variant,make:()=>({...make(),type,topicId:id,course:'3r',familyAnchor:anchor,allowOpen:true})}))});
  const tasks=[
    task('convertir-unitats-cubiques',1,'unitats',[
      ['cap-a-unitat-mes-petita',1,()=>{const a=r(2,8);return num(`Converteix ${a} m³ a dm³.`,a*1000,'dm³',[a*10,a*100,a/1000],'En passar de m a dm multipliques per 10; en tres dimensions, per 1000.',`${a} m³ = ${a*1000} dm³.`);}],
      ['cap-a-unitat-mes-gran',2,()=>{const a=10*r(15,76);return num(`Converteix ${a} cm³ a dm³.`,a/1000,'dm³',[a/10,a/100,a*1000],'Hi ha 1000 cm³ en un dm³.',`${a} ÷ 1000 = ${f(a/1000)} dm³.`);}],
      ['dos-salts-cubics',2,()=>{const a=r(2,8);return num(`Converteix ${a} m³ a cm³.`,a*1000000,'cm³',[a*100,a*1000,a*10000],'La longitud canvia per un factor 100; el volum, per 100³.',`${a} · 1.000.000 = ${a*1000000} cm³.`);}]
    ]),
    task('convertir-unitats-capacitat',1,'unitats',[
      ['litres-millilitres',3,()=>{const a=r(21,83)/10;return num(`Converteix ${f(a)} L a mL.`,a*1000,'mL',[a*10,a*100,a/1000],'Cada litre equival a 1000 mL.',`${f(a)} L = ${f(a*1000)} mL.`);}],
      ['millilitres-litres',3,()=>{const a=10*r(120,870);return num(`Converteix ${a} mL a L.`,a/1000,'L',[a/10,a/100,a*1000],'Divideix el volum en mil·lilitres entre 1000.',`${a} mL = ${f(a/1000)} L.`);}],
      ['quantitat-composta',3,()=>{const a=r(2,8),b=10*r(12,85);return num(`Un recipient conté ${a} L i ${b} mL. Dona’n el total en mL.`,a*1000+b,'mL',[a+b,a*1000,b],'Converteix els litres i després suma els mil·lilitres que ja hi ha.',`${a} L = ${a*1000} mL; el total és ${a*1000+b} mL.`);}]
    ]),
    task('equivalencies-volum-capacitat',1,'equivalencies',[
      ['cm3-ml',5,()=>{const a=r(120,890);return num(`A quants mL equivalen ${a} cm³?`,a,'mL',[a/10,a*10,a*1000],'Recorda l’equivalència directa 1 cm³ = 1 mL.',`${a} cm³ = ${a} mL.`);}],
      ['litres-dm3',5,()=>{const a=r(24,78)/10;return num(`Quants dm³ ocupen ${f(a)} L de líquid?`,a,'dm³',[a/1000,a*1000,a*10],'Recorda l’equivalència directa 1 L = 1 dm³.',`${f(a)} L ocupen ${f(a)} dm³.`);}],
      ['m3-litres',4,()=>{const a=r(2,9)/10;return num(`Quants litres hi caben en ${f(a)} m³?`,a*1000,'L',[a,a*10,a*100],'Passa de m³ a dm³ i identifica cada dm³ amb un litre.',`${f(a)} m³ = ${f(a*1000)} dm³ = ${f(a*1000)} L.`);}]
    ]),
    task('prisma-directe',1,'calculs',[
      ['prisma-en-centimetres',6,()=>{const a=r(3,8),b=r(4,9),c=r(2,6);return num(`En una capsa de ${a} cm × ${b} cm × ${c} cm, quin és el volum interior en cm³?`,a*b*c,'cm³',[a+b+c,a*b,2*(a+b+c)],'Multiplica les tres dimensions interiors.',`${a} · ${b} · ${c} = ${a*b*c} cm³.`);}],
      ['cub-en-decimetres',9,()=>{const a=r(3,8);return num(`Quina capacitat en litres té un cub amb aresta interior de ${a} dm?`,a**3,'L',[a*a,3*a,a**3/1000],'Eleva l’aresta al cub i transforma dm³ en L.',`${a}³ = ${a**3} dm³ = ${a**3} L.`);}],
      ['base-coneguda',7,()=>{const a=r(3,7),b=r(4,8);return num(`La base interior d’un prisma té àrea ${a} dm². L’altura és ${b} dm. Quina capacitat té en litres?`,a*b,'L',[a+b,a*b*10,a*b/1000],'Multiplica l’àrea de la base per l’altura.',`${a} · ${b} = ${a*b} dm³ = ${a*b} L.`);}]
    ]),
    task('calcular-convertir-reconstruir',2,'calculs',[
      ['mides-mixtes',7,()=>{const a=r(3,7),b=r(4,9),c=r(2,5);return num(`Una capsa té dimensions interiors ${a} dm, ${10*b} cm i ${100*c} mm. Quina capacitat té en litres?`,a*b*c,'L',[a*b*c*10,a*b*c/10,a+b+c],'Converteix les tres mides a dm abans de calcular.',`${10*b} cm = ${b} dm i ${100*c} mm = ${c} dm. El volum és ${a*b*c} dm³.`);}],
      ['trobar-altura',7,()=>{const a=r(3,7),b=r(4,9),c=r(2,5);return num(`Un dipòsit rectangular conté ${a*b*c} L quan és ple. La base interior fa ${a} dm × ${b} dm. Quina altura interior té en dm?`,c,'dm',[a*b,a*b*c,a+c],'Converteix els litres a dm³ i divideix per l’àrea de la base.',`${a*b*c} ÷ (${a} · ${b}) = ${c} dm.`);}],
      ['trobar-aresta-cub',9,()=>{const a=r(3,8);return num(`Un recipient cúbic té una capacitat de ${a**3} L. Quant mesura l’aresta interior en dm?`,a,'dm',[a*a,3*a,a**3],'L’aresta multiplicada per si mateixa tres vegades ha de donar el volum.',`${a}³ = ${a**3}; per tant l’aresta és ${a} dm.`);}]
    ]),
    task('comparar-mateixa-unitat',2,'equivalencies',[
      ['menor-que',10,()=>{const a=r(3,8);return compare(`Compara ${a*1000-250} cm³ amb ${a} L. El primer valor és més petit, igual o més gran?`,0,'Converteix els litres en cm³.',`${a} L = ${a*1000} cm³, que supera el primer valor.`);}],
      ['igualtat-en-unitats-diferents',10,()=>{const a=r(3,8);return compare(`Compara ${f(a/10)} m³ amb ${a*100} L. El primer valor és més petit, igual o més gran?`,1,'Multiplica per 1000 per passar de m³ a L.',`Els dos valors corresponen a ${a*100} L.`);}],
      ['major-que',10,()=>{const a=r(3,8);return compare(`Compara ${a+1} dm³ amb ${a*1000+700} mL. El primer valor és més petit, igual o més gran?`,2,'Converteix els dm³ a litres i després a mL.',`${a+1} dm³ = ${(a+1)*1000} mL, que és més gran.`);}]
    ]),
    task('balanc-diposit',2,'problemes',[
      ['reserva-lliure',8,()=>{const a=r(3,8),b=r(1,2);return num(`Un dipòsit de ${f(a/10)} m³ conté ${100*b} L. Quants litres hi falten per omplir-lo?`,100*(a-b),'L',[100*(a+b),100*a,a-b],'Converteix la capacitat total a litres i resta el que ja hi ha.',`${100*a} − ${100*b} = ${100*(a-b)} L.`);}],
      ['contingut-despres-buidar',8,()=>{const a=r(6,9),b=r(1,4);return num(`Un dipòsit ple conté ${f(a/10)} m³. En buidem ${100*b} L. Quants m³ hi queden?`,(a-b)/10,'m³',[(a+b)/10,a-b,(a-b)/100],'Passa el líquid extret a m³ i resta’l.',`${100*b} L = ${f(b/10)} m³; en queden ${f((a-b)/10)}.`);}],
      ['percentatge-de-capacitat',8,()=>{const a=r(3,8),p=[25,50,75][r(0,2)];return num(`Un dipòsit de ${f(a/10)} m³ és ple al ${p}%. Quants litres hi falten per omplir-lo?`,a*(100-p),'L',[a*p,a*100,(100-p)/100],'Calcula el percentatge de volum lliure, no el d’aigua que ja conté.',`Queda ${100-p}% de ${a*100} L, és a dir, ${a*(100-p)} L.`);}]
    ]),
    task('repartir-capacitat',2,'problemes',[
      ['recipients-complets',8,()=>{const a=r(4,8),b=250,c=r(1,2)*100;return num(`Es disposa de ${a*b+c} mL. Quantes ampolles completes de ${b} mL es poden omplir?`,a,'ampolles',[a+1,a-1,a*b],'Només compten les ampolles que queden plenes.',`Es poden omplir ${a}; sobren ${c} mL, que no n’omplen una altra.`);}],
      ['reconstruir-volum-repartit',8,()=>{const a=r(3,8),b=r(2,6),c=r(1,8)*10;return num(`S’han omplert ${a} ampolles de ${100*b} mL i encara han sobrat ${c} mL. Quants litres hi havia inicialment?`,(100*a*b+c)/1000,'L',[(100*a*b)/1000,(100*a*b-c)/1000,100*a*b+c],'Suma el volum repartit i el que sobra, i converteix-lo a litres.',`${100*a*b} + ${c} = ${100*a*b+c} mL.`);}],
      ['afegir-capacitat-per-al-repartiment',8,()=>{const a=r(3,8),b=r(3,7),c=r(1,8)*10;return num(`Vols omplir ${a} gots de ${100*b} mL. Et falten just ${c} mL per completar-los. Quants litres tens ara?`,(100*a*b-c)/1000,'L',[(100*a*b+c)/1000,(100*a*b)/1000,100*a*b-c],'Calcula la capacitat total dels gots i resta el que encara et falta.',`${100*a*b} − ${c} = ${100*a*b-c} mL.`);}]
    ])
  ];
  root.MIMesuraMasteryVolum3ESO=Object.freeze({tasks,create:()=>root.MIPracticeMastery.create(tasks,{key}),restart(){root.MIPracticeMastery.clear(key);return this.create();}});
})(window);
