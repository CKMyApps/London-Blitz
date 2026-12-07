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
function scene(time,flight,mode){
  const W=canvas.width,H=canvas.height,title=mode==='title'||mode==='help',portrait=W<280;
  const dist=title?time*4:flight?.distance||0;
  ctx.imageSmoothingEnabled=false;
  const sky=ctx.createLinearGradient(0,0,0,194);
  palette.forEach((c,i)=>sky.addColorStop(i/(palette.length-1),c));ctx.fillStyle=sky;ctx.fillRect(0,0,W,H);
  for(let i=0;i<Math.ceil(W/6);i++){const x=(hash(i+4)*1103-dist*.025)%W;const y=hash(i+142)*126;fill((x+W)%W,y,i%11===0?2:1,1,i%4===0?'#a5b2b4':'#758896')}
  const moonX=Math.floor(W*(portrait?.81:.78));
  drawMoon(moonX,portrait&&title?88:46,portrait?13:16);
  for(let i=0;i<10;i++){
    const im=art['cloud'+i%3];if(!available(im))continue;
    const span=W+132,x=((i*113.5-dist*.10+time*.34)%span+span)%span-100;
    ctx.globalAlpha=.33+(i%4)*.12;
    ctx.drawImage(im,Math.round(x),12+(i*23)%108);
  }
  ctx.globalAlpha=1;
  // Town silhouettes behind the riverbank.
  let offset=dist*.10;
  for(let i=Math.floor(offset/10)-1;i<Math.ceil((W+offset)/10)+1;i++){
    const x=i*10-offset,h=8+hash(i+55)*17;fill(x,173-h,12,h+8,'#51616b');
    if(i%4===0)fill(x+4,166-h,2,8,'#51616b');
  }
  for(let i=0;i<3;i++){
    const baseX=W*((i+.75)/3),angle=.43*Math.sin(time*.27+i*2.2)-.2,topX=baseX+Math.sin(angle)*134;
    ctx.fillStyle='rgba(220,219,186,.13)';ctx.beginPath();ctx.moveTo(Math.round(baseX),177);ctx.lineTo(Math.round(topX-10),46);ctx.lineTo(Math.round(topX+11),45);ctx.closePath();ctx.fill();
  }
  const cityWidth=543,cityHeight=72;
  tile(art.city,W*.70-114-dist*.21,188-cityHeight,cityWidth,cityHeight);
  fill(0,188,W,22,'#314554');
  for(let i=0;i<W*1.25;i++){let x=(hash(i+55)*W-dist*.19+time*(i%3)*.3)%W;fill((x+W)%W,188+hash(i+21)*13,1+hash(i+89)*6,1,i%12===0?'#9a8970':i%4===0?'#657078':'#425765')}
  fill(0,198,W,2,'#62696a');fill(0,200,W,32,'#1d2d38');fill(0,201,W,1,'#3d4a50');
  const side=Math.floor(dist*.80);
  for(let i=-1;i<Math.ceil(W/17)+1;i++){const x=i*17-side%17;fill(x,210,12,1,'#2b3c45');fill(x+6,223,10,1,'#263743');}
  for(let i=0;i<Math.ceil(W/72)+2;i++){const x=i*72-(dist*.8%72);fill(x,193,2,5,'#25333b');fill(x-1,192,4,1,'#898b7b')}
  if(title){
    const heroWidth=portrait?Math.min(112,W*.46):clamp(125,W*.30,213),h=heroWidth*59/132;
    const x=portrait?W*.64:W*.70,y=(portrait?138:91)+Math.sin(time*.6)*2;
    if(available(art.plane))ctx.drawImage(art.plane,Math.round(x-heroWidth/2),Math.round(y-h/2),Math.round(heroWidth),Math.round(h));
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
  for(const b of flight.bombs){fill(b.x-1,b.y-4,3,6,'#d6c8a3');fill(b.x-2,b.y-5,5,2,'#7c8b8d')}
  if(!flight.cause&&available(art.plane)){
    ctx.save();ctx.translate(Math.round(flight.px),Math.round(flight.py));ctx.rotate(flight.speedY*.0011);
    ctx.drawImage(art.plane,-22,-10,44,20);ctx.restore();
  }
  for(const b of flight.bursts){for(let i=0;i<16;i++){
    const a=i*2.41,reach=(b.big?28:14)*b.t*(1+(i%4)*.18);
    fill(b.x+Math.cos(a)*reach,b.y+Math.sin(a)*reach-b.t*8,3,3,i%3===0?'#fff0b5':i%3===1?'#ffad67':'#9c6957');
  }}
}
