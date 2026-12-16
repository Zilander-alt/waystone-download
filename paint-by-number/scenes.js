/* Built-in pictures for Color by number.
   Each picture is drawn with canvas code at 960x720; the app turns it into numbered spaces.
   tags: which gallery groups the picture shows up in. */
var TAU=Math.PI*2;
var mk=(w,h)=>{const c=document.createElement('canvas');c.width=w;c.height=h;return c};
var rng=seed=>()=>{seed|=0;seed=seed+0x6D2B79F5|0;let t=Math.imul(seed^seed>>>15,1|seed);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
/* ---------- drawing helpers for the built-in pictures ---------- */
function grad(g,stops){stops.forEach((s,i)=>Array.isArray(s)?g.addColorStop(s[0],s[1]):g.addColorStop(i/(stops.length-1),s));return g}
const lin=(c,x0,y0,x1,y1,s)=>grad(c.createLinearGradient(x0,y0,x1,y1),s);
const rad=(c,x,y,r0,r1,s,fx,fy)=>grad(c.createRadialGradient(fx??x,fy??y,r0,x,y,r1),s);
function circ(c,x,y,r,f){c.beginPath();c.arc(x,y,r,0,TAU);c.fillStyle=f;c.fill()}
function ell(c,x,y,rx,ry,rot,f){c.beginPath();c.ellipse(x,y,rx,ry,rot,0,TAU);c.fillStyle=f;c.fill()}
function poly(c,pts,f){c.beginPath();pts.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y));c.closePath();c.fillStyle=f;c.fill()}
function cloud(c,x,y,s){
  const p=[[0,0,1],[-.95,.3,.68],[.95,.3,.72],[-.45,-.35,.78],[.5,-.3,.66],[-1.6,.45,.45],[1.6,.45,.45]];
  c.save();c.shadowColor='rgba(60,110,160,.18)';c.shadowBlur=20*s;c.shadowOffsetY=8*s;
  for(const[dx,dy,r]of p)circ(c,x+dx*55*s,y+dy*55*s,r*55*s,rad(c,x+dx*55*s,y+dy*55*s-20*s,5,r*60*s,['#fff','#fff','#dde9f4']));
  c.restore();
}
function star5(c,x,y,R,r,rot,f){const p=[];for(let i=0;i<10;i++){const a=rot+i*Math.PI/5,q=i%2?r:R;p.push([x+Math.cos(a)*q,y+Math.sin(a)*q])}c.save();c.lineJoin='round';c.lineWidth=R*.18;c.strokeStyle=f;poly(c,p,f);c.stroke();c.restore()}
function grain(c,w,h,amt,seed){const im=c.getImageData(0,0,w,h),d=im.data,r=rng(seed);for(let i=0;i<d.length;i+=4){const n=(r()-.5)*amt;d[i]+=n;d[i+1]+=n;d[i+2]+=n}c.putImageData(im,0,0)}

