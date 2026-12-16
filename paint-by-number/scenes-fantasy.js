/* Fantasy, fairy and princess pictures. Uses the helpers in scenes.js. */
SCENES.push(
{id:'dragon',name:'Friendly dragon',tags:'fantasy',draw(c,w,h,r){
  sky(c,w,h,['#7ec8f2','#bfe6fb','#fde8c8']);cloud(c,150,120,.7);cloud(c,860,420,.6);
  poly(c,[[0,560],[160,380],[300,520],[460,360],[640,540],[800,400],[960,520],[960,720],[0,720]],lin(c,0,360,0,640,['#9fb4d9','#6f86bd']));
  hill(c,w,h,600,14,1,['#8fd36a','#4c9a2a']);
  castle(c,800,600,.42,['#fff4e6','#d9c3a5'],['#5aa9e6','#2f6fb3']);
  c.save();c.translate(440,330);
  ell(c,-30,-40,190,120,-.5,lin(c,-200,-160,100,60,['#c77dff','#7b2cbf']));
  c.strokeStyle='#5a189a';c.lineWidth=5;for(let i=0;i<3;i++){c.beginPath();c.moveTo(60,20);c.lineTo(-150+i*70,-150+i*10);c.stroke()}
  qline(c,-120,90,-260,160,-330,60,'#3fae5a',46);poly(c,[[-350,40],[-300,30],[-330,90]],'#ffd23f');
  ell(c,0,80,160,90,.1,rad(c,-20,60,10,170,['#6ee07f','#2f9e4b']));
  for(let i=0;i<5;i++)ell(c,-60+i*36,120+i*2,18,26,.1,'#fff1a8');
  [[-70,150],[70,150]].forEach(([x,y])=>{rrect(c,x-18,y,36,60,14,'#2f9e4b');[-10,0,10].forEach(d=>circ(c,x+d,y+62,6,'#fff'))});
  qline(c,110,30,170,-60,230,-70,'#3fae5a',56);
  circ(c,250,-90,80,rad(c,240,-110,8,84,['#7ee88d','#2f9e4b']));ell(c,320,-70,50,36,.2,'#6ee07f');
  poly(c,[[210,-160],[200,-230],[240,-170]],'#ffd23f');poly(c,[[270,-165],[290,-235],[300,-160]],'#ffd23f');
  circ(c,265,-100,22,'#fff');circ(c,272,-100,13,'#1a1a1a');circ(c,266,-106,5,'#fff');
  circ(c,340,-74,5,'#1f6b33');c.beginPath();c.arc(305,-62,28,.3,1.5);c.strokeStyle='#1f6b33';c.lineWidth=5;c.stroke();
  [[390,-60,22],[425,-70,16],[452,-56,12]].forEach(([x,y,q],i)=>circ(c,x,y,q,['#ff8c42','#ffb347','#ffd166'][i]));
  c.restore();grain(c,w,h,8,41);
}},
{id:'unicorn',name:'Rainbow unicorn',tags:'fantasy',draw(c,w,h,r){
  sky(c,w,h,['#ffd6ec','#e9d6ff','#cfe9ff']);
  c.save();c.globalAlpha=.75;['#ff595e','#ff924c','#ffca3a','#8ac926','#1982c4','#8e5fd6'].forEach((col,i)=>{c.strokeStyle=col;c.lineWidth=24;c.beginPath();c.arc(480,620,440-i*24,Math.PI,0);c.stroke()});c.restore();
  cloud(c,90,560,.9);cloud(c,880,560,.9);for(let i=0;i<14;i++)sparkle(c,r()*w,r()*300,8+r()*10,'#fff');
  hill(c,w,h,600,10,0,['#bdf0b0','#7ccf6a']);
  // tail
  ['#ff8fab','#c77dff','#7ec8f2'].forEach((col,i)=>qline(c,640,420+i*10,760,430+i*30,720,560+i*12,col,30));
  [[380,470],[440,480],[560,480],[620,470]].forEach(([x,y])=>{rrect(c,x-20,y,40,130,16,'#fffaff');rrect(c,x-22,y+110,44,26,8,'#ffb3d9')});
  ell(c,500,430,170,95,0,rad(c,480,400,10,180,['#ffffff','#e6defa']));
  c.save();c.translate(360,330);c.rotate(-.45);rrect(c,-50,-160,100,200,46,'#fffaff');c.restore();
  ell(c,300,210,90,62,-.35,rad(c,290,190,8,95,['#ffffff','#ece4fb']));ell(c,238,240,40,32,-.35,'#ffe0f0');circ(c,230,236,5,'#d65a9b');
  poly(c,[[318,160],[355,148],[372,40]],lin(c,318,0,372,0,['#ffe680','#f4b400']));c.strokeStyle='#fff';c.lineWidth=3;for(let i=0;i<4;i++){c.beginPath();c.moveTo(328+i*8,150-i*26);c.lineTo(350+i*5,145-i*26);c.stroke()}
  poly(c,[[350,175],[395,140],[385,195]],'#fffaff');poly(c,[[360,175],[388,152],[382,188]],'#ffb3d9');
  circ(c,300,205,18,'#2b1d14');circ(c,295,199,6,'#fff');line(c,[[284,192],[276,184]],'#2b1d14',3);line(c,[[292,188],[288,178]],'#2b1d14',3);
  ell(c,270,235,15,8,0,'rgba(255,120,170,.5)');
  ['#ff8fab','#c77dff','#7ec8f2','#ffd23f'].forEach((col,i)=>ell(c,380+i*24,180+i*40,30,46,-.6,col));
  grain(c,w,h,8,42);
}},
{id:'wizard',name:'Wizard tower',tags:'fantasy',draw(c,w,h,r){
  sky(c,w,h,['#120c3a','#2b2475','#4b3a9e']);stars(c,r,150,w,500);moon(c,170,130,60,'#1d164f');
  for(let i=0;i<12;i++)sparkle(c,550+r()*360,80+r()*400,6+r()*10,['#fff8c4','#bdf0ff','#ffc8f0'][i%3]);
  hill(c,w,h,580,24,.5,['#2f6b4f','#163a2b'],1.4);
  pine(c,120,620,1.4,['#1f5a42','#0f3326']);pine(c,830,640,1.2,['#1f5a42','#0f3326']);
  rrect(c,380,240,200,380,10,lin(c,380,0,580,0,['#a9a3c2','#7b7499','#5d5778']));
  c.strokeStyle='rgba(40,30,70,.35)';c.lineWidth=4;for(let y=260;y<620;y+=40)for(let x=380+((y/40)%2)*30;x<580;x+=60){c.strokeRect(x,y,60,40)}
  for(let i=0;i<5;i++)rrect(c,372+i*44,212,34,36,4,'#8a84a8');
  poly(c,[[350,215],[610,215],[480,20]],lin(c,350,0,610,0,['#5a8dee','#2f4fb3']));
  [[440,150],[520,180],[480,90],[420,190]].forEach(([x,y])=>star5(c,x,y,12,5,0,'#ffe066'));
  const win=(x,y)=>{c.beginPath();c.moveTo(x-22,y+40);c.lineTo(x-22,y);c.arc(x,y,22,Math.PI,0);c.lineTo(x+22,y+40);c.closePath();c.fillStyle=rad(c,x,y+20,2,50,['#fff3b0','#ffb703']);c.fill()};
  win(480,300);win(430,430);win(530,430);
  c.beginPath();c.moveTo(440,620);c.lineTo(440,550);c.arc(480,550,40,Math.PI,0);c.lineTo(520,620);c.closePath();c.fillStyle=lin(c,0,510,0,620,['#8a5426','#5c3415']);c.fill();circ(c,505,585,6,'#ffd23f');
  c.save();c.globalAlpha=.9;for(let i=0;i<5;i++)line(c,[[600+i*40,560-i*60],[620+i*40,580-i*60]],'#c77dff',6);c.restore();
  ell(c,760,630,46,14,0,'rgba(0,0,0,.3)');poly(c,[[700,620],[820,620],[760,450]],lin(c,700,0,820,0,['#7b2cbf','#4c1d95']));ell(c,760,620,80,18,0,'#5b21b6');star5(c,760,560,14,6,0,'#ffe066');
  grain(c,w,h,8,43);
}},
{id:'castle',name:'Hilltop castle',tags:'fantasy princesses',draw(c,w,h,r){
  sky(c,w,h,['#7cc5f5','#c3e7fb','#fff0d8']);sunG(c,830,110,55);cloud(c,180,110,.85);cloud(c,560,70,.55);
  hill(c,w,h,520,40,0,['#9be08a','#5fb34f'],.8);
  castle(c,480,520,1.05);
  c.beginPath();c.moveTo(442,520);c.bezierCurveTo(400,600,560,640,480,720);c.lineTo(600,720);c.bezierCurveTo(640,640,500,600,518,520);c.closePath();c.fillStyle=lin(c,0,520,0,720,['#f5deb0','#dcb377']);c.fill();
  hill(c,w,h,640,16,2,['#6fcf5c','#3f9a3a'],1.3);
  tree(c,110,640,1.1);tree(c,850,660,.95,['#8be08a','#3a8f3e']);
  for(let i=0;i<30;i++){const x=r()*w,y=650+r()*60;if(Math.abs(x-540)<80)continue;flower(c,x,y,.8,['#ff8fab','#fff','#ffd23f'][i%3])}
  grain(c,w,h,8,44);
}},
{id:'mermaid',name:'Mermaid cove',tags:'fantasy ocean',draw(c,w,h,r){
  sky(c,w,h,['#ff9ec4','#ffc8a8','#ffe7b8']);sunG(c,760,250,70);
  c.fillStyle=lin(c,0,330,0,720,['#3bc4d8','#1a8bb8','#0f5a8f']);c.fillRect(0,330,w,390);
  for(let i=0;i<30;i++){const x=r()*w,y=345+r()*360;line(c,[[x,y],[x+40+r()*40,y]],'rgba(255,255,255,.35)',4)}
  c.beginPath();c.moveTo(120,720);c.bezierCurveTo(150,520,260,470,420,480);c.bezierCurveTo(600,480,640,600,660,720);c.closePath();c.fillStyle=lin(c,0,470,0,720,['#a39e9a','#6b6560']);c.fill();
  ell(c,300,560,50,20,.2,'rgba(255,255,255,.2)');
  const hands=person(c,420,470,1.05,{skin:'#c68642',hair:'#d6336c',style:'long',top:'#ffd23f',tail:['#40e0b0','#1b8f8a'],arms:{l:[-90,-120],r:[90,-200]}});
  [[200,650,'#ffb3c6'],[580,660,'#ffd6a5']].forEach(([x,y,col])=>{c.beginPath();c.moveTo(x,y);for(let k=0;k<=8;k++){const a=Math.PI+k*Math.PI/8;c.lineTo(x+Math.cos(a)*34,y+Math.sin(a)*34)}c.closePath();c.fillStyle=col;c.fill();for(let k=1;k<8;k++)line(c,[[x,y],[x+Math.cos(Math.PI+k*Math.PI/8)*34,y+Math.sin(Math.PI+k*Math.PI/8)*34]],'rgba(0,0,0,.15)',3)});
  star5(c,hands.r[0]+18,hands.r[1]-22,22,9,-.3,'#ffd23f');
  const fish=(x,y,s,col)=>{poly(c,[[x-40*s,y],[x-64*s,y-20*s],[x-64*s,y+20*s]],col);ell(c,x,y,44*s,22*s,0,col);circ(c,x+20*s,y-4*s,7*s,'#111')};
  fish(780,480,1,'#ffd23f');fish(850,560,.8,'#ff7b54');
  grain(c,w,h,8,45);
}},
{id:'pirate',name:'Pirate ship',tags:'fantasy ocean vehicles',draw(c,w,h,r){
  sky(c,w,h,['#5ab8f0','#a9dcf8','#e6f6ff']);cloud(c,160,100,.8);cloud(c,800,80,.6);bird(c,620,120,1.3);
  ell(c,850,420,110,30,0,'#e9cf8f');c.fillStyle='#7a5230';c.fillRect(845,300,10,110);ell(c,850,300,60,16,-.2,'#3fa55b');
  c.fillStyle=lin(c,0,410,0,720,['#2b9bd8','#1868a8','#0c3f75']);c.fillRect(0,410,w,310);
  for(let i=0;i<40;i++){const x=r()*w,y=430+r()*280;c.beginPath();c.arc(x,y+20,24,-2.2,-.95);c.strokeStyle='rgba(255,255,255,.45)';c.lineWidth=4;c.stroke()}
  c.fillStyle='#5b3a1e';[[330,140,10,360],[530,100,12,400]].forEach(([x,y,ww,hh])=>c.fillRect(x,y,ww,hh));
  const sail=(x0,y0,x1,y1,b)=>{c.beginPath();c.moveTo(x0,y0);c.quadraticCurveTo((x0+x1)/2+b,(y0+y1)/2,x0,y1);c.lineTo(x1,y1);c.quadraticCurveTo((x0+x1)/2+b+20,(y0+y1)/2,x1,y0);c.closePath();c.fillStyle=lin(c,x0,0,x1,0,['#ffffff','#e8e0cc']);c.fill()};
  sail(250,170,415,300,30);sail(240,320,425,430,30);sail(440,130,625,270,30);sail(430,290,635,420,30);
  star5(c,537,200,30,13,-Math.PI/2,'#e63946');
  poly(c,[[540,100],[610,115],[540,130]],'#e63946');
  c.beginPath();c.moveTo(160,440);c.lineTo(760,440);c.lineTo(700,560);c.quadraticCurveTo(450,590,220,560);c.closePath();c.fillStyle=lin(c,0,440,0,580,['#a0622d','#6b3f1d']);c.fill();
  c.fillStyle='#ffd23f';c.fillRect(170,452,580,12);
  [260,360,460,560,650].forEach(x=>{circ(c,x,505,20,'#ffe9a8');circ(c,x,505,13,'#3b2a20')});
  line(c,[[160,440],[80,400]],'#6b3f1d',12);line(c,[[335,145],[160,440]],'rgba(60,40,20,.6)',3);line(c,[[535,105],[760,440]],'rgba(60,40,20,.6)',3);
  grain(c,w,h,8,46);
}},
{id:'fairygarden',name:'Flower fairy',tags:'fairies',draw(c,w,h,r){
  sky(c,w,h,['#bfe9ff','#e3f6ff','#fdf3ff']);cloud(c,830,100,.6);
  hill(c,w,h,560,12,1,['#9be08a','#4c9a2a']);
  [[120,330,'#ff8fab'],[830,300,'#ffd23f'],[700,420,'#c77dff'],[240,450,'#ff924c']].forEach(([x,y,col])=>{qline(c,x,y,x-20,y+150,x,720,'#3a9a3a',12);ell(c,x-40,y+170,40,14,-.5,'#4cb84c');for(let k=0;k<8;k++)ell(c,x+Math.cos(k*TAU/8)*48,y+Math.sin(k*TAU/8)*48,40,24,k*TAU/8,col);circ(c,x,y,30,'#ffb703')});
  person(c,480,520,1.05,{skin:'#f9d4b4',hair:'#f4a259',style:'long',dress:'#ff6fa5',wings:['rgba(170,230,255,.85)','rgba(220,190,255,.85)'],arms:{l:[-100,-200],r:[100,-120]},crown:false});
  [[370,280],[600,250],[560,140],[380,170]].forEach(([x,y])=>sparkle(c,x,y,14,'#fff6b0'));
  const fly=(x,y,s,a,b)=>{ell(c,x-14*s,y,16*s,22*s,-.4,a);ell(c,x+14*s,y,16*s,22*s,.4,a);ell(c,x-10*s,y+18*s,10*s,14*s,.4,b);ell(c,x+10*s,y+18*s,10*s,14*s,-.4,b);ell(c,x,y+8*s,4*s,20*s,0,'#333')};
  fly(200,180,1.6,'#ffd23f','#ff924c');fly(760,170,1.4,'#7ec8f2','#4d8bf5');
  for(let i=0;i<20;i++)flower(c,r()*w,610+r()*100,.8,['#fff','#ffd23f','#ff8fab'][i%3]);
  grain(c,w,h,8,47);
}},
{id:'mushroomhouse',name:'Mushroom house',tags:'fairies fantasy',draw(c,w,h,r){
  sky(c,w,h,['#a8e0c8','#d8f3e6','#fff6dc']);
  for(let i=0;i<6;i++){c.fillStyle='rgba(60,120,80,.35)';c.fillRect(40+i*170,0,40,560);circ(c,60+i*170,30,90,'rgba(70,150,90,.35)')}
  hill(c,w,h,560,10,0,['#7cc56a','#3e8a3a']);
  rrect(c,360,330,240,250,40,lin(c,360,0,600,0,['#fff4e0','#e2cfae']));
  c.beginPath();c.ellipse(480,340,240,170,0,Math.PI,TAU);c.closePath();c.fillStyle=lin(c,0,170,0,340,['#ff6b6b','#c1121f']);c.fill();
  [[380,260,28],[480,215,34],[580,265,26],[430,320,16],[540,315,18],[320,320,14],[640,320,14]].forEach(([x,y,q])=>circ(c,x,y,q,'#fff'));
  c.beginPath();c.moveTo(440,580);c.lineTo(440,500);c.arc(480,500,40,Math.PI,0);c.lineTo(520,580);c.closePath();c.fillStyle=lin(c,0,460,0,580,['#a0622d','#6b3f1d']);c.fill();circ(c,506,540,6,'#ffd23f');
  [[400,420],[560,420]].forEach(([x,y])=>{circ(c,x,y,28,'#8a5426');circ(c,x,y,21,rad(c,x,y,2,22,['#fff3b0','#ffcc4d']));line(c,[[x-21,y],[x+21,y]],'#8a5426',4);line(c,[[x,y-21],[x,y+21]],'#8a5426',4)});
  [[620,560],[660,560],[700,560]].forEach(([x,y],i)=>circ(c,x+i*10,y+40+i*20,20,'#bfb6a8'));
  mushroom(c,200,600,.9,['#ffb347','#e8590c']);mushroom(c,790,610,.75,['#c77dff','#7b2cbf']);mushroom(c,880,640,.5);
  for(let i=0;i<14;i++){const x=r()*w,y=360+r()*320;circ(c,x,y,10,'rgba(255,240,150,.5)');circ(c,x,y,4,'#fff6b0')}
  for(let i=0;i<16;i++)flower(c,r()*w,640+r()*70,.7,['#fff','#ffd23f','#ff8fab'][i%3]);
  grain(c,w,h,8,48);
}},
{id:'moonfairy',name:'Moonlight fairy',tags:'fairies',draw(c,w,h,r){
  sky(c,w,h,['#0f1640','#252e78','#5a4aa8']);stars(c,r,170,w,h);
  for(let i=0;i<14;i++)sparkle(c,r()*w,r()*h,6+r()*10,'#fff8c4');
  cloud(c,160,600,.8);cloud(c,820,640,.9);
  c.beginPath();c.arc(500,330,250,.5,TAU-.5);c.arc(600,260,215,TAU-.82,.92,true);c.closePath();c.fillStyle=rad(c,430,300,20,260,['#fffbe6','#ffe08a','#f4b400']);c.fill();
  person(c,560,500,.95,{skin:'#8d5524',hair:'#2b1d14',style:'buns',dress:'#7ec8f2',wings:['rgba(255,230,160,.85)','rgba(255,190,230,.85)'],arms:'wave'});
  star5(c,650,190,26,10,-.3,'#fff3b0');
  grain(c,w,h,8,49);
}},
{id:'fairyring',name:'Fairy ring',tags:'fairies nature',draw(c,w,h,r){
  sky(c,w,h,['#3d2c6e','#8a5a9e','#f2a07b']);
  for(let i=0;i<8;i++)pine(c,i*130+r()*40,440,1.3+r()*.4,['#2e4f4f','#173030']);
  hill(c,w,h,440,8,0,['#4f8a4f','#2d5e35']);
  ell(c,480,560,340,110,0,'rgba(140,220,120,.35)');
  for(let i=0;i<11;i++){const a=i/11*TAU,x=480+Math.cos(a)*330,y=560+Math.sin(a)*100;mushroom(c,x,y+30,.45+(Math.sin(a)+1)*.12,i%2?['#ff6b6b','#c1121f']:['#ffb347','#e8590c'])}
  person(c,370,600,.8,{skin:'#f1c27d',hair:'#ffd23f',style:'pony',dress:'#c77dff',wings:['rgba(200,255,220,.85)'],arms:'up'});
  person(c,610,610,.8,{skin:'#c68642',hair:'#2b1d14',style:'curly',dress:'#ff8fab',wings:['rgba(255,220,240,.85)'],arms:'out'});
  for(let i=0;i<30;i++){const x=r()*w,y=150+r()*450;circ(c,x,y,14,'rgba(255,240,150,.35)');circ(c,x,y,5,'#fff6b0')}
  grain(c,w,h,8,50);
}},
{id:'pondfairy',name:'Pond fairy',tags:'fairies',draw(c,w,h,r){
  sky(c,w,h,['#c6ecff','#e6f7ff']);
  for(let i=0;i<7;i++)tree(c,i*160+40,360,.9,['#7ed38a','#2e8b57']);
  c.fillStyle=lin(c,0,360,0,720,['#7fd6d8','#3aa3b4','#1d6f86']);c.fillRect(0,360,w,360);
  for(let i=0;i<16;i++){const x=r()*w,y=380+r()*320;line(c,[[x,y],[x+60,y]],'rgba(255,255,255,.35)',4)}
  [[160,560,110,40],[760,600,130,46],[480,660,100,34]].forEach(([x,y,rx,ry])=>{c.beginPath();c.ellipse(x,y,rx,ry,0,.25,TAU-.25);c.lineTo(x,y);c.closePath();c.fillStyle=lin(c,0,y-ry,0,y+ry,['#7ed957','#3a9a3a']);c.fill()});
  for(let i=0;i<7;i++){const x=850+i*16;line(c,[[x,700],[x+r()*10,420+r()*60]],'#3f9a3a',7);ell(c,x+4,440+r()*50,8,30,0,'#7a4b26')}
  person(c,470,470,.95,{skin:'#e0ac69',hair:'#7b3f00',style:'short',dress:'#40c9a2',wings:['rgba(150,220,255,.85)','rgba(190,170,255,.85)'],arms:'out'});
  ell(c,200,250,40,10,.2,'rgba(200,240,255,.8)');ell(c,200,272,40,10,-.2,'rgba(200,240,255,.8)');line(c,[[160,262],[260,258]],'#e63970',9);
  for(let i=0;i<10;i++)sparkle(c,300+r()*360,180+r()*260,8+r()*8,'#fffbe0');
  grain(c,w,h,8,51);
}},
{id:'princess',name:'Princess at the castle',tags:'princesses people',draw(c,w,h,r){
  sky(c,w,h,['#a5d8ff','#d6efff','#fff3e0']);cloud(c,130,90,.7);
  castle(c,690,500,.75);
  hill(c,w,h,500,10,0,['#9be08a','#5fb34f']);
  for(let x=20;x<w;x+=90){circ(c,x,520,46,rad(c,x,520,4,48,['#6fd66f','#2e8b3e']));[[-14,-10],[16,6],[-4,18]].forEach(([dx,dy])=>circ(c,x+dx,520+dy,7,'#ff8fab'))}
  person(c,330,690,1.3,{skin:'#f9d4b4',hair:'#ffcf56',style:'long',gown:['#ffb3d9','#e75a9f'],crown:true,arms:{l:[-80,-110],r:[95,-190]}});
  flower(c,452,437,1,'#fff','#ffd23f');
  for(let i=0;i<10;i++)sparkle(c,520+r()*400,560+r()*140,8,'#fff');
  grain(c,w,h,8,52);
}},
{id:'portrait',name:'Princess portrait',tags:'princesses people',draw(c,w,h,r){
  c.fillStyle=lin(c,0,0,w,h,['#f4b400','#ffe680','#d99a00']);c.fillRect(0,0,w,h);
  rrect(c,60,50,840,620,40,'#8a1c3a');rrect(c,80,70,800,580,30,rad(c,480,330,40,520,['#e94f7a','#a51c48']));
  for(let i=0;i<16;i++)circ(c,90+i*52,60,10,'#fff3b0');for(let i=0;i<16;i++)circ(c,90+i*52,660,10,'#fff3b0');
  c.save();rr(c,80,70,800,580,30);c.clip();
  for(let i=0;i<9;i++)heart(c,140+i*90,130+(i%2)*40,16,'rgba(255,255,255,.18)');
  person(c,480,1120,2.75,{skin:'#8d5524',hair:'#2b1d14',style:'curly',gown:['#c77dff','#7b2cbf'],crown:true,arms:'down'});
  c.restore();
  grain(c,w,h,8,53);
}},
{id:'carriage',name:'Royal carriage',tags:'princesses vehicles',draw(c,w,h,r){
  sky(c,w,h,['#1d2a6b','#4a4fb0','#b48ee0']);stars(c,r,90,w,300);moon(c,820,110,50);
  castle(c,150,450,.45,['#e6e0ff','#a99fd6'],['#5a4fcf','#3a2f9e']);
  hill(c,w,h,450,6,0,['#5a8f5a','#2d5e35']);
  c.fillStyle=lin(c,0,560,0,720,['#d9c3a5','#b39470']);c.fillRect(0,560,w,160);
  // horse
  [[690,610],[720,620],[820,610],[850,620]].forEach(([x,y])=>rrect(c,x-12,y-90,24,100,10,'#f6f2ff'));
  ell(c,770,510,110,60,0,rad(c,760,500,8,115,['#ffffff','#dcd6f0']));
  c.save();c.translate(870,440);c.rotate(.5);rrect(c,-30,-90,60,120,26,'#fbf9ff');c.restore();
  ell(c,915,375,52,34,.6,'#fbf9ff');poly(c,[[880,335],[892,300],[905,340]],'#fbf9ff');
  ['#ff8fab','#c77dff','#7ec8f2'].forEach((col,i)=>ell(c,860-i*14,370+i*30,18,34,.5,col));qline(c,665,500,620,540,640,600,'#ff8fab',22);
  circ(c,905,368,10,'#2b1d14');circ(c,902,364,3,'#fff');
  line(c,[[660,520],[560,520]],'#c08a3e',8);
  // carriage
  [[260,600],[520,600]].forEach(([x,y])=>{circ(c,x,y,70,'#c08a3e');circ(c,x,y,56,'#fff3d6');for(let k=0;k<8;k++)line(c,[[x,y],[x+Math.cos(k*TAU/8)*56,y+Math.sin(k*TAU/8)*56]],'#c08a3e',8);circ(c,x,y,14,'#c08a3e')});
  c.beginPath();c.moveTo(220,540);c.bezierCurveTo(190,330,300,250,390,250);c.bezierCurveTo(480,250,590,330,560,540);c.closePath();c.fillStyle=lin(c,200,0,580,0,['#ffd6e7','#ff8fc0','#e75a9f']);c.fill();
  c.strokeStyle='#ffd23f';c.lineWidth=10;c.stroke();
  poly(c,[[360,250],[390,200],[420,250]],'#ffd23f');circ(c,390,196,12,'#ffd23f');
  c.save();rr(c,320,310,140,140,60);c.fillStyle='#bfe6ff';c.fill();c.clip();person(c,390,560,.75,{skin:'#f1c27d',hair:'#7b3f00',style:'long',top:'#c77dff',crown:true});c.restore();
  rr(c,320,310,140,140,60);c.strokeStyle='#ffd23f';c.lineWidth=8;c.stroke();
  grain(c,w,h,8,54);
}},
{id:'tower',name:'Tower princess',tags:'princesses fantasy',draw(c,w,h,r){
  sky(c,w,h,['#7ccaf5','#c6ebfc','#fff2db']);sunG(c,140,120,55);cloud(c,820,130,.7);bird(c,700,220,1.2);bird(c,750,250,.9);
  hill(c,w,h,600,16,0,['#9be08a','#4c9a2a']);
  rrect(c,380,160,220,480,12,lin(c,380,0,600,0,['#e8dcc8','#c2b090','#a08c6c']));
  c.strokeStyle='rgba(90,70,40,.3)';c.lineWidth=4;for(let y=180;y<640;y+=40)for(let x=380+((y/40)%2)*30;x<600;x+=60)c.strokeRect(x,y,60,40);
  poly(c,[[350,170],[630,170],[490,10]],lin(c,350,0,630,0,['#ff8fab','#c2185b']));line(c,[[490,10],[490,-30]],'#555',3);
  c.beginPath();c.moveTo(420,380);c.lineTo(420,280);c.arc(490,280,70,Math.PI,0);c.lineTo(560,380);c.closePath();c.fillStyle='#3a2a4a';c.fill();
  c.save();c.beginPath();c.moveTo(420,380);c.lineTo(420,280);c.arc(490,280,70,Math.PI,0);c.lineTo(560,380);c.closePath();c.clip();
  person(c,490,560,.9,{skin:'#f9d4b4',hair:'#c0392b',style:'long',top:'#7ec8f2',crown:true,arms:'wave'});c.restore();
  rrect(c,400,375,180,22,8,'#a08c6c');
  for(let i=0;i<10;i++){const y=420+i*22;ell(c,395+(i%2)*190,y,14,8,i%2?.5:-.5,'#3fa55b');circ(c,395+(i%2)*190+(i%2?-8:8),y+6,7,['#ff8fab','#ffd23f'][i%2])}
  c.beginPath();c.moveTo(455,640);c.lineTo(455,580);c.arc(490,580,35,Math.PI,0);c.lineTo(525,640);c.closePath();c.fillStyle='#7a4b26';c.fill();
  grain(c,w,h,8,55);
}},
{id:'teaparty',name:'Royal tea party',tags:'princesses people',draw(c,w,h,r){
  sky(c,w,h,['#b8e6ff','#e2f5ff','#fff6e6']);cloud(c,800,90,.6);
  hill(c,w,h,430,8,0,['#a6e39a','#5fb34f']);
  for(let x=0;x<w;x+=120){circ(c,x+40,420,60,rad(c,x+40,420,4,60,['#7fd67a','#3a9a3a']));circ(c,x+30,400,9,'#ffffff');circ(c,x+60,430,9,'#ff8fab')}
  person(c,280,620,1.05,{skin:'#c68642',hair:'#2b1d14',style:'buns',gown:['#ffe066','#f4a300'],crown:true,arms:{l:[-90,-140],r:[90,-140]}});
  // teddy bear
  ell(c,720,470,70,80,0,'#c8873e');circ(c,720,350,62,'#d9954a');circ(c,670,300,24,'#c8873e');circ(c,770,300,24,'#c8873e');ell(c,720,375,28,20,0,'#f6d29c');
  circ(c,697,340,10,'#2b1d14');circ(c,743,340,10,'#2b1d14');ell(c,720,365,10,7,0,'#2b1d14');poly(c,[[690,410],[750,410],[720,430]],'#4d8bf5');
  // table
  c.beginPath();c.moveTo(150,500);c.lineTo(810,500);c.lineTo(860,640);c.lineTo(100,640);c.closePath();c.fillStyle=lin(c,0,500,0,640,['#ffd6e7','#ff9ec4']);c.fill();
  for(let x=110;x<860;x+=50)circ(c,x,642,25,'#ff9ec4');
  // teapot & cups & cakes
  ell(c,480,460,70,55,0,lin(c,410,0,550,0,['#ffffff','#cfe6ff']));ell(c,480,410,40,12,0,'#7ec8f2');circ(c,480,396,10,'#7ec8f2');
  qline(c,548,450,600,420,595,385,'#cfe6ff',14);c.beginPath();c.arc(410,460,26,1.6,4.7);c.strokeStyle='#cfe6ff';c.lineWidth=12;c.stroke();
  [[340,500],[620,500]].forEach(([x,y])=>{rrect(c,x-28,y-46,56,46,12,'#fff');ell(c,x,y-46,28,8,0,'#d9954a');c.beginPath();c.arc(x+30,y-26,12,-1.4,1.4);c.strokeStyle='#fff';c.lineWidth=7;c.stroke()});
  [[240,560],[720,560]].forEach(([x,y])=>{poly(c,[[x-30,y-20],[x+30,y-20],[x+22,y+20],[x-22,y+20]],'#c77dff');c.beginPath();c.arc(x,y-24,32,Math.PI,0);c.fillStyle='#fff0f6';c.fill();circ(c,x,y-58,10,'#e63946')});
  grain(c,w,h,8,56);
}}
);
