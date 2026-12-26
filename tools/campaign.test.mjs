import test from "node:test";import assert from "node:assert/strict";import {Run} from "../src/sim/game.js";import {TOTAL,HALF,STEP} from "../src/sim/levels.js";
export function pilot(r){let p=r.p;if(!r.ready)return{};let t=r.time+r.hopDuration+.02,n=p.row+1,l=r.lane;
if(r.safe(n,p.x,t)&&r.safe(n,p.x,t+.07))return{z:1};
if(l.kind==="water"&&Math.abs(p.x)>(HALF-1.1)&&Math.sign(l.speed)===Math.sign(p.x)){let x=-Math.sign(p.x);if(r.safe(p.row,p.x+x*STEP,t))return{x};if(r.power&&!p.golden){r.boost();return{z:1}}}
for(let d of [-1,1])if(r.safe(p.row,p.x+d*STEP,t)&&r.safe(n,p.x+d*STEP,t+.25))return{x:d};
if(r.power&&!p.golden&&l.kind==="water"&&(!r.support(p.row,p.x,r.time+.2)||Math.abs(p.x)>3.8)){r.boost();return{z:1}};
if(r.power&&!p.golden&&r.time%8<.03){r.boost();return{z:1}}return{}}
for(let i=0;i<TOTAL;i++)test("crossing "+(i+1)+" real traffic/ferry route completed",()=>{let r=new Run(i),j=0;while(r.status!=="won"&&j++<30000){if(r.status==="lost"){if(!r.continueRun())break}r.step(1/60,pilot(r))}assert.equal(r.status,"won",JSON.stringify({i,row:r.p.row,c:r.collected,goal:r.level.goal,damage:r.damage,time:r.time}));assert(r.collected===r.level.goal)});
test("water ferry actually carries sailor",()=>{let r=new Run(0),l=r.level.lanes.find(x=>x.kind==="water");let o=l.objects.find(x=>Math.abs(r.level.lanes[l.row].objects.indexOf(x))>=0);for(let x=-4;x<=4;x+=.1){if(r.support(l.row,x,0)){r.p.row=l.row;r.p.x=x;r.p.rx=x;let old=r.p.x;r.step(.04,{});assert(Math.abs(r.p.x-old)>.01);return}}throw Error("no platform")});
test("traffic or water damages; spinach protects",()=>{let r=new Run(0);r.harm("traffic");assert.equal(r.p.hearts,2);r.p.inv=0;r.boost();r.harm("water");assert.equal(r.p.hearts,2)});
test("reward retains rescued checkpoints",()=>{let r=new Run(0);r.collected=2;r.status="lost";assert(r.continueRun());assert.equal(r.collected,2)});