var SCENES=[
{id:'beach',tags:'nature ocean',name:'Beach day',draw(c,w,h,r){
  c.fillStyle=lin(c,0,0,0,420,['#2f9cf0','#86cfff','#d6f2ff']);c.fillRect(0,0,w,430);
  c.fillStyle=rad(c,790,120,0,260,[[0,'rgba(255,240,160,.9)'],[1,'rgba(255,240,160,0)']]);c.fillRect(0,0,w,430);
  circ(c,790,120,74,rad(c,790,120,8,80,['#fff6b0','#ffd23f','#ffae00'],765,95));
  cloud(c,190,110,1.05);cloud(c,520,70,.75);cloud(c,430,200,.55);
  c.fillStyle=lin(c,0,405,0,575,['#0a6fb6','#1a9bd6','#5fd0e6']);c.fillRect(0,405,w,170);
  c.strokeStyle='rgba(255,255,255,.6)';c.lineCap='round';
  for(let i=0;i<55;i++){const x=r()*w,y=415+r()*140;c.lineWidth=2+r()*3;c.beginPath();c.arc(x,y+20,24+r()*20,-2.2,-.95);c.stroke()}
  // sailboat
  poly(c,[[560,470],[700,470],[680,500],[585,500]],lin(c,0,470,0,500,['#ff595e','#b5172b']));
  c.fillStyle='#5b3a1e';c.fillRect(627,330,6,142);
  poly(c,[[624,338],[624,462],[540,462]],lin(c,540,0,624,0,['#ffffff','#e3ecf3']));
  poly(c,[[636,350],[636,462],[700,462]],lin(c,636,0,700,0,['#ffe066','#ffb703']));
  poly(c,[[633,330],[662,338],[633,346]],'#ff595e');
  // sand
  c.beginPath();c.moveTo(0,565);c.bezierCurveTo(260,515,600,615,960,540);c.lineTo(960,720);c.lineTo(0,720);c.closePath();
  c.fillStyle=lin(c,0,530,0,720,['#fde7b6','#f2c97e','#dda055']);c.fill();
  c.save();c.clip();for(let i=0;i<1400;i++){c.fillStyle=r()<.5?'rgba(160,100,40,.25)':'rgba(255,255,255,.35)';c.fillRect(r()*w,520+r()*200,2,2)}c.restore();
  c.strokeStyle='rgba(255,255,255,.85)';c.lineWidth=9;c.beginPath();c.moveTo(0,565);c.bezierCurveTo(260,515,600,615,960,540);c.stroke();
  // palm trunk
  for(let i=0;i<22;i++){const t=i/21,x=190+60*t*t+30*t,y=690-430*t;ell(c,x,y,30-10*t,16,-.25,lin(c,x-30,y,x+30,y,i%2?['#9c6b3c','#6b4423']:['#b5824d','#7a5030']))}
  // leaves
  const leaf=(a,len,wd,col)=>{c.save();c.translate(282,255);c.rotate(a);c.beginPath();c.moveTo(0,0);c.quadraticCurveTo(len*.5,-wd,len,wd*.6);c.quadraticCurveTo(len*.5,wd*.4,0,0);c.fillStyle=lin(c,0,-wd,0,wd,col);c.fill();c.strokeStyle='rgba(20,70,20,.6)';c.lineWidth=3;c.beginPath();c.moveTo(0,0);c.quadraticCurveTo(len*.5,-wd*.25,len,wd*.6);c.stroke();c.restore()};
  [[-2.7,190,46],[-1.9,170,42],[-.4,200,48],[.3,180,44],[-3.3,170,40],[-1.15,150,40],[2.5,150,38],[.9,150,38]].forEach(([a,l,wd],i)=>leaf(a,l,wd,i%2?['#57cc58','#1f8a3a']:['#7ee07b','#2a9d48']));
  [[268,270],[296,276],[282,290]].forEach(([x,y])=>circ(c,x,y,15,rad(c,x,y,2,16,['#a8743f','#5c3a1a'],x-5,y-5)));
  // beach ball
  ell(c,705,690,62,14,0,'rgba(120,70,20,.25)');
  c.save();c.beginPath();c.arc(705,630,58,0,TAU);c.clip();
  const bc=['#ff595e','#fff','#1982c4','#ffd23f','#fff','#8ac926'];
  for(let i=0;i<6;i++){c.beginPath();c.moveTo(705,630);c.arc(705,630,60,i*TAU/6-.3,(i+1)*TAU/6-.3);c.closePath();c.fillStyle=bc[i];c.fill()}
  circ(c,705,630,60,rad(c,705,630,5,70,[[0,'rgba(255,255,255,.55)'],[.5,'rgba(255,255,255,0)'],[1,'rgba(0,0,0,.28)']],685,605));c.restore();
  star5(c,470,650,36,15,-.3,lin(c,440,620,500,680,['#ffa45c','#f0642d']));
  for(let i=0;i<8;i++)circ(c,458+r()*24,638+r()*24,2.5,'#ffe0b0');
  grain(c,w,h,10,7);
}},
{id:'farm',tags:'nature',name:'Rainbow hills',draw(c,w,h,r){
  c.fillStyle=lin(c,0,0,0,500,['#5bbcff','#aee2ff','#fff2d8']);c.fillRect(0,0,w,h);
  c.save();c.globalAlpha=.85;['#ff595e','#ff924c','#ffca3a','#8ac926','#1982c4','#4267ac','#8e5fd6'].forEach((col,i)=>{c.strokeStyle=col;c.lineWidth=27;c.beginPath();c.arc(480,600,430-i*26,Math.PI,0);c.stroke()});c.restore();
  cloud(c,95,520,.9);cloud(c,870,515,.95);cloud(c,480,90,.6);
  const hill=(pts,col)=>{c.beginPath();c.moveTo(0,h);c.lineTo(...pts[0]);for(let i=1;i<pts.length;i+=3)c.bezierCurveTo(...pts[i],...pts[i+1],...pts[i+2]);c.lineTo(w,h);c.closePath();c.fillStyle=col;c.fill()};
  hill([[0,430],[200,360],[380,380],[520,440],[660,500],[820,380],[960,400]],lin(c,0,360,0,720,['#9be08a','#5fb34f']));
  hill([[0,520],[180,470],[420,470],[560,520],[700,570],[850,500],[960,500]],lin(c,0,470,0,720,['#6fcf5c','#3f9a3a']));
  // house
  const hx=600,hy=380;
  c.fillStyle='#7a4a33';c.fillRect(hx+92,hy-62,22,50);
  c.fillStyle=lin(c,hx,0,hx+150,0,['#ff6b6b','#d62839']);c.fillRect(hx,hy,150,115);
  poly(c,[[hx-18,hy+4],[hx+75,hy-70],[hx+168,hy+4]],lin(c,0,hy-70,0,hy,['#8a4b2f','#5a2d1a']));
  c.fillStyle='#ffd166';c.fillRect(hx+58,hy+48,36,67);circ(c,hx+86,hy+84,3,'#7a4a33');
  [[hx+14],[hx+104]].forEach(([x])=>{c.fillStyle='#fff';c.fillRect(x-4,hy+22,40,38);c.fillStyle=lin(c,x,hy+26,x+32,hy+56,['#bfefff','#6cc6f0']);c.fillRect(x,hy+26,32,30);c.fillStyle='#fff';c.fillRect(x+14,hy+26,4,30);c.fillRect(x,hy+39,32,4)});
  // path
  c.beginPath();c.moveTo(hx+58,hy+115);c.bezierCurveTo(hx+20,hy+190,hx+170,hy+230,hx+60,h);c.lineTo(hx+170,h);c.bezierCurveTo(hx+250,hy+230,hx+100,hy+190,hx+94,hy+115);c.closePath();c.fillStyle=lin(c,0,hy+115,0,h,['#f5deb0','#e0b878']);c.fill();
  // tree
  c.fillStyle=lin(c,215,0,250,0,['#8b5a2b','#5e3a18']);c.fillRect(215,330,34,150);
  [[232,300,78,'#2e8b3e'],[185,320,52,'#3ea84d'],[282,318,55,'#3ea84d'],[232,260,58,'#58c35e'],[205,290,40,'#6fd66f']].forEach(([x,y,rr,col])=>circ(c,x,y,rr,rad(c,x,y,4,rr,[col,'#1f6b2b'],x-rr*.3,y-rr*.35)));
  for(let i=0;i<7;i++)circ(c,190+r()*90,250+r()*90,7,'#ff595e');
  // flowers
  for(let i=0;i<70;i++){const x=r()*w,y=560+r()*150;if(x>hx+30&&x<hx+200)continue;const col=['#ff8fab','#ffd23f','#fff','#c77dff'][i%4],s=6+r()*5;for(let k=0;k<5;k++)circ(c,x+Math.cos(k*TAU/5)*s,y+Math.sin(k*TAU/5)*s,s*.7,col);circ(c,x,y,s*.55,'#ff9f1c')}
  grain(c,w,h,10,11);
}},
{id:'sea',tags:'ocean animals',name:'Under the sea',draw(c,w,h,r){
  c.fillStyle=lin(c,0,0,0,h,['#46d3f0','#1a86c9','#0b3f80']);c.fillRect(0,0,w,h);
  c.save();c.globalCompositeOperation='lighter';for(let i=0;i<5;i++){const x=120+i*190;poly(c,[[x,0],[x+70,0],[x+170,h],[x+40,h]],'rgba(255,255,255,.06)')}c.restore();
  c.beginPath();c.moveTo(0,600);c.bezierCurveTo(240,560,520,640,960,590);c.lineTo(960,720);c.lineTo(0,720);c.closePath();c.fillStyle=lin(c,0,570,0,720,['#f3d9a4','#cfa265']);c.fill();
  ell(c,820,620,90,50,0,lin(c,0,570,0,670,['#8796a8','#4d5b6c']));ell(c,740,640,50,30,0,lin(c,0,610,0,670,['#9aa8b8','#5d6b7c']));
  const weed=(x,hgt,col,ph)=>{c.strokeStyle=col;c.lineCap='round';c.lineWidth=16;c.beginPath();c.moveTo(x,680);for(let y=680;y>680-hgt;y-=10)c.lineTo(x+Math.sin(y/38+ph)*22,y);c.stroke()};
  weed(90,330,'#2fa84f',0);weed(130,250,'#4cc26a',1.3);weed(60,200,'#1f8a3a',2);weed(880,280,'#2fa84f',.7);weed(920,210,'#4cc26a',2.4);
  const coral=(x,y,a,len,wd,d)=>{if(d>4)return;const x2=x+Math.cos(a)*len,y2=y+Math.sin(a)*len;c.strokeStyle=d%2?'#ff6f91':'#ff8fab';c.lineWidth=wd;c.lineCap='round';c.beginPath();c.moveTo(x,y);c.lineTo(x2,y2);c.stroke();coral(x2,y2,a-.45,len*.75,wd*.75,d+1);coral(x2,y2,a+.4,len*.72,wd*.75,d+1)};
  coral(300,660,-Math.PI/2,70,22,0);coral(620,650,-Math.PI/2-.15,55,18,0);
  const fish=(x,y,s,body,stripe,flip)=>{c.save();c.translate(x,y);c.scale(flip?-s:s,s);
    poly(c,[[-70,0],[-120,-38],[-110,0],[-120,38]],body[1]);
    poly(c,[[-10,-38],[20,-62],[30,-36]],body[1]);
    c.beginPath();c.ellipse(0,0,80,46,0,0,TAU);c.fillStyle=lin(c,0,-46,0,46,body);c.fill();c.save();c.clip();
    if(stripe)[[-30],[18]].forEach(([sx])=>{c.fillStyle='#1d1d1d';c.fillRect(sx-12,-50,24,100);c.fillStyle=stripe;c.fillRect(sx-8,-50,16,100)});c.restore();
    circ(c,44,-10,14,'#fff');circ(c,48,-10,8,'#111');circ(c,51,-13,3,'#fff');
    c.strokeStyle='rgba(0,0,0,.5)';c.lineWidth=3;c.beginPath();c.arc(68,8,10,1.9,2.9);c.stroke();c.restore()};
  fish(380,250,1.15,['#ffb24c','#ff7a00'],'#fff',false);fish(700,420,.9,['#ffe14d','#f2b705'],null,true);fish(520,520,.7,['#7ad1ff','#2b7fe0'],'#ffd23f',false);
  c.lineWidth=3;for(let i=0;i<22;i++){const x=300+r()*500,y=40+r()*300,rr=5+r()*14;c.strokeStyle='rgba(255,255,255,.7)';c.beginPath();c.arc(x,y,rr,0,TAU);c.stroke();circ(c,x-rr*.35,y-rr*.35,rr*.25,'rgba(255,255,255,.8)')}
  star5(c,470,650,34,14,.2,lin(c,440,620,500,680,['#ff7b9c','#e0315f']));
  grain(c,w,h,10,3);
}},
{id:'space',tags:'vehicles',name:'Rocket trip',draw(c,w,h,r){
  c.fillStyle=lin(c,0,0,w,h,['#0b1340','#1b2266','#3b1f63']);c.fillRect(0,0,w,h);
  [[700,200,260,'rgba(255,90,160,.25)'],[250,560,300,'rgba(60,220,220,.18)']].forEach(([x,y,rr,col])=>{c.fillStyle=rad(c,x,y,0,rr,[col,'rgba(0,0,0,0)']);c.fillRect(0,0,w,h)});
  for(let i=0;i<220;i++)circ(c,r()*w,r()*h,.6+r()*2,r()<.8?'#fff':'#ffe58a');
  for(let i=0;i<8;i++){const x=r()*w,y=r()*h,s=6+r()*8;poly(c,[[x,y-s],[x+s*.25,y-s*.25],[x+s,y],[x+s*.25,y+s*.25],[x,y+s],[x-s*.25,y+s*.25],[x-s,y],[x-s*.25,y-s*.25]],'#fff8c4')}
  // ringed planet
  c.lineWidth=20;c.strokeStyle='#f6d6a8';c.beginPath();c.ellipse(220,210,190,44,-.3,Math.PI,TAU);c.stroke();
  c.save();c.beginPath();c.arc(220,210,112,0,TAU);c.clip();c.fillStyle=rad(c,220,210,10,125,['#ffc27a','#f07b3f','#a3402a'],180,170);c.fillRect(100,90,240,240);
  c.globalAlpha=.35;[[160,14],[205,10],[250,16]].forEach(([y,t])=>{c.fillStyle='#fff1d6';c.fillRect(100,y,240,t)});c.restore();
  c.strokeStyle='#f6d6a8';c.beginPath();c.ellipse(220,210,190,44,-.3,0,Math.PI);c.stroke();
  circ(c,830,110,42,rad(c,830,110,4,44,['#a8f07a','#3bb273','#1d6b45'],815,95));
  // moon
  circ(c,800,580,130,rad(c,800,580,10,135,['#f2f2f7','#bfc3d4','#7d829a'],760,540));
  [[760,540,24],[840,600,30],[790,640,16],[860,520,14],[735,610,18]].forEach(([x,y,rr])=>{circ(c,x,y,rr,'#9a9fb4');circ(c,x+3,y+3,rr*.8,'#b4b8cb')});
  // rocket
  c.save();c.translate(510,360);c.rotate(.55);
  for(let i=0;i<6;i++)circ(c,(r()-.5)*40,230+i*38,26+i*9,`rgba(255,255,255,${.5-i*.07})`);
  c.beginPath();c.moveTo(-34,140);c.quadraticCurveTo(0,290,34,140);c.closePath();c.fillStyle=lin(c,0,140,0,280,['#fff3a0','#ffb703','#ff5a1f']);c.fill();
  c.beginPath();c.moveTo(-18,140);c.quadraticCurveTo(0,215,18,140);c.closePath();c.fillStyle='#fffbe0';c.fill();
  poly(c,[[-55,60],[-110,150],[-55,140]],lin(c,-110,0,-55,0,['#c1121f','#ff4d5a']));poly(c,[[55,60],[110,150],[55,140]],lin(c,55,0,110,0,['#ff4d5a','#c1121f']));
  c.beginPath();c.moveTo(-58,145);c.lineTo(-58,-60);c.quadraticCurveTo(-55,-150,0,-200);c.quadraticCurveTo(55,-150,58,-60);c.lineTo(58,145);c.closePath();c.fillStyle=lin(c,-58,0,58,0,['#c9d3e0','#ffffff','#dde4ee','#9aa6b8']);c.fill();
  c.save();c.clip();c.fillStyle=lin(c,-58,0,58,0,['#c1121f','#ff4d5a','#c1121f']);c.fillRect(-60,-210,120,95);c.fillRect(-60,118,120,30);c.restore();
  circ(c,0,-20,34,'#9aa6b8');circ(c,0,-20,26,rad(c,0,-20,3,28,['#bdf0ff','#3a9be0','#14508f'],-8,-30));circ(c,-9,-30,7,'rgba(255,255,255,.8)');
  poly(c,[[-6,60],[6,60],[6,145],[-6,145]],'#c1121f');
  c.restore();
  grain(c,w,h,8,5);
}},
{id:'kitty',tags:'animals',name:'Kitty',draw(c,w,h,r){
  c.fillStyle=lin(c,0,0,0,h,['#ffd9e4','#ffb8cc']);c.fillRect(0,0,w,h);
  for(let y=30;y<h;y+=80)for(let x=(y/80%2)*40+30;x<w;x+=80)circ(c,x,y,12,'rgba(255,255,255,.55)');
  ell(c,480,690,430,90,0,lin(c,0,600,0,720,['#8ecae6','#4a9cc7']));
  c.save();c.beginPath();c.ellipse(480,690,430,90,0,0,TAU);c.clip();c.strokeStyle='rgba(255,255,255,.6)';c.lineWidth=10;for(let i=0;i<4;i++){c.beginPath();c.ellipse(480,690,400-i*90,80-i*18,0,0,TAU);c.stroke()}c.restore();
  // tail
  c.lineCap='round';c.lineWidth=46;c.strokeStyle='#f39a33';c.beginPath();c.moveTo(640,600);c.bezierCurveTo(780,620,820,480,740,420);c.stroke();
  c.lineWidth=46;c.strokeStyle='#d96d10';c.setLineDash([22,30]);c.beginPath();c.moveTo(640,600);c.bezierCurveTo(780,620,820,480,740,420);c.stroke();c.setLineDash([]);
  // body
  ell(c,480,560,215,150,0,rad(c,480,560,30,230,['#ffc06e','#f39a33','#d9771a'],440,500));
  c.save();c.beginPath();c.ellipse(480,560,215,150,0,0,TAU);c.clip();c.fillStyle='#d96d10';[[300,-.5],[660,.5],[270,-.2],[690,.2]].forEach(([x,a])=>{c.save();c.translate(x,560);c.rotate(a);ell(c,0,0,60,12,0,'#d96d10');c.restore()});c.restore();
  ell(c,480,590,95,110,0,'#fff6ea');
  ell(c,395,690,62,34,0,'#fff6ea');ell(c,565,690,62,34,0,'#fff6ea');
  // ears
  poly(c,[[300,250],[300,90],[420,180]],'#f39a33');poly(c,[[660,250],[660,90],[540,180]],'#f39a33');
  poly(c,[[322,225],[318,130],[392,186]],'#ffb3c6');poly(c,[[638,225],[642,130],[568,186]],'#ffb3c6');
  // head
  ell(c,480,320,225,175,0,rad(c,480,320,30,235,['#ffc06e','#f39a33','#d9771a'],430,250));
  [[-40,0],[0,0],[40,0]].forEach(([dx])=>poly(c,[[480+dx-14,150],[480+dx+14,150],[480+dx,210]],'#d96d10'));
  [[260,330,-1],[700,330,1]].forEach(([x,y,s])=>{for(let i=0;i<3;i++)poly(c,[[x,y-30+i*28],[x+s*60,y-20+i*26],[x,y-10+i*28]],'#d96d10')});
  ell(c,435,410,70,52,0,'#fff6ea');ell(c,525,410,70,52,0,'#fff6ea');
  // eyes
  [[392,300],[568,300]].forEach(([x,y])=>{ell(c,x,y,46,54,0,'#2b2b2b');ell(c,x,y,40,48,0,rad(c,x,y,4,48,['#c7f27a','#6cc43c','#2f7d1f']));ell(c,x,y+4,16,34,0,'#111');circ(c,x-14,y-18,12,'#fff');circ(c,x+12,y+20,5,'#fff')});
  poly(c,[[458,372],[502,372],[480,398]],'#ff7aa2');
  c.strokeStyle='#5a3418';c.lineWidth=5;c.lineCap='round';c.beginPath();c.moveTo(480,398);c.lineTo(480,414);c.arc(462,414,18,0,Math.PI*.9);c.moveTo(480,414);c.arc(498,414,18,Math.PI,Math.PI*.1,true);c.stroke();
  c.strokeStyle='rgba(255,255,255,.95)';c.lineWidth=4;[[-1,-14],[-1,6],[1,-14],[1,6]].forEach(([s,dy])=>{c.beginPath();c.moveTo(480+s*95,410+dy);c.quadraticCurveTo(480+s*170,400+dy,480+s*230,390+dy*2);c.stroke()});
  ell(c,370,385,28,14,0,'rgba(255,120,150,.45)');ell(c,590,385,28,14,0,'rgba(255,120,150,.45)');
  // yarn
  circ(c,815,610,72,rad(c,815,610,6,74,['#8fd3ff','#3d9be9','#1f5fa8'],795,585));
  c.strokeStyle='rgba(255,255,255,.55)';c.lineWidth=4;for(let i=0;i<6;i++){c.beginPath();c.ellipse(815,610,68,30+i*6,i*.5,0,Math.PI);c.stroke()}
  c.strokeStyle='#3d9be9';c.lineWidth=6;c.beginPath();c.moveTo(760,650);c.bezierCurveTo(700,720,640,650,600,700);c.stroke();
  grain(c,w,h,9,9);
}},
{id:'balloon',tags:'vehicles nature',name:'Balloon ride',draw(c,w,h,r){
  c.fillStyle=lin(c,0,0,0,h,['#6ec2f0','#b9e2f7','#ffe3c2','#ffc4a8']);c.fillRect(0,0,w,h);
  c.fillStyle=rad(c,140,520,0,300,[[0,'rgba(255,220,150,.8)'],[1,'rgba(255,220,150,0)']]);c.fillRect(0,0,w,h);
  cloud(c,160,150,.9);cloud(c,820,240,.75);cloud(c,700,80,.5);
  poly(c,[[0,560],[150,400],[260,480],[420,330],[600,520],[760,380],[960,540],[960,720],[0,720]],lin(c,0,330,0,620,['#a7b8e0','#7b8fc8']));
  poly(c,[[400,350],[420,330],[442,352],[430,360],[418,350],[410,362]],'#fff');poly(c,[[742,396],[760,380],[780,398],[768,404],[758,396],[750,406]],'#fff');
  c.beginPath();c.moveTo(0,620);c.bezierCurveTo(300,560,600,640,960,580);c.lineTo(960,720);c.lineTo(0,720);c.closePath();c.fillStyle=lin(c,0,570,0,720,['#9ad35a','#4c9a2a']);c.fill();
  for(let i=0;i<9;i++){const x=40+i*110+r()*30,y=640+r()*40;c.fillStyle='#6b4423';c.fillRect(x-4,y,8,26);circ(c,x,y-8,22,rad(c,x,y-8,3,24,['#5fbf4a','#2b7a2b'],x-6,y-16))}
  // balloon envelope
  const env=()=>{c.beginPath();c.moveTo(480,520);c.bezierCurveTo(400,470,300,380,300,260);c.bezierCurveTo(300,140,390,70,480,70);c.bezierCurveTo(570,70,660,140,660,260);c.bezierCurveTo(660,380,560,470,480,520);c.closePath()};
  c.strokeStyle='#5b3a1e';c.lineWidth=3;[[440,500,446,580],[520,500,514,580],[470,515,466,580],[490,515,494,580]].forEach(([a,b,x,y])=>{c.beginPath();c.moveTo(a,b);c.lineTo(x,y);c.stroke()});
  env();c.save();c.clip();const cols=['#e63946','#ffd23f','#2a9d8f','#f4a261','#457b9d','#ffd23f','#e63946'];
  for(let i=0;i<7;i++){c.beginPath();c.ellipse(480,290,(7-i)*26,240,0,0,TAU);c.fillStyle=cols[i];c.fill()}
  c.fillStyle=rad(c,410,190,10,330,[[0,'rgba(255,255,255,.45)'],[.45,'rgba(255,255,255,0)'],[1,'rgba(40,0,40,.35)']]);c.fillRect(280,60,400,470);c.restore();
  c.fillStyle='#c1121f';c.fillRect(452,505,56,14);
  c.fillStyle=lin(c,440,0,520,0,['#b5793f','#8a5426']);c.fillRect(440,578,80,58);
  c.strokeStyle='rgba(60,30,10,.55)';c.lineWidth=3;for(let y=590;y<636;y+=12){c.beginPath();c.moveTo(440,y);c.lineTo(520,y);c.stroke()}for(let x=452;x<520;x+=14){c.beginPath();c.moveTo(x,578);c.lineTo(x,636);c.stroke()}
  c.fillStyle='#6b3f1d';c.fillRect(436,574,88,9);
  c.strokeStyle='#3b3b4f';c.lineWidth=4;c.lineCap='round';[[720,140,1],[770,170,.8],[240,300,.9]].forEach(([x,y,s])=>{c.beginPath();c.moveTo(x-16*s,y-8*s);c.quadraticCurveTo(x-6*s,y-12*s,x,y);c.quadraticCurveTo(x+6*s,y-12*s,x+16*s,y-8*s);c.stroke()});
  grain(c,w,h,9,13);
}}
];

