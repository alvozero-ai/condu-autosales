/* Condu Auto Sales — showroom app */
(()=>{
const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
const INV=(window.ESTOQUE||[]).filter(c=>c.n>0&&c.p>0).map(c=>({...c,name:`${c.y} ${c.mk} ${c.md}`}));
const PHONE='+14073600617', PRE='https://dwssecuredforms.dealercenter.net/creditapplication/index/21623030/?themecolor=8C8C8C&formtype=s&frameId=dws_frame_0&standalone=true';
const FEAT=Object.keys(window.HERO||{}).map(id=>INV.find(c=>c.id===id)).filter(Boolean);
const phN=(c,i)=>c.ph&&c.ph[i]!=null?c.ph[i]:String(i).padStart(2,'0');
const ph0=c=>c.n?`img/g/${c.id}/${phN(c,0)}.webp`:'';

/* ---------- i18n ---------- */
const T={
en:{heroTag:'AUTO SALES · KISSIMMEE, FLORIDA',heroAbout:'Condu Auto Sales is a <u>pre-owned</u> dealership in <u>Kissimmee, Florida</u>. Real cars, real photos and <u>financing</u> for every story. <u>Hablamos español</u>, falamos português.',scroll:'Scroll to enter the lot',pick:'Choose your way',pickS:'TAP ONE OF THE HEADLIGHTS',pBuy:'BUY',pFin:'FINANCE',luK:'THE LINEUP',luH:'vehicles. One lot.',boot:'INITIALIZING SHOWROOM',vehicles:'VEHICLES',nInv:'Inventory',nAi:'Condu AI',nFin:'Financing',nVisit:'Visit',h1a:'Drive home',h1b:'something extraordinary.',heroP:'Hand-picked pre-owned cars, SUVs and trucks. Real photos, real prices, financing for every story.',ctaInv:'Explore inventory',ctaPre:'Get pre-qualified',viewCar:'View this car',st1:'vehicles in stock',st2:'starting price',st3:'brands on the lot',st4:'languages spoken: EN · ES · PT',aiH:'Your personal car concierge.',aiP:'Tell it what you need in your own words. It searches every car on the lot in real time.',online:'online',ask:'Ask',invK:'LIVE INVENTORY',invH:'Find the one.',searchPh:'Search make, model, color…',maxP:'Max',results:'vehicles',reset:'Reset filters',finK:'FINANCING',finH:'Approved for the road ahead.',finP:'Wide range of financing options. Get pre-qualified online in minutes. No impact on your credit score and no SSN required to pre-qualify.',fs1:'Pre-qualify online in minutes',fs2:'Pick your car and take a test drive',fs3:'Sign, get the keys, drive home',apply:'Full credit application',calcT:'PAYMENT ESTIMATOR',mo:'/mo',cPrice:'Vehicle price',cDown:'Down payment',cTerm:'Term',calcFine:'Estimate for illustration only. Excludes taxes, title, registration and fees. Final terms depend on credit approval.',whyK:'WHY CONDU',whyH:'Built around you.',w1h:'Real cars, real photos',w1p:'Every vehicle photographed from every angle. What you see is what you drive.',w2h:'Financing for every story',w2p:'A wide variety of financing options to help you get the car you want at the price you deserve.',w3h:'We speak your language',w3p:'English, Español, Português. Talk to us the way you feel at home.',w4h:'Delivered anywhere in the USA',w4p:'Out of state? Our sister company CONDU Auto Transport ships your car door to door.',visK:'VISIT THE LOT',visH:'Come see it in person.',d1:'Mon – Fri',d2:'Saturday',d3:'Sunday',closed:'Closed',dir:'Get directions',office:'Office',priceFine:'Prices exclude taxes, title, registration and dealer fees.',bRes:'RESERVED',bOffer:'SPECIAL OFFER',bNew:'JUST ARRIVED',upd:'Inventory updated',call:'Call now',test:'Schedule test drive',share:'Share',cmpAdd:'Compare',cmpRem:'Remove from compare',shipT:'Live out of state? We ship it to your door with CONDU Auto Transport.',similar:'SIMILAR VEHICLES',cmpSel:'selected',cmpGo:'Compare',clear:'Clear',cmpH:'Side by side',
 all:'All',SUV:'SUV',SEDAN:'Sedan',HATCHBACK:'Hatchback',PICKUP:'Truck',allMakes:'All makes',sRec:'Featured',sPa:'Price: low to high',sPd:'Price: high to low',sY:'Newest first',sM:'Lowest miles',noRes:'No vehicles match. Try widening the filters.',callP:'Call for price',est:'est.',noPh:'PHOTOS COMING SOON',
 spY:'YEAR',spM:'MILEAGE',spE:'ENGINE',spT:'TRANSMISSION',spD:'DRIVETRAIN',spX:'EXTERIOR',spI:'INTERIOR',spF:'FUEL',spV:'VIN',spS:'STOCK #',spP:'PRICE',spEP:'EST. PAYMENT',spDr:'DOORS',
 open:'Open now',closedNow:'Closed now',opens:'opens',closes:'closes',
 aiPh:['SUV under $20k','A reliable car for Uber','Lowest miles you have','Something red and sporty','Do you have trucks?','What are your hours?'],
 aiHi:"Hi! I'm Condu AI. I know every car on our lot. Tell me your budget, the type of car or what you need it for, and I'll find your matches.",
 found:n=>`I found <b>${n}</b> ${n==1?'match':'matches'} for you. Tap a car to see every photo and detail.`,
 closest:'Nothing matches exactly, but these are the closest options on the lot right now:',
 none:"I couldn't find that one. Tell me a budget or a type (SUV, sedan, truck) and I'll search again.",
 hours:'We are open <b>Mon–Fri 9:30 AM–6:30 PM</b> and <b>Saturday 10 AM–5 PM</b>. Closed on Sundays.',
 where:'We are at <b>1040 American Way, Kissimmee, FL 34741</b>.',
 fin:'We offer a wide range of financing options. You can <b>pre-qualify online in minutes</b>, with no impact on your credit score and no SSN required.',
 trade:'Thinking about a trade-in? Bring your car to the lot or call us and our team will appraise it.',
 ship:'Live out of state? Our sister company <b>CONDU Auto Transport</b> ships cars door to door anywhere in the USA.',
 testdrive:'Great choice! Send us a text or call and we will have the car ready for you.',
 contact:'Call or text us at <b>(407) 360-0617</b>, office <b>(689) 280-9592</b>, or email <b>conduautosales@gmail.com</b>.',
 aDir:'Directions',aCall:'Call',aText:'Text us',aPre:'Pre-qualify',aShip:'CONDU Auto Transport',aInv:'Show all',
 smsTxt:c=>`Hi Condu Auto Sales! I'd like to schedule a test drive for the ${c.name} (stock ${c.id}).`,smsGen:"Hi Condu Auto Sales! I'd like to schedule a test drive.",
 copied:'Link copied',max3:'You can compare up to 3 vehicles'},
es:{heroTag:'AUTO SALES · KISSIMMEE, FLORIDA',heroAbout:'Condu Auto Sales es un concesionario de <u>autos usados</u> en <u>Kissimmee, Florida</u>. Autos reales, fotos reales y <u>financiamiento</u> para cada historia. <u>We speak English</u>, falamos português.',scroll:'Desliza para entrar al lote',pick:'Elige tu camino',pickS:'TOCA UNO DE LOS FAROS',pBuy:'COMPRAR',pFin:'FINANCIAR',luK:'LA ALINEACIÓN',luH:'vehículos. Un solo lote.',boot:'INICIANDO SHOWROOM',vehicles:'VEHÍCULOS',nInv:'Inventario',nAi:'Condu AI',nFin:'Financiamiento',nVisit:'Visítanos',h1a:'Llévate a casa',h1b:'algo extraordinario.',heroP:'Autos, SUVs y camionetas usados seleccionados a mano. Fotos reales, precios reales, financiamiento para cada historia.',ctaInv:'Ver inventario',ctaPre:'Precalifícate',viewCar:'Ver este auto',st1:'vehículos en inventario',st2:'precio desde',st3:'marcas en el lote',st4:'idiomas: EN · ES · PT',aiH:'Tu asesor personal de autos.',aiP:'Dile lo que necesitas con tus propias palabras. Busca en todo el lote en tiempo real.',online:'en línea',ask:'Preguntar',invK:'INVENTARIO EN VIVO',invH:'Encuentra el tuyo.',searchPh:'Busca marca, modelo, color…',maxP:'Máx',results:'vehículos',reset:'Limpiar filtros',finK:'FINANCIAMIENTO',finH:'Aprobado para el camino.',finP:'Amplia variedad de opciones de financiamiento. Precalifícate en línea en minutos, sin afectar tu crédito y sin necesidad de SSN.',fs1:'Precalifícate en línea en minutos',fs2:'Elige tu auto y haz una prueba de manejo',fs3:'Firma, recibe las llaves y maneja a casa',apply:'Solicitud de crédito completa',calcT:'ESTIMADOR DE PAGO',mo:'/mes',cPrice:'Precio del vehículo',cDown:'Pago inicial',cTerm:'Plazo',calcFine:'Estimado solo ilustrativo. No incluye impuestos, título, registro ni cargos. Los términos finales dependen de la aprobación de crédito.',whyK:'POR QUÉ CONDU',whyH:'Pensado para ti.',w1h:'Autos reales, fotos reales',w1p:'Cada vehículo fotografiado desde todos los ángulos. Lo que ves es lo que manejas.',w2h:'Financiamiento para cada historia',w2p:'Una gran variedad de opciones de financiamiento para que tengas el auto que quieres al precio que mereces.',w3h:'Hablamos tu idioma',w3p:'English, Español, Português. Habla con nosotros como en casa.',w4h:'Entrega en todo EE. UU.',w4p:'¿Vives en otro estado? Nuestra empresa hermana CONDU Auto Transport envía tu auto puerta a puerta.',visK:'VISITA EL LOTE',visH:'Ven a verlo en persona.',d1:'Lun – Vie',d2:'Sábado',d3:'Domingo',closed:'Cerrado',dir:'Cómo llegar',office:'Oficina',priceFine:'Los precios no incluyen impuestos, título, registro ni cargos del concesionario.',bRes:'RESERVADO',bOffer:'OFERTA',bNew:'RECIÉN LLEGADO',upd:'Inventario actualizado',call:'Llamar ahora',test:'Agendar prueba de manejo',share:'Compartir',cmpAdd:'Comparar',cmpRem:'Quitar de comparar',shipT:'¿Vives en otro estado? Te lo enviamos a tu puerta con CONDU Auto Transport.',similar:'VEHÍCULOS SIMILARES',cmpSel:'seleccionados',cmpGo:'Comparar',clear:'Limpiar',cmpH:'Lado a lado',
 all:'Todos',SUV:'SUV',SEDAN:'Sedán',HATCHBACK:'Hatchback',PICKUP:'Camioneta',allMakes:'Todas las marcas',sRec:'Destacados',sPa:'Precio: menor a mayor',sPd:'Precio: mayor a menor',sY:'Más nuevos',sM:'Menos millas',noRes:'Ningún vehículo coincide. Amplía los filtros.',callP:'Llama para precio',est:'aprox.',noPh:'FOTOS PRÓXIMAMENTE',
 spY:'AÑO',spM:'MILLAJE',spE:'MOTOR',spT:'TRANSMISIÓN',spD:'TRACCIÓN',spX:'EXTERIOR',spI:'INTERIOR',spF:'COMBUSTIBLE',spV:'VIN',spS:'INVENTARIO #',spP:'PRECIO',spEP:'PAGO APROX.',spDr:'PUERTAS',
 open:'Abierto ahora',closedNow:'Cerrado ahora',opens:'abre',closes:'cierra',
 aiPh:['SUV por menos de $20 mil','Un auto confiable para Uber','El de menos millas','Algo rojo y deportivo','¿Tienen camionetas?','¿Cuál es su horario?'],
 aiHi:'¡Hola! Soy Condu AI. Conozco cada auto del lote. Dime tu presupuesto, el tipo de auto o para qué lo necesitas y encuentro tus opciones.',
 found:n=>`Encontré <b>${n}</b> ${n==1?'opción':'opciones'} para ti. Toca un auto para ver todas las fotos y detalles.`,
 closest:'No hay coincidencia exacta, pero estas son las opciones más cercanas en el lote:',
 none:'No lo encontré. Dime un presupuesto o un tipo (SUV, sedán, camioneta) y busco de nuevo.',
 hours:'Abrimos <b>lun–vie 9:30 AM–6:30 PM</b> y <b>sábado 10 AM–5 PM</b>. Domingo cerrado.',
 where:'Estamos en <b>1040 American Way, Kissimmee, FL 34741</b>.',
 fin:'Tenemos una amplia variedad de financiamiento. Puedes <b>precalificarte en línea en minutos</b>, sin afectar tu crédito y sin SSN.',
 trade:'¿Quieres dar tu auto como parte de pago? Tráelo al lote o llámanos y nuestro equipo lo evalúa.',
 ship:'¿Vives en otro estado? Nuestra empresa hermana <b>CONDU Auto Transport</b> envía autos puerta a puerta en todo EE. UU.',
 testdrive:'¡Excelente elección! Envíanos un mensaje o llámanos y tendremos el auto listo para ti.',
 contact:'Llámanos o escríbenos al <b>(407) 360-0617</b>, oficina <b>(689) 280-9592</b>, o al correo <b>conduautosales@gmail.com</b>.',
 aDir:'Cómo llegar',aCall:'Llamar',aText:'Enviar mensaje',aPre:'Precalificarme',aShip:'CONDU Auto Transport',aInv:'Ver todo',
 smsTxt:c=>`¡Hola Condu Auto Sales! Quiero agendar una prueba de manejo del ${c.name} (inventario ${c.id}).`,smsGen:'¡Hola Condu Auto Sales! Quiero agendar una prueba de manejo.',
 copied:'Enlace copiado',max3:'Puedes comparar hasta 3 vehículos'},
pt:{heroTag:'AUTO SALES · KISSIMMEE, FLÓRIDA',heroAbout:'A Condu Auto Sales é uma revenda de <u>seminovos</u> em <u>Kissimmee, Flórida</u>. Carros reais, fotos reais e <u>financiamento</u> para cada história. <u>We speak English</u>, hablamos español.',scroll:'Role para entrar no pátio',pick:'Escolha seu caminho',pickS:'TOQUE EM UM DOS FARÓIS',pBuy:'COMPRAR',pFin:'FINANCIAR',luK:'O DESFILE',luH:'veículos. Um só pátio.',boot:'INICIANDO SHOWROOM',vehicles:'VEÍCULOS',nInv:'Estoque',nAi:'Condu AI',nFin:'Financiamento',nVisit:'Visite',h1a:'Leve para casa',h1b:'algo extraordinário.',heroP:'Carros, SUVs e picapes seminovos escolhidos a dedo. Fotos reais, preços reais, financiamento para cada história.',ctaInv:'Ver estoque',ctaPre:'Pré-aprovação',viewCar:'Ver este carro',st1:'veículos em estoque',st2:'a partir de',st3:'marcas no pátio',st4:'idiomas: EN · ES · PT',aiH:'Seu consultor pessoal de carros.',aiP:'Diga o que você precisa com suas palavras. Ele procura em todo o pátio em tempo real.',online:'online',ask:'Perguntar',invK:'ESTOQUE AO VIVO',invH:'Encontre o seu.',searchPh:'Busque marca, modelo, cor…',maxP:'Até',results:'veículos',reset:'Limpar filtros',finK:'FINANCIAMENTO',finH:'Aprovado para a estrada.',finP:'Grande variedade de opções de financiamento. Faça a pré-aprovação online em minutos, sem afetar seu crédito e sem precisar de SSN.',fs1:'Pré-aprovação online em minutos',fs2:'Escolha o carro e faça o test drive',fs3:'Assine, pegue a chave e vá para casa',apply:'Ficha de crédito completa',calcT:'SIMULADOR DE PARCELA',mo:'/mês',cPrice:'Preço do veículo',cDown:'Entrada',cTerm:'Prazo',calcFine:'Estimativa apenas ilustrativa. Não inclui impostos, título, registro e taxas. Condições finais dependem da aprovação de crédito.',whyK:'POR QUE A CONDU',whyH:'Feito para você.',w1h:'Carros reais, fotos reais',w1p:'Cada veículo fotografado de todos os ângulos. O que você vê é o que você dirige.',w2h:'Financiamento para cada história',w2p:'Grande variedade de opções de financiamento para você ter o carro que quer pelo preço que merece.',w3h:'Falamos a sua língua',w3p:'English, Español, Português. Fale com a gente como se estivesse em casa.',w4h:'Entrega em todos os EUA',w4p:'Mora em outro estado? Nossa empresa irmã CONDU Auto Transport leva seu carro de porta a porta.',visK:'VISITE O PÁTIO',visH:'Venha ver pessoalmente.',d1:'Seg – Sex',d2:'Sábado',d3:'Domingo',closed:'Fechado',dir:'Como chegar',office:'Escritório',priceFine:'Os preços não incluem impostos, título, registro e taxas da loja.',bRes:'RESERVADO',bOffer:'OFERTA',bNew:'RECÉM-CHEGADO',upd:'Estoque atualizado',call:'Ligar agora',test:'Agendar test drive',share:'Compartilhar',cmpAdd:'Comparar',cmpRem:'Tirar da comparação',shipT:'Mora em outro estado? Levamos até sua porta com a CONDU Auto Transport.',similar:'VEÍCULOS PARECIDOS',cmpSel:'selecionados',cmpGo:'Comparar',clear:'Limpar',cmpH:'Lado a lado',
 all:'Todos',SUV:'SUV',SEDAN:'Sedã',HATCHBACK:'Hatch',PICKUP:'Picape',allMakes:'Todas as marcas',sRec:'Destaques',sPa:'Preço: menor para maior',sPd:'Preço: maior para menor',sY:'Mais novos',sM:'Menor quilometragem',noRes:'Nenhum veículo encontrado. Amplie os filtros.',callP:'Consulte o preço',est:'aprox.',noPh:'FOTOS EM BREVE',
 spY:'ANO',spM:'MILHAS',spE:'MOTOR',spT:'CÂMBIO',spD:'TRAÇÃO',spX:'COR EXTERNA',spI:'INTERIOR',spF:'COMBUSTÍVEL',spV:'VIN',spS:'ESTOQUE #',spP:'PREÇO',spEP:'PARCELA APROX.',spDr:'PORTAS',
 open:'Aberto agora',closedNow:'Fechado agora',opens:'abre',closes:'fecha',
 aiPh:['SUV até $20 mil','Um carro confiável para Uber','O de menor quilometragem','Algo vermelho e esportivo','Vocês têm picape?','Qual o horário?'],
 aiHi:'Oi! Eu sou a Condu AI. Conheço cada carro do pátio. Me diga seu orçamento, o tipo de carro ou para que você precisa, e eu encontro as opções.',
 found:n=>`Encontrei <b>${n}</b> ${n==1?'opção':'opções'} para você. Toque num carro para ver todas as fotos e detalhes.`,
 closest:'Não tenho exatamente isso, mas estas são as opções mais próximas no pátio agora:',
 none:'Não encontrei. Me diga um orçamento ou um tipo (SUV, sedã, picape) que eu procuro de novo.',
 hours:'Abrimos <b>seg–sex 9h30–18h30</b> e <b>sábado 10h–17h</b>. Domingo fechado.',
 where:'Estamos na <b>1040 American Way, Kissimmee, FL 34741</b>.',
 fin:'Temos muitas opções de financiamento. Você pode fazer a <b>pré-aprovação online em minutos</b>, sem afetar seu crédito e sem SSN.',
 trade:'Quer dar seu carro na troca? Traga ao pátio ou ligue para nós que a equipe avalia.',
 ship:'Mora em outro estado? Nossa empresa irmã <b>CONDU Auto Transport</b> leva carros de porta a porta em todos os EUA.',
 testdrive:'Ótima escolha! Mande uma mensagem ou ligue que deixamos o carro pronto para você.',
 contact:'Ligue ou mande mensagem para <b>(407) 360-0617</b>, escritório <b>(689) 280-9592</b>, ou e-mail <b>conduautosales@gmail.com</b>.',
 aDir:'Como chegar',aCall:'Ligar',aText:'Mandar mensagem',aPre:'Pré-aprovação',aShip:'CONDU Auto Transport',aInv:'Ver tudo',
 smsTxt:c=>`Olá Condu Auto Sales! Quero agendar um test drive do ${c.name} (estoque ${c.id}).`,smsGen:'Olá Condu Auto Sales! Quero agendar um test drive.',
 copied:'Link copiado',max3:'Você pode comparar até 3 veículos'}
};
const COL={GRAY:['Gray','Gris','Cinza'],BLACK:['Black','Negro','Preto'],WHITE:['White','Blanco','Branco'],RED:['Red','Rojo','Vermelho'],BLUE:['Blue','Azul','Azul'],SILVER:['Silver','Plata','Prata'],GREEN:['Green','Verde','Verde'],ORANGE:['Orange','Naranja','Laranja'],BROWN:['Brown','Café','Marrom'],BEIGE:['Beige','Beige','Bege']};
const FUEL={GASOLINE:['Gasoline','Gasolina','Gasolina'],HYBRID:['Hybrid','Híbrido','Híbrido'],FLEX:['Flex fuel','Flex','Flex']};
let L=localStorage.getItem('cl')||((navigator.language||'en').startsWith('pt')?'pt':(navigator.language||'').startsWith('es')?'es':'en');
const t=k=>(T[L][k]??T.en[k]);
const li=()=>({en:0,es:1,pt:2})[L];
const col=c=>c?(COL[c]||[c])[li()]||c:'—';
const money=n=>n?'$'+n.toLocaleString('en-US'):t('callP');
const miles=n=>n.toLocaleString('en-US')+' mi';
const pmt=(p,down=2000,n=60,apr=9.5)=>{const P=Math.max(p-down,0),r=apr/1200;return r?P*r/(1-Math.pow(1+r,-n)):P/n};
const cutS=c=>`img/cut/${c.id}-s.webp`, cutL=c=>`img/cut/${c.id}.webp`, gal=(c,i,th)=>`img/g/${c.id}/${phN(c,i)}${th?'-t':''}.webp`;
const fuel=c=>/HYBRID/i.test(c.eng)?FUEL.HYBRID[li()]:/FLEX/i.test(c.eng)?FUEL.FLEX[li()]:(FUEL[c.fuel]||[c.fuel])[li()]||'—';
const txL=x=>L==='en'?x:x.replace('Automatic','Automático').replace('Speed',L==='es'?'velocidades':'marchas');
const esc=s=>String(s).replace(/[&<>"]/g,m=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[m]));
const sms=txt=>`sms:${PHONE}?&body=${encodeURIComponent(txt)}`;
const toast=m=>{const e=$('#toast');e.textContent=m;e.classList.add('on');clearTimeout(e._t);e._t=setTimeout(()=>e.classList.remove('on'),2200)};

function applyLang(){
  document.documentElement.lang=L;
  $$('[data-i]').forEach(e=>{const v=t(e.dataset.i); if(typeof v==='string') e.textContent=v});
  $$('[data-i-html]').forEach(e=>{const v=t(e.dataset.iHtml);if(v)e.innerHTML=v});
  $$('[data-ph]').forEach(e=>e.placeholder=t(e.dataset.ph));
  $$('.lang button').forEach(b=>b.classList.toggle('on',b.dataset.l===L));
  buildFilters(); render(); showHeroInfo(); aiChips(); openNow(); calc();
  if(cur) openDetail(cur.id,true);
  $('#aiInput').placeholder=t('aiPh')[0]+'…';
}

/* ---------- boot ---------- */
const boot=()=>{let n=0;const tot=INV.length, imgs=FEAT.slice(0,1).flatMap(c=>{const h=heroSrc(c);return[h.bg,h.car]}).concat(['img/brand/logo-s.webp']);
  let loaded=0; const bump=()=>{loaded++; $('.boot-bar i').style.width=(loaded/imgs.length*100)+'%'};
  imgs.forEach(s=>{const im=new Image();im.onload=im.onerror=bump;im.src=s});
  const iv=setInterval(()=>{n=Math.min(100,n+3);$('#bootN').textContent=n;if(n>=100)clearInterval(iv)},30);
  const end=()=>{$('#boot').classList.add('done');document.body.classList.remove('lock');heroStart()};
  const wait=Date.now(); const chk=setInterval(()=>{if((loaded>=imgs.length&&Date.now()-wait>1300)||Date.now()-wait>4500){clearInterval(chk);end()}},100);
};

/* ---------- nav / cursor ---------- */
$('.burger').onclick=()=>document.body.classList.toggle('menu');
$$('.links a').forEach(a=>a.onclick=()=>document.body.classList.remove('menu'));
$$('.lang button').forEach(b=>b.onclick=()=>{L=b.dataset.l;localStorage.setItem('cl',L);applyLang()});
if(matchMedia('(pointer:fine)').matches){const c=$('#cursor');let x=0,y=0,cx=0,cy=0;
  addEventListener('mousemove',e=>{x=e.clientX;y=e.clientY;c.style.opacity=1});
  (function f(){cx+=(x-cx)*.2;cy+=(y-cy)*.2;c.style.transform=`translate(${cx}px,${cy}px) translate(-50%,-50%)`;requestAnimationFrame(f)})();
  document.addEventListener('mouseover',e=>c.classList.toggle('big',!!e.target.closest('a,button,.card,.mini')));}

/* ---------- HERO: cinematic stills ---------- */
let hi=0,hTimer,hBusy=false;const DUR=7000;
const mob=()=>matchMedia('(max-width:860px)').matches;
function heroSrc(c){const H=window.HERO[c.id],m=mob();return{bg:`img/hero/${c.id}-${m?'m':'d'}.jpg`,car:`img/hero/${c.id}-${m?'mc':'dc'}.webp`,box:m?H.m:H.d}}
function showHeroInfo(){const c=FEAT[hi];if(!c)return;$('#hiIdx').textContent=`${String(hi+1).padStart(2,'0')} / ${String(FEAT.length).padStart(2,'0')}`;
  $('#hiName').textContent=`${c.y} ${c.mk} ${c.md}`;$('#hiPrice').textContent=money(c.p)}
function setRail(){$$('#rail button').forEach((b,i)=>{b.classList.remove('on','done');void b.offsetWidth;if(i<hi)b.classList.add('done');if(i===hi)b.classList.add('on')})}
function place(c){const {bg,car,box}=heroSrc(c);const B=$('#hBg'),C=$('#hCar');
  return Promise.all([bg,car].map(u=>new Promise(r=>{const im=new Image();im.onload=im.onerror=r;im.src=u}))).then(()=>{
    B.src=bg;C.src=car;C.alt=c.name;C.style.left=box.l+'%';C.style.top=box.t+'%';C.style.width=box.w+'%';
    const G=$('#hGlow');G.style.left=(box.l+box.w*.08)+'%';G.style.top=(box.t+box.w*(mob()?.33:.33*1.78)*.55)+'%';$('#hero').style.setProperty('--fx',(box.l+box.w*.25)+'%');$('#hero').style.setProperty('--fy',(box.t+box.w*.3)+'%')})}
function heroGo(n,first){if(!first&&K>.01){clearTimeout(hTimer);hTimer=setTimeout(()=>heroGo(n),1200);return}if(hBusy&&!first)return;hBusy=true;const F_=$('#hFrame');
  hi=(n+FEAT.length)%FEAT.length;const c=FEAT[hi];
  if(!first)F_.classList.add('out');
  setTimeout(()=>place(c).then(()=>{F_.classList.remove('push');void F_.offsetWidth;F_.classList.remove('out');
    requestAnimationFrame(()=>F_.classList.add('push'));
    const fl=$('.h-flare');fl.classList.remove('go');void fl.offsetWidth;fl.classList.add('go');
    showHeroInfo();setRail();setTimeout(()=>hBusy=false,900)}),first?0:900);
  clearTimeout(hTimer);hTimer=setTimeout(()=>heroGo(hi+1),DUR)}
function heroStart(){$('#rail').innerHTML=FEAT.map(c=>`<button aria-label="${esc(c.name)}" style="--dur:${DUR}ms"><i></i></button>`).join('');
  $$('#rail button').forEach((b,i)=>b.onclick=()=>heroGo(i));heroGo(0,true)}
$('#hiOpen').onclick=()=>openDetail(FEAT[hi].id);
$('#hCar').style.cursor='pointer';$('#hCar').onclick=()=>openDetail(FEAT[hi].id);
(()=>{let sx=0;$('#hero').addEventListener('touchstart',e=>sx=e.touches[0].clientX,{passive:true});$('#hero').addEventListener('touchend',e=>{const d=e.changedTouches[0].clientX-sx;if(Math.abs(d)>50)heroGo(hi+(d<0?1:-1))})})();
let wasMob=mob();addEventListener('resize',()=>{if(mob()!==wasMob){wasMob=mob();place(FEAT[hi])}});
document.addEventListener('visibilitychange',()=>{if(document.hidden)clearTimeout(hTimer);else hTimer=setTimeout(()=>heroGo(hi+1),DUR)});
addEventListener('mousemove',e=>{if(scrollY>innerHeight)return;const x=e.clientX/innerWidth-.5,y=e.clientY/innerHeight-.5;
  $('.h-word').style.translate=`${x*-24}px ${y*-10}px`;$('#hCar').style.setProperty('--mx',x*10+'px');$('#hCar').style.setProperty('--my',y*4+'px')});

/* ---------- INTRO scroll: push into the car, headlights become doors ---------- */
let inRaf=0;
let K=0;
const sm=x=>{x=Math.min(1,Math.max(0,x));return x*x*(3-2*x)};
function intro(){inRaf=0;const sec=$('#intro'),r=sec.getBoundingClientRect(),tot=sec.offsetHeight-innerHeight;
  const k=Math.min(1,Math.max(0,-r.top/tot)),h=$('#hero'),p=$('#portal'),C=$('#hCar'),B=$('#hBg'),W=$('.h-word');K=k;
  // 1) the scene shrinks into a framed screen; the car stays big and sharp and breaks OUT of the frame
  const e=sm(k/.3);
  const ins=`inset(${e*17}% ${e*24}% ${e*20}% ${e*24}% round ${e*28}px)`;
  B.style.clipPath=W.style.clipPath=ins;B.style.filter=`brightness(${1-e*.15})`;
  const E=$('#hEdge');E.style.inset=`${e*17}% ${e*24}% ${e*20}% ${e*24}%`;E.style.opacity=e;
  C.style.setProperty('--sc',1+e*.5);C.style.setProperty('--sy',(e*9)+'vh');W.style.scale=1-e*.18;
  C.style.filter=`drop-shadow(0 ${30+e*50}px ${30+e*30}px rgba(0,0,0,.8))`;
  $('.h-car-info').style.opacity=$('.h-about').style.opacity=$('.rail').style.opacity=$('.scroll-hint').style.opacity=1-sm(k/.12);
  // 2) headlights switch on and the light takes the screen
  const L_=sm((k-.28)/.11),Lout=sm((k-.41)/.1),Fl=$('#hFlash'),on=sm((k-.24)/.04);
  const HL={FOR5608:[[.36,.52],[.04,.47]],LEX1873:[[.39,.53],[.02,.45]],HON4500:[[.34,.6],[.03,.55]],JEE7493:[[.57,.43],[.86,.4]],TOY5201:[[.22,.49],[.02,.46]]}[FEAT[hi].id]||[[.3,.5],[.05,.5]];
  const R=C.getBoundingClientRect(),hr=$('#hero').getBoundingClientRect();
  HL.forEach(([fx,fy],n)=>{Fl.style.setProperty('--x'+(n+1),(R.left-hr.left+fx*R.width)+'px');Fl.style.setProperty('--y'+(n+1),(R.top-hr.top+fy*R.height)+'px')});
  Fl.style.opacity=on*(1-Lout);Fl.style.setProperty('--r',(18+L_*L_*Math.max(innerWidth,innerHeight)*1.6)+'px');
  const st=$('.h-flare');st.style.top=(R.top-hr.top+HL[0][1]*R.height)+'px';st.style.opacity=on*(1-L_);
  $('#hGlow').style.opacity=sm((k-.18)/.08);
  // 3) it flies past the camera, the portal opens
  h.style.opacity=String(1-sm((k-.4)/.08));
  const q=sm((k-.42)/.18);p.style.opacity=q;p.classList.toggle('on',q>0.02);
  $('.p-car').style.transform=`scale(${.82+q*.18})`;
  $('#nav').classList.toggle('solid',k>.45||scrollY>sec.offsetHeight-innerHeight*1.2)}
addEventListener('scroll',()=>{if(!inRaf)inRaf=requestAnimationFrame(intro)},{passive:true});addEventListener('resize',intro);
$('#pBuy').onclick=e=>{e.preventDefault();$('#inventory').scrollIntoView({behavior:'smooth'})};
$('#pFin').onclick=e=>{e.preventDefault();$('#finance').scrollIntoView({behavior:'smooth'})};

/* ---------- marquee / stats ---------- */
const MAKES=[...new Set(INV.map(c=>c.mk))];
$('#mq').innerHTML=[...MAKES,...MAKES,...MAKES,...MAKES].map(m=>`<span>${esc(m.toUpperCase())}</span>`).join('');
$('#mq2').innerHTML=Array(10).fill(['KISSIMMEE','FLORIDA','PRE-OWNED','FINANCING','EN · ES · PT']).flat().map(m=>`<span>${m}</span>`).join('');
$('#stCars').dataset.to=INV.length;
$('#stFrom').dataset.to=Math.min(...INV.filter(c=>c.p).map(c=>c.p));$('#stMakes').dataset.to=MAKES.length;
const countUp=e=>{const to=+e.dataset.to,t0=performance.now();(function f(n){const k=Math.min(1,(n-t0)/1600),v=Math.round(to*(1-Math.pow(1-k,3)));e.textContent=to>999?v.toLocaleString('en-US'):v;if(k<1)requestAnimationFrame(f)})(t0)};

/* ---------- lineup (scroll cinema) ---------- */
const LU=INV.filter(c=>c.cut).sort((a,b)=>b.y-a.y||b.p-a.p);
$('#luN').textContent=INV.length;
$('#luTrack').innerHTML=LU.map(c=>`<div class="lu-car far" data-id="${c.id}"><div class="lc-car"><img loading="lazy" decoding="async" src="${cutS(c)}" alt="${esc(c.name)}"><i class="lc-sh"></i></div><div class="lc-t">${esc(c.name)}</div><div class="lc-p">${money(c.p)} · ${miles(c.mi)}</div></div>`).join('');
$$('.lu-car').forEach(e=>e.onclick=()=>openDetail(e.dataset.id));
let luRaf=0,luCur='';
function lineup(){luRaf=0;const sec=$('#lineup'),r=sec.getBoundingClientRect(),tot=sec.offsetHeight-innerHeight;
  if(r.top>innerHeight||r.bottom<0)return;const k=Math.min(1,Math.max(0,-r.top/tot));
  const tr=$('#luTrack'),max=tr.scrollWidth-innerWidth;tr.style.transform=`translateX(${-k*max}px)`;$('#luBar').style.width=k*100+'%';
  const mid=innerWidth/2;let best=null,bd=1e9;
  $$('.lu-car').forEach(e=>{const b=e.getBoundingClientRect(),off=(b.left+b.width/2-mid)/innerWidth,d=Math.abs(off);
    if(d<bd){bd=d;best=e}
    const ry=Math.max(-55,Math.min(55,off*-90)),sc=Math.max(.62,1-d*.75),z=-d*600;
    e.style.transform=`translateZ(${z}px) rotateY(${ry}deg) scale(${sc})`;e.classList.toggle('far',d>.14)});
  if(best&&best.dataset.id!==luCur){luCur=best.dataset.id;const c=INV.find(x=>x.id===luCur);const g=$('.lu-bg');g.classList.remove('sw');void g.offsetWidth;g.textContent=c.md.split(' ')[0].toUpperCase();g.classList.add('sw')}
  $('.lu-bg').style.translate=`${(k*-8)}% 0`}
addEventListener('scroll',()=>{if(!luRaf)luRaf=requestAnimationFrame(lineup)},{passive:true});addEventListener('resize',lineup);

/* ---------- reveal ---------- */
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('on');if(e.target.classList.contains('count'))countUp(e.target);io.unobserve(e.target)}}),{threshold:.15});
$$('.reveal,.count').forEach(e=>io.observe(e));

