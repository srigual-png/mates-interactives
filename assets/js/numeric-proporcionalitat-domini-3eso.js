/* Banc de pràctica de 3r: cada cas posa a prova una representació o una dada desconeguda diferent. */
(function(root){
  'use strict';
  const key='mi.3eso.numeric.proporcionalitat3r.domini.v1';
  const r=(a,b)=>a+Math.floor(Math.random()*(b-a+1));
  const f=n=>String(n).replace('.',',');
  const cats=['Directa','Inversa','No proporcional','No es pot decidir'];
  const norm=s=>String(s).trim().toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/\s+/g,' ');
  const shuffle=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=r(0,i);[a[i],a[j]]=[a[j],a[i]];}return a;};
  function num(question,n,guide,solution){
    const correct=f(n);
    return {question,correct,options:shuffle([correct,...[-1,1,r(0,1)?2:-0.5].map(d=>f(Math.round((n+d)*100)/100))]),
      guide:[guide],solution:[solution],openHint:'Escriu només el valor numèric.',
      coverageOpenCheck:s=>/^\d+(?:[.,]\d+)?$/.test(String(s).trim()) && Number(String(s).replace(',','.'))===n};
  }
  function cat(question,i,guide,solution){
    const correct=cats[i];
    const accepted=[[correct,'directament proporcional','proporcionalitat directa'],[correct,'inversament proporcional','proporcionalitat inversa'],[correct,'no es proporcional','cap'],[correct,'indeterminat']][i].map(norm);
    return {question,correct,options:shuffle(cats),guide:[guide],solution:[solution],
      openHint:'Escriu «directa», «inversa», «no proporcional» o «no es pot decidir».',
      coverageOpenCheck:s=>accepted.includes(norm(s))};
  }
  function family(id,level,anchor,rows){
    return {id,family:id,level,cases:rows.map(([variant,type,make])=>({id:variant,make:()=>({...make(),
      topicId:'proporcionalitat3r',course:'3r',type,allowOpen:true,familyAnchor:anchor})}))};
  }
  const taskBank=[
    family('model-taula',1,'taules',[
      ['quocient',1,()=>{const k=r(2,9);return cat(`Amb x = 2, 3 i 5, els valors de y són ${2*k}, ${3*k} i ${5*k}. Quina relació mostren les dades?`,0,'Compara els tres quocients y/x.',`Els tres quocients són ${k}. La relació és directa.`);}],
      ['producte',2,()=>{const k=12*r(2,8);return cat(`Amb x = 2, 3 i 4, els valors de y són ${k/2}, ${k/3} i ${k/4}. Quina relació mostren les dades?`,1,'Compara els tres productes x·y.',`Tots tres productes valen ${k}. La relació és inversa.`);}],
      ['descartar',3,()=>{const a=r(2,6),b=r(1,5);return cat(`Amb x = 1, 2 i 3, els valors de y són ${a+b}, ${2*a+b} i ${3*a+b}. Quina relació mostren les dades?`,2,'Comprova si hi ha quocient o producte constant.',`El quocient passa de ${a+b} a ${f((2*a+b)/2)}. Els productes també canvien. No és proporcional.`);}]
    ]),
    family('factor-de-canvi',1,'funcio',[
      ['mateix-factor',16,()=>{const m=r(2,6);return cat(`Si x es multiplica per ${m}, y sempre es multiplica pel mateix factor. Quina relació compleix aquesta regla?`,0,'Compara el factor aplicat a cada magnitud.','Amb el mateix factor, y/x es manté constant.');}],
      ['factor-reciproc',12,()=>{const m=r(2,6);return cat(`Si x es divideix per ${m}, y sempre es multiplica per ${m}. Quina relació compleix aquesta regla?`,1,'Calcula què li passa al producte x·y.','El producte no canvia perquè els factors es cancel·len.');}],
      ['canvi-additiu',12,()=>{const m=r(2,6);return cat(`Una quantitat x es pot duplicar per a qualsevol valor positiu. El valor de y sempre augmenta exactament ${m}, tant si el valor inicial de y és ${m} com si és ${2*m}. Quina relació és compatible amb totes dues observacions?`,2,'Comprova si els dos exemples compleixen el mateix factor de canvi.',`En el primer cas y es duplica, però en el segon passa de ${2*m} a ${3*m}; en cap cas es divideix per 2. No es manté cap dels dos patrons.`);}]
    ]),
    family('constant-directa',1,'directa',[
      ['parella',4,()=>{const x=r(3,8),k=r(2,9);return num(`En una relació directa, quan x = ${x}, y = ${x*k}. Quant val k?`,k,'Aïlla k en y = k·x.',`k = ${x*k} ÷ ${x} = ${k}.`);}],
      ['taxa-fraccionaria',4,()=>{const x=2*r(2,6),k=r(2,8)+0.5;return num(`${x} metres de cinta costen ${f(x*k)} €. Si no hi ha quota fixa, quin és el preu per metre?`,k,'Divideix el preu total pels metres.',`${f(x*k)} ÷ ${x} = ${f(k)} € per metre.`);}],
      ['unitats-compatibles',9,()=>{const a=r(2,8),k=r(2,6);return num(`${a*1000} grams d’un producte costen ${a*k} €. Si el preu és proporcional al pes, quant val 1 kg?`,k,'Passa els grams a quilograms abans de trobar el preu unitari.',`${a*1000} g són ${a} kg; ${a*k} ÷ ${a} = ${k} € per kg.`);}]
    ]),
    family('constant-inversa',1,'inversa',[
      ['parella',10,()=>{const a=r(3,7),b=r(4,9);return num(`Si y = k/x i quan x = ${a}, y = ${b}, quant val k?`,a*b,'Multiplica x per y.',`k = ${a} · ${b} = ${a*b}.`);}],
      ['interpretar-producte',10,()=>{const a=r(2,8),b=r(3,9);return num(`${a} màquines iguals triguen ${b} hores a fer una feina. En el model màquines × temps = k, quantes hores-màquina representa la feina?`,a*b,'Calcula el treball acumulat de totes les màquines.',`${a} màquines · ${b} hores = ${a*b} hores-màquina.`);}],
      ['hores-fraccionades',10,()=>{const v=2*r(30,55),h=r(1,3)+0.5;return num(`En un trajecte fix, el model és temps (h) = k / velocitat (km/h). A ${v} km/h el trajecte dura ${f(h)} h. Quant val la constant k en km?`,v*h,'Multiplica la velocitat pel temps expressat en hores.',`k = ${v} · ${f(h)} = ${v*h} km.`);}]
    ]),
    family('distincio-context',2,'no',[
      ['preu-unitari',7,()=>cat('El preu per unitat és fix i no es cobra res si no es compra res. Quin model lliga el nombre d’unitats i el cost?',0,'Pensa què passa amb el cost si dupliques el nombre d’unitats.','El cost també es duplica: és una relació directa.')],
      ['feina-fixa',7,()=>cat('Un dipòsit de capacitat fixa s’omple amb aixetes idèntiques. Totes obren alhora i mantenen el mateix cabal individual. Quin model lliga el nombre d’aixetes i el temps?',1,'Si dobles les aixetes, dobles el cabal total.','El temps es redueix a la meitat: és una relació inversa.')],
      ['quota-fixa',15,()=>{const b=r(2,9),u=r(2,5);return cat(`Un servei cobra ${b} € de quota inicial i ${u} € per unitat. Quin model lliga les unitats consumides i el cost total?`,2,'Considera el cost amb zero unitats o comprova dos quocients.',`Hi ha ${b} € fins i tot amb zero unitats, i el producte creix amb les unitats. No és proporcional.`);}]
    ]),
    family('trobar-valor-directe',2,'problemes',[
      ['imatge',5,()=>{const a=r(2,6),b=r(7,12),k=r(2,8);return num(`${a} kg costen ${a*k} €. Sense quota fixa, quant costen ${b} kg?`,b*k,'Troba primer el preu per kg.',`1 kg costa ${a*k} ÷ ${a} = ${k} €. Per ${b} kg: ${b*k} €.`);}],
      ['preimatge',14,()=>{const a=r(2,6),b=r(7,12),k=r(2,8);return num(`En una taula directament proporcional, x = ${a} correspon a y = ${a*k}. Quin x correspon a y = ${b*k}?`,b,'Troba k i desfés la multiplicació per k.',`k = ${k}; x = ${b*k} ÷ ${k} = ${b}.`);}],
      ['escala-conversio',9,()=>{const a=r(2,9),k=[50,100,200,500][r(0,3)];return num(`Una longitud fa ${a} cm en un plànol a escala 1:${k}. Quants metres fa en realitat?`,a*k/100,'Multiplica pel factor d’escala i converteix els cm reals a metres.',`${a} · ${k} = ${a*k} cm = ${f(a*k/100)} m.`);}]
    ]),
    family('trobar-valor-invers',2,'problemes',[
      ['temps',6,()=>{const a=r(2,5),b=r(6,10),t=r(2,5);return num(`${a} persones fan una feina en ${b*t} dies. Treballen al mateix ritme i la feina es pot repartir. Quants dies trigaran ${b} persones?`,a*t,'Mantén constant el producte persones × dies.',`La feina val ${a*b*t} dies-persona. ${a*b*t} ÷ ${b} = ${a*t} dies.`);}],
      ['velocitat',13,()=>{const a=r(3,5),b=r(6,8),k=r(8,12);return num(`Un trajecte fix es fa a ${a*k} km/h en ${b} hores. Per fer-lo en ${a} hores, quina ha de ser la velocitat mitjana en km/h?`,b*k,'Calcula la distància i divideix-la pel nou temps.',`Distància: ${a*k} · ${b} = ${a*b*k} km. Velocitat: ${a*b*k} ÷ ${a} = ${b*k} km/h.`);}],
      ['canvi-fraccionari',11,()=>{const a=r(2,7),b=r(2,8);return num(`Si y = ${6*a*b}/x, x passa del valor ${2*a} a un valor un 50% més gran. Quin és el valor nou de y?`,2*b,'Multiplica primer x per 1,5 i substitueix després a la fórmula.',`Nou x = ${3*a}. Per tant y = ${6*a*b} ÷ ${3*a} = ${2*b}.`);}]
    ]),
    family('repartiment',2,'repartiments',[
      ['part',8,()=>{const a=r(2,4),b=r(5,7),c=r(8,10),u=r(3,9);return num(`Repartim ${(a+b+c)*u} € en proporció ${a} : ${b} : ${c}. Quant rep la segona persona?`,b*u,'Suma els pesos i calcula el valor d’una part.',`Cada part val ${u} €. La segona en rep ${b}: ${b*u} €.`);}],
      ['reconstruir-total',8,()=>{const a=r(2,4),b=r(5,7),c=r(8,10),u=r(3,9);return num(`S’ha repartit una quantitat en proporció ${a} : ${b} : ${c}. La tercera persona ha rebut ${c*u} €. Quina quantitat total s’ha repartit?`,(a+b+c)*u,'Reconstrueix el valor d’una part a partir de la tercera persona.',`Cada part val ${c*u} ÷ ${c} = ${u} €. En total hi ha ${a+b+c} parts: ${(a+b+c)*u} €.`);}],
      ['diferencia',8,()=>{const a=r(2,4),b=r(5,7),c=r(8,10),u=r(3,9);return num(`En un repartiment de ${(a+b+c)*u} € amb pesos ${a} : ${b} : ${c}, quants euros més rep la tercera persona que la primera?`,(c-a)*u,'Calcula el valor d’una part i resta els pesos de les dues persones.',`Cada part val ${u} €. La diferència és de ${c-a} parts, és a dir, ${(c-a)*u} €.`);}]
    ])
  ];
  root.MINumericMastery3ESO=Object.freeze({
    proporcionalitat3r:Object.freeze({tasks:taskBank,create:()=>root.MIPracticeMastery.create(taskBank,{key}),
      restart(){root.MIPracticeMastery.clear(key);return this.create();}})
  });
})(window);
