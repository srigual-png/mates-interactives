/* Tasques de pràctica progressiva amb paràmetres que varien en els reintents. */
(function(root){
  'use strict';
  const topicId='precisioError4t',key='mi.4eso.mesura.precisioError4t.domini.v1';
  const r=(a,b)=>a+Math.floor(Math.random()*(b-a+1));
  const f=n=>String(Math.round(n*1e8)/1e8).replace('.',',').replace('-','−');
  const g=(a,b)=>b?g(b,a%b):Math.abs(a),frac=(a,b)=>{const d=g(a,b);return b/d===1?String(a/d):a/d+'/'+b/d;};
  const normal=s=>String(s).trim().toLowerCase().replace(/−/g,'-').replace(/\s+/g,'').replace(',','.');
  function shuffled(a){for(let i=a.length-1;i>0;i--){const j=r(0,i);[a[i],a[j]]=[a[j],a[i]];}return a;}
  function value(s){const t=normal(s);if(/^[+-]?\d+\/\d+$/.test(t)){const [a,b]=t.split('/').map(Number);return b?a/b:NaN;}
    return /^[+-]?(?:\d+(?:\.\d+)?|\.\d+)$/.test(t)?Number(t):NaN;}
  function numeric(question,n,guide,explain,{delta=1,answer=f(n),hint='Escriu només el resultat.'}={}){
    return {question,correct:answer,options:shuffled([answer,...[-1,1,2].map(d=>f(n+d*delta))]),guide:[guide],solution:[explain],openHint:hint,
      coverageOpenCheck:s=>Math.abs(value(s)-n)<1e-10};
  }
  function family(id,level,familyAnchor,entries){
    return {id,family:id,level,cases:entries.map(([idVariant,make])=>({id:idVariant,make:()=>({...make(),type:id,topicId,course:'4t',familyAnchor,allowOpen:true})}))};
  }
  const tasks=[
    family('mesurar-amb-unitats',1,'estimar',[
      ['convertir-cm-m',()=>{const a=r(125,190);return numeric(`Una persona fa ${a} cm. Quina alçada té en metres?`,a/100,'Un metre té 100 centímetres.',`${a} ÷ 100 = ${f(a/100)} m.`,{delta:0.1});}],
      ['escala-mm-cm',()=>{const a=5*r(4,15);return numeric(`Amb un peu de rei es mesura una peça de ${a} mm. Quina és la longitud en cm?`,a/10,'Distribueix els mil·límetres en grups de deu.',`${a} ÷ 10 = ${f(a/10)} cm.`,{delta:0.5});}],
      ['font-de-precisio',()=>{const a=r(1,9);return numeric(`Una cinta mètrica només té marques cada centímetre. Si la longitud cau entre ${a} cm i ${a+1} cm i comuniques la marca de sota, quin valor dones en cm?`,a,'Identifica la cota inferior, no la següent marca.',`La marca inferior és ${a} cm.`);}]
    ]),
    family('errors-directes',1,'error-absolut',[
      ['error-per-defecte',()=>{const a=r(20,70),e=r(2,7);return numeric(`El valor exacte és ${a} mm, però el valor mesurat ha estat ${a-e} mm. Quin error absolut hi ha en mm?`,e,'L’error absolut no porta signe.',`|${a-e} − ${a}| = ${e} mm.`);}],
      ['error-per-exces',()=>{const a=r(20,70),e=r(2,7);return numeric(`Una mostra fa ${a} mm però s’informa que fa ${a+e} mm. Quin és l’error absolut en mm?`,e,'Pren la distància entre la mesura i l’exacte.',`|${a+e} − ${a}| = ${e} mm.`);}],
      ['recuperar-lectura',()=>{const a=r(20,70),e=r(2,7);return numeric(`El valor real és ${a} m. Sabem que l’aparell dona una lectura per sobre del real i que l’error absolut és de ${e} m. Quina lectura dona?`,a+e,'Llegeix la direcció de l’error abans de sumar o restar.',`Com que es passa, la lectura és ${a} + ${e} = ${a+e} m.`);}]
    ]),
    family('comparar-error-relatiu',2,'error-relatiu',[
      ['error-percentual',()=>{const a=50*r(4,9),p=r(2,7),e=a*p/100;return numeric(`La massa exacta és ${a} g i s’ha mesurat ${f(a-e)} g. Quin percentatge d’error hi ha? Escriu el nombre sense el signe %.`,p,'Divideix l’error per la massa exacta, després multiplica per 100.',`${f(e)} ÷ ${a} · 100 = ${p}%.`);}],
      ['comparar-dues-bases',()=>{const a=r(2,4),b=r(4,8);return numeric(`Una mesura té error d’${a} cm sobre ${20*a} cm. Una altra té error de ${b} cm sobre ${50*b} cm. Quants punts percentuals menys d’error relatiu té la segona?`,3,'Normalitza cadascun pel seu valor real.',`Primera: 5%. Segona: 2%. Diferència: 3 punts percentuals.`);}],
      ['recuperar-valor-real',()=>{const a=50*r(4,9),p=r(2,6),e=a*p/100;return numeric(`L’error absolut és ${f(e)} mm i equival exactament al ${p}% del valor real. Quin és el valor real en mm?`,a,'Divideix l’error pel percentatge en format decimal.',`${f(e)} ÷ ${f(p/100)} = ${a} mm.`,{delta:10});}]
    ]),
    family('acotar-i-propagar-marges',2,'tolerancia',[
      ['maxim-perimetre',()=>{const a=r(11,21),b=r(8,18),n=2*(a+b)+2;return numeric(`Mesures dos costats d’un rectangle de ${a} cm i ${b} cm amb una tolerància de ±0,5 cm cadascun, límits inclosos. Quin és el perímetre màxim, en cm?`,n,'Per al màxim, pren els límits superiors d’ambdós costats.',`P màxim = 2·(${f(a+.5)} + ${f(b+.5)}) = ${n} cm.`);}],
      ['area-minima',()=>{const a=r(8,15),b=r(6,12),n=(a-1)*(b-1);return numeric(`Un rectangle mesurat fa ${a} cm per ${b} cm amb una tolerància de ±1 cm a cada costat, fronteres incloses. Quina àrea mínima, en cm², permeten les dades?`,n,'Per minimitzar el producte de costats positius, usa els dos valors mínims.',`A mínima = (${a} − 1)·(${b} − 1) = ${n} cm².`);}],
      ['acceptar-partida',()=>{const a=r(16,26),p=0.2;return numeric(`La mesura nominal d’una peça és ${a} cm i només s’accepta un error absolut d’almenys zero i com a màxim 0,2 cm. Quin és el màxim valor acceptable, en cm?`,a+p,'Suma la tolerància al valor nominal.',`Límit superior = ${a} + 0,2 = ${f(a+p)} cm i s’inclou.`,{delta:0.1});}]
    ]),
    family('comunicar-resultat',2,'xifres',[
      ['diferencia-i-decimals',()=>{const a=r(6,12),b=r(2,4);return numeric(`Una peça mesura ${a},27 m i una segona ${b},4 m. Calcula la diferència amb les dècimes que permet la mesura menys precisa.`,a-b-0.1,'Opera amb les dades originals i arrodoneix una sola vegada.',`${a},27 − ${b},4 = ${a-b-1},87 m. A dècimes: ${f(a-b-0.1)} m.`,{delta:0.1});}],
      ['precisio-diagonal',()=>{const a=r(3,8),b=r(3,8),n=Math.round(Math.hypot(a,b)*10)/10;return numeric(`Dues mesures de ${a},0 m i ${b},0 m són els catets d’un triangle rectangle. Dona la diagonal en metres amb una xifra decimal, tal com demana la precisió indicada.`,n,'La diagonal s’obté amb Pitàgores; no afegeixis més decimals del que es demana.',`d = √(${a*a}+${b*b}) ≈ ${f(n)} m.`,{delta:0.1});}],
      ['suma-de-mesures',()=>{const a=r(3,8),b=r(2,6);return numeric(`Una longitud fa ${a},36 cm i una altra ${b},7 cm. Dona la suma a una dècima, com la dada més aproximada.`,a+b+1.1,'Fes la suma exacta de les dades escrites i després arrodoneix.',`${a},36 + ${b},7 = ${a+b+1},06. A dècimes: ${f(a+b+1.1)} cm.`,{delta:0.1});}]
    ])
  ];
  root.MIMesuraPrecisioerrorMastery4ESO=Object.freeze({tasks,create:()=>root.MIPracticeMastery.create(tasks,{key}),restart(){root.MIPracticeMastery.clear(key);return this.create();}});
})(window);
