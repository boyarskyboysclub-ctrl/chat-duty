// Each encounter owns its warnings, impacts and lingering hazards.
const bossNames=['Бочковой мозг','Крылатый посикун','Прораб апокалипсиса','Двуглавый голубь','Король непрочитанных']
const bossCues=['Пиво замедляет!','Пикирование!','Берегись бетона!','Стая с двух сторон!','Новые сообщения!']
function inBeer(){
 return boss&&active(boss)&&boss.i===0&&eventId!==1&&eventId!==3&&boss.cast?.marks.some(m=>m.fired&&t<m.due+3.4&&dist(m,player)<m.r)
}
function bossTick(b){
 if(!active(b)||eventId===1||eventId===3||b.frozen>t){
   b.cast=null;b.nextCast=t+1.5;return
 }
 const p=player,i=b.i
 if(t>=(b.nextCast??=t+2)&&dist(b,p)<260){
   const a=angle(b,p),x=p.x,y=p.y,marks=[],due=t+1.12
   // Lock the warning coordinates once. Never follow a dodging player.
   function mark(dx,dy,r,delay=0){
     let m={x:clip(x+dx,55,1205),y:clip(y+dy,177,936),r,due:due+delay}
     if(!marks.some(o=>dist(o,m)<r*.82))marks.push(m)
   }
   if(i===0)for(let k of [0,-1,1])mark(-sin(a)*92*k,cos(a)*92*k,52)
   if(i===1)mark(0,0,58,.42)
   if(i===2)for(let k of [0,-1,1,-2,2])mark(-sin(a)*72*k,cos(a)*72*k,41,.16*Math.abs(k))
   if(i===4)for(let k=0;k<6;k++){
     let r=k?112:0,u=a+k*TAU/5
     mark(r*cos(u),r*sin(u),36,.14*k)
   }
   b.cast={due,x,y,a,ox:b.x,oy:b.y,marks}
   b.nextCast=t+[4.95,4.35,4.5,4.6,4.0][i]
   b.faceLeft=x<b.x
   tone(240+90*i,.26,.055,'square',820)
 }
 const q=b.cast
 if(!q)return
 const age=t-q.due
 if(i===1&&age>=0&&age<.5){
   const v=Math.min(1,age/.42)
   b.x=q.ox+(q.x-q.ox)*v;b.y=q.oy+(q.y-q.oy)*v
 }
 if(i===3&&age>=0&&age<1.6){
   flock(q,(x,y)=>{if(Math.hypot(p.x-x,p.y-y)<21)hurt(null,23)})
 }
 for(let m of q.marks){
   if(m.fired||t<m.due)continue
   m.fired=true
   if(i===0){burst(m,12,gold);continue}
   if(dist(p,m)<m.r)hurt(null,[0,26,28,0,22][i])
   if(mode!=='play'||!active(b))return
   if(i===2){explosion(m,42,3);shake=Math.max(shake,4)}
   else burst(m,18,i===1?'#ff8b16':mint)
   if(i===4&&m!==q.marks[0]&&enemies.length<145&&dist(p,m)>55){
     let z=q.marks.indexOf(m)
     add(z%3,false,[0,9,10,11,12,13][z])
     Object.assign(enemies.at(-1),{x:m.x,y:m.y})
   }
   tone(i===4?930:120,.13,.04,i===4?'square':'noise',70)
 }
 if(age>[3.5,1.22,1.1,1.65,1.35][i])b.cast=null
}
function flock(q,draw){
 for(let side of [-1,1])for(let n=0;n<3;n++){
   let x=q.x+side*(196+n*44-(t-q.due)*315)
   let y=q.y+side*24+5*sin(14*t+n)
   draw(x,y,side,n)
 }
}
function bossLook(e){
 const i=e.i,q=e.cast,age=q?t-q.due:99
 const fly=i===1||i===4,w=[139,164,159,153,158][i]
 const frame=age>-.22&&age<.64?2:Math.floor(t*(fly?7:4))%2
 const lift=fly?10+5*sin(t*6):0
 const bottom=[.88,.8,.86,.92,.92][i]
 const recoil=e.hit>.095?3:0
 // Maintain the lettering on the king's sceptre.
 c.drawImage(sheets.bosses,112*frame,i*112,112,112,-w/2-recoil,Math.round(-w*bottom-lift),w,w)
 if(e.hit>.095){R(-11,-60,22,3,white);R(-1,-69,3,22,gold)}
}
function bird(x,y,side,n){
 at(x,y,0,()=>{
   c.scale(-side,1)
   const f=Math.floor(t*12+n)%2
   oval(0,0,12,7,'#8983a4',ink,2)
   R(-16,-3,9,5,ink);R(5,-9,9,10,'#302244');R(6,-8,7,7,'#518686')
   R(10,-7,3,3,gold);R(14,-4,5,3,'#ff9944')
   c.scale(1,f?1:-1)
   path('M4 0 L-8 -14 L-16 -16 L-10 -5 L-13 -6 L-6 2Z','#baaacb',ink,2)
   R(-9,-7,3,6,'#5e4d72')
 })
}
function bossFloor(){
 const b=boss,q=b?.cast
 if(!q||!active(b))return
 const age=t-q.due
 if(b.i===1&&age<0){
   at(q.ox,q.oy,q.a,()=>{
     let length=dist(b,q)
     R(0,-29,length,58,'#cb133b55')
     for(let y of [-29,26])R(0,y,length,3,gold)
     for(let x=28;x<length-15;x+=36)streak([x,-10,x+12,0,x,10],4,white)
   })
 }
 if(b.i===3){
   if(age<0)for(let s of [-1,1])at(q.x,q.y+s*24,0,()=>{
     c.scale(-s,1);R(-205,-20,410,40,'#d7133955')
     for(let j=-180;j<=180;j+=45)streak([j,-8,j+10,0,j,8],4,gold)
   })
   return
 }
 if(b.i===2&&age>-.4){
   let cracks=[]
   for(let j=-14;j<=14;j++){
     let d=j*11,z=8*sin(j*9)
     cracks.push(q.x-sin(q.a)*d+cos(q.a)*z,q.y+cos(q.a)*d+sin(q.a)*z)
   }
   streak(cracks,9,ink);streak(cracks,3,'#ff8124')
 }
 for(let m of q.marks){
   if(!m.fired){if(t>=m.due-1.12)warning(m);continue}
   if(b.i===0&&t<m.due+3.4){
     c.save();c.globalAlpha=Math.min(.83,(m.due+3.4-t)*3)
     dot(m.x,m.y,52,'#74341b');dot(m.x,m.y,49,'#dc7717')
     for(let j=0;j<20;j++){
       let a=j*2.4,r=j%3?46:23
       dot(m.x+r*cos(a),m.y+r*sin(a),Math.round(4+sin(t*6+j)*2),j%3?'#fff5b4':gold)
     }
     c.restore()
   }
 }
}
function bossFront(){
 const b=boss,q=b?.cast
 if(!q||!active(b))return
 const age=t-q.due
 if(b.i===3&&age>=0)flock(q,bird)
 for(let m of q.marks){
   let u=t-m.due
   if(b.i===0&&u>-.4&&u<0){
     let v=1+u/.4
     for(let j=0;j<6;j++){
       let k=Math.max(0,v-j*.04)
       dot(b.x+(m.x-b.x)*k,b.y+(m.y-b.y)*k-144*k*(1-k),6-j,j===0?white:gold)
     }
   }
   if(b.i===1&&u>=0&&u<.55){
     for(let j=0;j<15;j++){
       let a=j*2.4,v=u/.55,d=v*(35+j*2)
       dot(m.x+d*cos(a),m.y+d*sin(a)-160*v*(1-v),4,j%3?gold:'#f76514')
     }
   }
   if(b.i===2&&u>-.42&&u<0){
     at(m.x,m.y+420*u,u*2,()=>{
       R(-20,-17,40,34,ink);R(-17,-14,34,28,'#99818a');R(-17,-14,34,7,'#ffdbc4')
       for(let j=-12;j<16;j+=8)R(j,j%5,4,5,'#56405b')
     })
   }
   if(b.i===4&&u>-.85&&u<.22){
     let x=m.x,y=m.y-42+Math.min(0,u)*28
     tear(x-23,y,46,22,'#cd143c',white);type('99+',x,y+16,15,white)
   }
 }
}
