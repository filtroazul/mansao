'use strict';
/* =======================================================================
   CONFIG — edite só esta parte
   ======================================================================= */
const CONFIG = {
  nome: '',                // opcional: o nome dela. ex: 'Bia'  (deixe '' pra não usar)
  musica: 'MUSICA.mp3',    // coloque seu .mp3 NESTA pasta com este nome
  musicaVolume: 0.7,
};

/* As 12 legendas. who: 'branca' (gata branca) | 'bicolor' (gata preto-e-branco) | 'ambas' */
const CAPTIONS = [
  { who:'branca', text:'você não percebeu, mas o quarto inteiro até brilhou mais quando você chegou. a luz da janela só sabe pra onde apontar quando você passa por baixo dela, e quando reflete quase cega quem te espia pelas janelas alheias. senta aqui um pouquinho c a gente, pq esperamo o dia todo só pra te dizer uma coisa' },
  { who:'bicolor', text:' nós te amamos muito! esse peso que você levantou hoje era de mentira. o de verdade você carrega calado desde manhã, escondido atrás de um sorriso que quase engana todo mundo menos a gente, que dorme perto demais do seu peito pra não ouvir. vc acha que nao vemos voce se mal dizendo que nao esta com o corpo dos sonhos?' },
  { who:'branca', text:'tem gente que acha que força é o tamanho do braço. bobagem! voce tem isso e mais um pouco. voce tem um corpo que 30% da população do mundo não tem! hoje você fez isso na frente de todo mundo mostrando mais um dia todo seu espírito' },
  { who:'bicolor', text:'o espelho mente, sabia? ele só sabe copiar o lado de fora, e faz isso de mau humor distorcendo quem você realmente é. mas a gente te vê pelo lado que importa, porque voce além de ser feita de mármore em terras gregas você um dia vai alcançar um nível que nem a inteligência artificial vai conseguir alcançar!.' },
  { who:'branca', text:'faz tempo que você corre atrás de um corpo, como quem persegue o próprio reflexo na água e nunca alcança. ' },
  { who:'bicolor', text:'um dia você vai se olhar e perceber que chegou. QUANDO VOCE MENOS ESPERAR, não vai nem ver de onde veio. vai ser um dia normal, e de repente a distância que parecia infinita vai ser um passo gigantesco que voce vai dar. e você vai pensar: eu tava perto esse tempo todo. e a gente vai estar aqui, no mesmo lugar de sempre, sem surpresa nenhuma. porque a gente sempre soube..' },
  { who:'branca', text:'teve dia essa semana que você se achou um cepo de madeira. a gente viu ta? mas "pouca" é uma palavra que não cabe em você de jeito nenhum e você transborda de qualquer xícara onde tentam te medir. o que você chama de defeito, a gente passa a tarde inteira admirando enquanto você nem percebe :]   [ a lili principalmente ]' },
  { who:'bicolor', text:' e olha só pra gente! somos só uns bixinhos, e você nunca olhou pra gente e pensou "queria que fossem diferentes". nunca pediu pra gente mudar [ ate pq somos gatos ne oq fariamos] mas se olha no espelho e faz isso consigo todo dia. e a gente fica sem entender, pq voce é maravilinda! porque esse corpo que você trata como projeto é o mesmo que a gente escolhe toda noite pra dormir em cima e até azunhar. e gato não deita em qualquer lugar.' },
  { who:'branca', text:'e eu percebi que... a gente aprendeu vivendo com você algo mt especifico, sabia? que você sabe o nome de todas as suas metas mas não sabe o nome do que sente. planeja janeiro em outubro, organiza a semana no domingo, calcula tudo. mas quando alguém pergunta como você tá, você fala "bem" e muda de assunto. e o "bem" fica ali, flutuando ne' },
  { who:'bicolor', text:'e bem.. dizem que gato tem sete vidas. a gente não sabe contar direito, mas se tiver, já decidiu faz tempo que são todas suas. e que reiteremos que damos nossas vidas pra ver voce bem!' },
  { who:'branca', text:'seja quando a frustração voltar, seja o que for! saiba que será um eximio privilégio habitar este plano vivo durante toda a nossa trajetoria e ver voce de pouco a pouco se tornar alguém muito indescritível!' },
  { who:'bicolor', text:'voce tem tudo pra ser cada dia mais bonita do que é, de corpo de cabelo de alma de tudo! e não venha com essa de estar retrógrada' },
  { who:'ambas', text:'e mesmo que a gente não fale a sua língua, só queremos te lembrar que não somos inexpressivos. estamos sempre et admirando do cantinho, mesmo que a eva as vezes mije na sua cama só pra te dar uma raiva. mas nós amamos você, desde o nosso nascimento! você é tudo pra gente e temos muito do que admirar em você, todo dia! te amamos.' },
];

/* =======================================================================
   ENGINE
   ======================================================================= */
