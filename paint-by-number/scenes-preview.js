/* Pictures for review: realistic-style princess renders and anime-style art.
   Kept in their own file so they are easy to keep, change or remove. Uses the helpers in scenes.js. */

/* Draw fn with the canvas blurred (soft focus, glow). Browsers without canvas filters draw it sharp. */
function soft(c,px,fn){c.save();c.filter=`blur(${px}px)`;fn();c.restore()}

/* An anime-style character from the chest up. x,y = centre of the face; s = scale (face is ~200px wide at 1).
   o: skin, hair, hairDark, hairStyle (long|twin|spiky), eye, outfit, outfitDark, collar, mouth (smile|open), tiara, goggles. */
function animeChar(c,x,y,s,o){
  o=Object.assign({skin:'#ffe3d3',hair:'#3a4a8f',hairStyle:'long',eye:'#3b82f6',outfit:'#ffffff',mouth:'smile'},o);
  const hd=o.hairDark||shade(o.hair,-.3),hl=shade(o.hair,.35),sk2=shade(o.skin,-.12);
  c.save();c.translate(x,y);c.scale(s,s);
  // hair behind the head
  if(o.hairStyle==='long'){c.beginPath();c.moveTo(-118,-40);c.bezierCurveTo(-150,120,-170,300,-120,420);c.lineTo(120,420);c.bezierCurveTo(170,300,150,120,118,-40);c.closePath();c.fillStyle=lin(c,0,-40,0,420,[o.hair,hd]);c.fill()}
  if(o.hairStyle==='twin')[-1,1].forEach(d=>{c.beginPath();c.moveTo(d*95,-90);c.bezierCurveTo(d*260,-40,d*240,200,d*170,420);c.bezierCurveTo(d*190,250,d*160,60,d*90,-30);c.closePath();c.fillStyle=lin(c,0,-90,0,420,[o.hair,hd]);c.fill();circ(c,d*100,-100,20,o.tie||'#ff4d8d')});
  // neck and body
  c.fillStyle=sk2;c.fillRect(-26,90,52,90);
  c.beginPath();c.moveTo(-60,160);c.quadraticCurveTo(-160,170,-185,230);c.lineTo(-200,430);c.lineTo(200,430);c.lineTo(185,230);c.quadraticCurveTo(160,170,60,160);c.closePath();c.fillStyle=o.outfit;c.fill();
  c.save();c.clip();c.fillStyle=o.outfitDark||shade(o.outfit,-.18);c.beginPath();c.moveTo(60,160);c.quadraticCurveTo(160,170,185,230);c.lineTo(200,430);c.lineTo(90,430);c.quadraticCurveTo(110,260,60,160);c.fill();c.restore();
  if(o.collar){poly(c,[[-60,158],[0,250],[60,158],[110,175],[0,300],[-110,175]],o.collar);poly(c,[[-24,250],[0,300],[24,250],[0,230]],o.tieCol||'#e63946')}
  // face
  const face=()=>{c.beginPath();c.moveTo(-98,-10);c.arc(0,-20,98,Math.PI*1.03,-Math.PI*.03);c.lineTo(94,30);c.quadraticCurveTo(78,100,0,128);c.quadraticCurveTo(-78,100,-94,30);c.closePath()};
  [-1,1].forEach(d=>ell(c,d*96,30,14,22,0,o.skin));
  face();c.fillStyle=o.skin;c.fill();
  c.save();face();c.clip();ell(c,0,-60,150,80,0,sk2);c.restore();
  // eyes
  [-1,1].forEach(d=>{const ex=d*44,ey=30;
    c.save();c.beginPath();c.ellipse(ex,ey,33,30,0,0,TAU);c.fillStyle='#fff';c.fill();c.clip();
    ell(c,ex,ey+4,25,32,0,lin(c,0,ey-28,0,ey+36,[shade(o.eye,-.55),o.eye,shade(o.eye,.45)]));
    ell(c,ex,ey+2,11,15,0,shade(o.eye,-.7));c.restore();
    circ(c,ex-d*2-9,ey-10,8,'#fff');circ(c,ex+8,ey+13,4,'#fff');
    c.beginPath();c.ellipse(ex,ey+6,38,36,0,Math.PI*1.08,Math.PI*1.92);c.strokeStyle='#2a1a22';c.lineWidth=8;c.lineCap='round';c.stroke();
    line(c,[[ex+d*33,ey-14],[ex+d*46,ey-24]],'#2a1a22',6)});
  line(c,[[2,72],[-4,80]],sk2,4);
  if(o.mouth==='open'){c.beginPath();c.moveTo(-14,94);c.quadraticCurveTo(0,96,14,94);c.quadraticCurveTo(0,118,-14,94);c.fillStyle='#c2405a';c.fill()}
  else{c.beginPath();c.arc(0,90,12,.25*Math.PI,.75*Math.PI);c.strokeStyle='#8a3a3a';c.lineWidth=4;c.stroke()}
  [-1,1].forEach(d=>{ell(c,d*62,68,20,9,0,'rgba(255,120,140,.35)');for(let k=0;k<3;k++)line(c,[[d*52+k*9-6,74],[d*52+k*9,62]],'rgba(230,90,110,.7)',3)});
  // fringe: cap, pointed locks, side locks
  c.beginPath();c.ellipse(0,-42,118,96,0,Math.PI,TAU);c.closePath();c.fillStyle=o.hair;c.fill();
  const lock=(x0,x1,tx,ty)=>{c.beginPath();c.moveTo(x0,-60);c.quadraticCurveTo((x0+tx)/2-6,(ty-60)/2,tx,ty);c.quadraticCurveTo((x1+tx)/2+6,(ty-60)/2,x1,-60);c.closePath();c.fillStyle=o.hair;c.fill()};
  if(o.hairStyle==='spiky'){[[-130,-70,-170,-150],[-60,10,-80,-200],[10,80,40,-205],[80,140,170,-140]].forEach(([a,b,tx,ty])=>{c.beginPath();c.moveTo(a,-40);c.lineTo(tx,ty);c.lineTo(b,-60);c.closePath();c.fillStyle=o.hair;c.fill()})}
  [[-118,-62,-110,-10],[-80,-20,-54,-38],[-38,22,-6,-44],[10,64,42,-38],[56,118,106,-10]].forEach(([a,b,tx,ty])=>lock(a,b,tx,ty));
  [-1,1].forEach(d=>{c.beginPath();c.moveTo(d*92,-50);c.quadraticCurveTo(d*126,60,d*104,o.hairStyle==='spiky'?70:150);c.quadraticCurveTo(d*100,40,d*70,-40);c.closePath();c.fillStyle=o.hair;c.fill()});
  c.beginPath();c.ellipse(0,-42,118,96,0,Math.PI*1.25,Math.PI*1.6);c.strokeStyle=hl;c.lineWidth=12;c.lineCap='round';c.stroke();
  if(o.tiara){poly(c,[[-60,-112],[-40,-150],[-20,-122],[0,-172],[20,-122],[40,-150],[60,-112]],lin(c,-60,0,60,0,['#e8edf7','#ffffff','#b9c3d6']));circ(c,0,-142,10,o.tiara);circ(c,-40,-130,6,'#7ec8f2');circ(c,40,-130,6,'#7ec8f2')}
  if(o.goggles){rrect(c,-120,-118,240,26,12,'#6b4423');[-1,1].forEach(d=>{circ(c,d*48,-110,34,'#8a5a2b');circ(c,d*48,-110,24,lin(c,0,-134,0,-86,['#bdf0ff','#3aa0d8']))})}
  c.restore()}

