import {level,objectX,HALF,STEP} from "./levels.js";
const clamp=(x,a,b)=>Math.max(a,Math.min(b,x));
export class Run{
constructor(index,{hearts=3}={}){this.index=index;this.level=level(index);this.p={x:0,row:0,rx:0,rz:0,yaw:Math.PI,hearts,maxHearts:hearts,inv:0,golden:0,hurt:0,state:"idle",air:0};this.time=0;this.remaining=this.level.limit;this.moves=0;this.power=2;this.collected=0;this.reached=new Set();this.score=0;this.coins=0;this.continues=0;this.status="play";this.events=[];this.hop=0;this.hopDuration=.18;this.damage=0;this.checkpoint={row:0,x:0};this.lastRow=0;this.ferryRide=0}
get progress(){return this.p.row/this.level.last}get ready(){return this.hop<=0&&this.status==="play"}get lane(){return this.level.lanes[this.p.row]}
emit(name,meta={}){this.events.push({name,...meta})}
boost(){if(this.status!=="play"||!this.power||this.p.golden>0)return false;this.power--;this.p.golden=5;this.emit("power");return true}
support(row,x,t=this.time){let lane=this.level.lanes[row];if(!lane||lane.kind!=="water")return null;return lane.objects.find(o=>Math.abs(objectX(lane,o,t)-x)<o.w/2-.14)||null}
safe(row,x,t=this.time){if(row<0||row>this.level.last||Math.abs(x)>HALF)return false;let lane=this.level.lanes[row];if(lane.kind==="safe"||lane.kind==="exit")return true;if(this.p.golden>0)return true;if(lane.kind==="water")return !!this.support(row,x,t);return !lane.objects.some(o=>Math.abs(objectX(lane,o,t)-x)<o.w/2+.33)}
harm(reason){let p=this.p;if(this.status!=="play"||p.inv>0||p.golden>0)return false;p.hearts--;this.damage++;p.inv=1.7;p.hurt=.45;this.emit(reason);if(p.hearts<=0){this.status="lost";this.emit("lost");return true}Object.assign(p,{row:this.checkpoint.row,x:this.checkpoint.x,rx:this.checkpoint.x,rz:this.checkpoint.row,air:0,state:"hurt"});this.hop=0;return true}
move(dx,dr){if(!this.ready||Math.abs(dx)+Math.abs(dr)!==1)return false;let p=this.p,row=p.row+dr,x=p.x+dx*STEP;if(row<0||row>this.level.last||Math.abs(x)>HALF)return false;p.row=row;p.x=x;p.yaw=Math.atan2(dx,-dr);p.state="jump";this.hop=this.hopDuration;this.moves++;return true}
checkArrival(){let p=this.p,lane=this.lane;if(lane.kind==="road"&&!this.safe(p.row,p.x))this.harm("traffic");else if(lane.kind==="water"&&!this.safe(p.row,p.x))this.harm("water");if(this.status!=="play")return;lane=this.lane;if(lane.checkpoint&&p.row>0&&!this.reached.has(p.row)){this.reached.add(p.row);this.collected++;this.score+=180;this.coins+=5;this.checkpoint={row:p.row,x:Math.max(-4.5,Math.min(4.5,p.x))};this.emit("checkpoint");if(this.collected%2===0)this.power=Math.min(3,this.power+1)}
if(p.row===this.level.last){if(this.collected>=this.level.goal){this.status="won";this.score+=Math.floor(this.remaining)*5+p.hearts*250;this.coins+=20;this.emit("win")}else{this.status="lost";this.emit("short")}}}
step(dt,input={}){this.events=[];if(this.status!=="play")return;dt=clamp(dt,0,.05);let p=this.p;this.time+=dt;this.remaining=Math.max(0,this.remaining-dt);if(!this.remaining){p.hearts=0;this.status="lost";this.emit("timeout");return}p.inv=Math.max(0,p.inv-dt);p.golden=Math.max(0,p.golden-dt);p.hurt=Math.max(0,p.hurt-dt);let was=this.hop;this.hop=Math.max(0,this.hop-dt);if(was>0&&this.hop===0)this.checkArrival();
if(this.status!=="play")return;
if(this.hop<=0){let lane=this.lane;if(lane.kind==="water"){if(this.support(p.row,p.x,this.time-dt)){p.x+=lane.speed*dt;this.ferryRide+=dt;if(Math.abs(p.x)>HALF+.15)this.harm("water")}else if(!p.golden)this.harm("water")}else if(lane.kind==="road"&&!this.safe(p.row,p.x))this.harm("traffic");if(this.status!=="play")return;
let x=Math.sign(input.x||0),z=Math.sign(input.z||0);if(z)this.move(0,z);else if(x)this.move(x,0);else p.state=p.hurt?"hurt":"idle"}
p.rx+=(p.x-p.rx)*Math.min(1,dt*22);p.rz+=(p.row-p.rz)*Math.min(1,dt*20);p.air=this.hop>0?Math.sin(Math.PI*(1-this.hop/this.hopDuration))*.48:0;p.state=p.hurt?"hurt":this.hop>0?"hop":"idle"
}
continueRun(){if(this.status!=="lost"||this.continues>=2)return false;this.continues++;this.status="play";this.p.hearts=this.p.maxHearts;this.p.inv=2;this.p.golden=0;this.p.hurt=0;this.p.row=this.checkpoint.row;this.p.x=this.checkpoint.x;this.p.rx=this.p.x;this.p.rz=this.p.row;this.hop=0;this.remaining=Math.max(35,this.remaining+40);this.power=Math.max(1,this.power);return true}
stars(){return this.continues?1:this.damage===0&&this.remaining>this.level.limit*.25?3:2}
}
