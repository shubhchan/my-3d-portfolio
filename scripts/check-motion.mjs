// Run with node scripts/check-motion.mjs. These two timing modules are pure TS.
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import ts from 'typescript'
async function load(name){
 const source=readFileSync(new URL('../src/cat/'+name+'.ts',import.meta.url),'utf8')
 const js=ts.transpile(source,{module:ts.ModuleKind.ESNext,target:ts.ScriptTarget.ES2020})
 return import('data:text/javascript;base64,'+Buffer.from(js).toString('base64'))
}
const {greeting}=await load('expression')
const {stride,steps,createStridePlayer}=await load('stride')
const neutral=greeting(-1)
assert.deepEqual(greeting(.95),neutral)
assert.deepEqual(greeting(10),neutral)
assert.equal(greeting(.29,true).leftEye,1)
assert.equal(greeting(.29,true).rightEye,0)
function checkDistance(a,b,limit){
 for(const key in a){
 if(typeof a[key]==='object') checkDistance(a[key],b[key],limit)
 else assert.ok(Math.abs(a[key]-b[key])<limit,key+' discontinuity')
 }
}
for(const step of steps)checkDistance(stride(step,0),stride(step,1),1e-8)
for(const fps of [24,30,60,120]){
 const player=createStridePlayer(false)
 let previous=player(undefined,0,0,false),blinks=0,open=true
 for(let i=1;i<=fps*4;i++){
 const t=i/fps
 const face=greeting(t)
 if(open&&face.leftEye<.1)blinks++
 open=face.leftEye>=.1
 const next=t<1?'Walk':t<1.2?'Dance':t<2?'Skip':t<2.5?'Walk':undefined
 const frame=player(next,t,1/fps,false)
 if(t>=.5&&t<2.5)assert.equal(frame.amount,1,'prop flashed during a switch')
 checkDistance(frame,previous,18/fps)
 previous=frame
 }
 assert.equal(previous.amount,0)
 assert.equal(blinks,1)
 console.log(fps+' fps passed')
}

const {eyePath,mouthPaths,gazeAxis}=await load('expression')
const coordinates=path=>path.match(/-?\d+(?:\.\d+)?(?:e[+-]?\d+)?/gi).map(Number)
for(const threshold of [.09,.1,.12,.4]){
 const curves=x=>[eyePath(x),mouthPaths(x).jaw,mouthPaths(x).tongue].map(coordinates)
 const before=curves(threshold-1e-6),after=curves(threshold+1e-6)
 assert.deepEqual(before.map(a=>a.length),after.map(a=>a.length))
 checkDistance(before,after,.001)
}
let reference
for(const fps of [24,30,60,120]){
 const axis=gazeAxis()
 const positions=[]
 for(const target of [14,-14,0]){
 for(let i=0;i<fps/6;i++)axis(target,1/fps)
 positions.push(axis(target,0))
 }
 if(reference)checkDistance(reference,positions,1e-6)
 reference=positions
 for(let i=0;i<fps;i++)axis(0,1/fps)
 assert.equal(axis(0,0),0)
}
console.log('Facial curves and gaze passed')

const {journeyPose,withJourney}=await load('stride')
for (const leg of [0,1,2]) {
  const a={gait:stride('Walk',.22),amount:.55}
  const b={gait:stride('Dance',.1),amount:0}
  for(const t of [0,1]) checkDistance(withJourney(a,journeyPose(leg,t)),a,1e-8)
  for(const t of [.37,.5,.63]) {
    const pose=journeyPose(leg,t)
    assert.equal(pose.weight,1)
    assert.deepEqual(withJourney(a,pose),withJourney(b,pose))
  }
}
assert.equal(journeyPose(1,1).spin,2*Math.PI)
assert.ok(journeyPose(0,.375).gait.left.y>0)
assert.ok(journeyPose(0,.625).gait.right.y>0)
assert.ok(journeyPose(2,.375).gait.roll*journeyPose(2,.625).gait.roll<0)
console.log('Section motion and pose handoffs passed')

const {airField,flightTilt}=await load('airflow')
for(const speed of [0,.5,1]){
  const tilt=flightTilt(speed,0,1)
  const flow=airField(tilt,0,0,speed,1)
  for(const side of [-1,1]){
    const h=side*.04
    assert.ok(Math.abs(flow(-5,h)-h)<.001)
    assert.ok(side*flow(0,h)>.5)
    assert.ok(Math.abs(flow(6,h)-h)<.02)
  }
  for(let x=-3;x<3;x+=.04){
    assert.ok(flow(x,.04)>flow(x,-.04))
    assert.ok(Math.abs(flow(x,.1)-flow(x+.04,.1))<.1)
  }
}
assert.ok(journeyPose(1,.16).gait.turn>0)
console.log('Airflow separation, recovery and walking direction passed')

const breeze=airField(.4,0,0,.1,0)
const gust=airField(.4,0,0,1,0)
assert.ok(gust.pressure>breeze.pressure)
const impact=gust.nose
const travel=(x,h)=>gust.tracer(x+.01,h)-gust.tracer(x,h)
assert.ok(travel(impact,0)<travel(impact-1,0)*.4)
assert.ok(travel(impact,0)<travel(impact,1))
for(let x=-2;x<2;x+=.01)assert.ok(travel(x,0)>0)
console.log('Pressure and tracer speed checks passed')