(function () {
const VW = 160, VH = 240;
const cv = document.getElementById('game');
const g = cv.getContext('2d');
cv.width = VW; cv.height = VH;
g.imageSmoothingEnabled = false;

const $ = id => document.getElementById(id);
const stage = $('stage');
const elTitle = $('title'), elDialog = $('dialog'),
      elWorkout = $('workout'), elCaptions = $('captions'), elDeck = $('deck'),
      elMute = $('mute'), elFinal = $('final');
const btnAct = $('btn-act'), joyBase = $('joystick'), joyKnob = $('joy-knob');
const audio = $('bgm');
audio.src = CONFIG.musica; audio.volume = CONFIG.musicaVolume; audio.loop = true;

/* palette */
const C = {
  wall:'#b98fb0', wallDk:'#9c7396', wallHi:'#c9a3c1', skirt:'#7d5a78',
  floor:'#c89b6e', floorDk:'#b3855a', floorLn:'#a8794f',
  rug:'#e7a8c0', rugDk:'#d488a6', rugMid:'#f2cdd9',
  woodD:'#7a5638', woodL:'#9a7048',
  cream:'#f7ead8', creamDk:'#e6d3bb',
  pink:'#ef8fae', pinkDk:'#cf6f90', pinkLt:'#ffc2d6',
  plum:'#3a2c44', plumDk:'#2a1f33',
  sky:'#222a52', skyDk:'#1a2042', star:'#fff3c4', moon:'#fdf3d0', moonDk:'#e9dcae',
  leaf:'#5a9a6a', leafDk:'#3f7a50', pot:'#c2724a',
  hairD:'#1c1326', hairM:'#2f2238', skin:'#f3cba6', skinS:'#dca87f',
  eye:'#241a2e', topC:'#ef8fae', topS:'#cf6f90', short:'#3b3450', shortS:'#2c2840',
  shoe:'#574766', blush:'#f4a6ad', white:'#ffffff',
  acai:'#3a1e4a', acaiHi:'#5b3170', acaiTop:'#caa0e0', bowl:'#f3ead7', bowlDk:'#d8c8ad',
  catW:'#f5efe7', catWS:'#dbd0c2', catK:'#26222e', catKS:'#181520', catPink:'#f0b8c0',
  mirror:'#cfeaf2', mirrorDk:'#9fc6d2', mirrorFr:'#8a6a86',
  weightBar:'#cfd2dc', weightDk:'#9a9eae', weightPl:'#2c2a36', mat:'#7fb7a6', matDk:'#5f9788',
  shadow:'rgba(20,12,24,0.22)',
};
function px(x,y,w,h,col){ g.fillStyle=col; g.fillRect(x|0,y|0,w|0,h|0); }

/* =================== ROOM =================== */
function drawShadow(cx,by,w){ g.fillStyle=C.shadow; g.beginPath();
  g.ellipse(cx, by, w/2, w/4, 0, 0, Math.PI*2); g.fill(); }

let starPhase = 0;
function drawRoom(t){
  // wall
  px(0,0,VW,72,C.wall);
  for(let x=0;x<VW;x+=2) if(((x/2)|0)%2===0) px(x,0,1,72,C.wallHi);
  px(0,66,VW,6,C.skirt);
  // floor
  px(0,72,VW,VH-72,C.floor);
  for(let y=80;y<VH;y+=14) px(0,y,VW,1,C.floorLn);
  for(let x=0;x<VW;x+=20) px(x,72,1,VH-72,C.floorDk);

  // window (back-left) — night sky
  const wx=16,wy=10,ww=46,wh=42;
  px(wx-3,wy-3,ww+6,wh+6,C.cream);
  px(wx,wy,ww,wh,C.sky); px(wx,wy,ww,2,C.skyDk);
  // moon
  px(wx+ww-15,wy+6,9,9,C.moon); px(wx+ww-15,wy+6,3,9,C.moonDk); px(wx+ww-13,wy+5,5,1,C.moon);
  // stars (twinkle)
  starPhase += 0.0; // updated outside
  const stars=[[6,8],[14,20],[24,7],[20,30],[34,16],[10,32],[30,28],[38,9]];
  stars.forEach((s,i)=>{ const on=(Math.sin(t*2+i)*0.5+0.5)>0.35;
    if(on) px(wx+s[0],wy+s[1],1,1,C.star); });
  // frame cross
  px(wx+ww/2-1,wy,2,wh,C.cream); px(wx,wy+wh/2-1,ww,2,C.cream);

  // poster/heart frame (right of window)
  px(78,8,22,26,C.cream); px(80,10,18,22,C.pink);
  drawHeartPx(89,21,6,C.white);

  // bed (top-right against wall)
  const bx=104,by=8;
  px(bx,by,50,16,C.woodD);                 // headboard
  px(bx,by+14,50,30,C.pink);               // mattress/blanket
  px(bx,by+14,50,4,C.pinkLt);              // blanket fold
  px(bx,by+30,50,4,C.pinkDk);
  px(bx+3,by+4,12,9,C.cream); px(bx+5,by+6,8,5,C.creamDk); // pillow
  px(bx+3,by+44,50,4,C.woodD);

  // plant (bottom-left corner)
  const pgx=10,pgy=200;
  px(pgx,pgy,12,12,C.pot); px(pgx,pgy,12,2,'#d98a60');
  px(pgx+1,pgy-10,3,10,C.leafDk); px(pgx+4,pgy-14,3,14,C.leaf);
  px(pgx+7,pgy-11,3,11,C.leafDk); px(pgx+9,pgy-6,3,6,C.leaf);

  // mirror (left wall, lower)
  const mx=6,my=104;
  px(mx,my,16,40,C.mirrorFr);
  px(mx+2,my+2,12,36,C.mirrorDk);
  px(mx+2,my+2,6,36,C.mirror);
  px(mx+3,my+4,2,30,C.white);

  // rug (center floor)
  g.fillStyle=C.rug; g.beginPath(); g.ellipse(80,168,40,24,0,0,6.3); g.fill();
  g.fillStyle=C.rugMid; g.beginPath(); g.ellipse(80,168,30,17,0,0,6.3); g.fill();
  g.fillStyle=C.rugDk; g.beginPath(); g.ellipse(80,168,16,9,0,0,6.3); g.fill();

  // table + açaí (center, on rug top)
  drawTable(72,128);

  // weight corner (bottom-right) — destaque
  drawWeightArea(t);
}

function drawTable(x,y){ // top-left of a small table; foot at y+18
  drawShadow(x+12,y+20,26);
  px(x,y,24,4,C.woodL);          // top
  px(x,y+4,24,2,C.woodD);
  px(x+2,y+6,3,14,C.woodD);      // legs
  px(x+19,y+6,3,14,C.woodD);
  // açaí bowl
  px(x+7,y-6,12,7,C.bowl); px(x+7,y-1,12,2,C.bowlDk);
  px(x+8,y-7,10,3,C.acaiTop); px(x+8,y-6,10,4,C.acai); px(x+9,y-6,3,2,C.acaiHi);
  px(x+10,y-9,1,2,C.white); // spoon glint
}

function drawWeightArea(t){
  const mx=104,my=196;
  // mat
  px(mx,my,46,22,C.mat); px(mx,my,46,3,'#9bd0c0'); px(mx,my+19,46,3,C.matDk);
  for(let i=0;i<46;i+=6) px(mx+i,my+10,3,1,C.matDk);
  // dumbbell
  const dy=my+9;
  px(mx+12,dy,5,8,C.weightPl); px(mx+12,dy,5,2,C.weightDk);
  px(mx+29,dy,5,8,C.weightPl); px(mx+29,dy,5,2,C.weightDk);
  px(mx+17,dy+2,12,4,C.weightBar); px(mx+17,dy+2,12,1,'#eef0f6');
  // sparkles (chamando atenção)
  const s=(Math.sin(t*3)*0.5+0.5);
  px(mx+23, my-6-Math.round(s*2),1,1,C.star);
  px(mx+34, my-3-Math.round((1-s)*2),1,1,C.white);
  px(mx+10, my-4,1,1,C.star);
}

function drawHeartPx(cx,cy,s,col){
  g.fillStyle=col;
  g.fillRect(cx-s,cy-s, s, s); g.fillRect(cx,cy-s, s, s);
  g.fillRect(cx-s-1,cy-s+1, s+1, s); g.fillRect(cx,cy-s+1, s+1, s);
  g.fillRect(cx-s-1,cy, (s+1)*2, s);
  g.fillRect(cx-s+1,cy+s, (s*2)-2, s-1);
  g.beginPath(); g.moveTo(cx-s-1,cy); g.lineTo(cx+s+1,cy); g.lineTo(cx, cy+s+s); g.closePath(); g.fill();
}

/* =================== HERO =================== */
function drawHero(fx, fy, dir, t, moving, pose){
  fx=Math.round(fx); fy=Math.round(fy);
  drawShadow(fx, fy-1, 16);
  const top = fy-23;
  const cx = fx;
  const walk = moving ? (Math.floor(t*8)%2) : 0;
  const breathe = (!moving && !pose && Math.floor(t*2)%2) ? 1 : 0;
  const yo = -breathe;

  const H=C.hairD, HM=C.hairM, SK=C.skin, SS=C.skinS, EY=C.eye, TC=C.topC, TS=C.topS,
        SH=C.short, SHS=C.shortS, SO=C.shoe, BL=C.blush;

  function legs(){
    if(pose){ px(cx-3,top+20+yo,3,4,SK); px(cx+1,top+20+yo,3,4,SK);
      px(cx-3,fy-1,3,1,SO); px(cx+1,fy-1,3,1,SO); return; }
    const a = walk? 1:0, b = walk?0:0;
    const l1 = walk? 0:0;
    px(cx-3, top+20+yo - (walk?1:0), 3, 4+(walk?1:0), SK);
    px(cx+1, top+20+yo - (walk?0:1), 3, 4+(walk?0:1), SK);
    px(cx-3, fy-1, 3,1,SO); px(cx+1, fy-1, 3,1,SO);
  }
  function shorts(){ px(cx-4,top+17+yo,8,4,SH); px(cx+2,top+17+yo,2,4,SHS); }

  if(dir==='up'){
    // long hair (back of head fully covered)
    px(cx-6,top+yo,12,20,H); px(cx-6,top+yo,12,3,HM);
    px(cx-6,top+18+yo,2,4,H); px(cx+4,top+18+yo,2,4,H);
    // body back
    legs(); shorts();
    px(cx-4,top+11+yo,8,6,TC); px(cx+2,top+11+yo,2,6,TS);
    // arms
    const sw=moving?(walk?1:-1):0;
    px(cx-6,top+11+yo+ (sw>0?1:0),2,6,SK);
    px(cx+4,top+11+yo+ (sw<0?1:0),2,6,SK);
    px(cx-2,top+5+yo,4,2,H); // hair tie hint
    return;
  }

  if(dir==='left' || dir==='right'){
    const flip = dir==='right';
    g.save();
    if(flip){ g.translate(fx*2,0); g.scale(-1,1); }
    // hair mass behind
    px(cx-2,top+yo,9,21,H); px(cx-2,top+yo,9,3,HM);
    px(cx+1,top+19+yo,3,3,H);
    // head
    px(cx-3,top+3+yo,7,8,SK); px(cx-3,top+3+yo,2,8,SS);
    px(cx-1,top+2+yo,5,3,H);  // bangs
    px(cx-3,top+6+yo,2,2,EY); // eye (front)
    px(cx-3,top+8+yo,2,1,BL);
    // body
    legs(); shorts();
    px(cx-3,top+11+yo,6,6,TC); px(cx-3,top+11+yo,2,6,TS);
    // front arm swings
    const sw=moving?(walk?2:-2):0;
    px(cx-3,top+12+yo, 2,6,SK); // back arm
    px(cx-1+ (sw>0?1:0), top+12+yo, 2, 6, SK); // front arm
    g.restore();
    return;
  }

  // ===== DOWN (default) =====
  // long hair behind
  px(cx-6,top+yo,12,21,H); px(cx-6,top+yo,12,3,HM);
  px(cx-6,top+18+yo,2,4,H); px(cx+4,top+18+yo,2,4,H); // strands over shoulders
  // face
  px(cx-4,top+2+yo,8,8,SK); px(cx+2,top+2+yo,2,8,SS);
  // bangs
  px(cx-5,top+1+yo,10,3,H); px(cx-5,top+1+yo,2,5,H); px(cx+3,top+1+yo,2,5,H);
  // eyes / blush / mouth
  if(!pose || pose!==3){
    px(cx-3,top+5+yo,2,2,EY); px(cx+1,top+5+yo,2,2,EY);
  } else { // pose3: closed happy eyes
    px(cx-3,top+6+yo,2,1,EY); px(cx+1,top+6+yo,2,1,EY);
  }
  px(cx-4,top+7+yo,1,1,BL); px(cx+3,top+7+yo,1,1,BL);
  px(cx-1,top+8+yo,2,1,C.pinkDk);
  // neck
  px(cx-1,top+10+yo,2,1,SS);
  // torso
  px(cx-4,top+11+yo,8,6,TC); px(cx+2,top+11+yo,2,6,TS);
  shorts(); legs();

  // arms / poses
  if(pose===1){ // mãos na cintura
    px(cx-7,top+12+yo,2,3,SK); px(cx-6,top+14+yo,2,3,SK);
    px(cx+5,top+12+yo,2,3,SK); px(cx+4,top+14+yo,2,3,SK);
  } else if(pose===2){ // bíceps
    px(cx+5,top+8+yo,2,5,SK); px(cx+5,top+8+yo,3,2,SK); // braço pra cima
    px(cx-7,top+12+yo,2,3,SK); px(cx-6,top+14+yo,2,3,SK); // outra na cintura
  } else if(pose===3){ // coraçãozinho
    px(cx-6,top+9+yo,2,4,SK); px(cx-5,top+8+yo,2,2,SK);
    px(cx+4,top+9+yo,2,4,SK); px(cx+3,top+8+yo,2,2,SK);
    drawHeartPx(cx,top+7+yo,2,C.pink);
  } else {
    const sw=moving?(walk?1:-1):0;
    px(cx-6,top+11+yo+(sw>0?1:0),2,6,SK);
    px(cx+4,top+11+yo+(sw<0?1:0),2,6,SK);
  }
}

/* =================== CATS =================== */
function drawCat(x,y,t,bicolor,seed){
  x=Math.round(x); y=Math.round(y);
  drawShadow(x, y, 14);
  const W=C.catW, WS=C.catWS, K=C.catK, KS=C.catKS, PK=C.catPink, EY=C.eye;
  const tail = Math.round(Math.sin(t*3+seed)*3);
  const blink = (Math.sin(t*1.5+seed)*0.5+0.5) > 0.94;
  // tail
  g.fillStyle = bicolor? K : W;
  px(x+6, y-6+tail, 2, 6, bicolor?K:W);
  px(x+7, y-9+tail, 2, 4, bicolor?K:W);
  // body (sitting)
  px(x-6,y-10,12,11,W); px(x-6,y-2,12,3,WS);
  if(bicolor){ px(x-6,y-10,7,8,K); px(x-6,y-3,7,2,KS); } // back patch
  // head
  px(x-5,y-17,10,8,W);
  if(bicolor){ px(x-5,y-17,5,8,K); }
  // ears
  px(x-5,y-19,3,3,bicolor?K:W); px(x+2,y-19,3,3,W);
  px(x-4,y-18,1,1,PK); px(x+3,y-18,1,1,PK);
  // face (always white front for charm)
  px(x-3,y-15,6,5,W);
  // eyes
  if(!blink){ px(x-3,y-14,2,2,EY); px(x+1,y-14,2,2,EY);
              px(x-3,y-14,1,1,C.white); px(x+1,y-14,1,1,C.white); }
  else { px(x-3,y-13,2,1,EY); px(x+1,y-13,2,1,EY); }
  // nose + paws
  px(x,y-11,1,1,PK);
  px(x-4,y-1,3,2,W); px(x+1,y-1,3,2,W);
}

/* =================== STATE / WORLD =================== */
let state = 'title';
let time = 0;
const hero = { x:80, y:188, dir:'down', moving:false };
const SPD = 56;
const cats = {
  branca:  { x:128, y:60 },   // na cama
  bicolor: { x:30,  y:188 },  // perto da planta
};
const INTER = [
  { id:'weight', x:127, y:206, r:24, kind:'workout', label:'🏋️  TREINAR' },
  { id:'acai',   x:84,  y:140, r:20, kind:'msg', label:'🍇  açaí',
    text:'Você toma uma colherada pq nao resiste, claro 💜' },
  { id:'catW',   x:128, y:56,  r:22, kind:'msg', label:'🤍  gata branca',
    text:'A gata branca ronrona e encosta a testinha em você msm que queira te morder' },
  { id:'catB',   x:30,  y:182, r:22, kind:'msg', label:'🐈‍⬛  gata bicolor',
    text:'A gata preto-e-branco se enrola na sua perna e fica te stalkeando' },
  { id:'mirror', x:14,  y:128, r:20, kind:'msg', label:'🪞  espelho',
    text:'O espelho tenta te julgar mas vc é uma tremenda gostosa' },
  { id:'bed',    x:128, y:40,  r:20, kind:'msg', label:'🛏️  cama',
    text:'Dava pra deitar e sumir do mundo mas hoje você escolheu se levantar e ser foda' },
];

const keys = {};
const joy = { x:0, y:0, active:false, id:null }; // vetor analógico -1..1

/* =================== INPUT =================== */
addEventListener('keydown', e=>{
  keys[e.key.toLowerCase()] = true;
  if([' ','arrowup','arrowdown','arrowleft','arrowright'].includes(e.key.toLowerCase())) e.preventDefault();
  if(e.key===' '||e.key==='Enter') primaryAction();
});
addEventListener('keyup', e=>{ keys[e.key.toLowerCase()] = false; });

/* ---- joystick analógico ---- */
let jCx=0, jCy=0, jMax=1;
function joyStart(e){
  e.preventDefault();
  const r=joyBase.getBoundingClientRect();
  jCx=r.left+r.width/2; jCy=r.top+r.height/2; jMax=r.width*0.34;
  joy.active=true; joy.id=e.pointerId;
  if(joyBase.setPointerCapture) try{ joyBase.setPointerCapture(e.pointerId); }catch(_){}
  joyMove(e);
}
function joyMove(e){
  if(!joy.active || e.pointerId!==joy.id) return;
  let dx=e.clientX-jCx, dy=e.clientY-jCy;
  const d=Math.hypot(dx,dy);
  if(d>jMax){ dx=dx/d*jMax; dy=dy/d*jMax; }
  joyKnob.style.transform=`translate(${dx}px,${dy}px)`;
  let nx=dx/jMax, ny=dy/jMax;
  if(Math.hypot(nx,ny)<0.20){ nx=0; ny=0; }   // deadzone
  joy.x=nx; joy.y=ny;
}
function joyEnd(e){
  if(joy.id!==null && e.pointerId!==joy.id) return;
  joy.active=false; joy.id=null; joy.x=0; joy.y=0;
  joyKnob.style.transform='translate(0,0)';
}
joyBase.addEventListener('pointerdown', joyStart);
joyBase.addEventListener('pointermove', joyMove);
joyBase.addEventListener('pointerup', joyEnd);
joyBase.addEventListener('pointercancel', joyEnd);

/* ---- botão de ação (só vale no roam, só aparece perto de algo) ---- */
btnAct.addEventListener('pointerdown', e=>{ e.preventDefault(); if(state==='roam') tryInteract(); });

// tap no palco (workout / legendas)
stage.addEventListener('pointerdown', e=>{
  if(e.target.closest && e.target.closest('.ui-btn')) return;
  if(state==='workout') workoutTap();
  else if(state==='ending') endingTap();
});

elTitle.addEventListener('pointerdown', startGame);
elMute.addEventListener('click', ()=>{ audio.muted=!audio.muted; elMute.textContent = audio.muted?'🔇':'🔊'; });

// liberdade de rolar a legenda: se subir, pausa o auto-scroll; se voltar ao fim, retoma
$('cap-text').addEventListener('scroll', ()=>{
  if(!end) return;
  const el=$('cap-text');
  const atBottom = el.scrollHeight - el.scrollTop - el.clientHeight < 14;
  end.follow = atBottom;
});

function primaryAction(){
  if(state==='title') return startGame();
  if(state==='dialog') return closeDialog();
  if(state==='roam') return tryInteract();
  if(state==='workout') return workoutTap();
  if(state==='ending') return endingTap();
}

/* =================== TITLE =================== */
function startGame(){
  if(state!=='title') return;
  elTitle.classList.add('hidden');
  elDeck.classList.remove('hidden');
  state='roam';
}

/* =================== ROAM / INTERACT =================== */
let nearest=null;
function updateRoam(dt){
  let dx=0, dy=0;
  if(keys['arrowup']||keys['w']) dy-=1;
  if(keys['arrowdown']||keys['s']) dy+=1;
  if(keys['arrowleft']||keys['a']) dx-=1;
  if(keys['arrowright']||keys['d']) dx+=1;
  if(dx||dy){ const m=Math.hypot(dx,dy); dx/=m; dy/=m; }   // teclado = vetor unitário
  if(joy.x||joy.y){ dx=joy.x; dy=joy.y; }                 // joystick tem prioridade (analógico)

  let mag=Math.hypot(dx,dy);
  if(mag>1){ dx/=mag; dy/=mag; mag=1; }
  hero.moving = mag>0.02;

  if(Math.abs(dx)>=Math.abs(dy)){ if(dx<-.02)hero.dir='left'; else if(dx>.02)hero.dir='right'; }
  else { if(dy<0)hero.dir='up'; else hero.dir='down'; }

  hero.x = Math.max(14, Math.min(146, hero.x + dx*SPD*dt));
  hero.y = Math.max(96, Math.min(214, hero.y + dy*SPD*dt));

  // mais próximo interagível
  nearest=null; let best=1e9;
  for(const it of INTER){
    const d=Math.hypot(hero.x-it.x, hero.y-it.y);
    if(d<it.r && d<best){ best=d; nearest=it; }
  }
  updateActionButton();
}
function updateActionButton(){
  if(nearest){
    if(btnAct._lbl!==nearest.id){ btnAct.innerHTML=nearest.label; btnAct._lbl=nearest.id;
      btnAct.classList.remove('act-hidden'); }
  } else if(btnAct._lbl!==null){
    btnAct.classList.add('act-hidden'); btnAct._lbl=null;
  }
}
function tryInteract(){
  if(!nearest) return;
  if(nearest.kind==='workout') startWorkout();
  else openDialog(nearest.text);
}
function openDialog(txt){ state='dialog'; elDialog.querySelector('p').textContent=txt;
  elDialog.classList.remove('hidden'); elDeck.classList.add('hidden');
  btnAct.classList.add('act-hidden'); btnAct._lbl=null; }
function closeDialog(){ state='roam'; elDialog.classList.add('hidden'); elDeck.classList.remove('hidden'); }
elDialog.querySelector('button').addEventListener('click', closeDialog);

/* =================== WORKOUT =================== */
let wk = null;
const WK_TITLES = [
  { t:'Aquecimento', sub:'Siga o ritmo — toque quando a luz acender.' },
  { t:'Levantamento', sub:'Toque pra parar a barra na zona verde.' },
  { t:'Reta final', sub:'Toque rápido pra encher o coração de energia!' },
];
function startWorkout(){
  state='workout';
  elDeck.classList.add('hidden'); btnAct.classList.add('act-hidden'); btnAct._lbl=null;
  elWorkout.classList.remove('hidden');
  wk = { stage:0, hits:0, reps:0, energy:0, beatOn:false, beatT:0, barPos:0, barDir:1,
         finished:false, lift:0 };
  setWorkoutUI();
}
function setWorkoutUI(){
  const info=WK_TITLES[wk.stage];
  $('wk-title').textContent = `${info.t}  (${wk.stage+1}/3)`;
  $('wk-sub').textContent = info.sub;
  $('wk-btn').textContent = wk.stage===2 ? 'TOQUE RÁPIDO!' : 'TOCAR';
  $('wk-btn').classList.remove('hidden');
  $('wk-continue').classList.add('hidden');
  const mash = wk.stage===2;
  $('wk-bar').classList.toggle('hidden', !mash);
  $('wk-bar').classList.remove('full');
  $('wk-bar-fill').style.width = '0%';
}
$('wk-btn').addEventListener('pointerdown', e=>{ e.preventDefault(); workoutTap(); });
$('wk-continue').addEventListener('click', beginEnding);

function updateWorkout(dt){
  if(!wk||wk.finished) return;
  wk.lift = Math.max(0, wk.lift-dt*4);
  if(wk.stage===0){
    wk.beatT += dt;
    if(wk.beatT>0.9){ wk.beatT=0; wk.beatOn=true; setTimeout(()=>{ if(wk)wk.beatOn=false; },360); }
    const stars='★'.repeat(wk.hits)+'☆'.repeat(Math.max(0,3-wk.hits));
    $('wk-meter').textContent = wk.beatOn ? stars+'\n● AGORA!' : stars+'\n○ ...';
  } else if(wk.stage===1){
    wk.barPos += wk.barDir*dt*1.3;
    if(wk.barPos>1){wk.barPos=1;wk.barDir=-1;} if(wk.barPos<0){wk.barPos=0;wk.barDir=1;}
    const N=13, mk=Math.round(wk.barPos*(N-1));
    let bar=''; for(let i=0;i<N;i++){ const green=i>=4&&i<=8;
      bar += i===mk?'┃':(green?'▓':'░'); }
    $('wk-meter').textContent = bar+'\nreps '+wk.reps+'/3';
  } else {
    wk.energy = Math.max(0, wk.energy - dt*13);
    const N=12, f=Math.round(wk.energy/100*N);
    $('wk-meter').textContent = '♥'.repeat(f)+'·'.repeat(N-f)+'\n'+Math.round(wk.energy)+'%';
    $('wk-bar-fill').style.width = wk.energy.toFixed(1)+'%';
    $('wk-bar').classList.toggle('full', wk.energy>=96);
    if(wk.energy>=100) finishStage();
  }
}
function workoutTap(){
  if(!wk||wk.finished) return;
  wk.lift = 1;
  if(wk.stage===0){
    if(wk.beatOn){ wk.hits++; flash('perfeito! ✨'); wk.beatOn=false; }
    else flash('quase… 🎵');
    if(wk.hits>=3) finishStage();
  } else if(wk.stage===1){
    if(wk.barPos>0.28 && wk.barPos<0.72){ wk.reps++; flash('isso! 💪'); wk.barPos=0; wk.barDir=1; }
    else flash('mais uma 🙂');
    if(wk.reps>=3) finishStage();
  } else {
    wk.energy = Math.min(100, wk.energy+13);
    $('wk-bar-fill').style.width = wk.energy.toFixed(1)+'%';
    $('wk-bar').classList.toggle('full', wk.energy>=96);
    if(wk.energy>=100) finishStage();
  }
}
let flashMsg='', flashT=0;
function flash(m){ flashMsg=m; flashT=0.7; }
function finishStage(){
  if(wk.stage<2){ wk.stage++; wk.hits=0; wk.reps=0; wk.energy=0; wk.barPos=0; setWorkoutUI(); flash('mandou bem! 💗'); }
  else { wk.finished=true; $('wk-title').textContent='Você conseguiu. 💗';
    $('wk-sub').textContent='Olha só do que você é capaz. Tem alguém querendo te dizer uma coisa.';
    $('wk-meter').textContent=''; $('wk-btn').classList.add('hidden');
    $('wk-continue').classList.remove('hidden'); }
}
function drawWorkoutScene(){
  drawRoom(time);
  // hero malhando no cantinho
  const lift = wk? wk.lift:0;
  drawHero(127, 200, 'down', time, false, 2);
  if(wk && wk.stage===0 && wk.beatOn){ drawHeartPx(127, 168, 3, C.star); }
  // barra no estágio 1 desenhada na HUD (texto), aqui só brilho
  if(wk && wk.stage===2){ for(let i=0;i<3;i++) px(120+i*4, 170-Math.round(Math.random()*3),1,1,C.star); }
}

/* =================== ENDING =================== */
let end = null;
function beginEnding(){
  state='ending';
  elWorkout.classList.add('hidden');
  elCaptions.classList.add('hidden');   // só aparece depois que as gatas chegam
  elMute.classList.remove('hidden');
  audio.currentTime=0; audio.play().catch(()=>{});
  end = { phase:'intro', introT:0, idx:-1, slide:0, hearts:[], pose:1, typed:'', full:'', ti:0, typing:false, follow:true };
  spawnHeart(); spawnHeart(); spawnHeart();
}
function spawnHeart(){ end.hearts.push({ x:20+Math.random()*120, y:240+Math.random()*40,
  v:8+Math.random()*10, s:Math.random()<0.5?2:3, w:0.6+Math.random()*0.6, ph:Math.random()*6 }); }

function advanceCaption(){
  if(!end || end.phase!=='talk') return;
  if(end.typing){ end.typed=end.full; end.typing=false; end.follow=true; updateCaptionDOM(true); return; } // completa a legenda
  end.idx++;
  if(end.idx>=CAPTIONS.length){ return showFinal(); }
  const c=CAPTIONS[end.idx];
  end.pose = [1,2,3][end.idx%3];
  end.full = (CONFIG.nome && end.idx===CAPTIONS.length-1)
      ? c.text.replace('Você é amada.', `Você é amada, ${CONFIG.nome}.`) : c.text;
  end.typed=''; end.ti=0; end.typing=true; end.follow=true;
  const elT=$('cap-text'); if(elT) elT.scrollTop=0;
  const tag=$('cap-who'); 
  tag.className='cap-who '+c.who;
  tag.textContent = c.who==='branca'?'gata branca 🤍' : c.who==='bicolor'?'gata bicolor 🐈‍⬛' : 'as duas 💞';
  updateCaptionDOM(false);
  $('cap-next').textContent = end.idx>=CAPTIONS.length-1 ? '💗' : 'toque para continuar ▸';
}
function endingTap(){
  if(!end) return;
  if(end.phase==='intro'){ // pula a abertura
    end.phase='talk'; end.slide=1; elCaptions.classList.remove('hidden'); advanceCaption(); return;
  }
  advanceCaption();
}
function updateCaptionDOM(done){
  const el=$('cap-text');
  el.textContent = end.typed + (done||!end.typing?'':'▍');
  // acompanha a digitação descendo, mas só se o usuário não tiver rolado pra cima
  if(end.follow){
    if(el.scrollTo) el.scrollTo({top:el.scrollHeight});
    else el.scrollTop = el.scrollHeight;
  }
}
function updateEnding(dt){
  if(!end) return;
  if(end.phase==='intro'){
    end.slide = Math.min(1, end.slide + dt*1.1);   // gatas entrando
    end.introT += dt;
    if(end.introT>=2.1 && end.slide>=1){            // chegaram e assentaram → começa a falar
      end.phase='talk'; elCaptions.classList.remove('hidden'); advanceCaption();
    }
  } else {
    end.slide = Math.min(1, end.slide + dt*1.6);
    if(end.typing){ end.ti += dt*10;   // digitação bem lenta, pra ler com calma
      const n=Math.floor(end.ti);
      if(n>=end.full.length){ end.typed=end.full; end.typing=false; updateCaptionDOM(true); }
      else { end.typed=end.full.slice(0,n); updateCaptionDOM(false); }
    }
  }
  // corações (sempre)
  if(Math.random()<dt*1.2) spawnHeart();
  for(const h of end.hearts){ h.y-=h.v*dt; h.x+=Math.sin(time*h.w+h.ph)*8*dt; }
  end.hearts = end.hearts.filter(h=>h.y>-12);
}
function drawEndingScene(){
  // backdrop warm
  const grd=g.createLinearGradient(0,0,0,VH);
  grd.addColorStop(0,'#3a2647'); grd.addColorStop(0.5,'#5b3a59'); grd.addColorStop(1,'#7a4f63');
  g.fillStyle=grd; g.fillRect(0,0,VW,VH);
  // stars
  for(let i=0;i<22;i++){ const sx=(i*53%VW), sy=(i*29%70);
    if((Math.sin(time*2+i)*0.5+0.5)>0.5) px(sx,sy,1,1,C.star); }
  // moon glow
  px(VW-26,14,12,12,C.moon); px(VW-26,14,3,12,C.moonDk);

  const HY=86; // linha do chão da cena (acima do card de legenda mais alto)
  // brilho do chão sob o trio
  g.fillStyle='rgba(255,200,220,0.14)'; g.beginPath(); g.ellipse(80,HY+9,66,16,0,0,6.3); g.fill();
  g.fillStyle='rgba(255,228,185,0.10)'; g.beginPath(); g.ellipse(80,HY+9,40,10,0,0,6.3); g.fill();
  // corações subindo
  for(const h of end.hearts) drawHeartPx(Math.round(h.x),Math.round(h.y),h.s,'rgba(255,180,205,0.94)');

  // gatas entram pelos lados e cercam ela
  const s=easeOut(end.slide);
  const bx = 52  - (1-s)*78;   // branca (esquerda)
  const kx = 108 + (1-s)*78;   // bicolor (direita)
  drawCat(bx, HY+4, time, false, 0);
  drawCat(kx, HY+4, time, true, 2.2);
  // ela no meio
  const pose = end.phase==='intro' ? 1 : end.pose;
  drawHero(80, HY, 'down', time, false, pose);

  // quem está falando ganha um coraçãozinho em cima
  if(end.phase==='talk' && end.idx>=0 && end.idx<CAPTIONS.length){
    const who=CAPTIONS[end.idx].who, bob=Math.round(Math.sin(time*4)*2);
    if(who==='branca'||who==='ambas') drawHeartPx(Math.round(bx), HY-23+bob, 2, C.pinkLt);
    if(who==='bicolor'||who==='ambas') drawHeartPx(Math.round(kx), HY-23+bob, 2, C.pinkLt);
  }
}
function easeOut(x){ return 1-Math.pow(1-x,3); }

function showFinal(){
  elCaptions.classList.add('hidden');
  elFinal.classList.remove('hidden');
}
$('final-restart').addEventListener('click', ()=>location.reload());

/* =================== LOOP =================== */
let last=performance.now();
function loop(now){
  const dt=Math.min(0.05,(now-last)/1000); last=now; time+=dt;
  if(state==='roam') updateRoam(dt);
  if(state==='workout') updateWorkout(dt);
  if(state==='ending') updateEnding(dt);

  // draw
  if(state==='ending') drawEndingScene();
  else if(state==='workout') drawWorkoutScene();
  else { drawRoom(time);
    drawCat(cats.branca.x, cats.branca.y, time, false, 0);
    drawCat(cats.bicolor.x, cats.bicolor.y, time, true, 2.2);
    drawHero(hero.x, hero.y, hero.dir, time, hero.moving, null);
    // coraçãozinho sobre o objeto próximo
    if(nearest){ const bob=Math.round(Math.sin(time*4)*2);
      drawHeartPx(Math.round(nearest.x), Math.round(nearest.y-16+bob), 2, C.pinkLt); }
  }
  // flash msg (workout)
  if(flashT>0){ flashT-=dt; $('wk-flash').textContent=flashMsg; $('wk-flash').style.opacity=Math.min(1,flashT*2); }
  else $('wk-flash').textContent='';

  requestAnimationFrame(loop);
}
requestAnimationFrame(loop);

/* =================== RESIZE =================== */
function resize(){
  const padH=8, gap=14;
  const deckH = Math.round(Math.min(180, Math.max(118, innerHeight*0.20)));
  const availW = innerWidth - padH*2;
  const availH = innerHeight - deckH - gap - 16;
  let scale=Math.min(availW/VW, availH/VH);
  scale=Math.max(1, Math.floor(scale*2)/2); // meio-pixel pra telas pequenas
  const w=Math.round(VW*scale), h=Math.round(VH*scale);
  stage.style.width=w+'px'; stage.style.height=h+'px';
  cv.style.width=w+'px'; cv.style.height=h+'px';
  elDeck.style.width=w+'px'; elDeck.style.height=deckH+'px';
}
addEventListener('resize', resize);
addEventListener('orientationchange', ()=>setTimeout(resize,150));
addEventListener('load', ()=>{ resize(); setTimeout(resize,300); });
resize();
})();