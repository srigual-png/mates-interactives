(()=>{
  'use strict';
  const int=(a,b)=>a+Math.floor(Math.random()*(b-a+1));
  const pick=a=>a[int(0,a.length-1)];
  const fmt=n=>String(n).replace('.',',');
  const pad=n=>String(n).padStart(2,'0');
  const time=n=>pad(Math.floor(n/60)%24)+':'+pad(n%60);
  const dur=n=>Math.floor(n/60)+' min '+n%60+' s';
  const fixed=(n,p=2)=>n.toFixed(p).replace('.',',');
  function item(question,result,distractors,why,unit=''){
    const display=x=>fmt(x)+(unit?' '+unit:'');
    const correct=display(result),choices=[...new Set([result,...distractors].map(display))].slice(0,4);
    if(choices.length<3)throw new Error('Opcions insuficients: '+question);
    for(let i=choices.length-1;i>0;i--){const j=int(0,i);[choices[i],choices[j]]=[choices[j],choices[i]];}
    return {question,correct,choices,solution:[why]};
  }
  const rel=(a,b,x,y,unit)=>item(`Completa la comparació: ${a} □ ${b}`,x<y?'<':x>y?'>':'=',['<','=','>'],`En ${unit}, els valors són ${fmt(x)} i ${fmt(y)}. Ara pots comparar els dos nombres.`);
  const config={
    metric:['Sistema mètric decimal',[
      ['Reconèixer la magnitud','magnituds',()=>{
        const [u,m]=pick([['cm','Longitud'],['km','Longitud'],['mg','Massa'],['kg','Massa'],['ml','Capacitat'],['l','Capacitat']]);
        return item(`Quina magnitud es mesura en ${u}?`,m,['Longitud','Massa','Capacitat'],`El símbol ${u} és d’una unitat de ${m.toLowerCase()}.`);
      }],
      ['Convertir una longitud','longitud',()=>{
        const a=int(2,27);return item(`Quants centímetres són ${a} m?`,a*100,[a*10,a*1000,a],`Cada metre equival a 100 cm: ${a} × 100 = ${a*100} cm.`,'cm');
      }],
      ['Convertir una massa','massa',()=>{
        const a=int(2,25);return item(`Quants grams són ${a} kg?`,a*1000,[a*100,a*10,a],`Cada quilogram equival a 1000 g: ${a} × 1000 = ${a*1000} g.`,'g');
      }],
      ['Convertir una capacitat','capacitat',()=>{
        const a=int(2,12);return item(`Quants mil·lilitres són ${a} l?`,a*1000,[a*100,a*10,a],`Cada litre equival a 1000 ml: ${a} × 1000 = ${a*1000} ml.`,'ml');
      }],
      ['Entendre què fa canviar d’unitat','procediment',()=>{
        const [a,b,x]=pick([['metres','quilòmetres',false],['grams','quilograms',false],['mil·lilitres','litres',false],['metres','mil·límetres',true],['quilograms','grams',true],['litres','mil·lilitres',true]]);
        return item(`Sense canviar la mesura, expresses un valor positiu de ${a} en ${b}. Què passa amb el nombre?`,x?'Augmenta':'Disminueix',['Augmenta','Disminueix','No canvia'],x?'La nova unitat és més petita: necessites més unitats per expressar la mateixa mesura.':'La nova unitat és més gran: necessites menys unitats per expressar la mateixa mesura.');
      }],
    ]],
    conversions:['Conversions d’unitats',[
      ['Passar a una unitat més gran','mateixa-unitat',()=>{
        const a=int(15,96)*10;return item(`Expressa ${a} cm en metres.`,a/100,[a/10,a/1000,a],`Com que 100 cm fan 1 m, divideix per 100: ${a} ÷ 100 = ${fmt(a/100)} m.`,'m');
      }],
      ['Convertir unitats quadrades','arees',()=>{
        const a=int(2,14);return item(`Quants centímetres quadrats són ${a} m²?`,a*10000,[a*100,a*1000,a*100000],`1 m² és un quadrat de 100 cm × 100 cm: 10.000 cm². Multiplica ${a} per 10.000.`,'cm²');
      }],
      ['Reunir dues unitats en una de sola','mixtes',()=>{
        const a=int(2,9),b=int(2,9)*100;
        return item(`Expressa ${a} km i ${b} m en metres.`,a*1000+b,[a*100+b,a*1000-b,a*1000+b*10],`Passa els quilòmetres a metres i afegeix el tram restant: ${a*1000} + ${b} = ${a*1000+b} m.`,'m');
      }],
      ['Comparar mesures amb unitats diferents','comparar',()=>{
        const a=int(2,14),b=a*100+pick([-40,0,20]);
        return rel(`${a} m`,`${b} cm`,a*100,b,'cm');
      }],
      ['Aplicar una conversió en un repartiment','context',()=>{
        const a=int(3,8),b=pick([20,25,50]),r=a*100/b;
        return item(`Talles una cinta de ${a} m en trossos de ${b} cm. Quants trossos sencers obtens?`,r,[r-1,r+1,a*b],`La cinta fa ${a*100} cm. Divideix per la llargada de cada tros: ${a*100} ÷ ${b} = ${r}.`);
      }],
    ]],
    temps:['Mesura del temps',[
      ['Convertir hores i minuts','convertir',()=>{
        const a=int(1,8),b=int(1,5)*10,r=60*a+b;
        return item(`Quants minuts són ${a} h i ${b} min?`,r,[a*100+b,60*a,b],`${a} h són ${60*a} min. Suma-hi ${b} min: ${r} min.`,'min');
      }],
      ['Separar minuts i segons','equivalencies',()=>{
        const a=int(2,9),b=int(11,54),n=60*a+b;
        return item(`Expressa ${n} s en minuts i segons.`,dur(n),[dur(n-1),dur(n+60),dur(n+1)],`En ${n} segons hi ha ${a} minuts sencers (${60*a} s) i ${b} segons més.`);
      }],
      ['Trobar l’hora d’acabament','hora-final',()=>{
        const a=int(8,19),b=int(35,55),d=int(26,49),n=60*a+b,r=n+d;
        return item(`Una activitat comença a les ${time(n)} i dura ${d} min. A quina hora acaba?`,time(r),[time(r+10),time(r-10),time(n)],`Suma ${d} minuts. Quan n’acumules 60, passa una hora. Arribes a les ${time(r)}.`);
      }],
      ['Calcular una durada que passa per mitjanit','durada',()=>{
        const a=int(20,54),b=int(12,46),r=60-a+b;
        return item(`Un trajecte comença a les 23:${pad(a)} i acaba a les 00:${pad(b)} de l’endemà. Quants minuts dura?`,r,[a+b,60-a,r+1],`De les 23:${pad(a)} a mitjanit passen ${60-a} min. Afegeix els ${b} minuts després de mitjanit: ${r} min.`,'min');
      }],
      ['Relacionar dies i hores en context','context',()=>{
        const a=int(2,6),b=int(2,14),r=24*a+b;
        return item(`Una activitat dura ${a} dies sencers i ${b} hores. Quantes hores dura en total?`,r,[a*60+b,24*a,r+2],`Cada dia té 24 hores. Per tant, ${a} × 24 + ${b} = ${r} h.`,'h');
      }],
    ]],
    perimetres:['Perímetres',[
      ['Calcular el perímetre d’un rectangle','poligons',()=>{
        const a=int(3,9),b=int(10,18),r=2*(a+b);
        return item(`Quin perímetre té un rectangle de ${a} cm d’amplada i ${b} cm de llargada?`,r,[a+b,a*b,r+2],`Suma dues amplades i dues llargades: 2 × (${a} + ${b}) = ${r} cm.`,'cm');
      }],
      ['Calcular el perímetre d’un triangle','poligons',()=>{
        const a=int(6,12),b=a+1,c=a+3,r=a+b+c;
        return item(`Un triangle té costats de ${a} cm, ${b} cm i ${c} cm. Quant mesura el seu contorn?`,r,[a+b,3*a,a*b],`El perímetre és tot el contorn: ${a} + ${b} + ${c} = ${r} cm.`,'cm');
      }],
      ['Calcular la longitud d’una circumferència','circumferencia',()=>{
        const d=int(4,16),r=314*d/100;
        return item(`Calcula la longitud d’una circumferència de diàmetre ${d} cm. Fes servir π = 3,14.`,fixed(r),[fixed(r*2),fixed(r/2),fixed(r+d)],`Multiplica el diàmetre per π: ${d} × 3,14 = ${fixed(r)} cm.`,'cm');
      }],
      ['Comptar només el contorn exterior','compostes',()=>{
        const a=int(3,13),r=6*a;
        return item(`Uneixes dos quadrats de costat ${a} cm per un costat sencer. Quin és el perímetre exterior de la figura resultant?`,r,[8*a,4*a,7*a],`El costat compartit queda a dins. En el contorn exterior hi ha sis trams de ${a} cm: ${r} cm.`,'cm');
      }],
      ['Interpretar una tanca amb una obertura','context',()=>{
        const a=int(9,15),b=int(17,26),p=int(1,4),r=2*(a+b)-p;
        return item(`Un pati de ${a} m per ${b} m s’ha de tancar. Quants metres de tanca calen si deixem una entrada de ${p} m sense tanca?`,r,[2*(a+b),2*(a+b)+p,a+b-p],`El perímetre complet és ${2*(a+b)} m. Resta l’entrada: ${2*(a+b)} − ${p} = ${r} m.`,'m');
      }],
    ]],
    arees:['Àrees',[
      ['Calcular l’àrea d’un rectangle','rectangle',()=>{
        const a=int(4,11),b=int(12,21),r=a*b;
        return item(`Quina àrea té un rectangle de ${a} cm de base i ${b} cm d’alçada?`,r,[2*(a+b),r-a,r+b],`Multiplica la base per l’alçada: ${a} × ${b} = ${r} cm².`,'cm²');
      }],
      ['Calcular l’àrea d’un triangle','triangle',()=>{
        const a=2*int(3,11),b=int(4,14),r=a*b/2;
        return item(`Quina àrea té un triangle de ${a} cm de base i ${b} cm d’alçada perpendicular a la base?`,r,[a*b,a+b+1,r+b],`Un triangle ocupa la meitat del rectangle amb la mateixa base i alçada: (${a} × ${b}) ÷ 2 = ${r} cm².`,'cm²');
      }],
      ['Calcular l’àrea d’un rombe','rombe-trapezi',()=>{
        const a=int(8,14),b=2*int(2,3),r=a*b/2;
        return item(`Quina àrea té un rombe amb diagonals de ${a} cm i ${b} cm?`,r,[a*b,a+b,r+1],`Multiplica les diagonals i divideix per 2: (${a} × ${b}) ÷ 2 = ${r} cm².`,'cm²');
      }],
      ['Calcular l’àrea d’un trapezi','rombe-trapezi',()=>{
        const a=int(11,17),b=int(4,8),h=2*int(2,5),r=(a+b)*h/2;
        return item(`Un trapezi té bases de ${a} cm i ${b} cm i alçada de ${h} cm. Quina n’és l’àrea?`,r,[(a+b)*h,a*h,b*h],`Calcula la mitjana de les bases i multiplica-la per l’alçada: (${a} + ${b}) × ${h} ÷ 2 = ${r} cm².`,'cm²');
      }],
      ['Restar una part d’una superfície','compostes',()=>{
        const a=int(9,16),b=int(10,19),c=int(2,4),d=int(3,6),r=a*b-c*d;
        return item(`Una paret rectangular fa ${a} m per ${b} m i té una obertura de ${c} m per ${d} m. Quina superfície de paret queda?`,r,[a*b,a*b+c*d,c*d],`Resta l’àrea de l’obertura de l’àrea total: ${a} × ${b} − ${c} × ${d} = ${r} m².`,'m²');
      }],
    ]],
  };

  const estimates={
    length:[
      ['l’alçada d’una porta interior normal','2 m',['20 cm','20 m','2 km'],'Una porta ha de deixar passar una persona dreta. Una alçada d’uns 2 m és raonable.'],
      ['la llargada d’un llapis nou','18 cm',['18 mm','1,8 m','18 m'],'Un llapis fa menys d’un pam, aproximadament entre 15 i 20 cm.'],
      ['l’amplada d’una aula ordinària','7 m',['70 cm','70 m','700 m'],'Hi han de cabre diverses taules i cadires de costat. Uns quants metres és una escala raonable.'],
    ],
    volume:[
      ['la capacitat d’un got d’aigua de taula','250 ml',['25 ml','2,5 l','25 l'],'Un got normal conté prop d’un quart de litre: 250 ml.'],
      ['la capacitat d’una cullera de cafè','5 ml',['50 ml','500 ml','5 l'],'Una cullereta té només uns quants mil·lilitres; 5 ml és una referència útil.'],
      ['la capacitat d’una ampolla gran d’aigua per a la taula','1,5 l',['15 ml','150 ml','15 l'],'Una ampolla gran d’ús domèstic pot contenir aproximadament un litre i mig.'],
    ],
    mass:[
      ['la massa d’una taronja mitjana','200 g',['2 g','2 kg','20 kg'],'Una taronja pesa uns centenars de grams, no uns quants quilos.'],
      ['la massa d’un cotxe familiar','1,5 t',['1,5 kg','15 kg','150 t'],'Un cotxe pesa de l’ordre d’una tona, és a dir, uns mil quilograms.'],
      ['la massa d’una síndria sencera','4 kg',['4 g','40 g','400 kg'],'Una síndria sencera pesa de l’ordre d’uns quants quilograms.'],
    ],
    area:[
      ['la superfície d’una postal típica','150 cm²',['15 cm²','1500 cm²','150 m²'],'Una postal d’uns 15 cm × 10 cm ocupa prop de 150 cm².'],
      ['la superfície d’una porta interior','1,6 m²',['16 cm²','16 m²','160 m²'],'Si fa uns 2 m d’alçada i 0,8 m d’amplada, l’àrea és aproximadament 1,6 m².'],
      ['la superfície del terra d’una aula','48 m²',['48 cm²','0,48 m²','4800 m²'],'Una aula de referència de 8 m per 6 m ocupa aproximadament 48 m².'],
    ],
    instrument:[
      ['mesurar uns centímetres de llargada en un llapis','Regle',['Balança','Cronòmetre','Termòmetre'],'El regle mesura longituds curtes.'],
      ['mesurar la massa d’una motxilla','Balança',['Regle','Cronòmetre','Termòmetre'],'Una balança serveix per mesurar la massa.'],
      ['mesurar quant dura una cursa curta','Cronòmetre',['Regle','Balança','Termòmetre'],'Un cronòmetre serveix per mesurar intervals de temps.'],
      ['mesurar un angle dibuixat en un paper','Transportador',['Cronòmetre','Balança','Termòmetre'],'El transportador permet llegir l’amplitud d’un angle en graus.'],
    ],
  };
  function estimate(kind){
    const [target,answer,wrong,why]=pick(estimates[kind]);
    return item(`Quina estimació és més raonable per a ${target}?`,answer,wrong,why);
  }
  Object.assign(config,{
    mesurament:['Mesurament i precisió',[
      ['Escollir l’instrument adequat','instrument',()=>{
        const [target,answer,wrong,why]=pick(estimates.instrument);
        return item(`Quin instrument faries servir per ${target}?`,answer,wrong,why);
      }],
      ['Interpretar una escala','escales',()=>{
        const a=int(2,7),s=pick([50,100,200]),r=a*s/100;
        return item(`En un plànol a escala 1:${s}, un passadís fa ${a} cm. Quant mesura en realitat, en metres?`,r,[r/10,r*10,r+1],`Cada centímetre al plànol representa ${s} cm reals. ${a} × ${s} = ${a*s} cm, és a dir, ${fmt(r)} m.`,'m');
      }],
      ['Calcular l’error absolut','error-absolut',()=>{
        const a=int(20,80),d=pick([-4,-3,-2,-1,1,2,3,4]),b=a+d,r=Math.abs(d);
        return item(`El valor de referència és ${a} cm i la mesura obtinguda és ${b} cm. Quin error absolut hi ha?`,r,[0,r+1,a+b],`L’error absolut és el valor absolut de la diferència: |${b} − ${a}| = ${r} cm.`,'cm');
      }],
      ['Calcular l’error relatiu en percentatge','error-relatiu',()=>{
        const a=20*int(2,9),p=pick([5,10,15,20]),e=a*p/100;
        return item(`Una longitud de referència és de ${a} cm. Si l’error absolut és de ${e} cm, quin és l’error relatiu en percentatge?`,p,[p/100,p+5,100-p],`Divideix l’error absolut pel valor de referència i multiplica per 100: ${e} ÷ ${a} × 100 = ${p} %.`,'%');
      }],
      ['Calcular un angle desconegut','angles',()=>{
        const a=int(32,59),b=int(61,74),r=180-a-b;
        return item(`En un triangle, dos angles mesuren ${a}° i ${b}°. Quant mesura el tercer?`,r,[a+b,360-a-b,r+1],`Els angles interiors d’un triangle sumen 180°. Resta els dos coneguts: 180° − ${a}° − ${b}° = ${r}°.`,'°');
      }],
    ]],
    estimacio:['Estimació de mesures',[
      ['Estimar una longitud','longitud',()=>estimate('length')],
      ['Estimar una capacitat','capacitat',()=>estimate('volume')],
      ['Estimar una massa','massa',()=>estimate('mass')],
      ['Estimar una àrea','area',()=>estimate('area')],
      ['Fer servir una referència coneguda','estrategia',()=>{
        const a=int(9,18),b=pick([50,60,70]),r=a*b/100;
        return item(`Cada passa teva fa uns ${b} cm. Si travesses el pati en ${a} passes, quants metres fa aproximadament el recorregut?`,r,[Number((r/10).toFixed(3)),a*b/10,Number((r+1).toFixed(2))],`Pren la passa com a referència: ${a} × ${b} ≈ ${a*b} cm, o sigui, uns ${fmt(r)} m.`,'m');
      }],
    ]],
    problemes:['Problemes de context',[
      ['Expressar les dades amb la mateixa unitat','unitats',()=>{
        const a=int(2,5),b=10*int(3,9),c=10*int(4,8),r=100*a-b-c;
        return item(`Tens una cinta de ${a} m. En talles dos trossos, de ${b} cm i ${c} cm. Quants centímetres de cinta et queden?`,r,[r+10,r-20,100*a-b],`Passa la cinta a centímetres i resta els dos talls: ${100*a} − ${b} − ${c} = ${r} cm.`,'cm');
      }],
      ['Planificar un desplaçament','llegir',()=>{
        const a=int(8,15),b=60*a+int(35,52),d=int(41,54),c=int(3,11),r=b-d-c;
        return item(`Has d’arribar a les ${time(b)}. El viatge dura ${d} min i després cal caminar ${c} min. Si vols arribar just a temps, a quina hora has de sortir?`,time(r),[time(b-d),time(b-c),time(b+d+c)],`Resta de l’hora d’arribada el temps total, ${d} + ${c} = ${d+c} min. L’hora de sortida és ${time(r)}.`);
      }],
      ['Calcular quants paquets cal comprar','interpretar',()=>{
        const a=int(4,7),b=int(5,9),k=7,r=Math.ceil(a*b/k);
        return item(`Un terra rectangular fa ${a} m per ${b} m. Un paquet de rajoles cobreix ${k} m². Quants paquets sencers necessites com a mínim?`,r,[r-1,r+1,a*b],`El terra fa ${a*b} m². ${r-1} paquets cobreixen ${(r-1)*k} m², que no són prou; ${r} en cobreixen ${r*k} m².`);
      }],
      ['Combinar escala i contorn','estrategia',()=>{
        const a=int(2,6),b=int(7,11),s=pick([50,100,200]),r=2*(a+b)*s/100;
        return item(`En un plànol a escala 1:${s}, un hort rectangular fa ${a} cm per ${b} cm. Quants metres fa el perímetre real?`,r,[r/2,r*10,r+2],`El perímetre al plànol és 2 × (${a} + ${b}) = ${2*(a+b)} cm. A la realitat és ${2*(a+b)*s} cm, o ${fmt(r)} m.`,'m');
      }],
      ['Comprovar si hi ha prou aigua','comprovar',()=>{
        const a=int(3,5),n=int(10,18),b=pick([150,200,250]),r=a*1000-n*b;
        return item(`Tens ${a} l d’aigua i vols omplir ${n} gots de ${b} ml. Quin balanç tindràs?`,r<0?`Falten ${-r} ml`:r>0?`Sobren ${r} ml`:'Queda just',r===0?['Falten 100 ml','Sobren 100 ml']:[r<0?`Sobren ${-r} ml`:`Falten ${r} ml`,'Queda just'],`Tens ${1000*a} ml i en necessites ${n} × ${b} = ${n*b} ml. ${r>0?`En sobren ${r} ml.`:r<0?`En falten ${-r} ml.`:'En tens exactament els que necessites.'}`);
      }],
    ]],
  });
  const register={};
  for(const [id,[label,items]] of Object.entries(config)){
    register[id]=Object.freeze({label,skills:Object.freeze(items),generate([name,anchor,make]){return {...make(),name,anchor};}});
  }
  window.MIQuickMeasureQuestions=Object.freeze(register);
})();