/* ---------- inventory ---------- */
const F={q:'',body:'',make:'',max:30000,sort:'rec'};
function buildFilters(){
  const bodies=['',...new Set(INV.map(c=>c.body))];
  $('#fBody').innerHTML=bodies.map(b=>`<button data-b="${b}" class="${F.body===b?'on':''}">${b?t(b):t('all')}</button>`).join('');
  $$('#fBody button').forEach(b=>b.onclick=()=>{F.body=b.dataset.b;buildFilters();render()});
  $('#fMake').innerHTML=`<option value="">${t('allMakes')}</option>`+MAKES.slice().sort().map(m=>`<option ${F.make===m?'selected':''}>${esc(m)}</option>`).join('');
  $('#fSort').innerHTML=[['rec','sRec'],['pa','sPa'],['pd','sPd'],['y','sY'],['m','sM']].map(([v,k])=>`<option value="${v}" ${F.sort===v?'selected':''}>${t(k)}</option>`).join('');
}
const maxP=Math.ceil(Math.max(...INV.map(c=>c.p))/1000)*1000;$('#fPrice').max=maxP;$('#fPrice').value=maxP;F.max=maxP;
function rangeFill(el){el.style.setProperty('--p',((el.value-el.min)/(el.max-el.min)*100)+'%')}
$('#q').oninput=e=>{F.q=e.target.value;render()};
$('#fMake').onchange=e=>{F.make=e.target.value;render()};
$('#fSort').onchange=e=>{F.sort=e.target.value;render()};
$('#fPrice').oninput=e=>{F.max=+e.target.value;$('#fPriceV').textContent=money(F.max);rangeFill(e.target);render()};
$('#fReset').onclick=()=>{Object.assign(F,{q:'',body:'',make:'',max:maxP,sort:'rec'});$('#q').value='';$('#fPrice').value=maxP;$('#fPriceV').textContent=money(maxP);rangeFill($('#fPrice'));buildFilters();render()};
const norm=s=>String(s).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'');
const hay=c=>norm([c.y,c.mk,c.md,c.tr,c.body,t(c.body),c.ext,...(COL[c.ext]||[]),c.eng,c.drv,c.id].join(' '));
function list(){let a=INV.filter(c=>(!F.body||c.body===F.body)&&(!F.make||c.mk===F.make)&&(!c.p||c.p<=F.max));
  if(F.q){const w=norm(F.q).split(/\s+/).filter(Boolean);a=a.filter(c=>{const h=hay(c);return w.every(x=>h.includes(x))})}
  const s={pa:(x,y)=>(x.p||1e9)-(y.p||1e9),pd:(x,y)=>y.p-x.p,y:(x,y)=>y.y-x.y||y.p-x.p,m:(x,y)=>x.mi-y.mi,rec:(x,y)=>((y.f|0)-(x.f|0))||((y.n>0)-(x.n>0))||(y.p-x.p)}[F.sort];
  return a.sort(s)}
