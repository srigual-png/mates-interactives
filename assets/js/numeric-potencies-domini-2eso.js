/* Potències de 2n ESO: només els dos nivells que consten a l’inventari validat. */
(function(root){
  'use strict';
  const key='mi.2eso.numeric.potencies.domini.v1';
  const r=(a,b)=>a+Math.floor(Math.random()*(b-a+1));
  const gcd=(a,b)=>b?gcd(b,a%b):Math.abs(a);
  const F=(a,b=1)=>{const g=gcd(a,b);return [a*Math.sign(b)/g,Math.abs(b/g)];};
  const text=([a,b])=>b===1?String(a):a+'/'+b;
  const power=([a,b],e)=>e<0?F(b**(-e),a**(-e)):F(a**e,b**e);
  const fmt=(b,e)=>{const label=String(b).replace('.',',');return (label.startsWith('-')||label.includes('/')?'('+label+')':label)+'<sup>'+e+'</sup>';};
  const pow=(b,e)=>fmt(text(b),e);
  const parse=raw=>{
    const s=String(raw).trim().replace(/[−–]/g,'-').replace(/\s+/g,'').replace(',','.');
    const m=s.match(/^([+-]?\d{1,9})\/([+-]?\d{1,9})$/);
    if(m)return +m[2]?F(+m[1],+m[2]):null;
    const d=s.match(/^([+-]?)(\d{1,9})(?:\.(\d{1,7}))?$/);
    if(!d)return null;
    return F(Number((d[1]||'')+d[2]+(d[3]||'')),10**((d[3]||'').length));
  };
  function mix(a){const out=a.slice();for(let i=out.length-1;i>0;i--){const j=r(0,i);[out[i],out[j]]=[out[j],out[i]];}return out;}
  const task=(id,level,anchor,rows)=>({id,family:id,level,cases:rows.map(([caseId,make])=>({id:caseId,make:()=>({...make(),familyId:id,familyAnchor:anchor,diff:level})}))});
  function ex(type,question,correct,wrong,guide,solution,check,facts,variantId){
    correct=String(correct);const pool=[...new Set(wrong.map(String))].filter(x=>!check(x));
    if(pool.length<3||!check(correct))throw Error('Cas no vàlid: '+question);
    return {type,topicId:'potencies',variantId,course:'2n',question,correct,options:mix([correct,...pool.slice(0,3)]),
      guide:[guide],solution:Array.isArray(solution)?solution:[solution],allowOpen:true,coverageOpenCheck:check,facts,
      openHint:'Escriu la resposta en la forma que demana l’enunciat.'};
  }
  function num(t,q,V,h,s,facts,variant){
    const R=F(...V),valid=x=>{const z=parse(x);return !!z&&z[0]===R[0]&&z[1]===R[1];};
    return ex(t,q,text(R),[-1,1,2,-2,3].map(d=>text(F(R[0]+d,R[1]))),h,s+' Resultat: '+text(R)+'.',valid,facts,variant);
  }
  function choice(t,q,opts,i,guide,solution,facts){
    const letters=['A','B','C','D'];
    return ex(t,q+'<br>'+opts.map((x,j)=>'<b>'+letters[j]+'.</b> '+x).join('<br>')+'<br>Escriu o tria la lletra.',
      letters[i],letters,guide,solution,s=>String(s).trim().toUpperCase()===letters[i],facts);
  }
  function representation(mode){
    const b=r(2,7),e=r(3,5);
    if(mode===0)return choice(1,'Com s’escriu '+Array(e).fill(b).join(' × ')+' en forma de potència?',
      [fmt(b,e),fmt(b,e-1),fmt(b,e+1),fmt(b+1,e)],0,'Compta quantes vegades es repeteix el mateix factor.',
      b+' apareix '+e+' vegades; base '+b+', exponent '+e+'.',{oracle:'choice',i:0});
    if(mode===1){
      const prod=n=>Array(n).fill('(-'+b+')').join(' × ');
      return choice(2,'Quin producte representa '+fmt(-b,e)+'?',[prod(e-1),prod(e),prod(e+1),'(-'+b+') × '+b],1,
        'El signe negatiu queda dins de cada factor.','Multiplica −'+b+' per si mateix '+e+' vegades.',{oracle:'choice',i:1});
    }
    return choice(3,'Identifica la base i l’exponent de '+fmt(-b,e)+'.',
      ['Base '+b+', exponent '+e,'Base '+(e===b?b+1:e)+', exponent '+b,'Base −'+b+', exponent '+e,'Base −'+b+', exponent −'+e],2,
      'Els parèntesis delimiten la base.','La base és −'+b+' i l’exponent, '+e+'.',{oracle:'choice',i:2});
  }
  function powValue(t,b,e,lead='',variant){
    const V=power(b,e);
    return num(t,lead||'Calcula '+pow(b,e)+'.',V,
      e===0?'Una base no nul·la elevada a zero val una unitat.':e<0?'Inverteix la base i converteix l’exponent en positiu.':'Aplica l’exponent a tota la base i controla el signe.',
      e===0?pow(b,e)+' = 1.':e<0?pow(b,e)+' = '+pow(F(b[1],b[0]),-e)+'.':'Multipliquem la base per si mateixa '+e+' vegades.',
      {oracle:'power',b,e},variant);
  }
  function sign(mode){
    const a=r(2,7);
    if(mode===0)return powValue(4,F(-a),5);
    if(mode===1)return choice(5,'Quin signe té '+fmt(-a,4)+' sense calcular-ne el valor?',
      ['Negatiu','Positiu','Zero','Depèn de la base'],1,'Amb base negativa, la paritat de l’exponent determina el signe.',
      'Quatre factors negatius es poden agrupar en dues parelles positives.',{oracle:'sign',a:-a,e:4});
    return choice(6,'Quina frase compara bé '+fmt(-a,2)+' i −'+fmt(a,2)+'?',
      ['Totes dues són positives','Totes dues són negatives','La primera és positiva i la segona negativa','La primera és negativa i la segona positiva'],
      2,'En la segona expressió, el signe negatiu queda fora de la potència.',
      fmt(-a,2)+' = '+a*a+', mentre que −'+fmt(a,2)+' = −'+a*a+'.',{oracle:'minusOutside',a});
  }
  function exponent(t,q,e,h,s,f){
    return num(t,q,F(e),h,s,f);
  }
  function sameBase(mode){
    const b=r(2,6),u=r(3,6),v=r(1,2);
    if(mode===0)return exponent(11,'Amb quin exponent queda '+fmt(b,u)+' × '+fmt(b,v)+' escrit com una sola potència de base '+b+'?',
      u+v,'Quan la base es manté, suma els exponents.',u+' + '+v+' = '+(u+v)+'.',{oracle:'exponent',u,v,op:'+'});
    if(mode===1)return exponent(11,'Amb quin exponent queda '+fmt(b,u)+' × '+fmt(b,0)+' escrit com una sola potència de base '+b+'?',
      u,'L’exponent zero afegeix zero a l’exponent, no canvia la base.',u+' + 0 = '+u+'.',{oracle:'exponent',u,v:0,op:'+'});
    return exponent(11,'Quin exponent queda en escriure '+fmt(-b,u)+' × '+fmt(-b,v)+' × '+fmt(-b,1)+' com una sola potència de base −'+b+'?',
      u+v+1,'La base és exactament la mateixa, inclòs el signe.','Sumem els tres exponents: '+(u+v+1)+'.',{oracle:'exponent',u,v:v+1,op:'+'});
  }
  function quotient(mode){
    const b=r(2,6),u=r(4,8),v=mode===1?u:mode===2?2:r(1,3);
    const divisor=mode===2?'('+b+' × '+b+')':fmt(b,v);
    return exponent(12,'Quin exponent té '+fmt(b,u)+' ÷ '+divisor+' com a potència de base '+b+'?',
      u-v,'Escriu el numerador i divisor com a potències de la mateixa base i resta els exponents.',
      'Restem '+u+' − '+v+' = '+(u-v)+'.',{oracle:'exponent',u,v,op:'-'});
  }
  function nested(mode){
    const b=mode===1?-r(2,5):r(2,5),u=r(2,4),v=mode===2?1:r(2,4);
    return exponent(13,'Quin exponent obtens en escriure ('+fmt(b,u)+')<sup>'+v+'</sup> com una sola potència de base '+b+'?',
      u*v,'Una potència elevada a una altra potència fa multiplicar els exponents.',
      u+' × '+v+' = '+u*v+'.',{oracle:'exponent',u,v,op:'×'});
  }
  function product(mode){
    const a=r(2,5),b=r(6,8),e=mode===1?3:2;
    if(mode===0)return choice(14,'Quina expressió és equivalent a ('+a+' × '+b+')<sup>'+e+'</sup>?',
      [fmt(a,e)+' × '+fmt(b,e),fmt(a,e)+' × '+b,a+' × '+fmt(b,e),fmt(a+b,e)],0,
      'Pots repartir l’exponent d’un producte a cadascun dels factors.','El mateix exponent apareix a totes dues potències.',
      {oracle:'choice',i:0});
    const x=mode===1?-a:a,y=mode===2?b/2:b;
    return num(14,'Calcula '+fmt(x,e)+' × '+fmt(y,e)+' agrupant el producte en una sola base.',F((x*y)**e),
      'Quan l’exponent coincideix, primer pots multiplicar les bases.','Base conjunta: '+x+' × '+y+' = '+x*y+'.',{oracle:'product',x,y,e});
  }
  function unknown(mode){
    const b=r(2,5),m=r(2,5),x=r(2,4),target=mode===2?m+2*x:m+x;
    const q=mode===0?fmt(b,m)+' × '+fmt(b,'□')+' = '+fmt(b,target):mode===1?fmt(b,'□')+' × '+b+' = '+fmt(b,x+1):
      fmt(b,m)+' × '+fmt(b,'□')+' × '+fmt(b,'□')+' = '+fmt(b,target)+' (tots dos buits tenen el mateix valor)';
    return exponent(15,'Completa l’exponent: '+q+'.',x,'La suma dels exponents del producte és l’exponent final.',
      mode===2?'L’exponent desconegut apareix dues vegades: ('+target+' − '+m+') ÷ 2 = '+x+'.':
        'Resta a l’exponent final l’exponent que ja coneixes.',{oracle:'unknown',m,x,target,mode});
  }
  function diagnose(mode){
    const a=r(3,7),b=r(2,4),c=r(2,4);
    const bad=[fmt(a,b)+' + '+fmt(a,c)+' = '+fmt(a,b+c),
      fmt(a,b+2)+' ÷ '+fmt(a,b)+' = '+fmt(a,2*b+2),fmt('('+fmt(a,b)+')',c)+' = '+fmt(a,b+c)];
    const correct=[fmt(a,b)+' × '+fmt(a,c)+' = '+fmt(a,b+c),
      fmt(a,b+2)+' ÷ '+fmt(a,b)+' = '+fmt(a,2),fmt('('+fmt(a,b)+')',c)+' = '+fmt(a,b*c)];
    // 2+2 i 2×2 coincideixen: en aquest cas usem l’exponent incorrecte alternatiu.
    if(b+c===b*c)bad[2]=fmt('('+fmt(a,b)+')',c)+' = '+fmt(a,b*c+1);
    const alternatives=mix(correct.concat(bad[mode])),i=alternatives.indexOf(bad[mode]);
    return choice(16,'Quina igualtat és incorrecta?',alternatives,i,'Identifica abans de res l’operació entre potències.',
      ['La regla de sumar exponents no serveix per sumar potències.','En el quocient restem els exponents, no els sumem.','En una potència d’una potència cal multiplicar els exponents.'][mode],{oracle:'choice',i});
  }
  function hierarchy(mode){
    const a=r(2,5),b=r(2,4),c=r(2,5),e=mode===1?3:2,d=r(1,3);
    const V=mode===0?a**e-b*c:mode===1?(a+d)**e-b:c*(a**e-b);
    const q=mode===0?fmt(a,e)+' − '+b+' × '+c:mode===1?fmt('('+(a+' + '+d)+')',e)+' − '+b:c+' × ('+fmt(a,e)+' − '+b+')';
    return num(17,'Calcula '+q+'.',F(V),'Resol els parèntesis i les potències abans de les operacions exteriors.',
      'Respecta l’ordre dels parèntesis, les potències, els productes i les restes.',{oracle:'hierarchy',mode,a,b,c,d,e});
  }
  function geometry(mode){
    const a=r(3,8),b=r(2,5);
    return mode===0?num(18,'Un quadrat té un costat de '+a+' cm. Quina àrea té en cm²?',F(a*a),
      'L’àrea del quadrat és el costat elevat al quadrat.',fmt(a,2)+' cm².',{oracle:'geometry',mode,a,b},'square'):
      mode===1?num(18,'Un cub fa '+a+' cm d’aresta. Quin és el seu volum en cm³?',F(a**3),
        'El volum del cub és l’aresta al cub.',fmt(a,3)+' cm³.',{oracle:'geometry',mode,a,b},'cube'):
      num(18,'Multipliquem el costat d’un quadrat per '+b+'. Per quin nombre es multiplica la seva àrea?',F(b*b),
        'Canvien totes dues dimensions del quadrat.',b+' × '+b+' = '+b*b+'.',{oracle:'geometry',mode,a,b},'square');
  }
  function growth(mode){
    const a=r(3,9),e=r(3,6),b=r(10,15),fin=a*2**e;
    if(mode===1)return num(18,'Un cultiu comença amb '+a+' microorganismes i arriba a '+fin+'. Si a cada etapa es duplica, quantes etapes han passat?',
      F(e),'Divideix pel valor inicial i busca quin exponent de 2 dona el factor resultant.',
      fin+' ÷ '+a+' = '+2**e+' = '+fmt(2,e)+'.',{oracle:'growth',a,b,e,mode},'growth');
    const q=mode===0?'Un cultiu de '+a+' microorganismes es duplica durant '+e+' etapes. Quants n’hi ha al final?':
      'Dos cultius comencen amb '+a+' i '+b+' microorganismes. Tots dos es dupliquen durant '+e+' etapes. Quants microorganismes més té el segon al final?';
    return num(18,q,F(mode===0?fin:(b-a)*2**e),'Cada etapa multiplica la quantitat per 2.',fmt(2,e)+' és el factor total.',{oracle:'growth',a,b,e,mode},'growth');
  }
  const tasks=[
    task('P2R01',1,'significat',[['producte-a-potencia',()=>representation(0)],['potencia-a-producte-amb-base-negativa',()=>representation(1)],['llegir-base-i-exponent',()=>representation(2)]]),
    task('P2R02',1,'negatives',[['calcular-potencia-imparella-negativa',()=>sign(0)],['anticipar-signe-duna-potencia-parella',()=>sign(1)],['comparar-signe-dins-i-fora',()=>sign(2)]]),
    task('P2R03',2,'racionals',[['elevar-fraccio-propia',()=>powValue(7,F(2,5),r(2,4))],['elevar-fraccio-impropia',()=>powValue(7,F(5,3),r(2,4))],['elevar-fraccio-amb-base-negativa',()=>powValue(7,F(-3,4),r(2,4))]]),
    task('P2R04',1,'zero-negatiu',[['exponent-zero-amb-base-entera',()=>powValue(8,F(r(2,8)),0)],['exponent-zero-amb-base-racional',()=>powValue(8,F(2,3),0)],['exponent-zero-amb-signe-fora',()=>num(8,'Calcula −'+fmt(3,0)+'.',F(-1),'Primer resol la potència. El signe menys queda fora.','La potència val 1; n’agafem l’oposat.',{oracle:'outsideZero'})]]),
    task('P2R05',2,'zero-negatiu',[['invertir-base-entera',()=>powValue(9,F(r(2,5)),-r(2,4))],['invertir-una-fraccio',()=>powValue(10,F(3,5),-r(2,4))],['invertir-una-base-negativa-amb-exponent-imparell',()=>powValue(10,F(-2,3),-3)]]),
    task('P2R06',1,'propietats',[['sumar-exponents-del-producte',()=>sameBase(0)],['multiplicar-amb-un-exponent-zero',()=>sameBase(1)],['multiplicar-tres-potencies-amb-base-negativa',()=>sameBase(2)]]),
    task('P2R07',1,'propietats',[['restar-exponents-del-quocient',()=>quotient(0)],['quocient-amb-exponents-iguals',()=>quotient(1)],['reescriure-un-producte-al-divisor',()=>quotient(2)]]),
    task('P2R08',1,'propietats',[['multiplicar-dos-exponents',()=>nested(0)],['conservar-base-negativa-en-una-potencia-anidada',()=>nested(1)],['potencia-exterior-dexponent-u',()=>nested(2)]]),
    task('P2R09',2,'propietats',[['repartir-exponent-entre-factors',()=>product(0)],['agrupar-bases-i-conservar-el-signe',()=>product(1)],['agrupar-bases-amb-factor-fraccionari',()=>product(2)]]),
    task('P2R10',2,'propietats',[['deduir-segon-exponent',()=>unknown(0)],['identificar-exponent-u-implicit',()=>unknown(1)],['deduir-exponent-repetit',()=>unknown(2)]]),
    task('P2R11',2,'validar',[['detectar-suma-illegitima-dexponents',()=>diagnose(0)],['detectar-quocient-calculat-com-a-producte',()=>diagnose(1)],['detectar-una-potencia-anidada-mal-calculada',()=>diagnose(2)]]),
    task('P2R12',1,'propietats',[['potencia-i-producte-abans-de-restar',()=>hierarchy(0)],['parèntesi-dins-de-la-base',()=>hierarchy(1)],['potencia-dins-dun-parentesi-exterior',()=>hierarchy(2)]]),
    task('P2R13',1,'aplicacions',[['modelitzar-area-de-quadrat',()=>geometry(0)],['modelitzar-volum-de-cub',()=>geometry(1)],['trobar-el-factor-amb-que-creix-larea',()=>geometry(2)]]),
    task('P2R14',2,'aplicacions',[['trobar-resultat-de-duplicacions',()=>growth(0)],['reconstruir-el-nombre-detapes',()=>growth(1)],['comparar-dos-creixements-iguals',()=>growth(2)]])
  ];
  root.MINumericMasteryPotencies2ESO=Object.freeze({key,tasks,create:()=>root.MIPracticeMastery.create(tasks,{key}),
    restart:()=>{root.MIPracticeMastery.clear(key);return root.MIPracticeMastery.create(tasks,{key});}});
})(window);
