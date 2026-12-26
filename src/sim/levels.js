export const WORLDS=[
{en:"Sunny Quay",tr:"Güneşli Rıhtım",land:0x7c9b62,water:0x2a93b7,road:0x657178,wood:0xb08a54,sky:0xb1dce8,trim:0xf5c46d,tree:0x477c52},
{en:"Copper Port",tr:"Bakır Liman",land:0x9a8b63,water:0x4e91a2,road:0x716a63,wood:0xa96d46,sky:0xe4ceae,trim:0xffb96b,tree:0x747f4e},
{en:"Glacier Canal",tr:"Buzul Kanalı",land:0xc4dce7,water:0x5ab7d6,road:0x879ca6,wood:0xb0a58e,sky:0xd5edf5,trim:0xffc877,tree:0x6892a1},
{en:"Palm Marina",tr:"Palmiye Marina",land:0x6c9b65,water:0x3caba5,road:0x677e75,wood:0xb9905c,sky:0xbae0d2,trim:0xfdd579,tree:0x397e51},
{en:"Storm Dock",tr:"Fırtına Rıhtımı",land:0x7c8990,water:0x4c7899,road:0x63707b,wood:0x947a66,sky:0x9eafc6,trim:0xeab575,tree:0x527485},
{en:"Golden Harbor",tr:"Altın Liman",land:0xbca879,water:0x4d9ac5,road:0x887e6c,wood:0xc39b61,sky:0xf4d5a5,trim:0xffdf93,tree:0x7c9362}];
export const TOTAL=30,HALF=5.4,ROW=1.48,STEP=1.15,SPAN=17.4;
const rng=s=>()=>((s=Math.imul(s,1664525)+1013904223|0)>>>0)/4294967296;
export function wrap(x){return ((x+SPAN/2)%SPAN+SPAN)%SPAN-SPAN/2}
export function objectX(lane,o,t){return wrap(o.base+lane.speed*t)}
export function level(i){if(!Number.isInteger(i)||i<0||i>=TOTAL)throw RangeError("stage");let world=Math.floor(i/5),stage=i%5,boss=stage===4,theme=WORLDS[world],R=rng(861+i*733),lanes=[{row:0,kind:"safe",checkpoint:true}],count=11+Math.floor(world/2)*2+stage+(boss?2:0);
for(let row=1;row<count;row++){let cycle=(row-1)%6,kind=cycle===2||cycle===5?"safe":cycle<2?"road":"water",dir=(row%2?1:-1)*(i%2?-1:1);if(kind==="safe"){lanes.push({row,kind,checkpoint:true});continue}
let width=kind==="water"?3.15-stage*.08-world*.055:2.15+stage*.075,spacing=kind==="water"?5.8:5.8+(stage<2?.25:0),speed=dir*((kind==="water"?1.05:2.15)+world*.18+stage*.12),objects=[],phase=(R()-.5)*spacing;for(let j=0;j<3;j++)objects.push({id:j,base:wrap(phase+j*spacing-SPAN/2),w:width+(R()-.5)*.18,type:kind==="water"?(j%2?"raft":"ferry"):(j%2?"truck":"car")});lanes.push({row,kind,speed,width,objects})}
lanes.push({row:count,kind:"exit",checkpoint:true});let checkpoints=lanes.filter(l=>l.checkpoint&&l.row>0).map(l=>l.row);return {i,world,stage,boss,theme,lanes,last:count,checkpoints,goal:checkpoints.length,limit:85+world*7+stage*5}}