const CMP=new Set(JSON.parse(localStorage.getItem('cmp')||'[]').filter(id=>INV.some(c=>c.id===id)));
const silh=`<svg viewBox="0 0 120 56"><path d="M6 40c0-6 4-8 10-9l14-3 14-11c4-3 9-4 14-4h18c6 0 10 2 14 6l9 9 12 2c5 1 8 4 8 10v4H6z"/><circle cx="30" cy="44" r="8"/><circle cx="92" cy="44" r="8"/></svg>`;
function card(c){const badge=c.r?t('bRes'):c.s==='oferta'?t('bOffer'):c.s==='novo'?t('bNew'):c.y>=2025?'NEW ARRIVAL':c.mi<10000?'LOW MILES':'';
  return `<article class="card" data-id="${c.id}" tabindex="0">
  ${badge?`<span class="badge">${badge}</span>`:''}
  <button class="cmpb ${CMP.has(c.id)?'on':''}" data-c="${c.id}" aria-label="${t('cmpAdd')}"><svg viewBox="0 0 24 24"><path d="M8 3v18M16 3v18M3 8h5M16 16h5"/></svg></button>
  <div class="ph">${c.n?`<img loading="lazy" decoding="async" src="${ph0(c)}" alt="${esc(c.name)}">`:`<div class="np">${silh}<span>${t('noPh')}</span></div>`}<div class="pr-o">${money(c.p)}</div>${c.p?`<div class="em-o">${t('est')} $${Math.round(pmt(c.p))}${t('mo')}</div>`:''}</div>
  <div class="bd"><div class="t">${esc(c.name)}</div><div class="tr">${esc(c.tr||'')}</div>
  <div class="tags"><span>${miles(c.mi)}</span><span>${esc(c.drv)}</span><span>${esc(col(c.ext))}</span></div></div></article>`}
