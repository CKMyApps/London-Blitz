'use strict';
class Flight {
  constructor(width, level = 1, random = Math.random) {
    this.random = random;
    this.width = width;
    this.level = Math.max(1, Math.min(10, level));
    this.px = this.playerX(width);
    this.py = 99;
    this.speedY = 0;
    this.prevY = this.py;
    this.prevSpeedY = 0;
    this.health = 100;
    this.protection = 0;
    this.combo = 0;
    this.bestCombo = 0;
    this.score = 0;
    this.smoke = [];
    this.smokeClock = 0;
    this.hearts = [];
    this.nextRepair = 24+this.random()*8;
    this.repairEffect = null;
    this.skin = "standard";
    this.speed = 45 + this.level * 1.8;
    this.elapsed = 0;
    this.distance = 0;
    this.floor = 197;
    this.bombs = [];
    this.targets = [];
    this.bursts = [];
    this.flak = [];
    this.sights = 0;
    this.hit = 0;
    this.intercepts = 0;
    this.dropped = 0;
    this.cooldown = 0;
    this.nextTarget = 2.7;
    this.nextFlak = 3.6;
    this.cause = '';
    this.events = [];
    const firstX = Math.min(width-18,this.px+122);
    this.spawnTarget(firstX);
    for(let x=firstX+160;x<width-22;x+=160) this.spawnTarget(x);
    const lastX=this.targets[this.targets.length-1].x;
    this.nextTarget=Math.max(.4,(160+lastX-(width+22))/this.speed);
  }
  get medal() {
    const total=this.hit;
    if(total>=30)return 'I';
    if(total>=17)return 'II';
    if(total>=10)return 'III';
    return '';
  }
  get altitude() {return Math.max(0,Math.round(this.floor-this.py-5))}
  awardHit() {
    this.combo++;
    this.bestCombo=Math.max(this.bestCombo,this.combo);
    this.score+=100+Math.min(this.combo-1,4)*50;
    this.events.push('hit');
    if(this.combo>1)this.events.push('combo');
  }
  damage() {
    if(this.cause||this.protection>0)return false;
    this.health=Math.max(0,this.health-34);
    this.combo=0;this.protection=1.35;
    this.bursts.push({x:this.px,y:this.py,t:0,big:false,damage:true});
    this.events.push('damage');
    if(!this.health)this.finish('flak');
    return true;
  }
  // Rare, independent arcade pickups. A pickup never changes score or streak.
  spawnRepair() {
    if(this.hearts.length||this.cause)return;
    const half=this.random()<.45;
    this.hearts.push({x:this.width+12,y:64+this.random()*83,half,amount:half?17:34});
    this.nextRepair=28+this.random()*14;
  }
  restore(amount) {
    if(this.cause||!Number.isFinite(amount)||amount<=0)return 0;
    const healed=Math.min(amount,100-this.health);
    if(healed<=0)return 0;
    this.health+=healed;
    this.repairEffect={amount:healed,t:0};
    this.events.push('repair');
    return healed;
  }
  stepRepairs(dt,dx) {
    if(this.repairEffect){
      this.repairEffect.t+=dt;
      if(this.repairEffect.t>=1.15)this.repairEffect=null;
    }
    this.nextRepair-=dt;
    if(this.nextRepair<=0&&!this.hearts.length)this.spawnRepair();
    for(const h of this.hearts){
      h.x-=dx;
      // The forgiving pickup zone matches the visible aircraft and heart.
      if(Math.abs(h.x-this.px)<=25&&Math.abs(h.y-this.py)<=13){
        this.restore(h.amount);h.collected=true;
      }
    }
    this.hearts=this.hearts.filter(h=>!h.collected&&h.x>-12);
  }
  playerX(w) {return Math.min(120,w*.22)}
  resize(w) {
    const x = this.playerX(w);
    for (const items of [this.bombs,this.targets,this.bursts,this.flak,this.smoke,this.hearts]) {
      for (const item of items) item.x += x-this.px;
    }
    this.px=x;
    this.width=w;
  }
  spawnTarget(x) {this.targets.push({x,hit:false,counted:false})}
  drop() {
    if(this.cause || this.cooldown>0 || this.bombs.length>2) return false;
    this.bombs.push({x:this.px+5,y:this.py+5,vy:8});
    this.cooldown=.38;
    this.dropped++;
    this.events.push('drop');
    return true;
  }
  finish(cause) {
    if(this.cause) return;
    this.health=0;
    this.cause=cause;
    this.bursts.push({x:this.px,y:this.py,t:0,big:true});
    this.events.push('end');
  }
  step(dt, axis=0) {
    if(this.cause) return;
    this.elapsed+=dt;
    this.prevY=this.py;this.prevSpeedY=this.speedY;
    this.protection=Math.max(0,this.protection-dt);
    this.cooldown=Math.max(0,this.cooldown-dt);
    const dx=this.speed*dt;
    this.distance+=dx;
    const desired=Math.max(-1,Math.min(1,axis))*70;
    this.speedY+=(desired-this.speedY)*(1-Math.exp(-dt*7));
    this.py=Math.max(19,this.py+this.speedY*dt);
    if(this.py===19&&this.speedY<0)this.speedY=0;
    for(const p of this.smoke){p.x-=dx*.9;p.t+=dt;}
    this.smoke=this.smoke.filter(p=>p.t<1.1);
    this.smokeClock-=dt;
    if(this.health<100&&this.smokeClock<=0){
      this.smoke.push({x:this.px-12,y:this.py+1,t:0});
      this.smokeClock=this.health<40?.075:.15;
    }
    if(this.py+5>=this.floor){this.finish('low');return}
    this.stepRepairs(dt,dx);
    this.nextTarget-=dt;
    if(this.nextTarget<=0){this.spawnTarget(this.width+22);this.nextTarget=2.7+this.random()*1.4}
    for(const target of this.targets){
      target.x-=dx;
      if(!target.counted&&target.x<=this.width-5){target.counted=true;this.sights++}
    }
    for(const bomb of this.bombs){
      bomb.vy+=120*dt;
      bomb.y+=bomb.vy*dt;
      const defense=this.flak.findIndex(f=>f.t+dt<2.3 &&
        Math.hypot(f.x-dx-bomb.x,f.y-bomb.y)<(f.t<1.12?6:11));
      if(defense>=0){
        const [f]=this.flak.splice(defense,1);
        bomb.spent=true;
        this.intercepts++;
        this.awardHit();
        this.bursts.push({x:f.x-dx,y:f.y,t:0,big:true});
        continue;
      }
      if(bomb.y<this.floor-2) continue;
      bomb.spent=true;
      const target=this.targets.find(o=>!o.hit&&Math.abs(o.x-bomb.x)<12);
      if(target){target.hit=true;this.hit++;this.awardHit()}
      else {this.combo=0;this.events.push('miss')}
      this.bursts.push({x:bomb.x,y:this.floor-2,t:0,big:Boolean(target)});
    }
    this.bombs=this.bombs.filter(o=>!o.spent);
    this.targets=this.targets.filter(o=>o.x>-18);
    this.nextFlak-=dt;
    if(this.nextFlak<=0){
      const near=this.random()<.62;
      const y=near?this.py+(this.random()-.5)*25:32+this.random()*136;
      this.flak.push({x:this.px+this.speed*(1.45+this.random()*.4),y:Math.max(23,Math.min(179,y)),t:0});
      this.nextFlak=Math.max(.88,3.2-this.level*.13-this.elapsed*.008)+this.random()*.6;
    }
    for(const f of this.flak){
      f.x-=dx;f.t+=dt;
      if(!f.damageApplied&&f.t>=1.12&&f.t<2.1&&Math.hypot((f.x-this.px)*.82,f.y-this.py)<13){f.damageApplied=true;this.damage()}
    }
    this.flak=this.flak.filter(o=>o.t<2.3);
    for(const b of this.bursts){b.x-=dx*.85;b.t+=dt}
    this.bursts=this.bursts.filter(o=>o.t<.59);
  }
}
if(typeof module!=='undefined') module.exports=Flight;
