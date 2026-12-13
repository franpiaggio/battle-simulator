// Run with node tests/attacks.cjs from the project root.
const assert=require('node:assert/strict')
const html=require('node:fs').readFileSync('index.html','utf8')
const script=html.match(/<script[^>]*>([\s\S]*?)<\/script>/)[1]
new (require('node:vm').Script)(script)
const {ka,gt,moveNames,drawMove,poseAt,extent,rig,Na}=require('node:vm').compileFunction(script.slice(script.indexOf('var Mr='),script.indexOf('var fu={'))+';return {ka,gt,moveNames,drawMove,poseAt,extent,rig,Na}')()
const poses=new Set()
for (const type of Object.keys(gt)) {
 const frames=Array.from({length:30},(_,i)=>poseAt({type,wing:1,attack:i/30}))
 assert(frames.every(frame=>Object.values(frame).every(Number.isFinite)))
 poses.add(JSON.stringify(frames))
}
assert.equal(poses.size,36)
assert.equal(new Set(Object.values(gt).map(u=>u.desc)).size,36)
const branches=[...ka.prototype.attack.toString().matchAll(/case\s*"([a-z]+)"/g)].map(m=>m[1])
assert.deepEqual(branches.sort(),Object.keys(gt).sort())
let types=Object.keys(gt),seen=new Set,fx=new Set,used=new Set
assert.equal(new Set(Object.values(moveNames)).size,36)
function battle(a,b){return new ka([{type:a,team:0,x:-6,z:0},{type:b,team:1,x:6,z:0}])}
let count=0,draws=0,timeout=0
const orig=ka.prototype.attack
ka.prototype.attack=function(a,b,d){used.add(a.type);orig.call(this,a,b,d)}
for(let a of types)for(let b of types){
 const m=battle(a,b)
 let k=0
 while(m.winner===null&&k++<5410){
 m.step(1/30)
 for(let e of m.events)if(e.kind==='signature'&&!fx.has(e.type)){
 let points=[];drawMove(e,.6,(...args)=>{assert(args.every(Number.isFinite));points.push(args)});assert(points.length);fx.add(e.type);seen.add(JSON.stringify(points.map(p=>p.slice(0,7))))}
 m.events.length=0
 }
 assert(m.units.every(x=>Number.isFinite(x.hp+x.x+x.z)));assert.notEqual(m.winner,null);count++;draws+=m.winner===-1;timeout+=m.time>=180
}
console.log({count,draws,timeout,types:used.size,missing:types.filter(x=>!used.has(x)),fx:fx.size,paths:seen.size})
for(let j=0;j<4;j++){
 const m=new ka(Array.from({length:432},(_,i)=>({type:types[i%36],team:i%72<36?0:1,x:(i%72<36?-1:1)*(5+2*Math.floor(i/72)),z:(i%36-18)*2})),j+1)
 for(let k=0;k<5410&&m.winner===null;k++){m.step(1/30);m.events.length=0}
 assert(m.units.every(x=>Number.isFinite(x.hp+x.x+x.z)));console.log(m.time,m.counts,m.winner)
}
assert.equal(used.size,36)
assert.equal(timeout,0)
assert.equal(fx.size,16)
assert.equal(seen.size,fx.size)
const pair=(a,b='golem')=>{
 const m=battle(a,b),[u,v]=m.units
 u.x=0;v.x=1.5;m.reindex()
 return {m,u,v,hit:()=>m.attack(u,v,1.5)}
}
{
 const {u,v,hit}=pair('penguin')
 hit();hit();assert.equal(v.stun,0);hit();assert(v.stun>0)
}
{
 const {u,v,hit}=pair('ufo')
 for(let k=0;k<5;k++)hit()
 assert.equal(u.focus,3);v.index=2;hit();assert.equal(u.focus,0)
}
{
 const {m,u,v,hit}=pair('bee')
 hit();assert.equal(m.shots.filter(s=>s.sting).length,3)
}
{
 const {m,u,v,hit}=pair('flan')
 hit();const hp=v.hp;assert(m.shots.some(s=>s.rebound));m.step(.47);assert(v.hp<hp)
}
{
 const {m,u,v,hit}=pair('guard','archer')
 m.damage(v,u,20);assert(u.reprisal);hit();assert(!u.reprisal&&v.stun>0)
}
{
 const {m,u,v,hit}=pair('healer')
 u.hp-=30;hit();assert(u.hp>u.s.hp-30)
}
console.log('Attack checks passed')
// A windup must be visible before a melee attack deals damage.
{
 const {m,u,v}=pair('guard')
 u.cooldown=0;v.cooldown=10;u.target=v
 m.step(1/30)
 assert.equal(u.aim,v);assert.equal(v.hp,v.s.hp)
 m.step(.1);assert.equal(v.hp,v.s.hp)
 m.step(.12);assert(v.hp<v.s.hp)
}
// Measure significant overlap of oriented footprints after the contact solver.
function bench(K,mode=false){
 const types=Object.keys(gt)
 const m=new K(Array.from({length:216},(_,i)=>({type:types[(i*17+Math.floor(i/36)*7)%36],team:i%2,x:(i%2?1:-1)*(4+2*Math.floor(i/36)),z:(i%36-18)*1.35})),132)
 let total=0,hits=0,worst=0;const chaos=new Na(135,'auto')
 for(let f=0;f<900&&m.winner===null;f++){
  m.step(1/30);if(mode)chaos.tick(m);m.events.length=0
  if(f%3)continue
  const units=m.units.filter(u=>!u.dead&&!u.launch&&!u.thrown)
  for(let a of units)for(let b of units){
    if(a.index>=b.index)continue
    let x=a.x-b.x,z=a.z-b.z
    if(x*x+z*z>36)continue
    let d=Math.hypot(x,z)||.001,contact=extent(a,x/d,z/d)+extent(b,x/d,z/d)
    if(d<contact+.35){total++;if(d<contact*.9)hits++;worst=Math.max(worst,1-d/contact)}
  }
 }
 console.log({total,hits,worst,percent:hits*100/total});assert(total>0&&hits/total<.005)
}
bench(ka);bench(ka,true)