/* ---------- more helpers used by the larger picture set ---------- */
function shade(hex,a){const n=parseInt(hex.slice(1),16),t=a<0?0:255,p=Math.abs(a),m=v=>Math.round(v+(t-v)*p);return`rgb(${m(n>>16)},${m(n>>8&255)},${m(n&255)})`}
function rr(c,x,y,w,h,r){r=Math.min(r,w/2,h/2);c.beginPath();c.moveTo(x+r,y);c.arcTo(x+w,y,x+w,y+h,r);c.arcTo(x+w,y+h,x,y+h,r);c.arcTo(x,y+h,x,y,r);c.arcTo(x,y,x+w,y,r);c.closePath()}
function rrect(c,x,y,w,h,r,f){rr(c,x,y,w,h,r);c.fillStyle=f;c.fill()}
function line(c,pts,col,lw){c.beginPath();pts.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y));c.strokeStyle=col;c.lineWidth=lw;c.lineCap='round';c.lineJoin='round';c.stroke()}
function qline(c,x0,y0,cx,cy,x1,y1,col,lw){c.beginPath();c.moveTo(x0,y0);c.quadraticCurveTo(cx,cy,x1,y1);c.strokeStyle=col;c.lineWidth=lw;c.lineCap='round';c.stroke()}
function sky(c,w,h,cols){c.fillStyle=lin(c,0,0,0,h,cols);c.fillRect(0,0,w,h)}
function hill(c,w,h,y,amp,ph,cols,freq){c.beginPath();c.moveTo(0,h);for(let x=0;x<=w;x+=16)c.lineTo(x,y+Math.sin(x/w*TAU*(freq||1)+ph)*amp);c.lineTo(w,h);c.closePath();c.fillStyle=lin(c,0,y-amp,0,h,cols);c.fill()}
function sunG(c,x,y,r){c.fillStyle=rad(c,x,y,0,r*3.2,[[0,'rgba(255,240,160,.8)'],[1,'rgba(255,240,160,0)']]);c.fillRect(x-r*3.2,y-r*3.2,r*6.4,r*6.4);circ(c,x,y,r,rad(c,x,y,r*.1,r*1.1,['#fff6b0','#ffd23f','#ffae00'],x-r*.3,y-r*.3))}
function moon(c,x,y,r,bg){circ(c,x,y,r*2.6,rad(c,x,y,r,r*2.6,[[0,'rgba(255,250,210,.35)'],[1,'rgba(255,250,210,0)']]));circ(c,x,y,r,rad(c,x,y,r*.1,r,['#fffbe6','#ffe08a'],x-r*.3,y-r*.3));if(bg)circ(c,x+r*.45,y-r*.25,r*.85,bg)}
function stars(c,r,n,w,h){for(let i=0;i<n;i++)circ(c,r()*w,r()*h,.6+r()*2.2,r()<.8?'#fff':'#ffe58a')}
function sparkle(c,x,y,s,f){poly(c,[[x,y-s],[x+s*.22,y-s*.22],[x+s,y],[x+s*.22,y+s*.22],[x,y+s],[x-s*.22,y+s*.22],[x-s,y],[x-s*.22,y-s*.22]],f||'#fff8c4')}
function tree(c,x,y,s,g){g=g||['#6fd66f','#2e8b3e'];c.fillStyle=lin(c,x-14*s,0,x+14*s,0,['#8b5a2b','#5e3a18']);c.fillRect(x-12*s,y-110*s,24*s,110*s);[[0,-150,62],[-42,-120,44],[42,-118,46],[0,-195,44]].forEach(([dx,dy,q])=>circ(c,x+dx*s,y+dy*s,q*s,rad(c,x+dx*s,y+dy*s,3,q*s,g,x+dx*s-q*s*.35,y+dy*s-q*s*.4)))}
function pine(c,x,y,s,g,snow){g=g||['#3fa55b','#1d6b3a'];c.fillStyle='#6b4423';c.fillRect(x-8*s,y-30*s,16*s,30*s);for(let i=0;i<3;i++){const ty=y-30*s-i*42*s,wd=(64-i*15)*s;poly(c,[[x-wd,ty],[x+wd,ty],[x,ty-78*s]],lin(c,x-wd,0,x+wd,0,g));if(snow)poly(c,[[x-wd*.45,ty-44*s],[x+wd*.45,ty-44*s],[x,ty-78*s]],'#fff')}}
function flower(c,x,y,s,petal,center,stem){if(stem)qline(c,x,y,x-8*s,y+45*s,x,y+stem*s,'#3a9a3a',6*s);for(let k=0;k<6;k++)ell(c,x+Math.cos(k*TAU/6)*14*s,y+Math.sin(k*TAU/6)*14*s,12*s,8*s,k*TAU/6,petal);circ(c,x,y,9*s,center||'#ffb703')}
function heart(c,x,y,s,f){c.beginPath();c.moveTo(x,y+s*.9);c.bezierCurveTo(x-s*1.5,y-s*.1,x-s*.8,y-s*1.1,x,y-s*.35);c.bezierCurveTo(x+s*.8,y-s*1.1,x+s*1.5,y-s*.1,x,y+s*.9);c.fillStyle=f;c.fill()}
function mushroom(c,x,y,s,cap,dots){rrect(c,x-22*s,y-70*s,44*s,70*s,14*s,lin(c,x-22*s,0,x+22*s,0,['#fff4e0','#e2cfae']));c.beginPath();c.ellipse(x,y-66*s,72*s,54*s,0,Math.PI,TAU);c.closePath();c.fillStyle=lin(c,0,y-120*s,0,y-66*s,cap||['#ff6b6b','#c1121f']);c.fill();[[-38,-84,10],[0,-104,12],[34,-86,9],[-12,-80,6]].forEach(([dx,dy,q])=>circ(c,x+dx*s,y+dy*s,q*s,dots||'#fff'))}
function bird(c,x,y,s,col){c.beginPath();c.moveTo(x-16*s,y-8*s);c.quadraticCurveTo(x-6*s,y-12*s,x,y);c.quadraticCurveTo(x+6*s,y-12*s,x+16*s,y-8*s);c.strokeStyle=col||'#3b3b4f';c.lineWidth=4*s;c.lineCap='round';c.stroke()}
function castle(c,x,y,s,wall,roof){wall=wall||['#f6efff','#c9b6e8'];roof=roof||['#ff8fab','#c2185b'];
  const W=(px,py,w,h)=>{c.fillStyle=lin(c,x+px*s,0,x+(px+w)*s,0,wall);c.fillRect(x+px*s,y+py*s,w*s,h*s)};
  const R=(px,py,w,hh)=>poly(c,[[x+(px-8)*s,y+py*s],[x+(px+w+8)*s,y+py*s],[x+(px+w/2)*s,y+(py-hh)*s]],lin(c,x+px*s,0,x+(px+w)*s,0,roof));
  const flag=(px,py)=>{line(c,[[x+px*s,y+py*s],[x+px*s,y+(py-42)*s]],'#555',3*s);poly(c,[[x+px*s,y+(py-42)*s],[x+(px+28)*s,y+(py-33)*s],[x+px*s,y+(py-24)*s]],'#ffd23f')};
  const win=(px,py)=>{c.beginPath();c.moveTo(x+(px-12)*s,y+py*s);c.lineTo(x+(px-12)*s,y+(py-18)*s);c.arc(x+px*s,y+(py-18)*s,12*s,Math.PI,0);c.lineTo(x+(px+12)*s,y+py*s);c.closePath();c.fillStyle='#5aa9e6';c.fill()};
  W(-150,-180,300,180);for(let i=-150;i<150;i+=34)W(i,-200,20,22);
  W(-215,-265,72,265);W(143,-265,72,265);R(-215,-265,72,95);R(143,-265,72,95);flag(-179,-360);flag(179,-360);
  W(-48,-340,96,160);R(-48,-340,96,125);flag(0,-465);
  c.beginPath();c.moveTo(x-36*s,y);c.lineTo(x-36*s,y-60*s);c.arc(x,y-60*s,36*s,Math.PI,0);c.lineTo(x+36*s,y);c.closePath();c.fillStyle=lin(c,0,y-96*s,0,y,['#a0622d','#6b3f1d']);c.fill();
  win(-179,-150);win(179,-150);win(0,-250);win(-95,-95);win(95,-95)}
