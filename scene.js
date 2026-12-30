'use strict';
const canvas=document.querySelector('#scene'),ctx=canvas.getContext('2d',{alpha:false});
const palette=['#142434','#192c3d','#203446','#273e50','#30495a','#3f5664','#506371','#61717a','#727d80','#858981','#999587'];
const art={};
for(const name of ['plane','city','cloud0','cloud1','cloud2']){
  const sprite=new Image();sprite.src='art/'+name+'.png';art[name]=sprite;
}
function available(a){return a.complete&&a.naturalWidth>0}
function clamp(lo,n,hi){return Math.max(lo,Math.min(hi,n))}
function hash(n){const x=Math.sin(n*53.31+4.91)*1327.33;return x-Math.floor(x)}
function fill(x,y,w,h,c){ctx.fillStyle=c;ctx.fillRect(Math.round(x),Math.round(y),Math.ceil(w),Math.ceil(h))}
function line(points,c){
  ctx.fillStyle=c;
  for(let k=1;k<points.length;k++){
    const [x,y]=points[k-1], [a,b]=points[k],steps=Math.max(1,Math.ceil(Math.max(Math.abs(a-x),Math.abs(b-y))));
    for(let j=0;j<=steps;j++) ctx.fillRect(Math.round(x+(a-x)*j/steps),Math.round(y+(b-y)*j/steps),1,1);
  }
}
function tile(im,x,y,width,height){
  if(!available(im))return;
  for(let i=(x%width+width)%width-width;i<canvas.width;i+=width) ctx.drawImage(im,Math.round(i),y,width,height);
}
function drawMoon(x,y,r){
  for(let row=-r;row<=r;row++){
    let len=Math.floor(Math.sqrt(r*r-row*row));
    fill(x-len,y+row,2*len,1,row>r*.52?'#cfad82':row>r*.09?'#e5c79a':'#eed4aa');
  }
  for(let i=0;i<12;i++){
    const yy=y+(hash(i+12)-.5)*r*1.5,xx=x+(hash(i+44)-.5)*r*1.1;
    fill(xx,yy,2+hash(i+8)*5,1,'#dec399');
  }
}
// Recolour only the existing sprite, preserving the pixel artwork and alpha.
const aircraftSkins={
  standard:[1,1,1],silver:[1.45,1.42,1.31],midnight:[.76,.88,1.25],olive:[1.13,1.27,.76]
};
const aircraftSprites={};
function aircraftSprite(id){
  const source=art.plane;
  if(id==='standard'||!aircraftSkins[id]||!available(source))return source;
  if(aircraftSprites[id])return aircraftSprites[id];
  const c=document.createElement('canvas');c.width=source.naturalWidth;c.height=source.naturalHeight;
  const g=c.getContext('2d');g.drawImage(source,0,0);
  const data=g.getImageData(0,0,c.width,c.height),rgb=aircraftSkins[id];
  for(let i=0;i<data.data.length;i+=4){
    for(let j=0;j<3;j++)data.data[i+j]=Math.min(255,Math.round(data.data[i+j]*rgb[j]));
  }
  g.putImageData(data,0,0);return aircraftSprites[id]=c;
}
function drawAircraft(x,y,w,h,time,skin='standard',tilt=0,alpha=1){
  if(!available(art.plane))return;
  ctx.save();ctx.globalAlpha=alpha;ctx.translate(x,y);ctx.rotate(tilt);
  const a=aircraftSprite(skin);
  ctx.drawImage(a,-w/2,-h/2,w,h);
  // Four animated pixel propeller discs, aligned with the original sprite.
  ctx.scale(w/132,h/59);ctx.translate(-66,-29.5);
  const hubs=[[59,18],[76,22],[53,45],[70,37]];
  for(let i=0;i<hubs.length;i++){
    const [px,py]=hubs[i],phase=time*26+i*.82;
    ctx.globalAlpha=alpha*.24;ctx.fillStyle='#d3daca';
    ctx.beginPath();ctx.ellipse(px,py,2.8,6.7,0,0,Math.PI*2);ctx.fill();
    ctx.globalAlpha=alpha*.8;
    const r=6.5*Math.sin(phase),dx=1.8*Math.cos(phase);
    line([[px-dx,py-r],[px+dx,py+r]],'#c8d3ce');
    fill(px-1,py-1,2,2,'#eef0d4');
  }
  ctx.restore();
}
function weatherAt(t){
  const phases=['clear','cloudy','fog','rain'];
  const pos=Math.max(0,t)/25,i=Math.floor(pos)%phases.length;
  const f=pos-Math.floor(pos),mix=clamp(0,(f-.84)/.16,1);
  const weights={clear:0,cloudy:0,fog:0,rain:0};
  weights[phases[i]]=1-mix;weights[phases[(i+1)%4]]+=mix;
  return {name:phases[mix>=.5?(i+1)%4:i],...weights};
}
function drawSkyline(W,dist,speed,ground,spacing,color,seed){
  const offset=dist*speed;
  for(let i=Math.floor(offset/spacing)-1;i<Math.ceil((W+offset)/spacing)+1;i++){
    const x=i*spacing-offset,w=spacing+1,h=7+hash(i+seed)*21;
    fill(x,ground-h,w,h+3,color);
    if(i%5===0)fill(x+2,ground-h-6,2,7,color);
    if(i%4===0)fill(x+3,ground-h,5,1,'#7b7970');
  }
}
function drawWeather(W,H,dist,time,weather){
  const haze=weather.cloudy*.13+weather.fog*.32+weather.rain*.09;
  if(haze>0){
    const g=ctx.createLinearGradient(0,30,0,197);
    g.addColorStop(0,'rgba(169,182,184,0)');
    g.addColorStop(.73,'rgba(169,182,184,'+haze+')');
    g.addColorStop(1,'rgba(169,182,184,'+haze*.8+')');
    ctx.fillStyle=g;ctx.fillRect(0,0,W,H);
  }
  if(weather.fog>0){
    ctx.globalAlpha=weather.fog*.23;
    for(let i=0;i<6;i++){
      const a=art['cloud'+i%3];if(!available(a))continue;
      const span=W+200,x=((i*131-dist*.36-time*1.7)%span+span)%span-150;
      ctx.drawImage(a,x,106+i%3*24,170,42);
    }
  }
  if(weather.rain>0){
    ctx.globalAlpha=weather.rain*.44;ctx.fillStyle='#c1d0d8';
    for(let i=0;i<Math.min(160,W*.44);i++){
      const x=((hash(i+411)*W-time*42)%W+W)%W,y=(hash(i+90)*H+time*95)%H;
      line([[x,y],[x-2,y+5]],'#9eafbf');
      if(y>187&&y<198)fill(x-2,y,4,1,'#ccd6cb');
    }
  }
  ctx.globalAlpha=1;
}
function drawRiver(W,moonX,dist,time,weather){
  const g=ctx.createLinearGradient(0,187,0,199);g.addColorStop(0,'#253e4e');g.addColorStop(.6,'#344f5d');g.addColorStop(1,'#233744');
  ctx.fillStyle=g;ctx.fillRect(0,187,W,13);
  const muted=1-weather.fog*.65-weather.cloudy*.35-weather.rain*.4;
  for(let i=0;i<Math.ceil(W*1.18);i++){
    const x=((hash(i+55)*W-dist*.22+time*(i%3)*.65)%W+W)%W;
    const y=188+hash(i+21)*10;
    const length=1+hash(i+89)*7;
    const spread=9+(y-187)*2.7,near=Math.abs(x-moonX)<spread;
    ctx.globalAlpha=near?(.23+.67*muted)*(.65+.35*Math.sin(time*2.4+i)):.54+.22*Math.sin(time*1.5+i);
    fill(x,y,length,1,near?(i%3===0?'#e8c59c':'#a6aaa0'):(i%3===0?'#6d8590':'#45616e'));
  }
  // The near embankment moves fastest, behind the abstract game markers.
  ctx.globalAlpha=1;fill(0,198,W,2,'#768186');fill(0,200,W,32,'#1c2b35');fill(0,201,W,1,'#3d4a50');
  const side=dist*.85;
  for(let i=-1;i<Math.ceil(W/17)+1;i++){const x=i*17-side%17;fill(x,210,12,1,'#30424b');fill(x+6,223,10,1,'#263743');}
  for(let i=0;i<Math.ceil(W/72)+2;i++){const x=i*72-side%72;fill(x,193,2,7,'#25333b');fill(x-1,192,4,1,'#a4a191')}
}
// Pixel silhouette with a pale outline. The right interior is truly empty
// for half hearts so the sky remains visible through it.
const repairHeartMask=[
 '  ####   ####  ',
 ' ###### ###### ',
 '###############',
 '###############',
 '###############',
 ' ############# ',
 '  ###########  ',
 '   #########   ',
 '    #######    ',
 '     #####     ',
 '      ###      ',
 '       #       '
];
function drawRepairHeart(h){
  const px=Math.round(h.x)-7,py=Math.round(h.y)-6;
  const has=(x,y)=>repairHeartMask[y]?.[x]==='#';
  // Paint just the outside border; the open half retains the scene underneath.
  for(let y=-1;y<=repairHeartMask.length;y++)for(let x=-1;x<=15;x++){
    if(!has(x,y)&&(has(x-1,y)||has(x+1,y)||has(x,y-1)||has(x,y+1)))fill(px+x,py+y,1,1,'#321c2a');
  }
  for(let y=0;y<repairHeartMask.length;y++)for(let x=0;x<15;x++){
    if(!has(x,y))continue;
    const edge=!has(x-1,y)||!has(x+1,y)||!has(x,y-1)||!has(x,y+1);
    if(edge)fill(px+x,py+y,1,1,'#ffe1d8');
    else if(!h.half||x<=7)fill(px+x,py+y,1,1,y<4&&x<5?'#ff8c8b':'#db374c');
  }
}
function drawRepairFeedback(flight){
  const effect=flight.repairEffect;if(!effect||flight.cause)return;
  const a=1-effect.t/1.15;
  ctx.save();ctx.globalAlpha=a;ctx.font='bold 9px monospace';ctx.textAlign='center';ctx.textBaseline='bottom';
  const x=Math.round(flight.px),y=Math.round(flight.py-13-effect.t*12);
  ctx.lineWidth=2;ctx.strokeStyle='#26312d';ctx.strokeText('+'+effect.amount+'%',x,y);
  ctx.fillStyle='#b9f7b4';ctx.fillText('+'+effect.amount+'%',x,y);ctx.restore();
}
function scene(time,flight,mode,interpolation=1,skin='standard'){
  const W=canvas.width,H=canvas.height,title=mode==='title'||mode==='help',portrait=W<280;
  const dist=title?time*4:flight?.distance||0;
  const weather=weatherAt(title?time:flight?.elapsed||0);
  ctx.imageSmoothingEnabled=false;
  const sky=ctx.createLinearGradient(0,0,0,194);
  palette.forEach((c,i)=>sky.addColorStop(i/(palette.length-1),c));ctx.fillStyle=sky;ctx.fillRect(0,0,W,H);
  for(let i=0;i<Math.ceil(W/6);i++){const x=(hash(i+4)*1103-dist*.025)%W;const y=hash(i+142)*126;fill((x+W)%W,y,i%11===0?2:1,1,i%4===0?'#a5b2b4':'#758896')}
  const moonX=Math.floor(W*(portrait?.81:.78));
  drawMoon(moonX,portrait&&title?88:46,portrait?13:16);
  for(let i=0;i<10;i++){
    const im=art['cloud'+i%3];if(!available(im))continue;
    const span=W+132,x=((i*113.5-dist*.10+time*.34)%span+span)%span-100;
    ctx.globalAlpha=.23+(i%4)*.12+weather.cloudy*.34+weather.rain*.22;
    ctx.drawImage(im,Math.round(x),12+(i*23)%108);
  }
  ctx.globalAlpha=1;
  drawSkyline(W,dist,.055,166,16,'#3e5264',91);
  drawSkyline(W,dist,.12,175,11,'#51616b',55);
  for(let i=0;i<3;i++){
    const baseX=W*((i+.75)/3),angle=.43*Math.sin(time*.27+i*2.2)-.2,topX=baseX+Math.sin(angle)*134;
    ctx.fillStyle='rgba(220,219,186,.13)';ctx.beginPath();ctx.moveTo(Math.round(baseX),177);ctx.lineTo(Math.round(topX-10),46);ctx.lineTo(Math.round(topX+11),45);ctx.closePath();ctx.fill();
  }
  const cityWidth=543,cityHeight=72;
  tile(art.city,W*.70-114-dist*.29,188-cityHeight,cityWidth,cityHeight);
  drawRiver(W,moonX,dist,time,weather);
  drawWeather(W,H,dist,time,weather);
  if(title){
    const heroWidth=portrait?Math.min(112,W*.46):clamp(125,W*.30,213),h=heroWidth*59/132;
    const x=portrait?W*.64:W*.70,y=(portrait?138:91)+Math.sin(time*.6)*2;
    drawAircraft(x,y,heroWidth,h,time,skin,Math.sin(time*.6)*.014);
    return;
  }
  if(!flight)return;
  for(const t of flight.targets){
    const x=t.x,y=flight.floor;
    fill(x-11,y-3,23,3,'#151f28');fill(x-8,y-5,17,2,t.hit?'#524b44':'#b38356');
    if(t.hit){fill(x-4,y-7,6,2,'#6d5850');continue}
    // Abstract illuminated diamond, separate from the decorative skyline.
    line([[x,y-19],[x+6,y-13],[x,y-7],[x-6,y-13],[x,y-19]],'#ffc975');
    fill(x-1,y-14,3,3,'#fff0c4');
    if(Math.floor(time*2)%2===0){fill(x-11,y-7,2,2,'#ef9b5b');fill(x+10,y-7,2,2,'#ef9b5b')}
  }
  for(const f of flight.flak){
    if(f.t<1.12){
      if(Math.floor(f.t*9)%2===0){fill(f.x-5,f.y,3,1,'#ffd194');fill(f.x+3,f.y,3,1,'#ffd194');fill(f.x,f.y-5,1,3,'#ffd194');fill(f.x,f.y+3,1,3,'#ffd194')}
    }else{
      for(let i=0;i<9;i++){const a=i*2.4;const r=6+(f.t-1.12)*4;fill(f.x+Math.cos(a)*r-2,f.y+Math.sin(a)*r-2,5,5,'#39434a')}
      fill(f.x-3,f.y-2,6,5,'#df945f');fill(f.x-1,f.y-1,2,2,'#ffdeb0');
    }
  }
  for(const h of flight.hearts)drawRepairHeart(h);
  for(const b of flight.bombs){fill(b.x-1,b.y-4,3,6,'#d6c8a3');fill(b.x-2,b.y-5,5,2,'#7c8b8d')}
  for(const p of flight.smoke){
    const r=2+p.t*4;ctx.globalAlpha=(1-p.t/1.1)*.65;
    fill(p.x-r,p.y-r-p.t*5,r*2,r*2,'#687178');
    fill(p.x-r*.6,p.y-r-p.t*3,r,r,'#a1a4a1');
  }
  ctx.globalAlpha=1;
  if(!flight.cause){
    const y=flight.prevY+(flight.py-flight.prevY)*interpolation;
    const vy=flight.prevSpeedY+(flight.speedY-flight.prevSpeedY)*interpolation;
    const alpha=flight.protection>0?.7+.3*Math.sin(time*27):1;
    drawAircraft(flight.px,y,44,20,time,flight.skin,vy*.002,alpha);
    drawRepairFeedback(flight);
  }
  for(const b of flight.bursts){
    const progress=b.t/.59,fade=clamp(0,1-progress,1);
    for(let i=0;i<11;i++){
      const a=i*2.4,r=(b.big?20:10)*b.t*(1+hash(i+44));
      ctx.globalAlpha=fade*.42;
      const w=2+b.t*7;
      fill(b.x+Math.cos(a)*r-w/2,b.y+Math.sin(a)*r-b.t*10,w,w,i%2?'#5a6065':'#7c8181');
    }
    for(let i=0;i<(b.big?22:12);i++){
      const a=i*2.41,reach=(b.big?34:17)*b.t*(.65+hash(i+14));
      ctx.globalAlpha=fade;
      fill(b.x+Math.cos(a)*reach,b.y+Math.sin(a)*reach-b.t*8,1+hash(i+34)*2,1+hash(i+12)*2,i%3===0?'#fff0b5':i%3===1?'#ffad67':'#bc8562');
    }
    ctx.globalAlpha=1;
  }

}
