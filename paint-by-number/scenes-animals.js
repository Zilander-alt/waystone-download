/* Animal pictures. Uses the helpers in scenes.js. */
SCENES.push(
{id:'puppy',name:'Puppy pal',tags:'animals',draw(c,w,h,r){
  sky(c,w,h,['#7cc8f7','#c4e8fb','#e9f7ff']);cloud(c,700,110,.8);cloud(c,250,80,.55);
  hill(c,w,h,520,14,0,['#8edc6a','#4ea93a']);
  // dog house
  rrect(c,60,300,250,250,10,lin(c,60,0,310,0,['#4d8bf5','#2f63c4']));poly(c,[[35,310],[185,190],[335,310]],lin(c,0,190,0,310,['#ff6b6b','#c1121f']));
  c.beginPath();c.moveTo(130,550);c.lineTo(130,440);c.arc(185,440,55,Math.PI,0);c.lineTo(240,550);c.closePath();c.fillStyle='#22304a';c.fill();
  // ball
  circ(c,820,600,48,rad(c,820,600,4,50,['#ff8a8a','#e63946','#a4161a'],805,585));line(c,[[776,590],[864,610]],'#fff',8);
  // puppy
  ell(c,520,640,150,24,0,'rgba(40,80,20,.25)');
  qline(c,630,560,720,520,700,440,'#c8873e',26);
  ell(c,540,540,130,110,0,rad(c,540,540,10,140,['#f1c27d','#d9954a'],500,500));
  ell(c,520,580,60,70,0,'#fff3df');
  [[450,630],[600,630]].forEach(([x,y])=>{ell(c,x,y,46,26,0,'#f1c27d');[-14,0,14].forEach(d=>line(c,[[x+d,y-6],[x+d,y+12]],'#b77a3c',3))});
  circ(c,510,320,120,rad(c,510,320,10,125,['#f6d29c','#e0a35d'],470,280));
  ell(c,395,340,44,95,.35,lin(c,0,250,0,430,['#8a5426','#5c3415']));ell(c,625,340,44,95,-.35,lin(c,0,250,0,430,['#8a5426','#5c3415']));
  ell(c,560,280,46,40,0,'#c8873e');
  ell(c,510,380,72,52,0,'#fff3df');
  [[465,300],[555,300]].forEach(([x,y])=>{circ(c,x,y,17,'#2b1d14');circ(c,x-5,y-6,6,'#fff')});
  ell(c,510,355,24,17,0,'#2b1d14');circ(c,503,350,5,'#666');
  c.beginPath();c.moveTo(510,372);c.quadraticCurveTo(495,400,478,392);c.moveTo(510,372);c.quadraticCurveTo(525,400,542,392);c.strokeStyle='#2b1d14';c.lineWidth=4;c.stroke();
  ell(c,512,410,16,22,0,'#ff7aa2');
  rrect(c,420,430,180,24,12,'#e63946');circ(c,510,465,16,'#ffd23f');
  grain(c,w,h,9,21);
}},
{id:'owl',name:'Night owl',tags:'animals nature',draw(c,w,h,r){
  sky(c,w,h,['#0d1b4c','#24346f','#3f4c8a']);stars(c,r,140,w,h*.8);moon(c,780,150,80);
  for(let i=0;i<4;i++)pine(c,80+i*260+r()*60,h,1.3,['#1d3557','#0f2238']);
  c.beginPath();c.moveTo(0,520);c.quadraticCurveTo(480,470,960,540);c.lineTo(960,570);c.quadraticCurveTo(480,500,0,555);c.closePath();c.fillStyle=lin(c,0,480,0,560,['#8b5a2b','#5e3a18']);c.fill();
  [[120,510],[820,520],[900,535]].forEach(([x,y],i)=>ell(c,x,y-14,34,14,i?.4:-.4,'#3fa55b'));
  // owl
  ell(c,480,360,150,170,0,rad(c,480,330,10,180,['#b98552','#7a4b26'],440,300));
  ell(c,480,410,95,110,0,'#f0d9b0');
  for(let y=360;y<500;y+=28)for(let x=420;x<=540;x+=30)c.beginPath(),c.moveTo(x-9,y),c.lineTo(x,y+9),c.lineTo(x+9,y),c.strokeStyle='#b98552',c.lineWidth=4,c.stroke();
  ell(c,350,390,48,110,.25,lin(c,0,290,0,500,['#8b5a2b','#5c3415']));ell(c,610,390,48,110,-.25,lin(c,0,290,0,500,['#8b5a2b','#5c3415']));
  poly(c,[[350,215],[372,140],[420,200]],'#7a4b26');poly(c,[[610,215],[588,140],[540,200]],'#7a4b26');
  [[420,270],[540,270]].forEach(([x,y])=>{circ(c,x,y,58,'#f7e1b5');circ(c,x,y,44,rad(c,x,y,4,46,['#ffe066','#f4a300']));circ(c,x,y,24,'#1a1a1a');circ(c,x-9,y-10,8,'#fff')});
  poly(c,[[462,315],[498,315],[480,355]],'#f4a300');
  [[440,525],[520,525]].forEach(([x,y])=>[-14,0,14].forEach(d=>ell(c,x+d,y,8,16,0,'#f4a300')));
  grain(c,w,h,8,22);
}},
{id:'lion',name:'Little lion',tags:'animals',draw(c,w,h,r){
  sky(c,w,h,['#ffcf7a','#ffe7b0','#fff3d6']);sunG(c,180,140,70);
  hill(c,w,h,520,18,1,['#e6c35c','#c49a2c']);
  c.fillStyle='#6b4423';c.fillRect(800,300,26,240);ell(c,813,300,140,36,0,'#4c9a2a');ell(c,780,275,90,26,0,'#6fbf4a');
  for(let i=0;i<40;i++){const x=r()*w,y=540+r()*170;line(c,[[x,y],[x-6,y-22]],'#b08a24',4);line(c,[[x,y],[x+6,y-20]],'#d6b23c',4)}
  // body
  ell(c,480,560,170,100,0,rad(c,480,540,10,180,['#ffcf6e','#e7a23a']));
  [[380,640],[580,640]].forEach(([x,y])=>ell(c,x,y,52,28,0,'#ffcf6e'));
  qline(c,640,560,760,520,730,440,'#e7a23a',22);circ(c,730,430,26,'#a0522d');
  // mane
  for(let i=0;i<18;i++){const a=i/18*TAU;ell(c,480+Math.cos(a)*150,320+Math.sin(a)*140,62,40,a,i%2?'#c4622d':'#a0441c')}
  circ(c,480,320,150,'#b5521f');
  circ(c,385,215,34,'#ffcf6e');circ(c,575,215,34,'#ffcf6e');circ(c,385,215,18,'#f7a68c');circ(c,575,215,18,'#f7a68c');
  circ(c,480,320,115,rad(c,480,320,10,120,['#ffdc8a','#f0b44a'],450,290));
  ell(c,445,375,42,34,0,'#fff3df');ell(c,515,375,42,34,0,'#fff3df');
  [[430,300],[530,300]].forEach(([x,y])=>{circ(c,x,y,16,'#2b1d14');circ(c,x-5,y-5,5,'#fff')});
  poly(c,[[455,345],[505,345],[480,372]],'#7a3b2e');
  c.beginPath();c.moveTo(480,372);c.quadraticCurveTo(470,398,450,392);c.moveTo(480,372);c.quadraticCurveTo(490,398,510,392);c.strokeStyle='#7a3b2e';c.lineWidth=4;c.stroke();
  [[430,370],[420,385],[540,370],[550,385]].forEach(([x,y])=>circ(c,x,y,3,'#a0441c'));
  grain(c,w,h,9,23);
}},
{id:'elephant',name:'Splashy elephant',tags:'animals',draw(c,w,h,r){
  sky(c,w,h,['#68c3f2','#b8e4fa','#f2fbff']);cloud(c,180,100,.8);cloud(c,820,160,.6);
  hill(c,w,h,470,10,0,['#c8e27a','#8dbb3c']);
  ell(c,250,640,260,60,0,lin(c,0,580,0,700,['#58c4ec','#1f88c9']));ell(c,200,630,120,16,0,'rgba(255,255,255,.4)');
  // elephant
  [[480,560],[540,575],[700,560],[760,575]].forEach(([x,y])=>{rrect(c,x-34,y-80,68,110,20,lin(c,x-34,0,x+34,0,['#a7b4c6','#7d8ba1']));[-16,0,16].forEach(d=>ell(c,x+d,y+26,8,6,0,'#eef2f6'))});
  ell(c,620,450,210,140,0,rad(c,600,420,10,220,['#b9c5d6','#8e9bb0']));
  qline(c,820,450,860,440,850,500,'#8e9bb0',16);
  circ(c,430,360,110,rad(c,410,330,10,115,['#c3cede','#93a1b6']));
  ell(c,530,380,90,120,.15,lin(c,0,260,0,500,['#9aa8bd','#7a889e']));ell(c,530,380,64,92,.15,'#f2b8c6');
  c.beginPath();c.moveTo(350,400);c.bezierCurveTo(300,470,240,480,230,380);c.bezierCurveTo(228,330,270,300,262,250);c.lineWidth=46;c.strokeStyle='#a3b0c4';c.lineCap='round';c.stroke();
  poly(c,[[390,440],[350,480],[372,440]],'#fffdf5');
  circ(c,420,330,15,'#2b1d14');circ(c,415,325,5,'#fff');ell(c,455,370,14,8,0,'rgba(255,120,150,.5)');
  for(let i=0;i<24;i++){const a=-1.9+r()*1.4,d=40+r()*190;circ(c,262+Math.cos(a)*d,250+Math.sin(a)*d*.9,5+r()*9,i%2?'#7fd3f7':'#b9ecff')}
  grain(c,w,h,8,24);
}},
{id:'bunny',name:'Garden bunny',tags:'animals nature',draw(c,w,h,r){
  sky(c,w,h,['#8fd3ff','#cdeeff','#f5fcff']);cloud(c,760,110,.75);sunG(c,140,110,55);
  for(let x=-10;x<w;x+=70){rrect(c,x,330,40,190,8,'#c98d52');poly(c,[[x,335],[x+20,300],[x+40,335]],'#c98d52')}c.fillStyle='#a8703a';c.fillRect(0,380,w,22);c.fillRect(0,460,w,22);
  c.fillStyle=lin(c,0,500,0,720,['#7fd06a','#3f9a3a']);c.fillRect(0,500,w,220);
  ell(c,230,640,200,40,0,'#7a4b26');ell(c,780,640,170,40,0,'#7a4b26');
  [[120,630],[200,620],[290,632],[700,628],[790,620],[870,632]].forEach(([x,y])=>{poly(c,[[x-16,y],[x+16,y],[x,y+60]],lin(c,0,y,0,y+60,['#ff9f43','#e8590c']));[[-14,-1],[0,0],[14,1]].forEach(([d,a])=>ell(c,x+d,y-24,9,26,a*.4,'#3fa55b'))});
  flower(c,60,520,1.1,'#ff8fab',0,0);flower(c,920,515,1.1,'#ffd23f','#ff7b00');
  // bunny
  ell(c,480,660,120,20,0,'rgba(30,70,20,.25)');
  ell(c,480,560,120,110,0,rad(c,470,530,10,130,['#ffffff','#d9dde6']));circ(c,600,600,28,'#fff');
  ell(c,420,140,34,110,-.15,'#eef0f5');ell(c,540,140,34,110,.15,'#eef0f5');ell(c,420,150,18,85,-.15,'#ffb3c6');ell(c,540,150,18,85,.15,'#ffb3c6');
  circ(c,480,330,105,rad(c,470,300,10,110,['#ffffff','#dfe3ea']));
  [[440,315],[520,315]].forEach(([x,y])=>{ell(c,x,y,14,18,0,'#2b1d14');circ(c,x-4,y-6,5,'#fff')});
  heart(c,480,355,13,'#ff7aa2');ell(c,415,370,16,9,0,'rgba(255,120,150,.4)');ell(c,545,370,16,9,0,'rgba(255,120,150,.4)');
  c.beginPath();c.moveTo(480,365);c.quadraticCurveTo(470,385,455,380);c.moveTo(480,365);c.quadraticCurveTo(490,385,505,380);c.strokeStyle='#7a3b2e';c.lineWidth=4;c.stroke();
  c.save();c.translate(490,520);c.rotate(-.6);poly(c,[[-16,0],[16,0],[0,90]],lin(c,0,0,0,90,['#ff9f43','#e8590c']));[[-12,-.3],[0,0],[12,.3]].forEach(([d,a])=>ell(c,d,-24,8,26,a,'#3fa55b'));c.restore();
  ell(c,430,520,30,22,0,'#fff');ell(c,540,525,30,22,0,'#fff');
  grain(c,w,h,8,25);
}},
{id:'penguins',name:'Penguin pals',tags:'animals ocean',draw(c,w,h,r){
  sky(c,w,h,['#9ad7f5','#d6f0fb','#f4fbff']);
  poly(c,[[0,330],[160,220],[300,330]],lin(c,0,220,0,330,['#ffffff','#cfe3f2']));poly(c,[[600,330],[780,190],[960,330]],lin(c,0,190,0,330,['#ffffff','#cfe3f2']));
  c.fillStyle=lin(c,0,330,0,520,['#2b7ec2','#14508f']);c.fillRect(0,330,w,190);
  for(let i=0;i<14;i++){const x=r()*w,y=350+r()*150;line(c,[[x,y],[x+40,y]],'rgba(255,255,255,.35)',4)}
  c.beginPath();c.moveTo(0,500);c.bezierCurveTo(300,460,600,520,960,480);c.lineTo(960,720);c.lineTo(0,720);c.closePath();c.fillStyle=lin(c,0,470,0,720,['#ffffff','#d5e8f5','#a9cbe6']);c.fill();
  const peng=(x,y,s,scarf)=>{ell(c,x,y,70*s,110*s,0,lin(c,x-70*s,0,x+70*s,0,['#2d3142','#151821']));ell(c,x,y+18*s,48*s,82*s,0,'#fdfdfd');
    ell(c,x-66*s,y+10*s,18*s,60*s,.3,'#22252f');ell(c,x+66*s,y+10*s,18*s,60*s,-.3,'#22252f');
    [[x-22*s],[x+22*s]].forEach(([ex])=>{circ(c,ex,y-55*s,10*s,'#fff');circ(c,ex+2*s,y-55*s,6*s,'#111')});
    poly(c,[[x-14*s,y-38*s],[x+14*s,y-38*s],[x,y-18*s]],'#ff9f1c');ell(c,x-24*s,y+108*s,24*s,10*s,0,'#ff9f1c');ell(c,x+24*s,y+108*s,24*s,10*s,0,'#ff9f1c');
    if(scarf){rrect(c,x-56*s,y-22*s,112*s,22*s,10*s,scarf);rrect(c,x+20*s,y-10*s,22*s,60*s,8*s,scarf)}};
  peng(270,520,1,'#e63946');peng(500,500,1.25,'#4d8bf5');peng(720,540,.85,null);
  for(let i=0;i<40;i++)circ(c,r()*w,r()*330,2+r()*4,'rgba(255,255,255,.9)');
  grain(c,w,h,8,26);
}},
{id:'fox',name:'Autumn fox',tags:'animals nature',draw(c,w,h,r){
  sky(c,w,h,['#9fd3f2','#d4ecf7','#fff1dc']);cloud(c,780,90,.6);
  hill(c,w,h,430,22,0,['#b9c98a','#8aa25a'],1.5);
  [[70,'#e85d04',1],[200,'#ffba08',.75],[790,'#dc2f02',.85],[910,'#f48c06',1.1]].forEach(([x,col,s])=>{c.fillStyle='#5e3a18';c.fillRect(x-10*s,460-150*s,20*s,170*s);[[0,0,70],[-45,25,48],[45,25,48],[0,-55,48]].forEach(([dx,dy,q])=>circ(c,x+dx*s,460-160*s+dy*s,q*s,rad(c,x+dx*s,460-160*s+dy*s,4,q*s,[shade(col,.25),col])))});
  hill(c,w,h,560,10,2,['#c9884a','#8a5426']);
  for(let i=0;i<70;i++){const x=r()*w,y=575+r()*140;if(x>300&&x<700&&y<690)continue;ell(c,x,y,12,7,r()*3,['#e85d04','#ffba08','#dc2f02','#f48c06'][i%4])}
  ell(c,480,668,200,22,0,'rgba(60,30,10,.25)');
  c.beginPath();c.moveTo(560,640);c.bezierCurveTo(760,660,820,500,730,430);c.bezierCurveTo(745,520,690,590,560,600);c.closePath();c.fillStyle=lin(c,560,0,800,0,['#f07a24','#c2410c']);c.fill();
  c.beginPath();c.moveTo(742,452);c.bezierCurveTo(770,480,770,520,752,548);c.bezierCurveTo(752,510,742,480,728,432);c.closePath();c.fillStyle='#fff';c.fill();
  c.beginPath();c.moveTo(380,660);c.bezierCurveTo(360,520,390,400,480,380);c.bezierCurveTo(570,400,600,520,580,660);c.closePath();c.fillStyle=rad(c,470,480,10,200,['#ff9a3c','#e0601a']);c.fill();
  c.beginPath();c.moveTo(430,660);c.bezierCurveTo(420,560,440,450,480,430);c.bezierCurveTo(520,450,540,560,530,660);c.closePath();c.fillStyle='#fff6ea';c.fill();
  [[440,664],[520,664]].forEach(([x,y])=>ell(c,x,y,30,14,0,'#3b2a20'));
  poly(c,[[350,250],[372,110],[450,205]],'#e0601a');poly(c,[[610,250],[588,110],[510,205]],'#e0601a');poly(c,[[367,160],[372,110],[402,150]],'#2b1d14');poly(c,[[593,160],[588,110],[558,150]],'#2b1d14');
  poly(c,[[372,230],[380,160],[425,212]],'#ffd2b0');poly(c,[[588,230],[580,160],[535,212]],'#ffd2b0');
  c.beginPath();c.moveTo(345,280);c.quadraticCurveTo(360,190,480,185);c.quadraticCurveTo(600,190,615,280);c.quadraticCurveTo(580,380,480,440);c.quadraticCurveTo(380,380,345,280);c.fillStyle=rad(c,480,280,10,160,['#ffa24a','#e8590c']);c.fill();
  c.beginPath();c.moveTo(345,295);c.quadraticCurveTo(420,345,480,440);c.quadraticCurveTo(540,345,615,295);c.quadraticCurveTo(550,370,480,365);c.quadraticCurveTo(410,370,345,295);c.fillStyle='#fff6ea';c.fill();
  [[430,285],[530,285]].forEach(([x,y])=>{ell(c,x,y,15,19,0,'#2b1d14');circ(c,x-5,y-6,5,'#fff')});
  ell(c,480,428,18,12,0,'#2b1d14');ell(c,410,335,15,8,0,'rgba(255,120,150,.45)');ell(c,550,335,15,8,0,'rgba(255,120,150,.45)');
  grain(c,w,h,9,27);
}},
{id:'giraffe',name:'Tall giraffe',tags:'animals',draw(c,w,h,r){
  sky(c,w,h,['#ff9e7a','#ffc48a','#ffe3a3']);sunG(c,780,330,80);
  hill(c,w,h,560,10,0,['#e0b25a','#b9862f']);
  c.fillStyle='#4a3020';c.fillRect(150,330,22,240);ell(c,160,330,150,34,0,'#3e6b2a');ell(c,140,305,90,24,0,'#5a8f3a');
  // giraffe
  const body=()=>{c.beginPath();c.ellipse(560,440,150,85,0,0,TAU);c.closePath()};
  [[450,470],[500,480],[620,480],[670,470]].forEach(([x,y])=>{rrect(c,x-15,y,30,190,12,'#f2b84b');ell(c,x,y+190,18,10,0,'#4a3020')});
  c.save();c.translate(450,400);c.rotate(-.35);rrect(c,-38,-330,76,360,30,'#f2b84b');c.restore();
  body();c.fillStyle=lin(c,410,0,710,0,['#ffcb5c','#eda73a']);c.fill();
  c.save();body();c.clip();for(let i=0;i<14;i++)ell(c,430+r()*260,370+r()*140,26+r()*12,20+r()*8,r()*3,'#b5651d');c.restore();
  c.save();c.translate(450,400);c.rotate(-.35);for(let i=0;i<6;i++)ell(c,(i%2?12:-10),-60-i*48,18,14,0,'#b5651d');for(let i=0;i<9;i++)ell(c,36,-20-i*34,10,18,0,'#8a4b16');c.restore();
  qline(c,700,420,750,450,740,520,'#eda73a',10);
  ell(c,350,100,80,52,-.3,lin(c,280,0,420,0,['#ffcb5c','#eda73a']));ell(c,296,128,36,28,-.3,'#f7d9a0');
  [[350,40],[385,48]].forEach(([x,y])=>{line(c,[[x,y+40],[x,y]],'#b5651d',10);circ(c,x,y,12,'#6b3f1d')});
  ell(c,420,70,28,12,.5,'#eda73a');circ(c,352,92,15,'#2b1d14');circ(c,347,87,5,'#fff');circ(c,286,120,4,'#6b3f1d');
  grain(c,w,h,9,28);
}},
{id:'panda',name:'Bamboo panda',tags:'animals',draw(c,w,h,r){
  sky(c,w,h,['#d8f3dc','#b7e4c7','#95d5b2']);
  for(let i=0;i<9;i++){const x=40+i*110+r()*30,col=i%2?'#52b788':'#40916c';c.fillStyle=col;c.fillRect(x,0,24,h);for(let y=60+r()*80;y<h;y+=130)c.fillStyle='#2d6a4f',c.fillRect(x-3,y,30,8);ell(c,x+40,120+i*40%300,34,10,-.4,'#74c69d')}
  c.fillStyle=lin(c,0,560,0,720,['#95d5b2','#52b788']);c.fillRect(0,560,w,160);
  // panda
  ell(c,480,540,170,150,0,rad(c,470,510,10,180,['#ffffff','#dfe3ea']));
  ell(c,380,640,70,46,0,'#1f1f24');ell(c,580,640,70,46,0,'#1f1f24');ell(c,380,646,40,26,0,'#4a4a55');ell(c,580,646,40,26,0,'#4a4a55');
  ell(c,350,500,50,90,.5,'#1f1f24');ell(c,610,470,50,90,-.9,'#1f1f24');
  c.fillStyle='#5aa469';c.save();c.translate(640,420);c.rotate(.25);c.fillRect(-12,-260,24,420);for(let y=-200;y<140;y+=90)c.fillStyle='#2d6a4f',c.fillRect(-15,y,30,8);c.restore();
  ell(c,700,190,40,12,-.6,'#74c69d');ell(c,610,170,40,12,.6,'#74c69d');
  circ(c,380,170,46,'#1f1f24');circ(c,580,170,46,'#1f1f24');
  circ(c,480,280,140,rad(c,470,250,10,145,['#ffffff','#e3e6ec']));
  ell(c,425,280,36,46,-.5,'#1f1f24');ell(c,535,280,36,46,.5,'#1f1f24');
  [[430,282],[530,282]].forEach(([x,y])=>{circ(c,x,y,12,'#fff');circ(c,x+2,y,7,'#111')});
  ell(c,480,335,22,15,0,'#1f1f24');c.beginPath();c.arc(468,352,12,.2,Math.PI*.9);c.arc(492,352,12,Math.PI*.1,Math.PI*.8);c.strokeStyle='#1f1f24';c.lineWidth=4;c.stroke();
  ell(c,400,330,16,9,0,'rgba(255,120,150,.4)');ell(c,560,330,16,9,0,'rgba(255,120,150,.4)');
  grain(c,w,h,8,29);
}},
{id:'butterfly',name:'Butterfly garden',tags:'animals nature',draw(c,w,h,r){
  sky(c,w,h,['#a5dcff','#dff3ff','#fff8e7']);cloud(c,150,100,.6);cloud(c,830,90,.5);
  hill(c,w,h,560,10,1,['#86d06a','#3f9a3a']);
  for(let i=0;i<12;i++)flower(c,40+i*80+r()*20,560+r()*40,1.4+r()*.5,['#ff8fab','#ffd23f','#c77dff','#ff924c'][i%4],'#ff7b00',140);
  const wing=(x,y,rx,ry,a,cols)=>ell(c,x,y,rx,ry,a,rad(c,x,y,5,Math.max(rx,ry),cols));
  wing(345,250,170,120,-.5,['#ffe066','#ff8c42','#e63946']);wing(615,250,170,120,.5,['#ffe066','#ff8c42','#e63946']);
  wing(370,420,110,90,.5,['#ffd6a5','#ff6b9a','#b5179e']);wing(590,420,110,90,-.5,['#ffd6a5','#ff6b9a','#b5179e']);
  [[300,220,40],[660,220,40],[380,420,28],[580,420,28]].forEach(([x,y,q])=>{circ(c,x,y,q,'#fff');circ(c,x,y,q*.55,'#4d8bf5')});
  [[220,300],[740,300],[420,160],[540,160]].forEach(([x,y])=>circ(c,x,y,14,'#2b2d42'));
  ell(c,480,330,26,150,0,lin(c,454,0,506,0,['#3a3d5c','#1f2133']));circ(c,480,170,34,'#2b2d42');
  [[440,170],[520,170]].forEach(([x])=>{circ(c,x+(x<480?14:-14),165,8,'#fff');circ(c,x+(x<480?16:-16),165,4,'#111')});
  qline(c,465,140,440,80,410,60,'#2b2d42',6);qline(c,495,140,520,80,550,60,'#2b2d42',6);circ(c,410,60,10,'#2b2d42');circ(c,550,60,10,'#2b2d42');
  grain(c,w,h,8,30);
}},
{id:'frog',name:'Lily pad frog',tags:'animals nature',draw(c,w,h,r){
  sky(c,w,h,['#bfe9ff','#dff6ff']);c.fillStyle=lin(c,0,260,0,720,['#5fc7c9','#2a8f9e','#14606e']);c.fillRect(0,260,w,460);
  for(let i=0;i<10;i++){const x=20+i*30;line(c,[[x,300],[x+r()*10,60+r()*80]],'#3f9a3a',8);ell(c,x+4,90+r()*60,9,34,0,'#7a4b26')}
  for(let i=0;i<18;i++){const x=r()*w,y=300+r()*400;line(c,[[x,y],[x+60,y]],'rgba(255,255,255,.25)',4)}
  const pad=(x,y,rx,ry)=>{c.beginPath();c.ellipse(x,y,rx,ry,0,.2,TAU-.2);c.lineTo(x,y);c.closePath();c.fillStyle=lin(c,0,y-ry,0,y+ry,['#7ed957','#3a9a3a']);c.fill()};
  pad(480,560,260,90);pad(160,420,110,40);pad(820,400,130,46);pad(800,640,100,36);
  const lotus=(x,y,s)=>{for(let k=-2;k<=2;k++)ell(c,x+k*16*s,y-22*s,14*s,40*s,k*.35,lin(c,0,y-60*s,0,y,['#ffd6e7','#ff6fa5']));circ(c,x,y-12*s,10*s,'#ffd23f')};
  lotus(820,390,1.2);lotus(160,410,1);
  // frog
  ell(c,480,500,150,100,0,rad(c,470,470,10,160,['#8ee05a','#3aa63a']));ell(c,480,520,90,60,0,'#e6f7b0');
  ell(c,340,560,70,30,.3,'#3aa63a');ell(c,620,560,70,30,-.3,'#3aa63a');[[300,580],[660,580]].forEach(([x,y])=>[-18,0,18].forEach(d=>circ(c,x+d,y,10,'#3aa63a')));
  [[400,390],[560,390]].forEach(([x,y])=>{circ(c,x,y,54,'#5fc44a');circ(c,x,y,36,'#fff');circ(c,x+4,y+2,20,'#1a1a1a');circ(c,x-4,y-8,7,'#fff')});
  c.beginPath();c.arc(480,450,70,.15*Math.PI,.85*Math.PI);c.strokeStyle='#2b6b2b';c.lineWidth=6;c.stroke();
  ell(c,400,470,16,9,0,'rgba(255,120,150,.5)');ell(c,560,470,16,9,0,'rgba(255,120,150,.5)');
  ell(c,700,170,50,12,.2,'rgba(180,230,255,.8)');ell(c,700,195,50,12,-.2,'rgba(180,230,255,.8)');line(c,[[650,185],[770,180]],'#4d8bf5',10);
  grain(c,w,h,8,31);
}},
{id:'whale',name:'Happy whale',tags:'animals ocean',draw(c,w,h,r){
  sky(c,w,h,['#5ec2f2','#b5e5fb','#e6f7ff']);sunG(c,820,110,60);cloud(c,200,120,.7);bird(c,640,90,1.4);bird(c,700,130,1);
  c.fillStyle=lin(c,0,380,0,720,['#2b9bd8','#1868a8','#0c3f75']);c.fillRect(0,380,w,340);
  for(let i=0;i<40;i++){const x=r()*w,y=400+r()*300;c.beginPath();c.arc(x,y+20,24,-2.2,-.95);c.strokeStyle='rgba(255,255,255,.45)';c.lineWidth=4;c.stroke()}
  // whale
  c.beginPath();c.moveTo(220,430);c.bezierCurveTo(220,250,560,230,660,360);c.bezierCurveTo(720,430,780,420,820,360);c.lineTo(870,300);c.lineTo(860,400);c.lineTo(920,420);c.lineTo(840,450);c.bezierCurveTo(780,520,600,560,400,540);c.bezierCurveTo(280,530,220,500,220,430);c.closePath();
  c.fillStyle=lin(c,0,250,0,560,['#5aa7ff','#2f6fd6']);c.fill();
  c.save();c.clip();c.fillStyle='#d8ecff';c.beginPath();c.ellipse(420,540,230,80,0,0,TAU);c.fill();c.strokeStyle='#a8cdf5';c.lineWidth=6;for(let i=0;i<5;i++){c.beginPath();c.moveTo(250+i*50,480);c.lineTo(260+i*50,560);c.stroke()}c.restore();
  ell(c,470,450,70,26,.5,'#2f6fd6');
  circ(c,320,398,24,'#fff');circ(c,325,401,15,'#111');circ(c,320,394,5,'#fff');ell(c,300,435,18,10,0,'rgba(255,120,150,.5)');
  c.beginPath();c.arc(290,430,40,.1*Math.PI,.55*Math.PI);c.strokeStyle='#173f87';c.lineWidth=5;c.stroke();
  qline(c,380,280,370,200,330,140,'#bfe9ff',14);qline(c,380,280,400,200,440,150,'#bfe9ff',14);
  for(let i=0;i<10;i++)circ(c,330+r()*120,120+r()*60,6+r()*8,'#d8f3ff');
  grain(c,w,h,8,32);
}},
{id:'turtle',name:'Sea turtle',tags:'animals ocean',draw(c,w,h,r){
  sky(c,w,h,['#5fd8f0','#1f9bd1','#0d4f8f']);
  c.save();c.globalCompositeOperation='lighter';for(let i=0;i<5;i++){const x=80+i*200;poly(c,[[x,0],[x+60,0],[x+180,h],[x+50,h]],'rgba(255,255,255,.06)')}c.restore();
  c.beginPath();c.moveTo(0,620);c.bezierCurveTo(300,590,600,650,960,610);c.lineTo(960,720);c.lineTo(0,720);c.closePath();c.fillStyle=lin(c,0,600,0,720,['#f3d9a4','#cfa265']);c.fill();
  [[80,'#2fa84f'],[140,'#4cc26a'],[860,'#2fa84f'],[910,'#4cc26a']].forEach(([x,col],i)=>{c.strokeStyle=col;c.lineWidth=16;c.lineCap='round';c.beginPath();c.moveTo(x,700);for(let y=700;y>400+i*30;y-=10)c.lineTo(x+Math.sin(y/40+i)*20,y);c.stroke()});
  // turtle
  [[330,300,-.7],[620,280,.7],[360,500,.6],[600,510,-.5]].forEach(([x,y,a])=>ell(c,x,y,90,34,a,lin(c,x-90,0,x+90,0,['#8fd17a','#4f9a3c'])));
  circ(c,720,390,64,rad(c,710,375,5,66,['#a6e08f','#5fae4a']));circ(c,745,375,16,'#1a1a1a');circ(c,740,369,5,'#fff');c.beginPath();c.arc(740,405,22,.1,1.3);c.strokeStyle='#2b6b2b';c.lineWidth=5;c.stroke();
  ell(c,470,400,210,150,0,rad(c,450,360,10,220,['#c98d3e','#8a5426']));
  c.save();c.beginPath();c.ellipse(470,400,190,135,0,0,TAU);c.clip();c.strokeStyle='#f2c46d';c.lineWidth=8;
  const hex=(x,y,q)=>{c.beginPath();for(let k=0;k<6;k++){const a=k*TAU/6;k?c.lineTo(x+Math.cos(a)*q,y+Math.sin(a)*q):c.moveTo(x+Math.cos(a)*q,y+Math.sin(a)*q)}c.closePath();c.fillStyle='#a8692e';c.fill();c.stroke()};
  hex(470,400,58);for(let k=0;k<6;k++)hex(470+Math.cos(k*TAU/6+TAU/12)*112,400+Math.sin(k*TAU/12*2+TAU/12)*102,52);c.restore();
  for(let i=0;i<14;i++){const x=720+r()*180,y=100+r()*250,q=5+r()*12;c.strokeStyle='rgba(255,255,255,.7)';c.lineWidth=3;c.beginPath();c.arc(x,y,q,0,TAU);c.stroke()}
  const fish=(x,y,s,col)=>{poly(c,[[x-40*s,y],[x-62*s,y-18*s],[x-62*s,y+18*s]],col);ell(c,x,y,44*s,22*s,0,col);circ(c,x+22*s,y-4*s,5*s,'#111')};
  fish(150,180,1.2,'#ffd23f');fish(220,240,.9,'#ff8c42');fish(130,290,1,'#ff5a8a');
  grain(c,w,h,8,33);
}}
);