let cio;
function render(){const a=list();$('#invN').textContent=a.length;
  $('#cars').innerHTML=a.length?a.map(card).join(''):`<div class="empty">${t('noRes')}</div>`;
  cio&&cio.disconnect();cio=new IntersectionObserver(es=>es.forEach((e,i)=>{if(e.isIntersecting){setTimeout(()=>e.target.classList.add('on'),(i%4)*70);cio.unobserve(e.target)}}),{threshold:.08});
  $$('#cars .card').forEach(el=>{cio.observe(el);
    el.onclick=e=>{if(e.target.closest('.cmpb'))return;openDetail(el.dataset.id)};
    el.onkeydown=e=>{if(e.key==='Enter')openDetail(el.dataset.id)};
    
  });
  $$('#cars .cmpb').forEach(b=>b.onclick=()=>toggleCmp(b.dataset.c));
}

/* ---------- detail ---------- */
let cur=null,gi=0;
function specs(c){return[['spY',c.y],['spM',miles(c.mi)],['spE',c.eng],['spT',txL(c.tx)],['spD',c.drv],['spF',fuel(c)],['spX',col(c.ext)],['spI',col(c.int_)],['spDr',c.dr],['spS',c.id],['spV',c.vin]]}
function mini(c){return`<a class="mini" href="#car=${c.id}" data-id="${c.id}">${c.n?`<img loading="lazy" src="${gal(c,0,0)}" alt="">`:`<div class="np-m">${silh}</div>`}<b>${esc(c.name)}</b><span>${money(c.p)}</span></a>`}
function openDetail(id,keep){const c=INV.find(x=>x.id===id);if(!c)return;cur=c;window.CEV&&window.CEV(c.id);if(!keep)gi=0;
  $('#dStock').textContent=`STOCK ${c.id} · VIN ${c.vin}`;$('#dTitle').textContent=c.name;$('#dTrim').textContent=[c.tr,t(c.body)].filter(Boolean).join(' · ');
  $('#dPrice').textContent=money(c.p);$('#dDesc').textContent=(c.ds&&(c.ds[L]||c.ds.en))||'';$('#dEst').textContent=c.p?`${t('est')} $${Math.round(pmt(c.p))}${t('mo')}*`:'';
  $('#dSpecs').innerHTML=specs(c).map(([k,v])=>`<div><small>${t(k)}</small><span>${esc(v)}</span></div>`).join('');
  $('#dTest').href=sms(t('smsTxt')(c));$('#dCmp').textContent=CMP.has(c.id)?t('cmpRem'):t('cmpAdd');
  $('#dThumbs').innerHTML=c.n?Array.from({length:c.n},(_,i)=>`<button data-g="${i}"><img loading="lazy" src="${gal(c,i,1)}" alt=""></button>`).join(''):'';
  $$('#dThumbs button').forEach(b=>b.onclick=()=>gShow(+b.dataset.g));
  const sim=INV.filter(x=>x.id!==c.id&&(x.body===c.body)).sort((a,b)=>Math.abs(a.p-c.p)-Math.abs(b.p-c.p)).slice(0,6);
  $('#dSim').innerHTML=sim.map(mini).join('');$$('#dSim .mini').forEach(m=>m.onclick=e=>{e.preventDefault();openDetail(m.dataset.id);$('.d-side').scrollTop=0});
  gShow(gi);$('#detail').classList.add('on');document.body.classList.add('lock');
  if(location.hash!=='#car='+c.id)history.pushState(null,'','#car='+c.id);
}
function gShow(i){const c=cur;const img=$('#dImg');
  if(!c.n){$('#dBg').removeAttribute('src');img.removeAttribute('src');img.style.opacity=0;$('#gN').textContent=t('noPh');$('#gPrev').style.display=$('#gNext').style.display='none';return}
  $('#gPrev').style.display=$('#gNext').style.display='';gi=(i+c.n)%c.n;img.style.opacity=.2;const s=gal(c,gi);const pre=new Image();pre.onload=()=>{img.src=s;$('#dBg').src=s;img.style.opacity=1};pre.src=s;
  img.alt=`${c.name} — ${gi+1}`;$('#gN').textContent=`${gi+1} / ${c.n}`;
  $$('#dThumbs button').forEach((b,k)=>b.classList.toggle('on',k===gi));const on=$('#dThumbs .on');on&&on.scrollIntoView({block:'nearest',inline:'center',behavior:'smooth'});
  [1,-1].forEach(d=>{const p=new Image();p.src=gal(c,(gi+d+c.n)%c.n)})}
