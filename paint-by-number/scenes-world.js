/* People, nature and vehicle pictures. Uses the helpers in scenes.js. */
SCENES.push(
{id:'kite',name:'Kite day',tags:'people nature',draw(c,w,h,r){
  sky(c,w,h,['#5bb8f5','#a8dcfa','#e3f5ff']);cloud(c,200,120,.8);cloud(c,560,200,.55);
  hill(c,w,h,520,40,2.2,['#9be08a','#4c9a2a'],.7);
  tree(c,830,560,1.1);for(let i=0;i<24;i++)flower(c,r()*w,600+r()*110,.7,['#fff','#ffd23f','#ff8fab'][i%3]);
  const hd=person(c,300,660,1.05,{skin:'#e0ac69',hair:'#2b1d14',style:'short',top:'#4d8bf5',bottom:'#3a3d5c',shoes:'#e63946',arms:{l:[-60,-90],r:[88,-250]}});
  const kx=720,ky=150;
  qline(c,hd.r[0],hd.r[1],520,260,kx,ky+90,'rgba(60,60,60,.8)',3);
  poly(c,[[kx,ky-90],[kx+70,ky],[kx,ky+90],[kx-70,ky]],'#ff5a5f');poly(c,[[kx,ky-90],[kx+70,ky],[kx,ky]],'#ffd23f');poly(c,[[kx,ky],[kx-70,ky],[kx,ky+90]],'#ffd23f');
  line(c,[[kx,ky-90],[kx,ky+90]],'#8a5426',4);line(c,[[kx-70,ky],[kx+70,ky]],'#8a5426',4);
  qline(c,kx,ky+90,kx-30,ky+170,kx+10,ky+250,'#555',3);[[kx-18,ky+140,'#4d8bf5'],[kx-12,ky+200,'#3bb273'],[kx+6,ky+245,'#c77dff']].forEach(([x,y,col])=>{poly(c,[[x-18,y-10],[x,y],[x-18,y+10]],col);poly(c,[[x+18,y-10],[x,y],[x+18,y+10]],col)});
  grain(c,w,h,8,61);
}},
{id:'astronaut',name:'Astronaut',tags:'people vehicles',draw(c,w,h,r){
  sky(c,w,h,['#06102e','#14235a','#2b1d5c']);stars(c,r,200,w,h);
  circ(c,820,600,200,rad(c,780,560,20,205,['#7fd0ff','#2f7fd6','#174a9a']));
  c.save();c.beginPath();c.arc(820,600,200,0,TAU);c.clip();[[760,520,80,50],[880,640,70,90],[700,680,60,40]].forEach(([x,y,a,b])=>ell(c,x,y,a,b,.4,'#4cb86a'));c.restore();
  circ(c,150,140,46,rad(c,140,130,4,48,['#f2f2f7','#a7abc0']));
  c.save();c.translate(440,360);c.rotate(-.25);
  rrect(c,-110,-60,220,230,60,lin(c,-110,0,110,0,['#c9d3e0','#f8fbff','#c9d3e0']));
  rrect(c,-150,-40,60,160,30,'#e8eef6');rrect(c,90,-40,60,160,30,'#e8eef6');circ(c,-120,130,32,'#ff8c42');circ(c,120,130,32,'#ff8c42');
  rrect(c,-80,150,70,140,30,'#e8eef6');rrect(c,10,150,70,140,30,'#e8eef6');rrect(c,-90,270,90,46,20,'#ff8c42');rrect(c,0,270,90,46,20,'#ff8c42');
  rrect(c,-50,10,100,70,14,'#4d8bf5');circ(c,-25,45,10,'#ff5a5f');circ(c,5,45,10,'#ffd23f');circ(c,32,45,10,'#3bb273');
  circ(c,0,-150,130,lin(c,-130,0,130,0,['#d7dfea','#ffffff','#c9d3e0']));
  circ(c,0,-145,96,'#ffd8b0');
  c.save();c.beginPath();c.arc(0,-145,96,0,TAU);c.clip();ell(c,0,-220,110,60,0,'#7b3f00');c.restore();
  [[-32,-140],[32,-140]].forEach(([x,y])=>{ell(c,x,y,13,16,0,'#1f140d');circ(c,x-5,y-6,4.5,'#fff')});
  ell(c,-55,-110,14,8,0,'rgba(255,110,140,.45)');ell(c,55,-110,14,8,0,'rgba(255,110,140,.45)');c.beginPath();c.arc(0,-115,18,.2*Math.PI,.8*Math.PI);c.strokeStyle='#7a3b2e';c.lineWidth=5;c.stroke();
  c.beginPath();c.arc(0,-145,96,0,TAU);c.strokeStyle='rgba(120,190,255,.7)';c.lineWidth=10;c.stroke();ell(c,-50,-200,30,14,-.6,'rgba(255,255,255,.7)');
  c.restore();
  grain(c,w,h,8,62);
}},
{id:'rainy',name:'Rainy day',tags:'people nature',draw(c,w,h,r){
  sky(c,w,h,['#8fa6c4','#b9c9dc','#dfe8f0']);
  [[150,110,1],[480,80,1.2],[820,120,1]].forEach(([x,y,s])=>{for(const[dx,dy,q]of[[0,0,60],[-60,15,44],[60,15,46],[-25,-30,44],[30,-28,40]])circ(c,x+dx*s,y+dy*s,q*s,rad(c,x+dx*s,y+dy*s-10,4,q*s,['#e3e8ef','#a8b3c4']))});
  hill(c,w,h,520,12,0,['#86c96a','#3f8a3a']);
  [[200,640,120],[720,660,150]].forEach(([x,y,rx])=>{ell(c,x,y,rx,26,0,lin(c,0,y-26,0,y+26,['#8fb4d8','#5b84b5']));ell(c,x-20,y-6,rx*.5,6,0,'rgba(255,255,255,.4)')});
  for(let i=0;i<10;i++)flower(c,40+i*100,560+r()*40,.9,['#ff8fab','#ffd23f'][i%2],'#ff7b00',0);
  const hd=person(c,460,640,1.15,{skin:'#f1c27d',hair:'#c0392b',style:'pony',top:'#ffd23f',bottom:'#4d8bf5',shoes:'#e63946',arms:{l:[-64,-82],r:[70,-200]}});
  const ux=hd.r[0],uy=hd.r[1]-250;line(c,[[hd.r[0],hd.r[1]+10],[ux,uy]],'#3b3b4f',8);
  c.beginPath();c.moveTo(ux-190,uy+40);c.quadraticCurveTo(ux-180,uy-140,ux,uy-150);c.quadraticCurveTo(ux+180,uy-140,ux+190,uy+40);for(let k=4;k>=0;k--){const x0=ux-190+k*76;c.quadraticCurveTo(x0+38,uy+10,x0,uy+40)}c.closePath();c.fillStyle=lin(c,ux-190,0,ux+190,0,['#ff5a5f','#e63946','#ff5a5f']);c.fill();
  for(let k=1;k<5;k++)qline(c,ux,uy-150,ux-190+k*76-40,uy-60,ux-190+k*76,uy+40,'rgba(120,10,20,.35)',4);
  c.strokeStyle='rgba(80,110,160,.55)';c.lineWidth=3;for(let i=0;i<140;i++){const x=r()*w,y=r()*h;if(Math.abs(x-ux)<200&&y<uy+40&&y>uy-160)continue;c.beginPath();c.moveTo(x,y);c.lineTo(x-8,y+26);c.stroke()}
  grain(c,w,h,8,63);
}},
{id:'sandcastle',name:'Sandcastle',tags:'people ocean',draw(c,w,h,r){
  sky(c,w,h,['#4fb3ff','#9edcff','#dff5ff']);sunG(c,830,100,55);cloud(c,220,100,.7);
  c.fillStyle=lin(c,0,300,0,420,['#1a86c9','#4fc3e8']);c.fillRect(0,300,w,130);
  for(let i=0;i<20;i++){const x=r()*w,y=320+r()*90;c.beginPath();c.arc(x,y+20,22,-2.2,-.95);c.strokeStyle='rgba(255,255,255,.5)';c.lineWidth=4;c.stroke()}
  c.beginPath();c.moveTo(0,430);c.bezierCurveTo(300,400,600,450,960,420);c.lineTo(960,720);c.lineTo(0,720);c.closePath();c.fillStyle=lin(c,0,420,0,720,['#fde7b6','#f2c97e','#dda055']);c.fill();
  // sandcastle
  const S=['#f6d394','#d9a95a'];
  rrect(c,540,500,300,140,8,lin(c,540,0,840,0,S));for(let x=540;x<840;x+=50)rrect(c,x,480,30,30,4,'#eac27a');
  rrect(c,520,400,80,240,8,lin(c,520,0,600,0,S));rrect(c,780,400,80,240,8,lin(c,780,0,860,0,S));rrect(c,640,360,100,140,8,lin(c,640,0,740,0,S));
  [[520,400,80],[780,400,80],[640,360,100]].forEach(([x,y,ww])=>{for(let i=0;i<3;i++)rrect(c,x+i*ww/3+4,y-24,ww/3-8,26,4,'#eac27a')});
  c.beginPath();c.moveTo(660,640);c.lineTo(660,590);c.arc(690,590,30,Math.PI,0);c.lineTo(720,640);c.closePath();c.fillStyle='#b5823f';c.fill();
  line(c,[[690,336],[690,270]],'#6b4423',4);poly(c,[[690,270],[740,283],[690,296]],'#e63946');
  // bucket & spade
  poly(c,[[860,580],[930,580],[920,660],[870,660]],lin(c,860,0,930,0,['#4d8bf5','#2f63c4']));c.beginPath();c.arc(895,580,36,Math.PI,0);c.strokeStyle='#2f63c4';c.lineWidth=5;c.stroke();
  line(c,[[100,690],[170,560]],'#ffd23f',10);poly(c,[[150,540],[200,560],[180,610],[140,590]],'#ffd23f');
  person(c,360,690,1.05,{skin:'#8d5524',hair:'#2b1d14',style:'curly',top:'#ff8c42',bottom:'#3bb273',shoes:'#ffd23f',arms:{l:[-80,-110],r:[120,-130]}});
  star5(c,250,650,26,11,.3,lin(c,230,630,270,670,['#ffa45c','#f0642d']));
  grain(c,w,h,9,64);
}},
{id:'ballerina',name:'Ballerina',tags:'people',draw(c,w,h,r){
  c.fillStyle=lin(c,0,0,0,h,['#5c0f2e','#8a1c3a']);c.fillRect(0,0,w,h);
  c.fillStyle=rad(c,480,330,30,380,[[0,'rgba(255,240,200,.75)'],[1,'rgba(255,240,200,0)']]);c.fillRect(0,0,w,h);
  [[0,1],[w,-1]].forEach(([x,d])=>{c.beginPath();c.moveTo(x,0);c.lineTo(x+d*220,0);c.bezierCurveTo(x+d*170,250,x+d*120,450,x+d*170,620);c.lineTo(x,620);c.closePath();c.fillStyle=lin(c,x,0,x+d*220,0,['#e63946','#a4161a']);c.fill();for(let k=1;k<5;k++)qline(c,x+d*k*40,0,x+d*k*34,300,x+d*k*30,620,'rgba(80,0,10,.35)',5)});
  for(let i=0;i<8;i++){c.beginPath();c.arc(60+i*120,0,70,0,Math.PI);c.fillStyle=i%2?'#c1121f':'#e63946';c.fill()}
  c.fillStyle=lin(c,0,600,0,720,['#c08a5a','#8a5a32']);c.fillRect(0,600,w,120);for(let x=0;x<w;x+=120)line(c,[[x,600],[x-30,720]],'rgba(60,30,10,.3)',3);
  ell(c,480,640,150,22,0,'rgba(60,20,10,.3)');
  person(c,480,640,1.25,{skin:'#f9d4b4',hair:'#7b3f00',style:'buns',dress:'#ff9ec4',shoes:'#ff9ec4',arms:'up'});
  [0,1,2].forEach(i=>ell(c,480,640-1.25*75+i*6,1.25*(110-i*12),1.25*(22-i*3),0,['#ffd6e7','#ffb3d1','#ff9ec4'][i]));
  for(let i=0;i<12;i++)sparkle(c,280+r()*400,80+r()*200,6+r()*8,'#fff6d0');
  grain(c,w,h,8,65);
}},
{id:'waterfall',name:'Waterfall',tags:'nature',draw(c,w,h,r){
  sky(c,w,h,['#86ccf5','#c9ebfb']);cloud(c,160,90,.6);cloud(c,820,70,.5);
  poly(c,[[0,140],[260,110],[380,170],[380,720],[0,720]],lin(c,0,100,380,0,['#8b8f9c','#5d6170']));
  poly(c,[[580,170],[720,120],[960,150],[960,720],[580,720]],lin(c,580,0,960,0,['#7a7f8e','#555a6a']));
  [[60,120],[160,105],[700,110],[860,130]].forEach(([x,y])=>pine(c,x,y+20,.9));
  c.fillStyle=lin(c,380,0,580,0,['#9fe0ff','#e9f8ff','#8fd6ff']);c.fillRect(370,160,220,420);
  c.strokeStyle='rgba(255,255,255,.8)';c.lineWidth=5;for(let i=0;i<12;i++){const x=385+i*17;c.beginPath();c.moveTo(x,170);c.lineTo(x+r()*6,560);c.stroke()}
  ell(c,480,620,420,110,0,lin(c,0,520,0,720,['#5ccbe8','#1e88c4']));
  for(let i=0;i<18;i++)circ(c,380+r()*200,560+r()*40,14+r()*18,'rgba(255,255,255,.85)');
  c.save();c.globalAlpha=.45;['#ff595e','#ffca3a','#8ac926','#1982c4','#8e5fd6'].forEach((col,i)=>{c.strokeStyle=col;c.lineWidth=12;c.beginPath();c.arc(480,600,210-i*12,Math.PI*1.1,Math.PI*1.9);c.stroke()});c.restore();
  [[120,660,70],[820,670,80],[260,700,50]].forEach(([x,y,q])=>ell(c,x,y,q,q*.55,0,lin(c,0,y-q,0,y+q*.5,['#a7abb8','#6c7080'])));
  tree(c,60,720,.9);tree(c,920,720,.8,['#8be08a','#3a8f3e']);
  grain(c,w,h,8,66);
}},
{id:'sunflowers',name:'Sunflower field',tags:'nature',draw(c,w,h,r){
  sky(c,w,h,['#3fa9f5','#8fd0fa','#dff3ff']);cloud(c,240,110,.8);cloud(c,700,80,.6);
  hill(c,w,h,430,14,1,['#8fd36a','#4c9a2a'],1.2);
  for(let i=0;i<14;i++){const x=r()*w,y=440+r()*30;circ(c,x,y,10,'#ffd23f')}
  const sf=(x,y,s)=>{qline(c,x,y,x-10*s,y+120*s,x,720,'#3a8f2e',14*s);ell(c,x-36*s,y+130*s,40*s,16*s,-.5,'#4cb84c');ell(c,x+36*s,y+170*s,40*s,16*s,.5,'#4cb84c');
    for(let k=0;k<14;k++)ell(c,x+Math.cos(k*TAU/14)*62*s,y+Math.sin(k*TAU/14)*62*s,38*s,15*s,k*TAU/14,k%2?'#ffc300':'#ffd60a');
    circ(c,x,y,46*s,rad(c,x,y,4,48*s,['#8a5426','#5c3415']));for(let k=0;k<20;k++)circ(c,x+(r()-.5)*60*s,y+(r()-.5)*60*s,3*s,'#3b2410')};
  sf(150,470,.8);sf(800,460,.85);sf(330,400,1.15);sf(640,380,1.25);sf(480,520,.9);
  const bee=(x,y)=>{ell(c,x-12,y-20,16,12,-.4,'rgba(255,255,255,.85)');ell(c,x+12,y-20,16,12,.4,'rgba(255,255,255,.85)');ell(c,x,y,30,20,0,'#ffd23f');[-10,6].forEach(d=>rrect(c,x+d,y-19,8,38,3,'#2b2d42'));circ(c,x+30,y-2,14,'#2b2d42');circ(c,x+34,y-5,4,'#fff')};
  bee(860,180);bee(220,230);
  grain(c,w,h,8,67);
}},
{id:'mountainlake',name:'Mountain lake',tags:'nature',draw(c,w,h,r){
  sky(c,w,h,['#ff9a8b','#ffc3a0','#ffe3b3']);sunG(c,480,300,60);
  const mts=[[0,330],[170,150],[320,300],[480,120],[650,280],[790,170],[960,320]];
  poly(c,mts.concat([[960,360],[0,360]]),lin(c,0,120,0,360,['#8b7fc4','#5b5a9e']));
  [[170,150],[480,120],[790,170]].forEach(([x,y])=>poly(c,[[x-40,y+50],[x,y],[x+40,y+50],[x+20,y+40],[x,y+55],[x-20,y+40]],'#fff'));
  c.fillStyle=lin(c,0,360,0,720,['#ffb89a','#7b8fd0','#3d4f8f']);c.fillRect(0,360,w,360);
  c.save();c.globalAlpha=.45;poly(c,mts.map(([x,y])=>[x,720-y]).concat([[960,360],[0,360]]),'#5b5a9e');c.restore();
  for(let i=0;i<14;i++){const x=r()*w,y=380+r()*300;line(c,[[x,y],[x+60,y]],'rgba(255,255,255,.35)',4)}
  for(let i=0;i<5;i++)pine(c,30+i*55,400+i*12,1+r()*.3,['#2f6b4f','#163a2b']);for(let i=0;i<4;i++)pine(c,760+i*60,410+i*10,1.1,['#2f6b4f','#163a2b']);
  c.beginPath();c.moveTo(380,560);c.quadraticCurveTo(480,600,580,560);c.lineTo(560,585);c.quadraticCurveTo(480,610,400,585);c.closePath();c.fillStyle='#d9480f';c.fill();
  line(c,[[440,520],[530,600]],'#8a5426',6);
  grain(c,w,h,8,68);
}},
{id:'cabin',name:'Snowy cabin',tags:'nature',draw(c,w,h,r){
  sky(c,w,h,['#0f1d4a','#25407a','#4f6aa8']);stars(c,r,120,w,350);moon(c,800,110,48,'#1a2c62');
  hill(c,w,h,470,22,1,['#ffffff','#dbe7f5','#b8cde6'],1.1);
  for(let i=0;i<6;i++)pine(c,40+i*170+(i>2?160:0),480+r()*30,1.1+r()*.4,['#2f7d5a','#16503a'],true);
  // cabin
  rrect(c,330,380,300,200,6,lin(c,330,0,630,0,['#a0622d','#6b3f1d']));
  c.strokeStyle='rgba(50,25,10,.4)';c.lineWidth=4;for(let y=400;y<580;y+=26){c.beginPath();c.moveTo(330,y);c.lineTo(630,y);c.stroke()}
  poly(c,[[300,390],[480,260],[660,390]],lin(c,0,260,0,390,['#7a2e2e','#4a1818']));poly(c,[[290,392],[480,250],[670,392],[640,402],[480,282],[320,402]],'#fff');
  c.fillStyle='#5a3a2a';c.fillRect(560,270,40,80);rrect(c,552,258,56,20,8,'#fff');
  for(let i=0;i<5;i++)circ(c,590+i*24,230-i*40,18+i*6,`rgba(220,225,235,${.75-i*.12})`);
  [[380,450],[540,450]].forEach(([x,y])=>{rrect(c,x-34,y-30,68,60,6,rad(c,x,y,4,50,['#fff3b0','#ffb703']));line(c,[[x,y-30],[x,y+30]],'#6b3f1d',6);line(c,[[x-34,y],[x+34,y]],'#6b3f1d',6)});
  rrect(c,450,470,60,110,6,'#4a2a12');circ(c,498,525,5,'#ffd23f');
  c.fillStyle=rad(c,460,580,10,220,[[0,'rgba(255,210,120,.35)'],[1,'rgba(255,210,120,0)']]);c.fillRect(240,480,440,240);
  // snowman
  circ(c,800,630,62,rad(c,790,620,6,64,['#ffffff','#d4e1f0']));circ(c,800,540,44,rad(c,792,532,5,46,['#ffffff','#d4e1f0']));
  [[786,530],[814,530]].forEach(([x,y])=>circ(c,x,y,7,'#1f1f24'));poly(c,[[800,545],[840,552],[800,557]],'#ff8c42');
  rrect(c,760,488,80,14,4,'#1f1f24');rrect(c,772,446,56,46,6,'#1f1f24');rrect(c,768,572,64,16,8,'#e63946');
  for(let i=0;i<60;i++)circ(c,r()*w,r()*h,2+r()*3,'rgba(255,255,255,.9)');
  grain(c,w,h,8,69);
}},
{id:'train',name:'Choo-choo train',tags:'vehicles',draw(c,w,h,r){
  sky(c,w,h,['#69c0f2','#b6e2fa','#eaf8ff']);cloud(c,180,90,.7);sunG(c,850,100,50);
  hill(c,w,h,420,40,.5,['#a6e08f','#5fb34f'],.8);for(let i=0;i<5;i++)tree(c,80+i*200,440,.6);
  c.fillStyle=lin(c,0,560,0,720,['#7fd06a','#3f9a3a']);c.fillRect(0,560,w,160);
  c.fillStyle='#8a5426';for(let x=0;x<w;x+=36)c.fillRect(x,610,22,18);c.fillStyle='#7b8494';c.fillRect(0,604,w,8);c.fillRect(0,622,w,8);
  const wheel=(x,col)=>{circ(c,x,600,30,'#2b2d42');circ(c,x,600,18,col);circ(c,x,600,6,'#2b2d42')};
  // cars
  [[60,'#4d8bf5'],[250,'#3bb273']].forEach(([x,col])=>{rrect(c,x,480,170,100,10,lin(c,x,0,x+170,0,[shade(col,.2),col]));rrect(c,x-6,470,182,16,6,shade(col,-.25));wheel(x+40,'#ffd23f');wheel(x+130,'#ffd23f')});
  [[90,450,'#ff5a5f'],[130,440,'#ffd23f'],[170,452,'#c77dff']].forEach(([x,y,col])=>rrect(c,x,y,40,40,6,col));
  [[285,445],[340,440],[395,450]].forEach(([x,y])=>circ(c,x,y,26,'#ff8c42'));
  line(c,[[230,560],[250,560]],'#2b2d42',8);line(c,[[420,560],[450,560]],'#2b2d42',8);
  // engine
  rrect(c,450,470,280,110,12,lin(c,450,0,730,0,['#ff6b6b','#d62839']));
  rrect(c,450,360,130,130,10,lin(c,450,0,580,0,['#ff6b6b','#d62839']));rrect(c,438,344,154,24,8,'#2b2d42');
  rrect(c,478,386,74,62,8,rad(c,515,417,4,50,['#e6f7ff','#8fd3ff']));
  rrect(c,600,400,130,80,40,lin(c,0,400,0,480,['#2b2d42','#4a4e69']));
  poly(c,[[650,400],[690,400],[700,330],[640,330]],'#2b2d42');rrect(c,630,320,80,18,6,'#2b2d42');
  for(let i=0;i<5;i++)circ(c,670-i*50,280-i*30,26+i*8,`rgba(255,255,255,${.85-i*.12})`);
  poly(c,[[730,540],[780,580],[730,580]],'#ffd23f');circ(c,720,430,16,'#ffd23f');
  wheel(500,'#ffd23f');wheel(590,'#ffd23f');circ(c,680,590,40,'#2b2d42');circ(c,680,590,26,'#ffd23f');circ(c,680,590,8,'#2b2d42');
  grain(c,w,h,8,70);
}},
{id:'firetruck',name:'Fire truck',tags:'vehicles',draw(c,w,h,r){
  sky(c,w,h,['#7cc8f2','#c6e9fb']);cloud(c,740,90,.6);
  [[0,240,160,'#f4a261'],[170,180,140,'#e9c46a'],[330,260,150,'#a8dadc'],[500,200,170,'#f6bd60'],[690,250,130,'#cdb4db'],[830,170,140,'#90be6d']].forEach(([x,y,ww,col])=>{c.fillStyle=col;c.fillRect(x,y,ww,420-y+100);c.fillStyle='rgba(255,255,255,.75)';for(let yy=y+30;yy<470;yy+=60)for(let xx=x+20;xx<x+ww-30;xx+=46)c.fillRect(xx,yy,28,34)});
  c.fillStyle=lin(c,0,520,0,720,['#8d99ae','#5c677d']);c.fillRect(0,520,w,200);c.fillStyle='#fff';for(let x=20;x<w;x+=120)c.fillRect(x,650,70,10);
  c.fillStyle='#c9ced8';c.fillRect(0,510,w,20);
  // truck
  rrect(c,150,390,560,160,16,lin(c,0,390,0,550,['#ff5a5f','#c1121f']));
  rrect(c,660,330,170,220,20,lin(c,0,330,0,550,['#ff5a5f','#c1121f']));
  rrect(c,690,355,110,80,12,rad(c,745,395,4,70,['#e6f7ff','#8fd3ff']));
  c.fillStyle='#fff';c.fillRect(150,470,680,14);
  rrect(c,690,300,60,30,8,'#4d8bf5');rrect(c,760,300,40,30,8,'#ffd23f');
  c.save();c.translate(200,380);c.rotate(-.18);c.fillStyle='#d9dde6';c.fillRect(0,-12,470,10);c.fillRect(0,12,470,10);for(let x=20;x<470;x+=44)c.fillRect(x,-12,8,34);c.restore();
  for(let i=0;i<4;i++)rrect(c,190+i*110,410,80,50,8,'#a4161a');
  c.beginPath();c.arc(260,500,26,0,TAU);c.fillStyle='#ffd23f';c.fill();c.strokeStyle='#c1121f';c.lineWidth=6;c.stroke();
  [[250,560],[420,560],[740,560]].forEach(([x,y])=>{circ(c,x,y,52,'#2b2d42');circ(c,x,y,30,'#d9dde6');circ(c,x,y,10,'#2b2d42')});
  rrect(c,820,470,30,40,6,'#ffd23f');
  grain(c,w,h,8,71);
}}
);
