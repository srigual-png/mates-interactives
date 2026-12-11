/* Nombres racionals de 2n ESO: tres situacions de cadascuna de les quinze famílies validades. */
(function(root){
  'use strict';
  const key='mi.2eso.numeric.racionals.domini.v1';
  const r=(lo,hi)=>lo+Math.floor(Math.random()*(hi-lo+1));
  const abs=Math.abs,gcd=(a,b)=>b?gcd(b,a%b):abs(a);
  const frac=(a,b)=>{const g=gcd(a,b);return (a*Math.sign(b)/g)+'/'+abs(b/g);};
  const dec=x=>String(x).replace('.',',');
  const norm=x=>String(x).trim().toLowerCase().replace(/\s+/g,' ').replace(/[−–]/g,'-');
  function mix(a){const out=a.slice();for(let i=out.length-1;i>0;i--){const j=r(0,i);[out[i],out[j]]=[out[j],out[i]];}return out;}
  function parse(raw){
    const s=norm(raw).replace(/ /g,'').replace(',','.');if(s.length>36)return null;
    const m=s.match(/^([+-]?\d+)\/([+-]?\d+)$/);
    if(m){let n=BigInt(m[1]),d=BigInt(m[2]);return !d?null:d<0n?[-n,-d]:[n,d];}
    const p=s.match(/^([+-]?)(\d+)(?:\.(\d+))?(%)?$/);
    if(!p)return null;
    const tail=p[3]||'',d=10n**BigInt(tail.length)*(p[4]?100n:1n);
    return [BigInt(p[2]+tail)*(p[1]==='-'?-1n:1n),d];
  }
  function compare(a,b){const x=parse(a),y=parse(b);if(!x||!y)return null;const t=x[0]*y[1]-y[0]*x[1];return t===0n?0:t<0n?-1:1;}
  function mathRule(type,answer){
    return raw=>{
      const s=norm(raw);
      if(type==='choice')return s===norm(answer);
      if(type==='integer'&&!/^[+-]?\d+$/.test(s))return false;
      if(type==='decimal'&&!/^[+-]?\d+(?:[,.]\d+)?$/.test(s))return false;
      if(type==='percent'&&!s.endsWith('%'))return false;
      if(type==='fraction'){
        const m=s.match(/^(-?\d+)\s*\/\s*(\d+)$/);if(!m||+m[2]<1||gcd(+m[1],+m[2])!==1)return false;
      }
      return compare(s,answer)===0;
    };
  }
  function ex(type,question,correct,wrong,guide,solution,kind='choice',openCheck=null,facts=null){
    correct=String(correct);const check=openCheck||mathRule(kind,correct);
    const raw=[...new Set(wrong.map(String))].filter(x=>x!==correct&&!check(x));
    if(raw.length<3||!check(correct))throw Error('Cas de racionals no vàlid: '+question);
    return {topicId:'racionals',type,course:'2n',question,correct,options:mix([correct,...raw.slice(0,3)]),guide:[guide],
      solution:Array.isArray(solution)?solution:[solution],allowOpen:true,coverageOpenCheck:check,facts,
      openHint:{choice:'Escriu la resposta demanada.',decimal:'Escriu el decimal amb coma o punt.',fraction:'Escriu la fracció irreductible.',integer:'Escriu un nombre enter.',percent:'Inclou el símbol %.'}[kind]};
  }
  const task=(num,level,rows)=>{const family='RAC'+String(num).padStart(2,'0');return {id:family,family,level,cases:rows.map(([id,make])=>({id,make}))};};
  function num(type,q,n,b,guide,kind,values){
    const answer=kind==='fraction'?frac(n,b):kind==='percent'?dec(100*n/b)+'%':dec(n/b);
    const wrong=Array.from({length:6},(_,i)=>i+1).map(d=>kind==='fraction'?frac(n+d,b):kind==='percent'?dec(100*n/b+d)+'%':dec((n+d)/b));
    return ex(type,q,answer,wrong,guide,'Resultat: '+answer+'.',kind,null,{oracle:'ratio',n,b,...values,kind});
  }
  function convert(t,n,b){
    const x=dec(n/b),p=dec(100*n/b)+'%',f=n+'/'+b;
    if(t===1)return num(t,'Converteix '+f+' en nombre decimal.',n,b,'Divideix el numerador pel denominador sense perdre el signe.','decimal');
    if(t===2)return num(t,'Expressa '+x+' com una fracció irreductible.',n,b,'Escriu el decimal sobre una potència de 10 i simplifica.','fraction');
    if(t===3)return num(t,'Converteix '+f+' en percentatge.',n,b,'Divideix i multiplica el resultat per 100.','percent');
    return num(t,'Expressa '+p+' en forma decimal.',n,b,'Divideix el valor del percentatge per 100.','decimal');
  }
  function choice(t,q,opts,i,guide,sol,facts){
    const labels=['A','B','C','D'];
    const statement=q+'<br>'+opts.map((o,j)=>'<b>'+labels[j]+'.</b> '+o).join('<br>');
    return ex(t,statement+'<br>Escriu o tria la lletra.',labels[i],labels,guide,sol,'choice',null,facts);
  }
  function equivalent(mode){
    const truth=['1/4 = 0,25 = 25%','3/5 = 0,6 = 60%','5/4 = 1,25 = 125%','3/8 = 0,375 = 37,5%'];
    const falseList=['1/4 = 0,25 = 2,5%','3/5 = 0,06 = 60%','5/4 = 0,8 = 125%','3/8 = 0,38 = 37,5%'];
    if(mode==='missing'){
      const d=(r(0,1)?8:20),n=r(1,d-1);
      return num(5,'Completa amb un percentatge exactament equivalent: '+n+'/'+d+' = '+dec(n/d)+' = □.',n,d,'Transforma el decimal en parts de cada cent.','percent');
    }
    const rows=mix((mode==='true'?falseList:truth).slice(0,3).concat(mode==='true'?truth[3]:falseList[3]));
    const i=rows.indexOf(mode==='true'?truth[3]:falseList[3]);
    return choice(mode==='true'?5:13,mode==='true'?'Quina cadena és correcta?':'Quina cadena és incorrecta?',rows,i,
      'Comprova la fracció, el decimal i el percentatge de cada cadena.',
      mode==='true'?'3/8 = 0,375 = 37,5%.':'3/8 val 0,375; 0,38 és una aproximació, no una equivalència.',
      {oracle:'chain',rows,mode});
  }
  function comparison(kind){
    let a,b;
    if(kind===6){a='-'+r(3,11)+'/8';b=dec(parseInt(a)/(8)+0.05);}
    if(kind===7){const x=r(1,7);a=dec(x*12.5)+'%';b=x+'/8';}
    if(kind===14){const d=r(5,9),n=r(2,d-1);a=n+'/'+d;b=(Math.floor(100*n/d)-1)+'%';}
    const i=compare(a,b)<0?0:compare(a,b)>0?1:2;
    return choice(kind,'Quina relació hi ha entre el primer valor ('+a+') i el segon ('+b+')?',
      ['El primer és menor','El primer és major','Són iguals','No es poden comparar'],i,
      'Expressa els valors en una mateixa forma o multiplica en creu.',
      'La relació correcta és «'+['el primer és menor','el primer és major','són iguals'][i]+'».',{oracle:'compare',a,b});
  }
  function ordering(kind){
    const a=kind===0?['-3/4','-0,5','25%','4/5']:kind===1?['3/4','80%','0,9','5/4']:['62%','5/8','0,63','2/3'];
    const sorted=a.slice().sort(compare),good=sorted.join(' < ');
    const bad=[sorted.slice().reverse(),[sorted[1],sorted[0],sorted[2],sorted[3]],[sorted[0],sorted[2],sorted[1],sorted[3]]].map(x=>x.join(' < '));
    const check=s=>{const values=String(s).split('<');return values.length===sorted.length&&values.every((v,i)=>compare(v,sorted[i])===0);};
    return ex(8,'Ordena de menor a major: '+mix(a).join(' · ')+'. Separa els quatre nombres amb &lt;.',good,bad,
      'Posa els quatre racionals en la mateixa representació.',
      'Ordre: '+good.replace(/</g,'&lt;')+'.','choice',check,{oracle:'order',a});
  }
  function interval(kind){
    const a=r(2,6),b=a+1, lower=kind===1?a+'/10':kind===2?(10*a)+'%':dec(a/10);
    const upper=kind===0?dec(b/10):kind===2?dec(b/10):b+'/10';
    const value=kind===2?(a*10+5)+'%':kind===1?frac(10*a+5,100):dec((10*a+5)/100);
    const form=kind===2?'un percentatge':kind===1?'una fracció':'un decimal';
    const good=s=>(kind===2?norm(s).endsWith('%'):kind===1?/^[+-]?\d+\s*\/\s*\d+$/.test(norm(s)):/^[+-]?\d+(?:[,.]\d+)?$/.test(norm(s)))&&compare(s,lower)===1&&compare(s,upper)===-1;
    return ex(10,'Escriu '+form+' estrictament entre '+lower+' i '+upper+'.',value,
      [lower,upper,dec((a-1)/10),dec((b+1)/10),'0','1'],'No facis servir els extrems.',
      'Una resposta possible és '+value+'.','choice',good,{oracle:'interval',lower,upper});
  }
  function line(kind){
    const lo=kind===0?0:kind===1?-1:1, d=kind===2?4:5,i=r(1,d-1),value=lo*d+i;
    const steps=Array.from({length:d+1},(_,j)=>'<path d="M'+(25+j*56)+' 16v14" stroke="currentColor"/>'+(j===0||j===d||j===i?'<text x="'+(25+j*56)+'" y="49" text-anchor="middle" fill="currentColor">'+(j===0?lo:j===d?lo+1:'P')+'</text>':'')).join('');
    const svg='<svg viewBox="0 0 335 58" style="display:block;width:100%;max-width:480px" role="img" aria-label="Recta de '+lo+' a '+(lo+1)+' en '+d+' intervals iguals. P és la marca '+i+' després de l’extrem esquerre."><path d="M25 23 h'+d*56+'" stroke="currentColor"/>'+steps+'</svg>';
    if(kind===2)return num(9,'Quin decimal representa el punt P?'+svg,value,d,'Parteix de l’extrem esquerre i afegeix el nombre de salts.','decimal');
    return num(9,'Quina fracció irreductible representa P?'+svg,value,d,'Si la recta comença en un enter negatiu, conserva el signe del resultat.','fraction');
  }
  function rep(kind){
    const seed=r(1,9), shown=[seed+'/'+(seed+2),dec(seed/10),String(seed*12)+'%'][kind];
    const opts=['Enter','Fracció','Decimal','Percentatge'];
    return ex(11,'En quina forma està escrit <b>'+shown+'</b>? Escriu enter, fracció, decimal o percentatge.',
      opts[kind+1],opts,'Fixa’t en la notació, no en la quantitat.',
      'La forma de representació és '+opts[kind+1].toLowerCase()+'.','choice',null,{oracle:'notation',shown});
  }
  function ratios(kind){
    const d=[4,5,8][kind],n=r(1,d-1);
    const kinds=['decimal','percent','fraction'], words=['un decimal','un percentatge','una fracció irreductible'];
    return num(12,'En una activitat, '+n+' de cada '+d+' participants compleixen una condició. Expressa aquesta proporció com '+words[kind]+'.',
      n,d,'«'+n+' de cada '+d+'» és la fracció '+n+'/'+d+'.',kinds[kind]);
  }
  function periodic(kind){
    const rows=[['1/3','0,333…',['0,3','0,0333…','0,666…']],['1/6','0,1666…',['0,16','0,1166…','0,666…']],['1/11','0,090909…',['0,09','0,0999…','0,909090…']]];
    const [f,c,w]=rows[kind],normalize=s=>norm(s).replace(/\.{3}$/,'…').replace('.',',');
    return ex(15,'Escriu el decimal exacte de '+f+' amb punts suspensius per al període.',c,w,
      'Identifica quines xifres es repeteixen i si el període comença de seguida.',
      f+' = '+c+'.','choice',s=>normalize(s)===c,{oracle:'periodic',f});
  }
  function threshold(kind){
    const T=r(25,39),C=kind===2?Math.ceil(T/4)+r(1,3):r(5,9),p=kind===0?60:kind===1?50:25;
    const good=k=>kind===0?100*(C+k)>p*(T+k):kind===1?100*C>p*(T-k):100*C<p*(T+k);
    let z=0;while(!good(z))z++;
    const q=kind===0?'S’hi afegeixen ciclistes. Quants n’han d’entrar com a mínim perquè siguin més del '+p+'% del club?':
      kind===1?'Se’n van alguns no ciclistes. Quants n’han de marxar com a mínim perquè els ciclistes siguin més del '+p+'% del club?':
      'S’hi afegeixen no ciclistes. Quants n’han d’entrar com a mínim perquè els ciclistes siguin menys del '+p+'% del club?';
    return ex(16,'Al club hi ha '+C+' ciclistes de '+T+' membres. '+q,String(z),[z+1,z+2,Math.max(0,z-1),z+3],
      'Analitza què canvia al numerador i al total i comprova el candidat anterior.',
      kind===0?'Amb k altes, la nova proporció és ('+C+' + k)/('+T+' + k). El primer enter que supera el llindar és '+z+'.':
        'El numerador es conserva. El denominador '+(kind===1?'baixa':'puja')+' amb cada canvi. El primer enter que compleix el llindar és '+z+'.',
      'integer',null,{oracle:'threshold',kind,T,C,p});
  }
  function transfer(kind){
    const a=r(12,17)*3,b=r(17,21)*2, ca=a/3,cb=b/2,x=r(2,5),y=r(1,3);
    const sign=kind===1?-1:1;
    const n=kind===2?cb-x:ca+sign*x,den=kind===2?b-x+y:a+sign*x-sign*y;
    const direction=sign===1?'d’A a B':'de B a A',other=sign===1?'de B a A':'d’A a B';
    const result=num(17,'Dos grups A i B tenen '+(a+b)+' persones en total i '+(ca+cb)+' són ciclistes. '+x+' ciclistes passen '+direction+' i '+y+' no ciclistes passen '+other+'. Després són ciclistes 1/3 d’A i 1/2 de B. Quina fracció irreductible de '+(kind===2?'B':'A')+' era ciclista abans?',
      n,den,'Calcula les mides finals amb la proporció conjunta. Després desfés el sentit dels traspassos.','fraction',
      {transfer:{a,b,ca,cb,x,y,kind}});
    result.solution=['Si A acaba amb u persones, u/3 + ('+(a+b)+' − u)/2 = '+(ca+cb)+'. En resulta u = '+a+'.',
      'A acaba amb '+a+' persones i '+ca+' ciclistes. B acaba amb '+b+' persones i '+cb+' ciclistes.',
      'Desfent els traspassos, el grup demanat tenia '+n+' ciclistes de '+den+' membres: '+result.correct+'.'];
    return result;
  }
  function constrained(kind){
    const c=[[15,2,5,11,'1/3','75%'],[20,3,6,14,'0,3','70%'],[35,2,9,15,'9/35','3/7']][kind];
    const [d,m,lo,hi,l,h]=c, ns=Array.from({length:hi-lo-1},(_,i)=>lo+i+1).filter(n=>n%m===0&&gcd(n,d)===1);
    if(ns.length!==1)throw Error('Candidat racional no únic');
    const n=ns[0];
    return ex(18,'Quina fracció queda estrictament entre '+l+' i '+h+' i, en forma irreductible, té denominador '+d+' i numerador múltiple de '+m+'?',
      frac(n,d),[lo+'/'+d,hi+'/'+d,(n-1)+'/'+d,(n+1)+'/'+d],'Enumera els numeradors interiors múltiples i comprova el MCD.',
      'Entre les cotes, només '+n+' és admissible i coprimer amb '+d+'.','fraction',null,{oracle:'constrained',d,m,l,h});
  }
  const tasks=[
    task(1,1,[['fraccio-propia',()=>convert(1,r(1,7),8)],['impropia',()=>convert(1,r(9,15),8)],['racional-negatiu',()=>convert(1,-r(1,7),8)]]),
    task(2,1,[['decimes',()=>convert(2,r(1,9),10)],['millessimes',()=>convert(2,r(1,3)*2-1,8)],['decimal-negatiu-major-en-modul',()=>convert(2,-r(11,19),10)]]),
    task(3,1,[['fraccio-amb-denominador-que-divideix-cent',()=>convert(3,r(1,4),5)],['percentatge-no-enter',()=>convert(3,r(1,4)*2-1,8)],['mes-del-cent-per-cent',()=>convert(3,r(6,9),5)]]),
    task(4,1,[['taxa-inferior-a-cent',()=>convert(4,r(1,9),10)],['taxa-superior-a-cent',()=>convert(4,r(11,19),10)],['taxa-decimal-no-entera',()=>convert(4,r(1,4)*2-1,8)]]),
    task(5,2,[['triar-cadena-valida',()=>equivalent('true')],['detectar-aproximacio-no-exacta',()=>equivalent('false')],['completar-cadena',()=>equivalent('missing')]]),
    task(6,2,[['comparar-negatius',()=>comparison(6)],['comparar-formes-equivalents',()=>comparison(7)],['comparar-proporcions-de-grups',()=>comparison(14)]]),
    task(7,2,[['ordenar-amb-canvi-de-signe',()=>ordering(0)],['ordenar-a-banda-i-banda-de-la-unitat',()=>ordering(1)],['ordenar-valors-molt-propers',()=>ordering(2)]]),
    task(8,2,[['racional-interior-en-decimal',()=>interval(0)],['racional-interior-en-fraccio',()=>interval(1)],['racional-interior-en-percentatge',()=>interval(2)]]),
    task(9,1,[['recta-de-zero-a-u',()=>line(0)],['recta-entre-menys-u-i-zero',()=>line(1)],['recta-amb-origen-positiu',()=>line(2)]]),
    task(10,1,[['identificar-barra',()=>rep(0)],['identificar-coma',()=>rep(1)],['identificar-percentatge',()=>rep(2)]]),
    task(11,2,[['rao-en-decimal',()=>ratios(0)],['rao-en-percentatge',()=>ratios(1)],['rao-en-fraccio-reduida',()=>ratios(2)]]),
    task(12,1,[['periodic-pur-duna-xifra',()=>periodic(0)],['periodic-mixt',()=>periodic(1)],['periode-de-dues-xifres',()=>periodic(2)]]),
    task(13,3,[['altes-de-ciclistes',()=>threshold(0)],['baixes-de-no-ciclistes',()=>threshold(1)],['dilucio-per-noves-altes',()=>threshold(2)]]),
    task(14,3,[['desfer-traspassos-cap-a-b',()=>transfer(0)],['desfer-traspassos-cap-a-a',()=>transfer(1)],['reconstruir-la-proporcio-del-grup-b',()=>transfer(2)]]),
    task(15,3,[['interval-amb-extrems-mixtos',()=>constrained(0)],['interval-amb-multiples-de-tres',()=>constrained(1)],['interval-amb-dos-extrems-fraccionaris',()=>constrained(2)]])
  ];
  root.MINumericMasteryRacionals2ESO=Object.freeze({key,tasks,create:()=>root.MIPracticeMastery.create(tasks,{key}),
    restart:()=>{root.MIPracticeMastery.clear(key);return root.MIPracticeMastery.create(tasks,{key});}});
})(window);