function closeDetail(push){$('#detail').classList.remove('on');document.body.classList.remove('lock');cur=null;if(push!==false&&location.hash.startsWith('#car='))history.pushState(null,'',location.pathname+location.search)}
$('#dClose').onclick=()=>closeDetail();$('#detail').onclick=e=>{if(e.target.id==='detail')closeDetail()};
$('#gPrev').onclick=()=>gShow(gi-1);$('#gNext').onclick=()=>gShow(gi+1);
(()=>{let sx=0;$('#dMain').addEventListener('touchstart',e=>sx=e.touches[0].clientX,{passive:true});$('#dMain').addEventListener('touchend',e=>{const d=e.changedTouches[0].clientX-sx;if(Math.abs(d)>40)gShow(gi+(d<0?1:-1))})})();
addEventListener('keydown',e=>{if(e.key==='Escape'){closeDetail();$('#cmp').classList.remove('on')}if(cur&&e.key==='ArrowRight')gShow(gi+1);if(cur&&e.key==='ArrowLeft')gShow(gi-1)});
$('#dShare').onclick=async()=>{const u=location.href;try{if(navigator.share)await navigator.share({title:cur.name,url:u});else{await navigator.clipboard.writeText(u);toast(t('copied'))}}catch(e){}};
$('#dCmp').onclick=()=>{toggleCmp(cur.id);$('#dCmp').textContent=CMP.has(cur.id)?t('cmpRem'):t('cmpAdd')};
function route(){const m=location.hash.match(/^#car=(.+)$/);if(m)openDetail(decodeURIComponent(m[1]),true);else if(cur)closeDetail(false)}
addEventListener('popstate',route);

/* ---------- compare ---------- */
function toggleCmp(id){if(CMP.has(id))CMP.delete(id);else{if(CMP.size>=3){toast(t('max3'));return}CMP.add(id)}localStorage.setItem('cmp',JSON.stringify([...CMP]));
  $$(`.cmpb[data-c="${id}"]`).forEach(b=>b.classList.toggle('on',CMP.has(id)));cmpBar()}
function cmpBar(){$('#cmpN').textContent=CMP.size;$('#cmpBar').classList.toggle('on',CMP.size>0)}
$('#cmpClear').onclick=()=>{CMP.clear();localStorage.setItem('cmp','[]');$$('.cmpb').forEach(b=>b.classList.remove('on'));cmpBar()};
$('#cmpOpen').onclick=()=>{const cs=[...CMP].map(id=>INV.find(c=>c.id===id));
  const best=(f,lo)=>{const v=cs.map(f).filter(x=>x>0);return x=>v.length>1&&x===(lo?Math.min(...v):Math.max(...v))};
  const bp=best(c=>c.p,1),bm=best(c=>c.mi,1),by=best(c=>c.y);
  const row=(k,fn,b)=>`<tr><th>${t(k)}</th>${cs.map(c=>`<td class="${b&&b(c)?'best':''}">${fn(c)}</td>`).join('')}</tr>`;
  $('#cmpT').innerHTML=`<div style="overflow-x:auto"><table class="ctab"><tr><th></th>${cs.map(c=>`<td>${c.n?`<img src="${ph0(c)}" alt="">`:''}<b>${esc(c.name)}</b><br><a class="link" href="#car=${c.id}">${t('viewCar')}</a></td>`).join('')}</tr>
  ${row('spP',c=>money(c.p),c=>bp(c.p))}${row('spEP',c=>c.p?'$'+Math.round(pmt(c.p))+t('mo'):'—')}${row('spY',c=>c.y,c=>by(c.y))}${row('spM',c=>miles(c.mi),c=>bm(c.mi))}
  ${row('spE',c=>esc(c.eng))}${row('spT',c=>esc(txL(c.tx)))}${row('spD',c=>esc(c.drv))}${row('spF',c=>fuel(c))}${row('spX',c=>col(c.ext))}</table></div>`;
  $$('#cmpT a').forEach(a=>a.onclick=()=>$('#cmp').classList.remove('on'));
  $('#cmp').classList.add('on')};
$('#cmpClose').onclick=()=>$('#cmp').classList.remove('on');$('#cmp').onclick=e=>{if(e.target.id==='cmp')$('#cmp').classList.remove('on')};

/* ---------- finance calc ---------- */
function calc(){const p=+$('#cPrice').value,d=Math.min(+$('#cDown').value,p),n=+$('#cTerm').value,a=+$('#cApr').value;
  $('#cPriceV').textContent=money(p);$('#cDownV').textContent=money(d)||'$0';$('#cTermV').textContent=n+(L==='en'?' mo':L==='es'?' meses':' meses');$('#cAprV').textContent=a.toFixed(1)+'%';
  const v=Math.round(pmt(p,d,n,a)),el=$('#cPay'),from=+el.dataset.v||0,t0=performance.now();el.dataset.v=v;
  (function f(now){const k=Math.min(1,(now-t0)/400);el.textContent=Math.round(from+(v-from)*k).toLocaleString('en-US');if(k<1)requestAnimationFrame(f)})(t0);
  $$('.calc input,#fPrice').forEach(rangeFill)}
$$('.calc input').forEach(i=>i.oninput=calc);

/* ---------- open now (Florida time) ---------- */
function openNow(){const f=new Intl.DateTimeFormat('en-US',{timeZone:'America/New_York',weekday:'short',hour:'numeric',minute:'numeric',hour12:false}).formatToParts(new Date());
  const g=k=>f.find(p=>p.type===k).value,d=g('weekday'),m=(+g('hour')%24)*60+ +g('minute');
  const H={Sat:[600,1020],Sun:null}[d]??(d==='Sun'?null:[570,1110]);const on=H&&m>=H[0]&&m<H[1];
  $('#openNow').innerHTML=`<i style="background:${on?'#3ef08a':'#ff6b6b'};box-shadow:0 0 10px ${on?'#3ef08a':'#ff6b6b'}"></i>${on?t('open'):t('closedNow')} · Kissimmee, FL`}
setInterval(openNow,60000);

/* ---------- CONDU AI ---------- */
const log=$('#aiLog');
function say(html,cls='a',extra=''){const m=document.createElement('div');m.className='msg '+cls;log.appendChild(m);
  if(cls==='u'){m.textContent=html;log.scrollTop=log.scrollHeight;return Promise.resolve()}
  return new Promise(res=>{const tmp=document.createElement('div');tmp.innerHTML=html;const plain=tmp.textContent;let i=0;
    const iv=setInterval(()=>{i+=3;m.innerHTML=esc(plain.slice(0,i))+'<span class="caret"></span>';log.scrollTop=log.scrollHeight;
      if(i>=plain.length){clearInterval(iv);m.innerHTML=html+extra;log.scrollTop=log.scrollHeight;
        m.querySelectorAll('.mini').forEach(a=>a.onclick=e=>{e.preventDefault();openDetail(a.dataset.id)});res()}},16)})}
const W=(s,...ws)=>ws.some(w=>s.includes(w));
function parse(raw){const s=' '+norm(raw).replace(/[,]/g,'')+' ';const q={};
  // money / miles / year
  for(const m of s.matchAll(/\$?\s*(\d+(?:\.\d+)?)\s*(k|mil|thousand)?\b(\s*(miles|millas|milhas|mi|km))?/g)){
    let n=parseFloat(m[1]);const unit=m[4],mult=m[2];if(mult)n*=1000;
    if(unit){q.maxMi=n<1000?n*1000:n;continue}
    if(!mult&&n>=2005&&n<=2027){q.minY=n;continue}
    if(n<100&&!mult&&!/\$/.test(m[0]))continue;
    if(n<100)n*=1000;
    const pre=s.slice(Math.max(0,m.index-18),m.index);
    if(W(pre,'over','above','more than','mais de','acima','mas de','más de','min'))q.minP=n;else q.maxP=n;}
  if(W(s,'suv','crossover','utilitario','familia','family','3 rows','7 lug'))q.body='SUV';
  if(W(s,'sedan','seda '))q.body='SEDAN';
  if(W(s,'hatch'))q.body='HATCHBACK';
  if(W(s,'truck','pickup','pick up','picape','caminhonete','camioneta'))q.body='PICKUP';
  for(const mk of MAKES)if(s.includes(norm(mk)))q.make=mk;
  const models=[...new Set(INV.map(c=>c.md))];for(const md of models){const k=norm(md.split(' ')[0]);if(k.length>2&&new RegExp('[^a-z]'+k.replace('-','-?')+'[^a-z]').test(s))q.model=md.split(' ')[0]}
  const cmap={RED:['red','vermelh','rojo'],BLACK:['black','pret','negro'],WHITE:['white','branc','blanc'],GRAY:['gray','grey','cinza','gris'],SILVER:['silver','prata','plata'],BLUE:['blue','azul'],GREEN:['green','verde'],ORANGE:['orange','laranja','naranja'],BROWN:['brown','marrom','cafe'],BEIGE:['beige','bege']};
  for(const [k,ws] of Object.entries(cmap))if(ws.some(w=>s.includes(w)))q.color=k;
  if(W(s,'cheap','barat','econom','afford','lowest price','menor preco','menor precio','first car','primeiro carro','primer auto','student','estudante'))q.sort='pa';
  if(W(s,'low mile','lowest mile','pouca','baixa quilometragem','menor quilometragem','menos milla','poco millaje','pocas millas','menos km'))q.sort='m';
  if(W(s,'newest','newer','recent','mais novo','novinho','mas nuevo','más nuevo','latest'))q.sort='y';
  if(W(s,'luxury','luxo','lujo','premium','lexus','acura'))q.lux=1;
  if(W(s,'hybrid','hibrid'))q.hyb=1;
  if(W(s,'4x4','awd','4wd','off road','offroad','fora de estrada','todo terreno','traccion'))q.awd=1;
  if(W(s,'sport','esportiv','deportiv','fast','rapido'))q.sport=1;
  if(W(s,'uber','lyft','rideshare','aplicativo','delivery'))q.ride=1;
  if(W(s,'gas','fuel','mpg','consumo','gasta pouco','economico'))q.eco=1;
  // intents
  const it=[];
  if(W(s,'hour','open','close','horario','abre','fecha','cierra','sunday','domingo','saturday','sabado'))it.push('hours');
  if(W(s,'where','address','location','endereco','donde','direccion','onde fica','ubicacion','como chego','directions'))it.push('where');
  if(W(s,'financ','credit','credito','loan','emprestimo','prestamo','approve','aprova','ssn','down payment','entrada','enganche','parcela','monthly'))it.push('fin');
  if(W(s,'trade','troca','tomam','parte de pago','dar meu carro','mi auto actual'))it.push('trade');
  if(W(s,'ship','deliver','transport','envi','entreg','other state','outro estado','otro estado','frete'))it.push('ship');
  if(W(s,'test drive','testdrive','prueba de manejo','agendar','schedule','appointment','visit','visita'))it.push('testdrive');
  if(W(s,'phone','call','contact','telefone','telefono','whatsapp','email','ligar','llamar'))it.push('contact');
  return{q,it}}
function search(q){let a=INV.slice();const f=[];
  if(q.body)f.push(c=>c.body===q.body);if(q.make)f.push(c=>c.mk===q.make);if(q.model)f.push(c=>norm(c.md).startsWith(norm(q.model)));
  if(q.maxP)f.push(c=>c.p&&c.p<=q.maxP);if(q.minP)f.push(c=>c.p>=q.minP);if(q.maxMi)f.push(c=>c.mi<=q.maxMi);if(q.minY)f.push(c=>c.y>=q.minY);
  if(q.color)f.push(c=>c.ext===q.color);if(q.hyb)f.push(c=>/hybrid/i.test(c.eng));if(q.awd)f.push(c=>/AWD|4X4|4WD/i.test(c.drv)||c.md.includes('Wrangler'));
  if(q.lux)f.push(c=>['Lexus','Acura'].includes(c.mk)||c.p>=24000);
  if(q.ride)f.push(c=>c.y>=2016&&c.dr>=4&&c.body!=='PICKUP');
  if(q.eco)f.push(c=>/hybrid|1\.5|1\.6|1\.8|2\.0/i.test(c.eng)&&c.body!=='PICKUP');
  let r=a.filter(c=>f.every(fn=>fn(c))),exact=true;
  if(!r.length&&f.length){exact=false;const soft=[q.color&&'color',q.model&&'model',q.minY&&'minY',q.maxMi&&'maxMi'].filter(Boolean);
    const q2={...q};for(const k of soft){delete q2[k];r=search(q2).r;if(r.length)break}
    if(!r.length&&q.maxP)r=INV.filter(c=>c.p&&(!q.body||c.body===q.body)).sort((x,y)=>Math.abs(x.p-q.maxP)-Math.abs(y.p-q.maxP)).slice(0,6)}
  const srt=q.sort||(q.maxP?'pd':q.sport?'y':'rec');
  const S={pa:(x,y)=>(x.p||1e9)-(y.p||1e9),pd:(x,y)=>y.p-x.p,y:(x,y)=>y.y-x.y,m:(x,y)=>x.mi-y.mi,rec:(x,y)=>((y.f|0)-(x.f|0))||((y.n>0)-(x.n>0))||(y.y-x.y)};
  if(q.sport)r.sort((x,y)=>(/sport|xse|se|limited/i.test(y.tr)-/sport|xse|se|limited/i.test(x.tr))||S[srt](x,y));else r.sort(S[srt]);
  return{r,exact,hasFilter:f.length>0||!!q.sort}}
const act=(href,label,gold,ext)=>`<a class="btn ${gold?'gold':'ghost-b'} sm" href="${href}" ${ext?'target="_blank" rel="noopener"':''}>${label}</a>`;
async function ask(text){text=text.trim();if(!text)return;$('#aiInput').value='';await say(text,'u');
  const {q,it}=parse(text);const {r,exact,hasFilter}=search(q);
  const intentMsg={hours:[t('hours'),act('https://maps.app.goo.gl/mDhr1Sw4wPP571aw9',t('aDir'),0,1)],where:[t('where'),act('https://maps.app.goo.gl/mDhr1Sw4wPP571aw9',t('aDir'),1,1)],
    fin:[t('fin'),act(PRE,t('aPre'),1,1)],trade:[t('trade'),act('tel:'+PHONE,t('aCall'),1)],ship:[t('ship'),act('https://conduautotransport.com',t('aShip'),1,1)],
    testdrive:[t('testdrive'),act(sms(t('smsGen')),t('aText'),1)+act('tel:'+PHONE,t('aCall'))],contact:[t('contact'),act('tel:'+PHONE,t('aCall'),1)+act(sms(t('smsGen')),t('aText'))]};
  for(const k of it){const [m,a]=intentMsg[k];await say(m,'a',`<div class="acts">${a}</div>`)}
  if(hasFilter||!it.length){
    if(r.length&&(hasFilter)){const top=r.slice(0,8);
      await say(exact?t('found')(r.length):t('closest'),'a',`<div class="mini-row">${top.map(mini).join('')}</div>`);
      if(q.maxP||q.body||q.make){F.body=q.body||'';F.make=q.make||'';F.max=Math.max(q.maxP||maxP,5000);$('#fPrice').value=Math.min(F.max,maxP);$('#fPriceV').textContent=money(+$('#fPrice').value);buildFilters();render()}}
    else if(!it.length)await say(t('none'))}
}
function aiChips(){$('#aiChips').innerHTML=t('aiPh').map(p=>`<button>${esc(p)}</button>`).join('');$$('#aiChips button').forEach(b=>b.onclick=()=>ask(b.textContent))}
$('#aiForm').onsubmit=e=>{e.preventDefault();ask($('#aiInput').value)};
const fabUpd=()=>{const a=$('#ai').getBoundingClientRect();$('#fab').classList.toggle('hide',scrollY<$('#intro').offsetHeight-innerHeight*.5||(a.top<innerHeight&&a.bottom>0))};addEventListener('scroll',fabUpd,{passive:true});fabUpd();
let aiGreeted=false;new IntersectionObserver(es=>{if(es[0].isIntersecting&&!aiGreeted){aiGreeted=true;say(t('aiHi'))}},{threshold:.4}).observe($('#term'));
$('#fab').onclick=()=>{$('#ai').scrollIntoView({behavior:'smooth'});setTimeout(()=>$('#aiInput').focus({preventScroll:true}),700)};
(()=>{let i=0;setInterval(()=>{if(document.activeElement!==$('#aiInput')){const p=t('aiPh');$('#aiInput').placeholder=p[i++%p.length]+'…'}},3000)})();

/* ---------- init ---------- */
$('#yr').textContent=new Date().getFullYear();
$('#upd').textContent=window.ESTOQUE_DATA||'';
document.body.classList.add('lock');
$('#fPriceV').textContent=money(maxP);
applyLang();cmpBar();boot();route();
})();

// Números do site (anônimo: só conta cliques, sem cookie e sem dado pessoal) -> painel da loja
(function(){const P=window.PAINEL;if(!P||!navigator.sendBeacon)return;
  const ev=(t,id)=>{try{navigator.sendBeacon(P+'/api/ev',JSON.stringify(id?{t,id}:{t}))}catch(e){}};
  ev('s');let ult='';
  window.CEV=id=>{if(id&&id!==ult){ult=id;ev('v',id)}};
  if(cur)window.CEV(cur.id);
  document.addEventListener('click',e=>{const a=e.target.closest&&e.target.closest('a');if(!a)return;const h=a.getAttribute('href')||'';
    const id=(location.hash.match(/car=([A-Za-z0-9]+)/)||[])[1];
    if(h.startsWith('tel:'))ev('c',id);else if(h.startsWith('sms:'))ev(a.id==='dTest'?'t':'w',id);else if(h.includes('dwssecuredforms'))ev('f',id)},true)})();