const {createExpressionPlayer}=await load('expression')
for(const fps of [24,30,60,120]){
 const express=createExpressionPlayer()
 const settle=(action,wind=0,travel=0,kind='welcome',time=4)=>{
   let face
   for(let i=0;i<fps;i++)face=express(action,wind,1,travel,kind,time,1/fps)
   return face
 }
 const calm=settle('Glide')
 assert.ok(calm.pupilRadius>15 && calm.leftEye>.9)
 assert.ok(settle('Glide',1).leftEye>.75)
 for(const action of ['Reading','Typing','Walk','Backward','Skip','Dance']){
   assert.ok(settle(action).leftEye>.75)
 }
 assert.ok(settle('Walk',0,1).leftEye>.8)
 let narrowest=1
 for(let i=0;i<fps;i++)narrowest=Math.min(narrowest,express('Dance',0,1,0,'welcome',4,1/fps).leftEye)
 assert.ok(narrowest<.5 && settle('Dance').leftEye>.85)
 assert.ok(settle('Reading',0,0,'hover',2).leftEye>.8)
 assert.ok(settle('Delivery').leftEye>.85)
 const smile=settle('Delivery',0,0,'hover',.4)
 assert.ok(smile.leftEye>.1 && smile.leftEye<.3 && smile.pupilRadius>20)
 assert.deepEqual(settle('Glide',1,1),settle('Typing',0,1))
}
console.log('Contextual eyes and pupil handoff passed')

const forward=stride('Walk',.08),backward=stride('Backward',.08)
assert.ok(forward.x>0 && backward.x>0 && forward.turn*backward.turn<0)
assert.ok(backward.right.y<forward.right.y && backward.right.y>0)
for(const leg of [0,1]){
 const out=journeyPose(leg,.24),back=journeyPose(leg,.24,1)
 assert.equal(out.gait.turn,back.gait.turn)
 assert.ok(back.gait.left.y+back.gait.right.y<out.gait.left.y+out.gait.right.y)
}
console.log('Forward and backward walks passed')

// Check the packed layout consumed by the renderer, including the baked normals.
for (const name of ['flight-cat', 'flight-cat-lite']) {
  const bytes = readFileSync(new URL('../public/' + name + '.bin', import.meta.url))
  const count = bytes.readUInt32LE(0) / 3
  const normals = 4 + count * 12
  const indices = normals + count * 6
  assert.equal((bytes.length - indices) % 6, 0)
  for(let i=normals;i<indices;i+=6){
    const length=Math.hypot(bytes.readInt16LE(i),bytes.readInt16LE(i+2),bytes.readInt16LE(i+4))
    assert.ok(Math.abs(length-32767)<1,name+' invalid normal')
  }
  for(let i=indices;i<bytes.length;i+=2)assert.ok(bytes.readUInt16LE(i)<count)
  let feet = 0
  for (let vertex = 0; vertex < count; vertex++) {
    if (bytes.readFloatLE(8 + vertex * 12) < -.6) {
      assert.equal(vertex, feet++, name + ' foot vertices must be contiguous at the start')
    }
  }
  assert.ok(feet > 0 && feet < count * .15, name + ' unexpected foot vertex count')
}
console.log('Packed walking meshes passed')

const {frameBudget,isSoftware,renderDensity}=await load("graphics")
for (const scale of [1,.84,.7,.58]) {
  assert.equal(renderDensity(745,475,1,scale),1)
  assert.ok(renderDensity(745,475,1,scale,false)>=1.2)
  assert.ok(renderDensity(440,324,2,scale)>=1.6)
}
assert.equal(isSoftware({getExtension:()=>null,getParameter:()=>"ANGLE (Google SwiftShader)"}),true)
assert.equal(isSoftware({getExtension:()=>null,getParameter:()=>"Intel Iris Xe"}),false)
for(const fps of [60,120,144]){
 const budget=frameBudget()
 for(let i=0;i<fps*5;i++)budget.sample(1000/fps)
 assert.equal(budget.scale,1)
 budget.sample(150)
 for(let i=0;i<fps*2;i++)budget.sample(1000/fps)
 assert.equal(budget.scale,1,"isolated stall dropped resolution")
 for(let i=0;i<60;i++)budget.sample(fps===60?28:16.67)
 assert.ok(budget.scale<1)
 for(let i=0;i<fps*16;i++)budget.sample(1000/fps)
 assert.equal(budget.scale,1,"quality did not recover")
}
const slow=frameBudget()
let fallback=false
for(let i=0;i<120;i++)if(slow.sample(55)==="fallback")fallback=true
assert.ok(fallback)
console.log("Graphics quality, high refresh and software fallback passed")

const {cancelFrame,requestFrame}=await load("frames")
const ticks=[],order=[]
globalThis.requestAnimationFrame=fn=>ticks.push(fn)
requestFrame(()=>order.push("draw"))
const offscreen=requestFrame(()=>order.push("hidden"))
requestFrame(()=>{order.push("route");cancelFrame(offscreen)},"route")
requestFrame(()=>order.push("input"),"input")
assert.equal(ticks.length,1)
ticks.shift()(8.33)
assert.deepEqual(order,["input","route","draw"])
assert.equal(ticks.length,0)
console.log("Ordered animation frames passed")