/* A cheerful cartoon person. x,y = between the feet; s = scale (1 is about 330px tall).
   o: skin, hair, style (short|long|buns|curly|pony), top, bottom, dress, gown:[light,dark], tail:[light,dark],
   crown, wings:[a,b], arms: down|up|out|wave or {l:[x,y],r:[x,y]}. Returns the hands in picture coordinates. */
function person(c,x,y,s,o){o=Object.assign({skin:'#f1c27d',hair:'#4a2c17',style:'short',top:'#ff5a5f',bottom:'#3a6ea5',shoes:'#3b3b4f',arms:'down'},o);
  const P={down:{l:[-64,-82],r:[64,-82]},up:{l:[-82,-262],r:[82,-262]},out:{l:[-118,-160],r:[118,-160]},wave:{l:[-64,-82],r:[86,-262]}},A=typeof o.arms==='string'?P[o.arms]:o.arms;
  c.save();c.translate(x,y);c.scale(s,s);
  if(o.wings)[-1,1].forEach(d=>{ell(c,d*82,-215,78,44,d*-.55,o.wings[0]);ell(c,d*66,-140,56,30,d*.5,o.wings[1]||o.wings[0])});
  if(o.style==='long'){c.beginPath();c.moveTo(-70,-250);c.quadraticCurveTo(-92,-150,-62,-120);c.lineTo(62,-120);c.quadraticCurveTo(92,-150,70,-250);c.closePath();c.fillStyle=o.hair;c.fill()}
  const arm=(sx,[hx,hy])=>{line(c,[[sx,-165],[hx,hy]],o.skin,20);line(c,[[sx,-165],[sx+(hx-sx)*.38,-165+(hy+165)*.38]],o.gown?o.gown[0]:o.dress||o.top,26);circ(c,hx,hy,13,o.skin)};
  if(o.tail){c.beginPath();c.moveTo(-40,-125);c.bezierCurveTo(-55,-40,0,-10,48,-6);c.lineTo(64,-6);c.bezierCurveTo(40,-40,50,-90,40,-125);c.closePath();c.fillStyle=lin(c,-40,0,50,0,o.tail);c.fill();
    poly(c,[[50,-10],[110,-48],[96,4],[118,40],[50,4]],lin(c,50,-40,118,40,o.tail));c.strokeStyle='rgba(255,255,255,.35)';c.lineWidth=4;for(let i=0;i<4;i++){c.beginPath();c.arc(-10+i*12,-100+i*22,14,.2,2.6);c.stroke()}}
  else if(o.gown){c.beginPath();c.moveTo(-32,-128);c.bezierCurveTo(-60,-90,-120,-30,-135,0);c.lineTo(135,0);c.bezierCurveTo(120,-30,60,-90,32,-128);c.closePath();c.fillStyle=lin(c,-135,0,135,0,[o.gown[1],o.gown[0],o.gown[1]]);c.fill();
    for(let i=-120;i<=120;i+=30)circ(c,i,0,16,o.gown[0]);line(c,[[-70,-50],[-30,-90],[0,-60],[30,-90],[70,-50]],'rgba(255,255,255,.6)',6)}
  else{const leg=o.dress?o.skin:o.bottom;rrect(c,-34,-100,28,96,12,leg);rrect(c,6,-100,28,96,12,leg);ell(c,-22,-6,24,12,0,o.shoes);ell(c,22,-6,24,12,0,o.shoes)}
  [-46,46].forEach((sx,i)=>arm(sx,i?A.r:A.l));
  if(o.dress&&!o.gown)poly(c,[[-38,-180],[38,-180],[72,-62],[-72,-62]],lin(c,-72,0,72,0,[shade(o.dress,-.15),o.dress,shade(o.dress,-.15)]));
  else if(o.gown){rrect(c,-36,-182,72,62,18,o.gown[0]);circ(c,-44,-170,18,o.gown[0]);circ(c,44,-170,18,o.gown[0])}
  else rrect(c,-42,-182,84,o.tail?62:92,22,o.top);
  c.fillStyle=o.skin;c.fillRect(-11,-198,22,22);
  circ(c,-60,-240,13,o.skin);circ(c,60,-240,13,o.skin);
  circ(c,0,-245,64,rad(c,0,-245,8,66,[shade(o.skin,.12),o.skin],-18,-268));
  const cap=()=>{c.beginPath();c.ellipse(0,-258,72,58,0,Math.PI,TAU);c.lineTo(68,-244);c.quadraticCurveTo(34,-274,0,-266);c.quadraticCurveTo(-34,-274,-68,-244);c.closePath();c.fillStyle=o.hair;c.fill()};
  if(o.style==='curly'){for(let a=Math.PI*1.08;a<=Math.PI*1.93;a+=.24)circ(c,Math.cos(a)*66,-252+Math.sin(a)*62,30,o.hair);[-1,1].forEach(d=>{circ(c,d*80,-232,26,o.hair);circ(c,d*76,-200,22,o.hair)})}
  else{cap();if(o.style==='long')[-1,1].forEach(d=>ell(c,d*62,-205,14,50,0,o.hair));if(o.style==='buns')[-1,1].forEach(d=>circ(c,d*50,-302,28,o.hair));if(o.style==='pony')ell(c,78,-262,22,52,-.5,o.hair)}
  [-24,24].forEach(dx=>{ell(c,dx,-232,13,16,0,'#1f140d');circ(c,dx-5,-238,4.5,'#fff')});
  ell(c,-40,-210,12,7,0,'rgba(255,110,140,.45)');ell(c,40,-210,12,7,0,'rgba(255,110,140,.45)');
  c.beginPath();c.arc(0,-216,14,.2*Math.PI,.8*Math.PI);c.strokeStyle='#7a3b2e';c.lineWidth=4;c.lineCap='round';c.stroke();
  if(o.crown){poly(c,[[-36,-292],[-36,-326],[-18,-306],[0,-336],[18,-306],[36,-326],[36,-292]],lin(c,-36,0,36,0,['#ffe680','#f4b400','#ffe680']));circ(c,0,-304,6,'#e63970');circ(c,-22,-300,4,'#3fa7f5');circ(c,22,-300,4,'#3fa7f5')}
  c.restore();const h=p=>[x+p[0]*s,y+p[1]*s];return{l:h(A.l),r:h(A.r)}}
