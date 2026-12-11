/* Operacions amb racionals de 2n ESO: 16 famílies validades, tres casos cadascuna. */
(function(root){
  'use strict';
  const key='mi.2eso.numeric.operacionsRacionals.domini.v1';
  const r=(a,b)=>a+Math.floor(Math.random()*(b-a+1));
  const abs=Math.abs,gcd=(a,b)=>b?gcd(b,a%b):abs(a);
  const F=(a,b=1)=>{const g=gcd(a,b);return [a*Math.sign(b)/g,abs(b/g)];};
  const text=([a,b])=>b===1?String(a):a+'/'+b;
  const dec=n=>String(n).replace('.',',');
  const neg=([a,b])=>[-a,b];
  function calc(op,[a,b],[c,d]){
    return op==='+'?F(a*d+b*c,b*d):op==='-'?F(a*d-b*c,b*d):op==='×'?F(a*c,b*d):F(a*d,b*c);
  }
  const parse=raw=>{
    const s=String(raw).trim().replace(/[−–]/g,'-').replace(/\s+/g,'').replace(',','.');
    const m=s.match(/^([+-]?\d{1,9})\/([+-]?\d{1,9})$/);
    if(m)return +m[2]?F(+m[1],+m[2]):null;
    const d=s.match(/^([+-]?)(\d{1,9})(?:\.(\d{1,6}))?$/);
    if(!d)return null;
    return F(Number((d[1]||'')+d[2]+(d[3]||'')),10**((d[3]||'').length));
  };
  function mix(a){const out=a.slice();for(let i=out.length-1;i>0;i--){const j=r(0,i);[out[i],out[j]]=[out[j],out[i]];}return out;}
  const task=(id,level,rows)=>({id,family:id,level,cases:rows.map(([id,make])=>({id,make}))});
  function ex(type,q,correct,wrong,guide,solution,check,facts){
    correct=String(correct);const pool=[...new Set(wrong.map(String))].filter(x=>!check(x));
    if(pool.length<3||!check(correct))throw Error('Cas no vàlid: '+q);
    return {type,topicId:'operacionsRacionals',course:'2n',question:q,correct,options:mix([correct,...pool.slice(0,3)]),
      guide:[guide],solution:Array.isArray(solution)?solution:[solution],allowOpen:true,coverageOpenCheck:check,facts,
      openHint:'Escriu la resposta en la forma que demana l’enunciat.'};
  }
  function num(t,q,V,h,s,facts){
    const R=F(...V),valid=x=>{const z=parse(x);return !!z&&z[0]===R[0]&&z[1]===R[1];};
    const options=[neg(R),F(R[0]+1,R[1]),F(R[0]-1,R[1]),F(R[0]+2,R[1]),F(R[0]-2,R[1])].map(text);
    return ex(t,q,text(R),options,h,s+' Resultat: '+text(R)+'.',valid,facts);
  }
  function choice(t,q,opts,i,guide,solution,facts){
    const labels=['A','B','C','D'];
    return ex(t,q+'<br>'+opts.map((x,j)=>'<b>'+labels[j]+'.</b> '+x).join('<br>')+'<br>Escriu o tria la lletra.',
      labels[i],labels,guide,solution,s=>String(s).trim().toUpperCase()===labels[i],facts);
  }
  function binary(t,a,b,op,options={}){
    const x=options.x??text(a),y=options.y??text(b);
    const q=options.q??'Calcula <b>('+x+') '+op+' ('+y+')</b>.';
    const R=calc(op,a,b);
    return num(t,q,R,options.hint??(op==='+'||op==='-'?'Expressa els operands amb la mateixa unitat fraccionària.':'Fixa’t en el signe i en la regla de l’operació.'),
      options.solution??(op==='÷'?'Multipliquem el primer nombre per la inversa del divisor.':op==='×'?'Multipliquem numeradors i denominadors i simplifiquem.':
        'Amb denominador comú '+a[1]*b[1]+', representem els operands com '+a[0]*b[1]+'/'+(a[1]*b[1])+' i '+b[0]*a[1]+'/'+(a[1]*b[1])+'.'),
      {oracle:'binary',a,b,op});
  }
  function signed(mode){
    const x=r(3,9),y=r(10,17);
    if(mode===0)return binary(1,F(-y),F(x),'+',{hint:'Resta els valors absoluts i pren el signe del nombre amb més mòdul.',solution:'Et mous '+x+' unitats cap a la dreta partint de −'+y+'.'});
    if(mode===1)return binary(1,F(-x),F(-y),'-',{hint:'Restar un negatiu és sumar el seu oposat.',solution:'Transforma la resta en −'+x+' + '+y+'.'});
    return binary(1,F(x),F(y),'-',{q:'El saldo del compte és de '+x+' € i es carreguen '+y+' €. Quin és ara el saldo?',
      hint:'Un càrrec redueix el saldo; pots travessar el zero.',solution:'Cal fer '+x+' − '+y+' euros.'});
  }
  function decimalOp(mode){
    const a=53+10*r(1,7),b=8+10*r(1,5),x=dec(a/10),y=dec(b/10);
    if(mode===0)return binary(2,F(-a,10),F(b,10),'+',{x:'−'+x,y,hint:'Alinea les comes i tingues en compte els signes.'});
    if(mode===1)return binary(2,F(a,10),F(-b,100),'-',{x,y:'−'+dec(b/100),hint:'Canvia la resta d’un decimal negatiu per una suma.'});
    return binary(2,F(-a,10),F(b,10),'-',{q:'El termòmetre marca −'+x+' °C i la temperatura baixa '+y+' °C més. Quina temperatura marca al final?',
      hint:'Baixar des d’una temperatura negativa fa el valor encara més petit.',solution:'El canvi és −'+y+' °C.'});
  }
  function fractions(mode){
    const a=r(2,4),b=r(5,8),c=r(1,3);
    if(mode===0)return binary(3,F(a,b),F(c,b),'+',{hint:'Quan el denominador és comú, només sumes els numeradors.'});
    if(mode===1)return binary(3,F(-a,b),F(c,b+1),'-',{hint:'Cerca un denominador comú abans de restar fraccions amb signes.'});
    return binary(16,F(a,b),F(c,b+1),'+',{q:'Algú ha escrit ('+a+'/'+b+') + ('+c+'/'+(b+1)+') = '+(a+c)+'/'+(2*b+1)+'. Calcula el resultat correcte.',
      hint:'Les parts no tenen la mateixa mida; no sumis els denominadors.'});
  }
  function product(mode){
    const a=r(2,4),b=r(5,8),c=r(2,4);
    if(mode===0)return binary(4,F(a,b),F(c,9),'×');
    if(mode===1)return binary(4,F(-a,b),F(c,9),'×',{hint:'Operar amb un sol factor negatiu dona un resultat negatiu.'});
    return binary(4,F(a,b),F(b,11),'×',{hint:'Pots simplificar un factor comú entre numerador i denominador abans de multiplicar.'});
  }
  function division(mode){
    const a=r(2,4),b=r(5,8),c=r(2,4);
    return mode===0?binary(5,F(a,b),F(c,9),'÷'):
      mode===1?binary(5,F(a,b),F(-c,9),'÷',{hint:'Inverteix el divisor i conserva el seu signe negatiu.'}):
      binary(5,F(0),F(c,9),'÷',{hint:'Zero dividit per un nombre no nul és zero.'});
  }
  function unified(mode){
    const a=r(11,17),b=r(22,39),c=mode===0?3:mode===1?8:4,p=[20,25,40][r(0,2)];
    if(mode===0)return binary(6,F(a,10),F(1,c),'+',{x:dec(a/10),y:'1/'+c,hint:'Expressa el decimal i la fracció amb un denominador comú.'});
    if(mode===1)return binary(6,F(b,100),F(5,c),'-',{x:dec(b/100),y:'5/'+c,hint:'Passa totes dues xifres a fracció i compara abans de calcular.'});
    return binary(6,F(p,100),F(3,c),'+',{x:p+'%',y:'3/'+c,hint:'El percentatge és una fracció sobre 100.'});
  }
  function sign(mode){
    const a=r(2,9),b=r(2,8),opts=['Positiu','Negatiu','Zero','Depèn dels valors'];
    const A=mode===0?-a:mode===1?-a:0,B=mode===0?-b:b;
    return choice(7,'Sense calcular el valor exacte, quin signe té ('+A+') × ('+B+')?',opts,mode,
      'Dos factors de signe igual donen positiu, un sol negatiu dona negatiu i qualsevol factor zero anul·la el producte.',
      'El resultat és '+opts[mode].toLowerCase()+'.',{oracle:'sign',A,B});
  }
  function hierarchy(mode){
    const a=r(2,5),b=r(2,5),c=r(3,7),d=r(2,4),opts=['La suma o resta','El producte','La divisió','Qualsevol operació'];
    if(mode===0)return choice(17,'Quina és la primera operació de '+a+' + '+b+' × '+c+'?',opts,1,
      'Els productes i divisions es fan abans de sumar o restar.','Primer '+b+' × '+c+'.',{oracle:'label',i:1});
    if(mode===1)return num(8,'Calcula '+a+' + '+b+' × '+c+' − '+d+'.',F(a+b*c-d),
      'Calcula el producte abans de sumar o restar.','Producte: '+b*c+'.',{oracle:'hierarchy',mode,a,b,c,d});
    return num(9,'Calcula '+a+' − '+b*c+' ÷ '+c+'.',F(a-b),
      'Resol el quocient abans de restar.','Divisió: '+b*c+' ÷ '+c+' = '+b+'.',{oracle:'hierarchy',mode,a,b,c,d});
  }
  function parentheses(mode){
    const a=r(2,6),b=r(2,5),c=r(2,5),d=r(7,11);
    const q=mode===0?'('+a+' + '+b+') × '+c:mode===1?'('+a+' − '+d+') × (−'+c+')':'('+a+' + '+b+') × ('+d+' − '+c+')';
    const V=mode===0?(a+b)*c:mode===1?(a-d)*-c:(a+b)*(d-c);
    return num(10,'Calcula <b>'+q+'</b>.',F(V),'Resol cada parèntesi abans de multiplicar.',
      mode===0?'Primer la suma: '+(a+b)+'.':mode===1?'Primer la resta: '+(a-d)+'.':'Els parèntesis donen '+(a+b)+' i '+(d-c)+'.',
      {oracle:'parentheses',mode,a,b,c,d});
  }
  function missing(mode,factor=false){
    const a=r(2,9),b=r(3,8),d=mode===2?5:1,A=F(a,d),X=F(mode===1?-b:b,d);
    let q,R,t=11,op='+';
    if(factor){t=mode===2?13:12;op=mode===2?'÷':'×';R=calc(op,A,X);q=text(A)+' '+op+' □ = '+text(R);}
    else if(mode===2){op='-';R=calc(op,A,X);q=text(A)+' − □ = '+text(R);}
    else {R=calc('+',A,X);q=(mode===0?text(A)+' + □':'□ + '+text(A))+' = '+text(R);}
    return num(t,'Completa <b>'+q+'</b>.',X,factor?'Desfés el producte o la divisió amb l’operació inversa.':'Desfés la suma o la resta segons la posició del buit.',
      'En substituir el valor trobat, el membre esquerre dona '+text(R)+'.',{oracle:'missing',A,R,op});
  }
  function estimateProduct(mode){
    const a=r(3,7),b=r(3,6),u=a+(mode===1?-0.1:0.1),v=b+(mode===1?-0.2:0.2),target=a*b;
    const opts=mode<2?['Per sota de '+target,'Per sobre de '+target,'Igual a '+target,'No es pot deduir']:['Entre '+target+' i '+(a+1)*(b+1),'Per sota de '+target,'Igual a '+target,'Per sobre de '+(a+1)*(b+1)];
    const idx=mode===0?1:0;
    return choice(14,'Sense calcular exactament '+dec(u)+' × '+dec(v)+', quina afirmació és certa?',opts,idx,
      'Per a factors positius, compara cada factor amb els enters veïns.',
      'Els enters de referència permeten situar el producte. '+opts[idx]+'.',{oracle:'estimateProduct',mode,u,v,a,b,idx});
  }
  function boundsSum(mode){
    const A=mode===0?F(-3,4):mode===1?F(1,3):F(4,5),B=mode===0?F(1,2):mode===1?F(1,5):F(5,6);
    const opts=['Negativa','Entre 0 i 1','Entre 1 i 2','Més gran que 2'];
    return choice(15,'Sense calcular exactament la suma '+text(A)+' + '+text(B)+', on queda el resultat?',
      opts,mode,'Compara cada fracció amb zero, mig i la unitat.',
      mode===0?'El primer sumand és menor que −1/2, i el segon és 1/2.':mode===1?'Totes dues són positives i menors que 1/2.':'Totes dues són majors que 1/2 i menors que 1.',
      {oracle:'boundsSum',A,B});
  }
  function undo(mode){
    const T=F(r(9,17)),delta=F(r(3,7),4),ratio=mode===2?F(3,2):F(2,3);
    const signed=mode===1?neg(delta):delta,mid=mode===2?calc('×',T,ratio):calc('+',T,signed);
    const final=mode===2?calc('+',mid,delta):calc('×',mid,ratio);
    const q=mode===2?'El dipòsit augmenta la quantitat inicial fins a '+text(ratio)+' del que tenia i després s’hi afegeixen '+text(delta)+' L.':
      (mode===0?'Afegim ':'Retirem ')+text(delta)+' L del dipòsit i tot seguit queda '+text(ratio)+' del volum que hi havia en aquell moment.';
    return num(19,q+' Al final hi ha '+text(final)+' L. Quin era el volum inicial, en litres?',T,
      'Desfés el segon canvi i després el primer, en ordre invers.',
      'Abans del segon canvi quedava '+text(mid)+' L. Desfés ara el primer canvi.',
      {oracle:'undo',mode,delta:signed,ratio,final});
  }
  function grouping(mode){
    const a=r(2,5),b=r(2,6),c=r(7,10),d=r(2,4);
    const v=[(a+b)*c-d,a+b*(c-d),(a+b)*(c-d)],opts=['('+a+' + '+b+') × '+c+' − '+d,a+' + '+b+' × ('+c+' − '+d+')','('+a+' + '+b+') × ('+c+' − '+d+')','Cap de les agrupacions'];
    const i=mode===2?3:mode, goal=i===3?Math.max(...v)+1:v[i];
    return choice(20,'Quina agrupació dona '+goal+'?',opts,i,'Respecta primer els parèntesis i després el producte.',
      'Les tres primeres expressions donen '+v.join(', ')+'.',{oracle:'group',a,b,c,d,goal});
  }
  function intervals(mode){
    const a=r(3,7),b=a+2,c=r(2,6),d=c+3;
    const lo=mode===0?a+c:mode===1?a-d:a*c,hi=mode===0?b+d:mode===1?b-c:b*d,op=['x + y','x − y','x × y'][mode];
    const show=(l,h)=>'['+l+'; '+h+']',opts=[show(lo,hi),show(lo+1,hi),show(lo,hi+1),show(lo-1,hi-1)];
    return choice(21,'Si x pertany a '+show(a,b)+' i y pertany a '+show(c,d)+', quin és l’interval exacte de '+op+'?',
      opts,0,'Considera cada parella d’extrems. Els extrems es poden assolir.',
      'El mínim possible és '+lo+' i el màxim és '+hi+'.',{oracle:'intervals',mode,a,b,c,d,opts});
  }
  const tasks=[
    task('OR01',1,[['sumar-enters-de-signe-diferent',()=>signed(0)],['restar-un-enter-negatiu',()=>signed(1)],['saldo-que-travessa-el-zero',()=>signed(2)]]),
    task('OR02',1,[['sumar-decimals-amb-signe',()=>decimalOp(0)],['restar-un-decimal-negatiu',()=>decimalOp(1)],['baixada-des-de-temperatura-negativa',()=>decimalOp(2)]]),
    task('OR03',1,[['sumar-amb-denominador-comu',()=>fractions(0)],['restar-amb-denominadors-diferents-i-signes',()=>fractions(1)],['corregir-una-suma-que-barreja-denominadors',()=>fractions(2)]]),
    task('OR04',1,[['producte-de-fraccions-positives',()=>product(0)],['producte-amb-un-factor-negatiu',()=>product(1)],['reduir-factors-creuats',()=>product(2)]]),
    task('OR05',1,[['invertir-el-divisor',()=>division(0)],['dividir-per-fraccio-negativa',()=>division(1)],['zero-entre-fraccio-no-nulla',()=>division(2)]]),
    task('OR06',2,[['sumar-decimal-i-fraccio',()=>unified(0)],['restar-fraccio-a-un-decimal',()=>unified(1)],['sumar-percentatge-i-fraccio',()=>unified(2)]]),
    task('OR07',1,[['signe-de-dos-factors-negatius',()=>sign(0)],['signe-de-factors-oposats',()=>sign(1)],['anticipar-efecte-del-factor-zero',()=>sign(2)]]),
    task('OR08',1,[['identificar-la-primera-operacio',()=>hierarchy(0)],['producte-abans-de-sumar-i-restar',()=>hierarchy(1)],['divisio-abans-de-restar',()=>hierarchy(2)]]),
    task('OR09',2,[['sumar-dins-el-parentesi',()=>parentheses(0)],['restar-dins-i-multiplicar-per-negatiu',()=>parentheses(1)],['operar-dos-parentesis-abans-del-producte',()=>parentheses(2)]]),
    task('OR10',2,[['recuperar-sumand-positiu',()=>missing(0)],['recuperar-sumand-negatiu',()=>missing(1)],['desfer-una-resta-fraccionaria',()=>missing(2)]]),
    task('OR11',2,[['reconstruir-factor-en-producte-positiu',()=>missing(0,true)],['reconstruir-factor-amb-el-signe-del-producte',()=>missing(1,true)],['recuperar-un-divisor',()=>missing(2,true)]]),
    task('OR12',2,[['comparar-producte-amb-referents-inferiors',()=>estimateProduct(0)],['comparar-amb-referents-superiors',()=>estimateProduct(1)],['deduir-dues-cotes-per-al-producte',()=>estimateProduct(2)]]),
    task('OR13',2,[['deduir-suma-negativa',()=>boundsSum(0)],['acotar-suma-positiva-per-sota-de-la-unitat',()=>boundsSum(1)],['acotar-suma-entre-un-i-dos',()=>boundsSum(2)]]),
    task('OR14',3,[['desfer-factor-i-una-addicio',()=>undo(0)],['desfer-factor-i-una-retirada',()=>undo(1)],['desfer-addicio-i-factor-en-lordre-invers',()=>undo(2)]]),
    task('OR15',3,[['trobar-agrupacio-de-la-suma',()=>grouping(0)],['trobar-agrupacio-de-la-resta',()=>grouping(1)],['detectar-objectiu-que-cap-agrupacio-assoleix',()=>grouping(2)]]),
    task('OR16',3,[['sumar-extrems-dintervals',()=>intervals(0)],['restar-intervals-encreuant-extrems',()=>intervals(1)],['acotar-producte-de-valors-positius',()=>intervals(2)]])
  ];
  for(const t of tasks)for(const c of t.cases){const make=c.make;c.make=()=>({...make(),familyId:t.id,familyAnchor:'ajuda-'+t.id.toLowerCase(),diff:t.level});}
  root.MINumericMasteryOperacionsRacionals2ESO=Object.freeze({key,tasks,create:()=>root.MIPracticeMastery.create(tasks,{key}),
    restart:()=>{root.MIPracticeMastery.clear(key);return root.MIPracticeMastery.create(tasks,{key});}});
})(window);