SCENES.push(
/* ---------- realistic-style princess pictures ---------- */
{id:'realcastle',name:'Castle at sunset',tags:'princesses realistic',draw(c,w,h,r){
  sky(c,w,430,['#1f2a5e','#5b4a94','#c45c7a','#f39a6b','#ffd79a']);
  c.fillStyle=rad(c,560,420,0,420,[[0,'rgba(255,236,180,.95)'],[.25,'rgba(255,190,120,.45)'],[1,'rgba(255,160,120,0)']]);c.fillRect(0,0,w,440);
  soft(c,10,()=>{[[160,140,260,26,'#f7a2a2'],[620,90,300,22,'#f6b48f'],[380,220,240,18,'#ffc79a'],[820,200,200,16,'#f2a3b3'],[100,300,220,14,'#ffcf9e']].forEach(([x,y,rx,ry,col])=>{ell(c,x,y,rx,ry,0,col);ell(c,x+30,y+10,rx*.7,ry*.6,0,'rgba(120,70,120,.35)')})});
  soft(c,3,()=>{poly(c,[[0,400],[140,330],[300,380],[460,320],[640,390],[800,340],[960,380],[960,440],[0,440]],'#8a6a9e');poly(c,[[0,420],[200,380],[420,410],[700,370],[960,410],[960,440],[0,440]],'#6a4f80')});
  // castle silhouette with rim light
  const K='#2a1d3d';c.save();c.fillStyle=K;
  poly(c,[[560,440],[580,360],[720,340],[860,370],[900,440]],K);
  [[600,250,44,90],[655,200,40,120],[700,150,50,180],[770,215,40,120],[820,260,40,90]].forEach(([x,y,ww,hh])=>{c.fillRect(x,y,ww,440-y);poly(c,[[x-6,y],[x+ww+6,y],[x+ww/2,y-hh*.7]],K);line(c,[[x+ww/2,y-hh*.7],[x+ww/2,y-hh*.7-26]],K,3)});
  c.fillRect(590,300,250,140);for(let x=590;x<840;x+=18)c.fillRect(x,290,10,12);c.restore();
  c.save();c.globalCompositeOperation='lighter';[[620,250],[675,200],[725,150],[790,215],[840,260]].forEach(([x,y])=>line(c,[[x-22,y+2],[x-22,y+90]],'rgba(255,160,90,.35)',3));c.restore();
  for(let i=0;i<26;i++){const x=600+r()*230,y=220+r()*200;circ(c,x,y,7,'rgba(255,200,90,.25)');rrect(c,x-2,y-4,5,8,1,'#ffd27a')}
  // lake with reflection
  const top=mk(w,440);top.getContext('2d').drawImage(c.canvas,0,0);
  c.fillStyle=lin(c,0,440,0,720,['#5b4a7a','#2e2547','#151226']);c.fillRect(0,440,w,280);
  c.save();c.globalAlpha=.55;c.filter='blur(3px)';c.translate(0,880);c.scale(1,-1);c.drawImage(top,0,0);c.restore();
  c.fillStyle=lin(c,0,440,0,720,['rgba(40,30,70,0)','rgba(20,15,35,.75)']);c.fillRect(0,440,w,280);
  for(let i=0;i<80;i++){const x=r()*w,y=445+r()*260,l=20+r()*80;line(c,[[x,y],[x+l,y]],`rgba(255,${190+r()*40|0},150,${.12+r()*.25})`,2)}
  soft(c,2,()=>{for(let i=0;i<40;i++){const x=r()*260,hh=60+r()*120;line(c,[[x,720],[x+r()*16-8,720-hh]],'#120d1c',4)}for(let i=0;i<30;i++){const x=700+r()*260,hh=50+r()*100;line(c,[[x,720],[x+r()*16-8,720-hh]],'#120d1c',4)}});
  grain(c,w,h,10,81);
}},
{id:'realtiara',name:'Jewelled tiara',tags:'princesses realistic',draw(c,w,h,r){
  c.fillStyle=rad(c,480,300,40,620,['#5a1830','#2a0a18','#12040a']);c.fillRect(0,0,w,h);
  soft(c,14,()=>{for(let i=0;i<12;i++)circ(c,r()*w,r()*300,14+r()*26,`rgba(${['255,200,120','255,150,180','255,230,200'][i%3]},${.12+r()*.2})`)});
  c.save();c.translate(480,520);c.scale(1.18,1.18);c.translate(-480,-520);
  // velvet cushion
  c.beginPath();c.moveTo(120,520);c.bezierCurveTo(100,420,240,390,480,395);c.bezierCurveTo(720,390,860,420,840,520);c.bezierCurveTo(860,640,720,680,480,675);c.bezierCurveTo(240,680,100,640,120,520);c.closePath();
  c.fillStyle=rad(c,430,470,20,470,['#c2304f','#8a1534','#4a0619']);c.fill();
  soft(c,6,()=>{ell(c,400,450,260,40,-.05,'rgba(255,170,190,.25)');ell(c,480,640,330,26,0,'rgba(0,0,0,.35)')});
  [[300,520],[480,530],[660,520]].forEach(([x,y])=>{soft(c,4,()=>ell(c,x,y,40,18,0,'rgba(40,0,12,.45)'));circ(c,x,y,8,'#e0b54a')});
  [[130,520],[830,520]].forEach(([x,y])=>{circ(c,x,y,14,'#e0b54a');for(let k=0;k<9;k++)line(c,[[x,y+10],[x-14+k*3.5,y+70]],k%2?'#f6d36b':'#b8872a',3)});
  soft(c,10,()=>ell(c,480,515,250,34,0,'rgba(0,0,0,.45)'));
  // tiara: one solid gold piece (band + crown) so every part connects
  const yb=x=>500+40*Math.sqrt(Math.max(0,1-((x-480)/262)**2));
  const bump=(x,cx,hh,wd)=>{const d=Math.abs(x-cx)/wd;return d<1?hh*Math.pow(1-d,1.35):0};
  const top=x=>yb(x)-16-Math.max(14,bump(x,480,185,92),bump(x,350,122,74),bump(x,610,122,74),bump(x,250,76,56),bump(x,710,76,56));
  const gold=lin(c,0,300,0,560,['#f4d77a','#d8a93a','#b07f1c']);
  c.beginPath();c.moveTo(216,yb(216)+16);
  for(let x=216;x<=744;x+=4)c.lineTo(x,yb(x)+16);
  for(let x=744;x>=216;x-=2)c.lineTo(x,top(x));
  c.closePath();c.fillStyle=gold;c.fill();c.lineWidth=5;c.strokeStyle='#7a5410';c.lineJoin='round';c.stroke();
  [[480,185],[350,122],[610,122],[250,76],[710,76]].forEach(([x,hh])=>{circ(c,x,yb(x)-16-hh-4,11,'#7a5410');circ(c,x,yb(x)-16-hh-4,8,'#f6dc8a')});
  // band highlight and pearls
  c.beginPath();for(let x=226;x<=734;x+=4)c.lineTo(x,yb(x)-2);c.lineWidth=6;c.strokeStyle='rgba(255,245,200,.7)';c.stroke();
  for(let i=0;i<9;i++){const x=270+i*52.5;circ(c,x,yb(x)+6,8,'#fbf6ea');circ(c,x-2,yb(x)+4,3,'#ffffff')}
  const gem=(x,y,rx,ry,col)=>{ell(c,x,y,rx+12,ry+12,0,'#f0c95a');ell(c,x,y,rx+5,ry+5,0,'#8a5f10');ell(c,x,y,rx,ry,0,rad(c,x-rx*.3,y-ry*.3,1,Math.max(rx,ry)*1.2,['#ffffff',col,shade(col,-.35)]));
    sparkle(c,x-rx*.35,y-ry*.4,rx*.55,'#fff')};
  gem(480,yb(480)-100,30,40,'#1fa36a');
  gem(350,yb(350)-74,22,26,'#3c82e6');gem(610,yb(610)-74,22,26,'#3c82e6');
  gem(250,yb(250)-46,13,15,'#9b4be0');gem(710,yb(710)-46,13,15,'#9b4be0');
  c.restore();
  c.save();c.globalCompositeOperation='lighter';[[455,365],[520,420],[330,450],[640,455]].forEach(([x,y])=>sparkle(c,x,y,14,'rgba(255,255,240,.85)'));c.restore();
  grain(c,w,h,9,82);
}},
{id:'realgown',name:'The royal ballgown',tags:'princesses realistic',draw(c,w,h,r){
  c.fillStyle=lin(c,0,0,0,460,['#e9dcc4','#d8c6a6']);c.fillRect(0,0,w,460);
  [[60,'#c9b48c'],[300,'#c9b48c'],[640,'#c9b48c'],[880,'#c9b48c']].forEach(([x])=>{rrect(c,x-40,70,80,370,6,lin(c,x-40,0,x+40,0,['#efe4cf','#cdb995','#efe4cf']));line(c,[[x-40,70],[x+40,70]],'#b8954a',6)});
  [[180,'a'],[780,'b']].forEach(([x])=>{c.beginPath();c.moveTo(x-70,440);c.lineTo(x-70,180);c.arc(x,180,70,Math.PI,0);c.lineTo(x+70,440);c.closePath();c.fillStyle=lin(c,0,110,0,440,['#e8f4ff','#a9c9ea']);c.fill();c.strokeStyle='#b8954a';c.lineWidth=8;c.stroke();line(c,[[x,110],[x,440]],'#b8954a',4);line(c,[[x-70,260],[x+70,260]],'#b8954a',4)});
  c.save();c.globalCompositeOperation='lighter';soft(c,18,()=>{poly(c,[[110,200],[250,200],[420,720],[120,720]],'rgba(255,250,230,.18)');poly(c,[[710,200],[850,200],[860,720],[560,720]],'rgba(255,250,230,.18)')});c.restore();
  // marble floor
  c.fillStyle=lin(c,0,460,0,720,['#cbbfb0','#efe8df']);c.fillRect(0,460,w,260);
  c.strokeStyle='rgba(120,100,80,.35)';c.lineWidth=2;for(let i=-10;i<=10;i++){c.beginPath();c.moveTo(480+i*30,460);c.lineTo(480+i*160,720);c.stroke()}[480,500,530,570,620,690].forEach(y=>{c.beginPath();c.moveTo(0,y);c.lineTo(w,y);c.stroke()});
  // chandelier
  line(c,[[480,0],[480,60]],'#8a6a2a',4);ell(c,480,80,110,22,0,'#c9a54a');
  soft(c,16,()=>circ(c,480,90,120,'rgba(255,240,190,.55)'));
  for(let i=0;i<9;i++){const x=380+i*25;line(c,[[x,82],[x,120+(i%2)*14]],'rgba(255,255,255,.8)',3);circ(c,x,124+(i%2)*14,6,'#fff9e6')}
  // the gown on a dress form
  soft(c,14,()=>ell(c,480,660,300,34,0,'rgba(60,40,30,.4)'));
  line(c,[[480,120],[480,175]],'#6b5030',10);
  const skirt=()=>{c.beginPath();c.moveTo(430,330);c.bezierCurveTo(360,420,210,560,170,660);c.quadraticCurveTo(480,700,790,660);c.bezierCurveTo(750,560,600,420,530,330);c.closePath()};
  skirt();c.fillStyle=lin(c,170,0,790,0,['#6f8fc4','#b9d2f2','#e6f0ff','#9fbbe6','#5f7fb6']);c.fill();
  c.save();skirt();c.clip();soft(c,10,()=>{for(let i=0;i<11;i++){const x=230+i*50;poly(c,[[480+(x-480)*.15,330],[x-10,700],[x+16,700]],i%2?'rgba(40,60,110,.22)':'rgba(255,255,255,.35)')}});
  for(let i=0;i<60;i++){const x=200+r()*560,y=360+r()*300;sparkle(c,x,y,3+r()*5,'rgba(255,255,255,.85)')}c.restore();
  c.beginPath();c.moveTo(430,180);c.quadraticCurveTo(480,160,530,180);c.lineTo(545,250);c.quadraticCurveTo(530,300,532,335);c.lineTo(428,335);c.quadraticCurveTo(430,300,415,250);c.closePath();c.fillStyle=lin(c,415,0,545,0,['#7d9bd0','#d4e4fb','#7d9bd0']);c.fill();
  ell(c,480,335,56,10,0,'#f4f8ff');for(let i=0;i<9;i++)circ(c,436+i*11,334,4,'#ffffff');
  [[420,190],[540,190]].forEach(([x,y])=>ell(c,x,y,28,18,0,'#c9dbf6'));
  c.save();c.globalCompositeOperation='lighter';for(let i=0;i<10;i++)soft(c,3,()=>circ(c,440+r()*80,200+r()*120,4,'rgba(255,255,255,.7)'));c.restore();
  grain(c,w,h,8,83);
}},
/* ---------- anime-style pictures ---------- */
{id:'sakura',name:'Cherry blossom day',tags:'anime people',draw(c,w,h,r){
  sky(c,w,h,['#5ab0f0','#a5d6fa','#e6f5ff']);
  const acloud=(x,y,s)=>{[[0,0,60],[-60,15,45],[60,10,50],[-20,-35,45],[30,-30,40]].forEach(([dx,dy,q])=>circ(c,x+dx*s,y+dy*s,q*s,'#ffffff'));[[0,22,55],[-55,28,38],[55,26,42]].forEach(([dx,dy,q])=>ell(c,x+dx*s,y+dy*s,q*s,q*s*.45,0,'#c7def5'))};
  acloud(150,120,1.2);acloud(820,180,1);acloud(520,60,.7);
  c.fillStyle='#5a3a2e';c.save();c.beginPath();c.moveTo(960,0);c.quadraticCurveTo(820,120,640,150);c.lineTo(650,170);c.quadraticCurveTo(840,150,960,80);c.closePath();c.fill();c.restore();
  [[700,140,70],[790,100,80],[880,60,90],[620,170,55],[920,170,70],[760,200,55]].forEach(([x,y,q])=>{circ(c,x,y,q,'#ffc2d6');circ(c,x+q*.2,y+q*.25,q*.65,'#ff9ebf');for(let k=0;k<5;k++)circ(c,x+(r()-.5)*q*1.4,y+(r()-.5)*q*1.2,9,'#ffe3ee')});
  hill(c,w,h,560,6,0,['#9fdc8a','#5fb34f']);
  animeChar(c,440,300,1.25,{hair:'#2f3c7e',hairStyle:'long',eye:'#4f7fe0',outfit:'#f6f7fb',outfitDark:'#c9cfe0',collar:'#2f3c7e',tieCol:'#e63946'});
  for(let i=0;i<28;i++){const x=r()*w,y=r()*h;c.save();c.translate(x,y);c.rotate(r()*3);ell(c,0,0,11,7,0,'#ffb3cd');ell(c,3,0,5,3,0,'#ffd9e6');c.restore()}
  grain(c,w,h,6,91);
}},
{id:'magicalgirl',name:'Star magic',tags:'anime fantasy',draw(c,w,h,r){
  c.fillStyle=rad(c,480,320,30,700,['#ffd6ee','#f08ccc','#a463e6']);c.fillRect(0,0,w,h);
  c.save();c.globalAlpha=.16;for(let i=0;i<10;i++){const a=i/10*TAU;poly(c,[[480,320],[480+Math.cos(a)*900,320+Math.sin(a)*900],[480+Math.cos(a+.12)*900,320+Math.sin(a+.12)*900]],'#ffffff')}c.restore();
  for(let i=0;i<22;i++)star5(c,r()*w,r()*h,8+r()*16,4+r()*6,r()*3,['#fff3a0','#ffffff','#ffd1f0'][i%3]);
  [['#ff6fb5',-1],['#7ec8f2',1]].forEach(([col,d])=>{c.beginPath();c.moveTo(480,500);c.bezierCurveTo(480+d*200,420,480+d*260,640,480+d*420,560);c.lineTo(480+d*430,590);c.bezierCurveTo(480+d*260,670,480+d*200,450,480,530);c.closePath();c.fillStyle=col;c.fill()});
  animeChar(c,480,280,1.15,{hair:'#ff7ab8',hairDark:'#d9468f',hairStyle:'twin',eye:'#a855f7',outfit:'#ffffff',outfitDark:'#f3c6e3',collar:'#ff7ab8',tieCol:'#ffd23f',mouth:'open',tie:'#ffd23f'});
  line(c,[[700,620],[780,330]],'#ffd23f',12);star5(c,785,310,50,22,-Math.PI/2,'#ffe066');circ(c,785,312,14,'#ff6fb5');
  for(let i=0;i<10;i++)sparkle(c,700+r()*180,220+r()*200,6+r()*10,'#fff');
  grain(c,w,h,6,92);
}},
{id:'skyhero',name:'Sky adventurer',tags:'anime people vehicles',draw(c,w,h,r){
  sky(c,w,h,['#2b3f8f','#8f5fb0','#ff9a7a','#ffd58a']);
  [[160,420,1.4,'#ffb8a0'],[760,470,1.6,'#ffc59a'],[480,560,2,'#f5a3b5']].forEach(([x,y,s,col])=>{[[0,0,70],[-70,18,52],[70,14,58],[-25,-40,52],[35,-34,46]].forEach(([dx,dy,q])=>circ(c,x+dx*s,y+dy*s,q*s,col));[[0,28,64],[-60,32,44]].forEach(([dx,dy,q])=>ell(c,x+dx*s,y+dy*s,q*s,q*s*.4,0,shade(col,-.12)))});
  ell(c,800,130,110,40,0,'#5a4a7a');rrect(c,770,165,60,26,8,'#3d3256');line(c,[[720,130],[690,118]],'#3d3256',6);poly(c,[[900,120],[940,95],[940,150]],'#3d3256');
  c.beginPath();c.moveTo(380,480);c.bezierCurveTo(250,470,180,520,60,470);c.bezierCurveTo(120,540,240,540,390,520);c.closePath();c.fillStyle='#e63946';c.fill();
  animeChar(c,470,300,1.2,{skin:'#f6d2b8',hair:'#e07b2e',hairDark:'#a84f14',hairStyle:'spiky',eye:'#16a34a',outfit:'#2f4f7f',outfitDark:'#1f3557',mouth:'open',goggles:true});
  rrect(c,330,470,280,40,18,'#e63946');
  grain(c,w,h,6,93);
}},
{id:'animeprincess',name:'Moon princess',tags:'anime princesses',draw(c,w,h,r){
  sky(c,w,h,['#0c1238','#26306e','#5a4aa0']);stars(c,r,160,w,h);moon(c,780,140,90);
  soft(c,2,()=>{const K='#1a1640';poly(c,[[40,720],[40,420],[90,330],[140,420],[140,720]],K);poly(c,[[120,720],[120,470],[190,380],[260,470],[260,720]],K);poly(c,[[700,720],[700,500],[770,420],[840,500],[840,720]],K);poly(c,[[820,720],[820,450],[880,360],[940,450],[940,720]],K)});
  animeChar(c,480,290,1.2,{skin:'#ffe6da',hair:'#dfe6f5',hairDark:'#9aa6c8',hairStyle:'long',eye:'#8b5cf6',outfit:'#7c5ce6',outfitDark:'#5236b8',tiara:'#e63970'});
  c.beginPath();c.moveTo(370,480);c.quadraticCurveTo(480,520,590,480);c.lineTo(600,500);c.quadraticCurveTo(480,545,360,500);c.closePath();c.fillStyle='#f4e8ff';c.fill();
  for(let i=0;i<14;i++)sparkle(c,r()*w,r()*h,6+r()*10,'#fff8d6');
  grain(c,w,h,6,94);
}}
);
