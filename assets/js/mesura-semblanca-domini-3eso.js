/* Semblança i mesures de 3r ESO: 7 famílies / 21 casos. */
(function(root){
  'use strict';
  const id='semblanca',key='mi.3eso.mesura.semblanca.domini.v1';
  const r=(a,b)=>a+Math.floor(Math.random()*(b-a+1));
  const f=n=>String(Number(n.toFixed(5))).replace('.',',');
  const norm=s=>String(s).trim().toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[−–]/g,'-').replace(/\s+/g,'');
  const mix=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=r(0,i);[a[i],a[j]]=[a[j],a[i]];}return a;};
  function num(question,n,unit,values,guide,solution){
    const c=f(n),v=Number(c.replace(',','.')),step=v>=1?1:.05;
    const u=norm(unit),plain=u.replace(/²/g,'2').replace(/³/g,'3');
    const coverageOpenCheck=x=>{
      let z=norm(x);for(const suffix of [u,plain])if(suffix&&z.endsWith(suffix)){z=z.slice(0,-suffix.length);break;}
      if(/^-?\d+(?:[.,]\d+)?$/.test(z))return Number(z.replace(',','.'))===v;
      if(!unit&&/^\d+\/\d+$/.test(z)){const [a,b]=z.split('/').map(Number);return b>0&&Math.abs(a/b-v)<1e-8;}
      return false;
    };
    const pool=[...new Set([...values,v+step,v-step,v+2*step,v*10].map(f))].filter(x=>!coverageOpenCheck(x));
    if(pool.length<3||!coverageOpenCheck(c))throw Error(question);
    return {question,correct:c,options:mix([c,...pool.slice(0,3)]),guide:[guide],solution:[solution],openHint:unit?'Dona el valor en '+unit+'; pots escriure’n només el nombre.':'Escriu la raó com a decimal o fracció equivalent.',coverageOpenCheck};
  }
  const task=(name,level,anchor,rows)=>({id:name,family:name,level,cases:rows.map(([variant,type,make])=>({id:variant,make:()=>({...make(),type,topicId:id,course:'3r',familyAnchor:anchor,allowOpen:true})}))});
  const tasks=[
    task('raons-lineals',1,'k',[
      ['trobar-factor',2,()=>{const a=r(4,8),k=r(2,5);return num(`Un costat de ${a} cm passa a ${a*k} cm en una ampliació. Quina és la raó de semblança de la primera a la segona?`,k,'',[1/k,a*k,a],'Divideix la longitud nova per l’original.',`${a*k} ÷ ${a} = ${k}.`);}],
      ['reduccio',2,()=>{const a=r(5,9),k=.5;return num(`Una peça de ${a*2} cm passa a ${a} cm. Quina és la raó de semblança d’original a imatge?`,k,'',[2,a*2,a],'Mantén l’ordre: imatge dividit per original.',`${a} ÷ ${a*2} = 0,5.`);}],
      ['unitats-coherents',2,()=>{const a=r(3,8),k=r(2,4);return num(`Un costat d’${a} dm correspon a ${10*a*k} cm. Quina és la raó de semblança de la primera figura a la segona?`,k,'',[10*k,k/10,1/k],'Posa les longituds a la mateixa unitat abans de dividir.',`${a} dm = ${10*a} cm. La raó és ${10*a*k} ÷ ${10*a} = ${k}.`);}]
    ]),
    task('longitud-i-perimetre',1,'longitud',[
      ['longitud-ampliada',1,()=>{const a=r(4,8),k=r(2,5);return num(`Una figura té un costat de ${a} cm. El seu model és una ampliació amb k = ${k}. Quant fa el costat homòleg del model?`,a*k,'cm',[a*k*k,a+k,a/k],'La longitud es multiplica per k.',`${a} · ${k} = ${a*k} cm.`);}],
      ['perimetre-reduit',3,()=>{const a=2*r(20,40);return num(`Una còpia a escala redueix totes les longituds a la meitat. Si el perímetre inicial val ${a} cm, quant val el nou?`,a/2,'cm',[a/4,a*2,a-2],'El perímetre és una suma de longituds. Aplica el mateix factor lineal.',`${a} ÷ 2 = ${a/2} cm.`);}],
      ['longitud-original',1,()=>{const a=r(3,7),k=r(2,5);return num(`En una ampliació de raó ${k}, el costat de la còpia mesura ${a*k} cm. Quina era la longitud original?`,a,'cm',[a*k,a*k*k,a*k-k],'Desfés la multiplicació pel factor lineal.',`${a*k} ÷ ${k} = ${a} cm.`);}]
    ]),
    task('escalar-superficies',1,'area',[
      ['ampliar-area',4,()=>{const a=r(12,40),k=r(2,4);return num(`Una figura d’àrea ${a} cm² s’amplia amb raó lineal ${k}. Quina és la seva nova àrea?`,a*k*k,'cm²',[a*k,a*k*k*k,a+k],'L’àrea es multiplica per k².',`${a} · ${k}² = ${a*k*k} cm².`);}],
      ['reduir-area',8,()=>{const a=r(12,40),k=r(2,4);return num(`Les longituds d’una còpia són 1/${k} de les originals. L’àrea original és ${a*k*k} m². Quina àrea té la còpia?`,a,'m²',[a*k,a*k*k,a/k],'Aplica el quadrat del factor de reducció.',`${a*k*k} ÷ ${k}² = ${a} m².`);}],
      ['recuperar-area-original',4,()=>{const a=r(12,40),k=r(2,4);return num(`Una còpia ampliada amb raó ${k} té àrea ${a*k*k} cm². Quina era l’àrea original?`,a,'cm²',[a*k,a*k*k,a/k],'Divideix per k² per recuperar l’àrea inicial.',`${a*k*k} ÷ ${k*k} = ${a} cm².`);}]
    ]),
    task('escalar-volums',1,'volum',[
      ['ampliar-volum',5,()=>{const a=r(12,40),k=r(2,4);return num(`Un cos de volum ${a} cm³ s’amplia amb raó lineal ${k}. Quin volum té la còpia?`,a*k**3,'cm³',[a*k,a*k*k,a*k**4],'Hi ha tres dimensions: multiplica per k³.',`${a} · ${k}³ = ${a*k**3} cm³.`);}],
      ['reduir-volum',5,()=>{const a=r(12,40),k=r(2,4);return num(`Una maqueta redueix longituds a 1/${k}. Si el model original té volum ${a*k**3} cm³, quin és el volum de la maqueta?`,a,'cm³',[a*k,a*k*k,a*k**3],'Eleva el factor de reducció al cub.',`${a*k**3} ÷ ${k**3} = ${a} cm³.`);}],
      ['recuperar-volum',10,()=>{const a=r(3,8),k=r(2,4);return num(`Un cub ampliat amb raó lineal ${k} té volum ${(a*k)**3} cm³. Quin era el volum original?`,a**3,'cm³',[(a*k)**3,(a*k)**3/k,(a*k)**3/(k*k)],'Desfés el factor cúbic, no el factor lineal.',`${(a*k)**3} ÷ ${k**3} = ${a**3} cm³.`);}]
    ]),
    task('recuperar-rao-lineal',2,'inversa',[
      ['des-de-dues-arees',6,()=>{const a=r(9,43),k=r(2,5);return num(`Les àrees de dues figures semblants són ${a} cm² i ${a*k*k} cm². Quina és la raó lineal de primera a segona?`,k,'',[k*k,k**3,1/k],'El quocient d’àrees és k²; cal fer-ne l’arrel quadrada.',`${a*k*k} ÷ ${a} = ${k*k}; √${k*k} = ${k}.`);}],
      ['des-de-dos-volums',7,()=>{const a=r(9,43),k=r(2,5);return num(`Els volums de dos cossos semblants són ${a} cm³ i ${a*k**3} cm³. Quina és la raó lineal de primer a segon?`,k,'',[k*k,k**3,1/k],'El quocient de volums és k³; cal fer-ne l’arrel cúbica.',`${a*k**3} ÷ ${a} = ${k**3}; la seva arrel cúbica és ${k}.`);}],
      ['raó-inversa',6,()=>{const a=r(9,43);return num(`Les àrees de dues figures semblants són ${a*4} cm² i ${a} cm². Quina és la raó de semblança lineal de primera a segona?`,.5,'',[2,.25,4],'Divideix la segona àrea per la primera i fes-ne l’arrel quadrada.',`El quocient és 1/4; la raó lineal és 1/2.`);}]
    ]),
    task('transferir-entre-magnituds',2,'inversa',[
      ['area-cap-a-perimetre',6,()=>{const a=r(12,35),b=r(14,32),k=r(2,4);return num(`Dues figures semblants tenen àrees ${a} i ${a*k*k} cm². Si el perímetre de la primera és ${b} cm, quin és el perímetre de la segona?`,b*k,'cm',[b*k*k,b*k**3,b/k],'Troba k amb les àrees i aplica’l després al perímetre.',`k = ${k}. El perímetre és ${b} · ${k} = ${b*k} cm.`);}],
      ['volum-cap-a-area',7,()=>{const a=r(12,35),b=r(14,32),k=r(2,4);return num(`Dos cossos semblants tenen volums ${a} i ${a*k**3} cm³. La superfície del primer és ${b} cm². Quina superfície té el segon?`,b*k*k,'cm²',[b*k,b*k**3,b/k],'Recupera k amb l’arrel cúbica i aplica k² a la superfície.',`k = ${k}. La superfície és ${b} · ${k}² = ${b*k*k} cm².`);}],
      ['darea-a-volum',9,()=>{const a=r(12,35),b=r(14,32),k=r(2,4);return num(`La superfície d’un cos semblant és ${k*k} cops la de l’original. Si el volum original és ${b} cm³, quin volum té la còpia?`,b*k**3,'cm³',[b*k,b*k*k,b*k**4],'Dedueix k amb l’arrel quadrada, i eleva’l al cub per al volum.',`k = ${k}; la nova còpia ocupa ${b} · ${k}³ = ${b*k**3} cm³.`);}]
    ]),
    task('validar-coherencia',2,'k',[
      ['qui-esquivoca-superficie',9,()=>{const a=r(8,21),k=r(2,4);return num(`Una figura de ${a} cm² s’amplia amb k = ${k}. Algú diu que la nova àrea és ${a*k} cm². Quina àrea correcta hauria d’haver calculat?`,a*k*k,'cm²',[a*k,a*k**3,a],'Ha aplicat un factor lineal a una superfície.',`Per a la superfície s’aplica k²: ${a} · ${k*k} = ${a*k*k} cm².`);}],
      ['reconstruccio-de-factor-error',9,()=>{const a=r(8,21),k=r(2,4);return num(`El volum d’un cos és ${a} cm³. Algú aplica k = ${k} però anota ${a*k*k} cm³. Quant hauria de valdre el volum ampliat?`,a*k**3,'cm³',[a*k*k,a*k,a*k**4],'Al volum li correspon un factor cúbic, no quadràtic.',`${a} · ${k}³ = ${a*k**3} cm³.`);}],
      ['detectar-no-semblanca',9,()=>{const a=r(4,7),b=r(7,11),k=r(2,4);return num(`Un rectangle fa ${a} × ${b} cm. Un de més gran té el costat corresponent al primer de ${a*k} cm. Quin hauria de ser l’altre costat perquè fossin semblants?`,b*k,'cm',[b+k,b*k*k,a*k],'Tots els costats homòlegs han de canviar amb el mateix factor.',`k = ${a*k} ÷ ${a} = ${k}. L’altre costat ha de fer ${b*k} cm.`);}]
    ])
  ];
  root.MIMesuraMasterySemblanca3ESO=Object.freeze({tasks,create:()=>root.MIPracticeMastery.create(tasks,{key}),restart(){root.MIPracticeMastery.clear(key);return this.create();}});
})(window);
