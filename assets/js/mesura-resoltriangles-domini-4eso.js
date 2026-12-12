/* Tasques de pràctica progressiva amb paràmetres que varien en els reintents. */
(function(root){
  'use strict';
  const topicId='resolTriangles4t',key='mi.4eso.mesura.resolTriangles4t.domini.v1';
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
  const at=d=>d*Math.PI/180,toDeg=r=>r*180/Math.PI,round=n=>Math.round(n*100)/100;
  const triple=()=>{const t=[[3,4,5],[5,12,13],[8,15,17]][r(0,2)],k=r(1,3);return t.map(x=>x*k);};
  const tasks=[
    family('dues-dades-suficients',1,'dades',[
      ['angle-complementari',()=>{const a=r(22,70);return numeric(`Un triangle rectangle té un angle agut de ${a}°. Quants graus fa l’altre angle agut?`,90-a,'Els dos angles aguts sumen 90°.',`90° − ${a}° = ${90-a}°.`);}],
      ['semblants-escala',()=>{const k=r(2,5),a=r(3,8);return numeric(`Dos triangles rectangles tenen un angle agut igual. La hipotenusa del segon fa ${k} vegades la del primer. Quant fa el catet corresponent a un de ${a} cm?`,k*a,'Mateixos angles implica triangles semblants; tots els costats s’escalen per igual.',`${k} · ${a} = ${k*a} cm.`);}],
      ['girs-anglulars',()=>{const [a,b,c]=triple();return numeric(`En un triangle rectangle sabem que els costats de ${a} i ${b} són els catets. Es pot identificar la hipotenusa: quants cm fa si el tercer costat és l’únic desconegut?`,c,'Identifica la longitud oposada a l’angle recte.',`√(${a*a}+${b*b}) = ${c} cm.`);}]
    ]),
    family('calcular-des-de-dues-dades',1,'dos-costats',[
      ['angle-dos-catets',()=>{const [a,b]=triple(),n=round(toDeg(Math.atan(a/b)));return numeric(`Quin angle agut en graus, a centèsimes, té com a catet oposat ${a} cm i adjacent ${b} cm?`,n,'Aplica l’arctangent amb la calculadora en mode graus.',`arctan(${a}/${b}) ≈ ${f(n)}°.`,{delta:0.05});}],
      ['angle-hipotenusa-catet',()=>{const [a,b,c]=triple(),n=round(toDeg(Math.asin(b/c)));return numeric(`Quin angle en graus, a centèsimes, té el catet oposat de ${b} cm i la hipotenusa de ${c} cm?`,n,'Aplica l’arcsinus al quocient entre oposat i hipotenusa.',`arcsin(${b}/${c}) ≈ ${f(n)}°.`,{delta:0.05});}],
      ['catet-conegut-angle',()=>{const a=r(30,59),h=r(6,15),n=round(h*Math.cos(at(a)));return numeric(`Quin és el catet adjacent a un angle de ${a}° si la hipotenusa fa ${h} cm? Dona el valor en cm arrodonit a centèsimes.`,n,'Multiplica pel cosinus en mode graus.',`adjacent = ${h} · cos(${a}°) ≈ ${f(n)} cm.`,{delta:0.05});}]
    ]),
    family('coordinar-els-costats',2,'estrategia',[
      ['perimetre-angle-hipotenusa',()=>{const a=r(25,63),h=r(8,15),b=h*Math.sin(at(a)),c=h*Math.cos(at(a)),n=round(h+b+c);return numeric(`Un triangle rectangle té una hipotenusa de ${h} cm i un angle agut de ${a}°. Quants cm fa el perímetre, arrodonit a centèsimes?`,n,'Calcula tots dos catets amb sinus i cosinus; suma’ls a la hipotenusa.',`P = ${h} · sin(${a}°) + ${h} · cos(${a}°) + ${h} ≈ ${f(n)} cm.`,{delta:0.05});}],
      ['area-angle-catet',()=>{const a=r(27,59),v=r(5,14),n=round(v*v*Math.tan(at(a))/2);return numeric(`El catet adjacent a un angle de ${a}° fa ${v} cm. Quina àrea té el triangle rectangle, arrodonida a centèsimes de cm²?`,n,'Dedueix l’altre catet amb la tangent i aplica la fórmula de l’àrea.',`A = ${v} · (${v} · tan(${a}°)) ÷ 2 ≈ ${f(n)} cm².`,{delta:0.1});}],
      ['suma-dels-catets',()=>{const [a,b,c]=triple(),x=r(2,6);return numeric(`En un triangle rectangle la hipotenusa fa ${c*x} m i un catet fa ${b*x} m. Quant sumen tots dos catets?`,(a+b)*x,'Recupera el catet desconegut abans de sumar.',`El catet desconegut fa ${a*x} m. La suma és ${a*x} + ${b*x} = ${(a+b)*x} m.`);}]
    ]),
    family('validar-resultats',2,'validacio',[
      ['tancar-angles',()=>{const [a,b]=triple(),n=round(90-toDeg(Math.atan(a/b)));return numeric(`Coneixes l’oposat ${a} cm i l’adjacent ${b} cm respecte de l’angle α. Troba l’altre angle agut β, en graus i a centèsimes.`,n,'α i β són complementaris. Calcula α sense arrodonir fins al final.',`β = 90° − arctan(${a}/${b}) ≈ ${f(n)}°.`,{delta:0.05});}],
      ['hipotenusa-coherent',()=>{const a=r(40,56),v=r(4,10),n=round(v/Math.sin(at(a)));return numeric(`Un catet de ${v} cm és l’oposat d’un angle de ${a}°. Calcula la hipotenusa a centèsimes. Comprova que supera ${v} cm.`,n,'Divideix pel sinus, no multipliquis: el sinus d’un angle agut és menor que 1.',`h = ${v} ÷ sin(${a}°) ≈ ${f(n)} cm, superior a ${v} cm.`,{delta:0.1});}],
      ['identificar-exces',()=>{const [a,b,c]=triple();return numeric(`Al resoldre un triangle amb catets ${a} i ${b}, algú escriu que la hipotenusa és ${a+b}. En quantes unitats supera aquesta resposta la hipotenusa correcta?`,a+b-c,'La hipotenusa no és la suma; obtén-la amb la suma de quadrats.',`La hipotenusa correcta és ${c}. El resultat proposat l’excedeix en ${a+b} − ${c} = ${a+b-c}.`);}]
    ])
  ];
  root.MIMesuraResoltrianglesMastery4ESO=Object.freeze({tasks,create:()=>root.MIPracticeMastery.create(tasks,{key}),restart(){root.MIPracticeMastery.clear(key);return this.create();}});
})(window);
