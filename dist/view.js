const sheets={},slot=160
let ready=false,attackAt=-10,attackDir=1,hurtAt=-10,ultAt=-10,shake=0,stop=0,slow=0,stains=[],objects=[],finishAt=0,winning=false,sceneBase=0
function sprite(key,row,col,x,y,size,flip=false,byHeight=false){
 let [w,h]=sizes[key][row][col],k=size/(byHeight?h:154)
 c.save();c.translate(Math.round(x),Math.round(y));if(flip)c.scale(-1,1)
 c.drawImage(sheets[key],col*slot+Math.round((160-w)/2),row*slot+158-h,w,h,-Math.round(w*k/2),-Math.round(h*k),Math.round(w*k),Math.round(h*k));c.restore()
}
function item(n,x,y,size,flip=false){let ix=[8,9,10,11,,,,12,13,14,15,3,4][n]
 if(ix!==undefined)sprite('punk',ix>>2,ix%4,x,y,size,flip)
 else sprite('props',n>>2,n%4,x,y,size,flip)}
function shadow(x,y,w){oval(x+3,y,w,Math.max(2,w*.16),'#241730aa',null);oval(x,y,w*.66,w*.09,'#20163199',null)}
function mob(j,x,y,h,flip,phase,hit=false,strike=false){
 let col=hit?4:strike?3:[0,1,0,2][Math.floor(phase*8)%4]
 shadow(x,y,h*.36)
 sprite('mon',j,col,x,y-(j===1?14+sin(phase*8)*5:0),h,flip)
}
function actor(i,x,y,h,frame,flip=false){
 let row=i%5,key=(frame>=5?'a':'h')+Math.floor(i/5)
 let k=frame===8?.35:frame===7?.72:frame===9?1.12:frame===4?.94:1
 shadow(x,y,h*.4)
 if(i===2&&frame===9){
   c.save();c.translate(x,y);let z=h*k/154;c.scale(flip?-z:z,z)
   c.drawImage(sheets.a0,655,324,100,34,-65,-154,100,34);c.drawImage(sheets.a0,655,358,130,120,-65,-120,130,120)
   at(34,-138,-.66,palm);c.restore()
 }else sprite(key,row,frame%5,x,y,h*k,flip,true)
}
function hero(p){
 let dt=t-attackAt,run=[1,1,2,2,3,3,2,2],frame=p.move?run[Math.floor(t*22)%run.length]:0
 let dir=facing,feet=p.y+32
 if(dt<.27){frame=dt<.055?5:dt<.225?4:0;dir=attackDir;if(id===2)frame=9}
 if(id===4&&p.move&&t-ultAt>.55)frame=run[Math.floor(t*22)%run.length]
 if(t-ultAt<.55){frame=id===2?9:t-ultAt<.13?5:t-ultAt<.42?9:4;dir=attackDir}
 if(id===13){
   const breath=helpers.find(s=>s.kind===13)
   if(breath)dir=cos(breath.a)<0?-1:1
 }
 if(t-hurtAt<.17)frame=6
 if(mode==='finish'||mode==='end'){let age=clock-finishAt;frame=winning?(age<.15?0:9):(age<.2?6:age<.49?7:8)}
 if(immune>0&&immune<.78&&mode==='play'&&Math.floor(t*15)%2)c.globalAlpha=.6
 let size=H<300?70:W<390?88:92
 const spin=(t-timers.twist)/.84
 if(spin>=0&&spin<1&&mode==='play'){
   gymTurn(p,feet,spin,size)
   c.globalAlpha=1
   return
 }
 actor(id,p.x,feet,size+(frame===0?Math.round(sin(t*4)*1.3):0),frame,dir<0);c.globalAlpha=1
 if(id===9&&t-ultAt<.5){let v=t-ultAt;for(let j=0;j<12;j++){let a=j*TAU/12+v;line('M'+p.x+' '+(p.y-44)+' l'+cos(a)*74+' '+sin(a)*74,'#fffaae',2)}}
 if(id===9&&frame===4)tweet(p.x+dir*26,p.y-19,dir<0?Math.PI:0)
 if(id===3&&frame===0)item(1,p.x+dir*27,p.y-4,38)
 if(id===12&&frame===0)item(2,p.x+dir*19,p.y+5,23)
 if(id===6&&dt<.18){c.save();c.translate(p.x,p.y);c.scale(dir,1);line('M-34 -39 Q93 -62 79 15 Q54 55 -20 32','#38e6ff99',10);line('M-34 -39 Q93 -62 79 15 Q54 55 -20 32',white,3);c.restore()}
}
function background(menuMode=false){
 let sky=sheets.perm,ww=sky.width,hh=sky.height,ratio=ww/hh
 // Clear even during camera impulses. The shore and ground share a single snapped seam.
 c.clearRect(0,0,W,H)
 const scale=menuMode?1:worldScale
 // One world-space panorama from the clouds all the way down to the paving.
 const width=menuMode?Math.max(W,Math.round(Math.min(sceneBase*1.02,W*1.14)/.5625)):Math.round(1400*scale)
 const height=menuMode?Math.round(Math.min(sceneBase*1.02,W*1.14)/.5625):width
 const left=menuMode?Math.round((W-width)/2):Math.round((-70-camX)*scale)
 const base=menuMode?0:Math.round((155-camY)*scale)-Math.round(height*.259)
 c.drawImage(sky,left,base,width,height)
 let water=base+height*.141
 if(water>-3){
 for(let j=0;j<58;j++){let x=(j*31.477%1)*.52+.19,v=Math.sin(j*46+clock*3);if(v>.24)R(left+x*width,water+5*Math.sin(j*4),v*4,1,'#fffada')}
 let bx=left+width*(.235+(clock*.009)%.46)
 item(4,bx,water,Math.min(width*.145,height*.124));for(let j=0;j<6;j++)R(bx-height*.062-j*3,water+j%2,3,1,'#fffbe6')
 for(let j=0;j<4;j++){let x=left+(clock*30+j*18+width*.58)%(width+120)-50;item(5+Math.floor(clock*7+j*.4)%2,x,base+height*.222+sin(j*3+clock*2)*7-j*4,13+j%3)}
 }
}
function setupObjects(){
 objects=[];stains=[];shake=stop=slow=0;attackAt=hurtAt=ultAt=-10

 // Shore, service areas and busking spots. Keep the middle lane clear.
 const spots=[
   [104,230,5],[153,250,3],[365,204,2],[839,245,1],[891,219,0],[1145,262,4],
   [241,381,4],[457,463,1],[503,480,3],[1023,367,5],[1164,451,2],
   [93,565,0],[148,584,4],[751,545,2],[932,654,3],[1171,705,1],
   [350,696,5],[393,712,0],[231,857,2],[609,816,4],[810,910,5],[1073,866,0],[1121,881,3]
 ]
 objects=spots.map(([x,y,kind],i)=>({x,y,kind,variant:(i+Math.floor(x/100))%3}))

}
function breakable(b){
 for(let o of objects)if(!o.broken&&dist(b,o)<21){o.broken=true;burst(o,10,['#de763a','#aa8196','#68c5af','#ffb443','#8e6e8d','#46a59e'][o.kind]);loot.push({x:o.x,y:o.y,v:rnd()<.22?-1:2});beep(170)}
}
function mark(e,kind){
 stains.push({x:e.x,y:e.y+20,kind,seed:rnd()*300})
 if(stains.length>100)stains.shift()
}
function floor(){
 // Visible border around the walkable area, including at the widest aspect ratios.
 for(let [x,y,w,h] of [[0,155,33,845],[1227,155,33,845],[33,978,1194,22]]){
   R(x,y,w,h,'#33213b99')
   const horizontal=w>h
   for(let d=0;d<(horizontal?w:h)-12;d+=24){
     let u=horizontal?x+d:x+(x?2:w-9),v=horizontal?y+2:y+d
     R(u,v,horizontal?19:7,horizontal?7:19,'#43283e')
     R(u+1,v+1,horizontal?17:5,horizontal?5:17,'#e5a56b')
   }
 }

 for(let m of stains){let {x,y,seed}=m;if(m.kind===1){at(x,y,1.35,()=>item(0,0,6,12));continue}
 for(let i=0;i<16;i++){let a=seed+i*3.5;oval(x+cos(a)*i*1.6,y+sin(a)*i*.67,Math.max(.7,7-i*.56),Math.max(.5,3-i*.24),i%3?'#ac0928ca':'#731028cc',null)}}

}
function spark(e,d){
 fx.push({x:e.x,y:e.y,life:.46,value:Math.round(d)})
 if(d>45||e.big)shake=Math.max(3,shake)
 if(d>75&&stop<=0)stop=.03
 if(e.hp<=0){mark(e,0);if(e.big){slow=.48;shake=7}
 for(let i=0;i<3;i++)fx.push({x:e.x,y:e.y,vx:(rnd()-.5)*140,vy:-rnd()*124,life:.54,chunk:e.i,j:i})}
}
function flashHit(f){
 let a=.46-f.life
 if(a<.14){at(f.x,f.y,a*2,()=>{
 for(let z=0;z<3;z++){c.beginPath();for(let i=0;i<24;i++){let r=(i%2?8:18+(i*71)%19)*(1-z*.23)*(1-a*4);c.lineTo(cos(i*TAU/24)*r,sin(i*TAU/24)*r)}c.fillStyle=['#ff4718',gold,white][z];c.fill()}})}
 c.save();c.globalAlpha=Math.min(1,f.life*6);type(f.value,f.x+6,f.y-26-a*55,15,gold);c.restore()
}
function type(msg,x,y,n,f=white,align='center'){
 c.font='1000 '+n+'px Arial';c.textAlign=align;c.lineJoin='round';c.lineWidth=Math.max(2,n*.23);c.strokeStyle='#19112a';c.strokeText(msg,Math.round(x),Math.round(y));c.fillStyle=f;c.fillText(msg,Math.round(x),Math.round(y))
}
function crystal(l){
 let x=l.x,y=l.y+sin(t*4+l.x)*2
 if(l.v<0){shadow(x,l.y+10,10);effect(4,x,y,31);return}
 printSprite(2,x,y,l.v>=18?34:l.v>1?24:19,.16*sin(t*4+x))
}
function hud(p){
 let narrow=W<450,k=narrow?.74:1
 c.save();c.scale(k,k);tear(6,6,168,45,ink,'#ffe7ba');R(8,8,40,40,'#ff5532');put(portraits[id],28,28,.69)
 type(roster[id][0].toUpperCase(),54,20,14,white,'left')
 R(50,24,121,13,ink);R(51,25,119,11,gold);R(53,26,115,9,'#432238')
 let hp=115*clip(p.hp/p.max,0,1);R(53,26,hp,9,'#db1e32');R(53,27,hp,2,'#ffb378')
 for(let j=1;j<10;j++)R(53+j*11.5,26,1,9,ink)
 type('УР. '+lvl,54,49,11,white,'left');R(93,40,77,8,ink);R(94,41,75*Math.min(xp/need,1),6,'#dbff29')
 if(perks.guard){
   let wait=Math.max(0,(timers.guard||0)-t)
   R(5,53,45,6,ink);R(6,54,43*(1-wait/12),4,wait?'#398fba':mint)
   R(6,54,43*(1-wait/12),1,white)
 }
 c.restore();let tx=narrow?W*.6:W/2
 tear(tx-28,7,56,23,ink,'#ffe7ba');type(time(),tx,24,15)
 let sx=narrow?W-16:W-135/S-12;let sy=narrow?50:24
 tear(sx-26-8*String(score).length,sy-16,30+8*String(score).length,20,ink,'#ffe7ba');type(score,sx,sy,14,white,'right')
 c.save();c.font='bold 14px Arial';const skullX=sx-c.measureText(String(score)).width-19;c.restore()
 R(skullX,sy-13,15,12,ink);R(skullX+3,sy-2,9,4,ink)
 R(skullX+2,sy-11,11,8,white);R(skullX+4,sy-4,7,4,white)
 R(skullX+3,sy-8,3,3,ink);R(skullX+9,sy-8,3,3,ink);R(skullX+7,sy-5,1,2,ink)
 R(skullX+6,sy-1,1,2,ink);R(skullX+8,sy-1,1,2,ink)
 if(boss){
   const y=narrow?70:54
   R(W/2-76,y,152,6,ink);type(bossNames[boss.i],W/2,y-4,10)
   R(W/2-74,y+1,148*boss.hp/boss.max,4,red)
   if(boss.cast?.due>t||inBeer())type(inBeer()?'Скользко!':bossCues[boss.i],W/2,y+18,11,gold)
 }
}

// The crest reaches the hit radius, then breaks into receding arcs and fragments.
function shockwave(f){
 const age=clip(1-f.life/f.duration,0,1),style=f.style||'burst'
 const reach=1-(1-Math.min(1,age*(f.soundWave?1:1.55)))**3
 const r=f.soundWave?f.ring*(7+67*reach)/74:f.ring*reach
 const waveform=f.soundWave&&style!=='carousel'&&style!=='flash'
 if(waveform)soundArt(f)
 const count=f.ring>160?24:f.ring>75?12:7,step=TAU/count
 at(f.x,f.y,(style==='slash'?-2.4:style==='carousel'?2.1:.45)*age,()=>{
   c.globalAlpha=Math.min(1,(1-age)*3)
   for(let j=0;j<count;j++){
     let a=j*step,x=cos(a),y=sin(a)
     if(!waveform){
       let z=[]
       for(let i=0;i<8;i++){
         let u=a+step*i*.14
         let d=r+(style==='slash'?((j%4)*8+i-18)*(1-age):style==='bulbs'?sin(i*.45)*5:(i===2?10:-3)*(1-age))
         z.push(Math.round(d*cos(u)),Math.round(d*sin(u)))
       }
       let color=style==='carousel'?[mint,gold,pink][j%3]:style==='flash'?white:style==='guard'?gold:style==='ice'?'#38baff':style==='bulbs'?'#71405a':style==='slash'?(j%4<2?mint:pink):f.f
       streak(z,style==='slash'?10:7,ink);streak(z,4,color)
       if(style!=='bulbs')streak(z.slice(2,10),2,white)
     }
     if(age<.1||j%2&&(waveform||style==='flash'))continue
     const d=r+(style==='slash'?9:0)
     at(x*d,y*d,a,()=>{
       const s=Math.min(1,r/42)
       c.scale(s,s)
       switch(style){
         case 'bulbs':
           c.rotate(-a-.45*age)
           R(-4,-6,8,7,ink);R(-3,-5,6,2,white)
           dot(0,5,7,ink);dot(0,5,5,[pink,gold,mint][(j+Math.floor(age*6))%3]);R(-3,2,3,3,white)
           break
         case 'slash':
           if(j%4===0)path('M-16 -7 L12 0 -12 7 -3 0Z',white,ink,2)
           else R(4,3,3,7,pink)
           break
         case 'ice':
           path('M-7 -6 L17 -3 8 1 11 6 -8 4Z','#47bfff',ink,2)
           path('M-5 -3 L14 -3 -1 1Z',white,null);R(19,-4,4,4,mint)
           break
         case 'bite':
           path('M-4 -9 Q20 -7 20 2 Q12 -2 -5 7Z','#fff2ad',ink,2)
           R(5,-5,6,2,white);R(-6,-8,4,15,red)
           break
         case 'guard':
           R(-5,-9,11,18,ink);R(-3,-6,7,13,gold);R(-3,-2,7,4,ink)
           path('M3 -6 L21 1 3 6Z','#acc1da',ink,2);R(6,-2,7,2,white)
           break
         case 'flash':
           path('M-8 -3 L2 -4 5 -17 8 -4 20 0 7 3 5 15 1 3Z',white,ink,2)
           break
         case 'carousel':
           path('M-10 -9 L0 -3 10 -9 0 14Z',j%2?mint:gold,ink,2)
           break
         case 'music':
           c.rotate(-a-.45*age);R(0,-11,4,16,ink);R(0,-11,10,5,white);dot(-2,5,6,ink);dot(-2,5,4,pink)
           break
         case 'super':
           if(j%3===0){c.rotate(-a-.45*age);riot(13,-6,0,38);break}
         default:
           path('M1 -4 L13 -6 10 -1 24 -3 6 6 9 1 0 4Z',j%2?white:gold,ink,2)
       }
     })
   }
 })
}
// Fixed 80 px transparent cells. The fourth row is equipment.
function riot(i,x,y,w,h=w){
 c.drawImage(sheets.riot,80*(i%4),80*(i>>2),80,80,Math.round(x-w/2),Math.round(y-h/2),Math.round(w),Math.round(h))
}
function orbiters(p){
 for(let j=0;j<orb;j++){
   const a=t*3+TAU*j/orb
   at(p.x+47*cos(a),p.y+47*sin(a),a+Math.PI/2,()=>riot(13,-6,0,42))
 }
}
// Broken ink strokes, with separate dark keyline and white-hot centre.
function streak(points,width,color){
 c.strokeStyle=color;c.lineWidth=width;c.lineJoin='bevel'
 c.beginPath()
 for(let i=0;i<points.length;i+=2)c.lineTo(points[i],points[i+1])
 c.stroke()
}
function perkEffect(f){
 const dx=f.tx-f.x,dy=f.ty-f.y,len=Math.hypot(dx,dy),n=Math.max(4,Math.ceil(len/11))
 const phase=Math.floor(t*24)+f.tx,ice='#33eaff'
 at(f.x,f.y,Math.atan2(dy,dx),()=>{
   c.globalAlpha=Math.min(1,f.life*10)
   const z=[0,0]
   for(let j=1;j<=n;j++){
     let x=len*j/n,y=j===n?0:(j%2?1:-1)*(2+3*sin(phase+j*7.7)+2)
     z.push(x,y)
     if(j%3===1&&j<n){
       const s=y>0?1:-1,twig=[x,y,x-5,y+s*8,x+2,y+s*7,x-3,y+s*17]
       streak(twig,3,'#3340ab');streak(twig,1.8,ice)
     }
   }
   streak(z,7,'#242462');streak(z,5,ice);streak(z,2.4,white)
   for(let i=0;i<7;i++){
     let a=TAU*i/7+phase,r=12+5*sin(phase+i*3)
     streak([len,0,len+r*cos(a),r*sin(a)],3,ice)
     streak([len,0,len+r*.76*cos(a),r*.76*sin(a)],1.8,white)
   }
 })
}
// Hand drawn along the local +X axis, wrist at the origin.
function palm(){
 path('M-3 -5 L6 -6 L12 -10 L15 -9 L12 -5 L26 -5 L29 -3 L29 1 L26 4 L12 6 L-3 5Z','#dc764c',ink,2)
 path('M-2 -4 L7 -5 L13 -9 L10 -4 L26 -4 L28 -2 L27 1 L12 3 L4 1 L-2 2Z','#ffc489',null)
 R(12,-4,14,2,'#ffe9b6');R(15,-1,13,1,'#c06243');R(16,2,10,1,'#a74b37')
 R(-4,-6,5,12,ink);R(-3,-5,2,9,'#69547a')
}
// Small native-resolution icons shared by the HUD and the arena.
const specialArt={}
function badge(key,x,y,size,rotation=0){
 if(!specialArt[key])specialArt[key]=art(48,48,()=>{
   c.translate(24,24)
   if(key==='pretzel'){
     let knot='M-14 11 C-5 5 5 -17 14 -11 C25 -5 16 15 0 15 C-16 15 -25 -5 -14 -11 C-5 -17 5 5 14 11'
     function bake(d){
       line(d,'#371629',10);line(d,'#9b3d17',7);line(d,'#e9811a',5)
       c.save();c.translate(-1,-1);line(d,'#ffcc55',2);c.restore()
     }
     bake(knot);bake('M-6 3 Q0 -5 5 -10')
     for(let [i,j] of [[-17,-6],[-10,-10],[0,-4],[12,-12],[17,0],[-13,8],[6,14],[-4,13]])R(i,j,2,2,white)
   }else if(key==='grade'){
     let d='M-12 -9 C-8 -25 17 -24 11 -10 C8 -2 -12 6 -14 15 C-7 6 8 20 17 10 M-12 21 L15 17'
     line(d,white,8);line(d,'#bc0032',5);line(d,'#ff1836',3)
   }else if(key==='book'){
     R(-18,-20,35,42,ink);R(-15,-17,30,36,'#173677');R(-12,13,27,5,white)
     R(-12,15,27,1,'#bd8866');R(-12,-17,27,29,'#248db1');R(-10,-16,24,2,mint)
     R(-9,-12,21,10,'#ffe9ac');R(-6,-9,15,2,ink);R(-6,-6,9,1,ink)
     R(-3,2,9,2,white);R(0,-1,3,9,white);R(7,15,4,8,red)
   }else if(key==='stones'){
     path('M-21 -10 Q-14 -23 -6 -20 Q-2 -17 4 -20 Q12 -24 22 -12 Q17 1 4 5 Q-17 8 -21 -10Z','#ed1226','#190d20',3)
     path('M-19 -9 Q-2 -15 19 -11 Q5 8 -19 -9Z','#170d18',null)
     path('M-14 -10 Q0 -14 15 -11 L10 -6 Q-2 -4 -12 -7Z',white,null)
     path('M-7 -4 Q2 -7 12 -4 C10 6 10 20 0 22 C-12 24 -19 17 -12 8 Q-6 2 -7 -4Z','#f81729','#1d0b1c',3)
     path('M2 -4 Q2 5 -5 12 Q0 5 0 -4Z','#840e1f',null)
     line('M-9 12 Q-12 16 -7 17 M-14 -15 L-9 -17 M8 -17 L13 -15',white,2)
   }else if(key==='symbol'){
     for(let i=0;i<4;i++){R(-3,-19,6,22,white);R(-3,-19,22,6,white);c.rotate(TAU/4)}
     for(let i=0;i<4;i++){R(-2,-18,4,20,'#170d24');R(-2,-18,20,4,'#170d24');c.rotate(TAU/4)}
   }else if(key==='gas'){
     for(let [x,y,r] of [[-10,6,10],[6,7,12],[-4,-3,11],[9,-14,6],[-9,-17,4]]){
       dot(x,y,r,ink);dot(x,y,r-2,'#44b230');R(x-r/2,y-r/2,r/2,2,'#ceff63')
     }
   }
 })
 at(x,y,rotation,()=>put(specialArt[key],0,0,size/48))
}
function transformed(e){
 let left=e.until-t,k=e.big?1.55:1
 shadow(e.x,e.y+19,19*k)
 badge(e.form,e.x,e.y-6+sin(t*5+e.x)*3,54*k*Math.min(1,left*5),sin(t*4+e.y)*.13)
 type(Math.max(1,Math.ceil(left)),e.x,e.y-32*k,12,white)
}
function drawSpecial(){
 for(let h of homing){
   at(h.x,h.y,h.a,()=>{
     if(cos(h.a)<0)c.scale(1,-1)
     path('M-50 -9 L0 -5 L0 5 L-50 10Z',skin,ink,3)
     R(-48,3,43,3,'#c45b42');R(-48,-7,34,2,white);R(-52,-10,11,21,'#53416a')
     palm()
   })
 }
 for(let s of helpers){
   let u=t-s.start
   if(s.kind===7)continue
   if(s.kind===8){
     for(let j=1;j<=6;j++)R(s.x-cos(s.a)*j*7,s.y-sin(s.a)*j*7,8-j,8-j,j%2?white:red)
     badge('stones',s.x,s.y,74+sin(12*u)*4,sin(u*6)*.32)
   }else{
     poison(s,u)
   }
 }
}
function effect(n,x,y,size,angle=0){
 if(n===4||n===8)return punkIcon(n===4?10:15,x,y,size,angle)
 if(n===0||n===1||n===5)return printSprite(n===5?2:n,x,y,size,angle)
 const sx=n%4*96,sy=Math.floor(n/4)*96
 if(!angle)c.drawImage(sheets.effects,sx,sy,96,96,Math.round(x-size/2),Math.round(y-size/2),size,size)
 else at(x,y,angle,()=>c.drawImage(sheets.effects,sx,sy,96,96,-size/2,-size/2,size,size))
}
function guardArt(p){
 const y=p.y+1+Math.round(2*sin(t*6))
 at(p.x+facing*24,y,.06*facing*sin(t*6),()=>{
   c.scale(facing,1);riot(12,0,0,57)
   if(t%1.6<.19){R(8,-21,9,2,white);R(12,-24,2,9,white)}
 })
}
function guardBreak(f){
 const v=1-f.life/.38
 c.save();c.globalAlpha=1-v*v
 for(let j=0;j<9;j++){
   const a=j*TAU/9,r=18+v*(36+11*(j%3))
   at(f.x+cos(a)*r,f.y+sin(a)*r+v*v*23,a+v*(j%2?3:-3),()=>{
     c.drawImage(sheets.riot,12+(j%3)*16,252+Math.floor(j/3)*19,16,19,-7,-8,14,16)
     R(7,-1,8,2,gold)
   })
 }
 c.restore()
}
function mineArt(m){
 const k=clip((8-m.life)/.22,0,1),y=m.y-10-14*sin(k*Math.PI)
 shadow(m.x,m.y+6,18)
 riot(14,m.x,y,49)
 if(!m.armed||sin(t*(m.life<1?32:12))<0){
   R(m.x-4,y-6,8,7,'#70102c');R(m.x-3,y-5,4,2,red)
 }else{
   R(m.x-9,y-4,18,2,'#ffb246');R(m.x-1,y-12,2,13,'#ffb246');R(m.x-2,y-6,4,4,white)
 }
}
function freezeArt(e){
 const left=e.frozen-t,v=Math.min(1,left*6)
 c.save();c.globalAlpha=.95*v
 riot(left<.23?11:15,e.x,e.y+24-18*v,58,47*v)
 for(let i=0;i<3;i++){
   let x=e.x+Math.round(20*sin(8+i*26)),y=e.y+12-(t*32+i*13)%36
   R(x,y,3,3,'#57dfff');R(x,y,2,2,white)
 }
 c.restore()
}
function punkIcon(i,x,y,size,rot=0){printSprite(i,x,y,size,rot,'perksArt')}
function printSprite(i,x,y,size,rot=0,sheet='punk'){
 const row=i>>2,col=i%4,h=sizes[sheet][row][col][1]*size/154
 if(rot)at(x,y,rot,()=>sprite(sheet,row,col,0,h/2,size))
 else sprite(sheet,row,col,x,y+h/2,size)
}
function tear(x,y,w,h,fill,border){
 c.save();c.translate(Math.round(x),Math.round(y))
 c.beginPath();c.moveTo(0,1)
 for(let j=3;j<w-3;j+=4)c.lineTo(j,((j*37)%11)*.19-1)
 c.lineTo(w,0);c.lineTo(w-2,h*.33);c.lineTo(w+1,h*.45);c.lineTo(w-1,h*.71);c.lineTo(w,h)
 for(let j=2;j<w-3;j+=4)c.lineTo(w-j,h-((j*27)%13)*.18+1)
 c.lineTo(0,h);c.lineTo(1,h*.6);c.lineTo(-2,h*.47);c.lineTo(1,h*.27);c.closePath()
 c.strokeStyle=border;c.lineWidth=3;c.stroke();c.fillStyle=fill;c.fill();c.restore()
}

// Draw each unit at its contact point on the pavement, including scenery.
function stage(p,inView){
 const queue=[]
 const push=(y,paint)=>queue.push({y,paint})
 for(const o of objects)if(!o.broken&&inView(o))push(o.y+20,()=>{
   oval(o.x+6,o.y+19,22,6,'#25163770',null)
   shadow(o.x,o.y+20,17)
   streetProp(o.x,o.y+20,o.kind,o.variant)
 })
 for(const e of enemies)if(inView(e))push(e.y+(e.big?47:25),()=>creature(e,p))
 if(id===4)push(pet.y+29,()=>{
   let step=dist(pet,p)<10?0:[1,2,3,4][Math.floor(t*10)%4]
   shadow(pet.x,pet.y+29,17);sprite(mode==='finish'?'a2':'h2',4,mode==='finish'?(winning?4:2):step,pet.x,pet.y+29,buff>0?114:51,pet.x<p.x)
 })
 for(const s of helpers)if(s.kind===7)push(s.y+31,()=>{
   actor(13,s.x,s.y+31,79,t-s.last<.18?4:s.walk?[1,2,3,2][Math.floor(t*11)%4]:0,s.left)
   type('ЛИНАР '+Math.ceil(s.end-t),s.x,s.y-56,11,mint)
 })
 push(p.y+32,()=>{hero(p);if(perks.guard&&!(timers.guard>t))guardArt(p);orbiters(p)})
 queue.sort((a,b)=>a.y-b.y)
 for(let z of queue)z.paint()
}
// Street props. One pixel grid, light from the upper left, feet at (20,40).
const streetCache=new Map()
function streetSprite(kind,variant=0){
 const key=kind*4+variant
 if(streetCache.has(key))return streetCache.get(key)
 let img=art(40,42,()=>{
 const K='#1c1027',D='#38213b',S='#62405b',M='#9c7580',L='#e6b694',W='#ffe7ab',
 Rust='#9b3930',O='#e06530',Y='#ffac43',G='#23726b',T='#5ab78d',A='#b3e875',
 P='#ef3861',B='#356579',N='#224353',C='#76b5b4'
 const r=R
 function seg(x,y,X,Y,f,w=1){
   let n=Math.max(Math.abs(X-x),Math.abs(Y-y),1)
   for(let i=0;i<=n;i++)r(x+(X-x)*i/n,y+(Y-y)*i/n,w,w,f)
 }
 function ell(x,y,w,h,f){
   for(let j=-h;j<=h;j++){let v=Math.round(w*Math.sqrt(1-j*j/(h*h)));r(x-v,y+j,2*v+1,1,f)}
 }
 function tag(x,y,col){
   for(let [i,row] of ['....xx..','...xx...','..xx..xx','.xxxxxx.','xxxxxx..','...xx...','..xx....','.x......'].entries())
    for(let j=0;j<row.length;j++)if(row[j]==='x')r(x+j,y+i,1,1,col)
 }
 function paper(x,y,w,h,col){
   r(x,y+1,w,h,D);r(x,y,w,h-1,col);r(x+1,y+1,w-2,2,K)
   for(let i=4;i<h-2;i+=2)r(x+1,y+i,w-2-(i%3),1,S)
   r(x+w-2,y+h-3,2,2,L);r(x,y+h-2,2,1,D)
 }
 function cabinet(x,y,w,h,body,side,top){
   r(x,y+3,w,h-3,K);r(x+2,y+2,w, h-4,K);r(x+4,y,w-1,h-3,K)
   r(x+1,y+5,w-3,h-6,body);r(x+w-2,y+4,4,h-7,side)
   r(x+3,y+3,w-3,2,top);r(x+5,y+1,w-3,2,top)
   r(x+2,y+5,1,h-7,top);r(x+2,y+5,w-5,1,W)
   r(x+w-3,y+6,1,h-7,D);r(x+2,y+h-3,w-4,2,side)
 }
 function bottle(x,y,col,glint){
   r(x-2,y-9,5,10,K);r(x-1,y-13,3,5,K);r(x-1,y-8,3,8,col)
   r(x,y-12,1,5,col);r(x-1,y-7,1,5,glint);r(x-1,y-13,3,1,Y);r(x-1,y-5,3,3,L)
 }
 if(kind===0){
   // Dented drum, folded steel rims and an uneven paint stencil.
   let [lo,mid,hi]=[[Rust,O,Y],[N,B,C],[G,T,A]][variant]
   ell(20,36,13,4,K);r(7,11,27,26,K);ell(20,35,11,4,D)
   r(8,11,24,25,lo);r(10,12,17,25,mid);r(11,14,3,22,hi);r(15,15,1,21,hi)
   r(29,13,3,23,D);r(30,18,1,12,lo)
   for(let y of [10,18,30,36]){
     for(let j=-13;j<=13;j++){
       let v=y-Math.round(3*(j/13)**2)
       r(20+j,v,1,4,K);r(20+j,v+1,1,2,j<6?S:D);r(20+j,v+1,1,1,j<0?L:M)
     }
   }
   ell(20,9,13,4,K);ell(20,9,12,3,hi);ell(20,9,10,2,lo)
   ell(25,8,3,2,K);r(24,7,3,1,L);r(10,9,5,1,W)
   for(let [i,j] of [[11,16],[15,26],[28,24],[24,34],[12,33],[27,14]])r(i,j,2,1,D)
   seg(14,29,25,22,K,2);seg(15,23,24,29,K,2);tag(16,21,variant?Y:W)
   r(17,29,1,4,K);r(25,28,1,2,K)
 }else if(kind===1){
   // Backline cabinet with torn cloth, broken lead and loose jack.
   seg(21,8,27,2,K,2);seg(27,2,33,3,K,2);seg(33,3,36,12,K,2)
   cabinet(5,7,26,33,D,K,S)
   r(8,13,20,6,K);r(9,14,18,3,Rust);r(9,14,17,1,Y)
   for(let i=10;i<26;i+=4){r(i,15,2,2,K);r(i,15,1,1,W)}
   r(26,15,1,2,A);r(8,19,20,18,K)
   for(let j=0;j<8;j++)for(let i=0;i<9;i++)r(9+i*2+j%2,20+j*2,1,1,S)
   for(let [s,f] of [[8,K],[7,M],[6,D],[5,S],[4,D],[3,K],[2,O]])dot(18,28,s,f)
   r(16,26,3,1,Y);seg(11,22,14,20,L);seg(21,35,25,31,S)
   for(let i of [6,26])for(let j of [12,36]){r(i,j,3,3,S);r(i,j,2,1,L)}
   seg(32,27,35,31,K,2);seg(35,31,34,37,K,2);seg(34,37,29,40,K,2);r(27,40,4,1,Y)
   tag(27,19,variant?P:A)
 }else if(kind===2){
   // Old switch box beneath layers of gig posters.
   cabinet(8,1,21,39,variant?B:G,N,C)
   r(11,9,15,27,N);r(12,9,14,26,variant?B:G)
   for(let j=0;j<3;j++){r(13,10+2*j,11,1,K);r(14,11+2*j,10,1,C)}
   r(28,11,2,4,S);r(28,28,2,4,S);r(24,23,2,5,D)
   paper(9,18,10,14,L);paper(17,15,8,12,variant===2?Y:P)
   seg(11,25,21,22,K,3);tag(12,20,W)
   r(19,31,6,3,N);r(20,31,3,1,Y);r(24,31,1,2,Y)
   for(let [x,y] of [[9,34],[18,33],[21,7],[28,17],[12,35]]){r(x,y,2,2,Rust);r(x,y+1,1,3,O)}
   bottle(31,39,G,T)
 }else if(kind===3){
   // Milk crate of mismatched empties.
   cabinet(3,19,31,21,Rust,D,O);r(6,21,27,6,K)
   for(let i=0;i<5;i++)bottle(9+5*i,23+(i*3+variant)%6,i%2?Rust:G,i%2?Y:T)
   for(let i=0;i<4;i++)bottle(11+i*5,30+(i+variant)%3,i%2?G:Rust,i%2?A:O)
   r(4,26,28,12,Rust);r(4,26,28,2,O);r(5,26,14,1,Y)
   for(let i=6;i<31;i+=5){r(i,29,3,7,D);r(i,30,2,4,K);r(i-1,29,1,8,O)}
   r(4,36,28,1,O);r(15,28,7,3,K);r(15,31,7,1,Y)
   seg(33,26,36,23,O);seg(33,36,36,33,Rust)
 }else if(kind===4){
   // Worn tyres, a snapped skateboard and a strip of caution tape.
   for(let [x,y] of [[18,32],[21,24],[18,16]]){
     ell(x,y+3,14,5,K);r(x-14,y,29,4,K)
     for(let j=-12;j<=12;j+=4)seg(x+j,y+1,x+j+2,y+5,j<4?S:D,2)
     ell(x,y,14,5,K);ell(x,y,13,4,S);ell(x,y+1,12,3,D)
     ell(x,y,8,3,K);seg(x-11,y-2,x-6,y-3,M);r(x+6,y+3,4,1,S)
   }
   seg(10,34,26,6,K,5);seg(11,34,27,6,variant?Y:T,3)
   seg(12,32,25,9,D,2);seg(27,5,30,3,K,3);seg(28,5,30,4,L)
   for(let [x,y] of [[11,31],[24,10]]){seg(x-1,y,x+5,y+3,M,2);for(let n of [-1,5]){dot(x+n,y+(n===5?3:0),2,K);r(x+n-1,y+(n===5?2:-1),2,2,O)}}
   tag(15,17,variant?P:W)
 }else{
   // Welded bin on wheels, bag and a crooked lid.
   for(let i of [10,29]){dot(i,37,3,K);r(i-1,36,2,2,M)}
   cabinet(4,13,29,23,G,N,T);r(7,15,25,6,K)
   for(let [x,y] of [[14,14],[22,13],[27,17]]){
     ell(x,y,7,6,K);ell(x-1,y-1,5,4,D);r(x-3,y-4,3,1,M);seg(x-4,y-2,x-2,y,S)
   }
   seg(19,9,17,5,K,3);seg(19,9,23,6,K,2)
   seg(3,12,34,2,K,4);seg(4,12,33,3,G,2);seg(4,12,33,3,T)
   r(4,19,30,3,K);r(5,19,27,1,C);r(7,22,22,1,N)
   for(let i of [8,12,25,29]){r(i,24,2,9,N);r(i,24,1,7,T)}
   paper(12,22,9,12,variant?W:Y);tag(17,24,P)
   seg(26,19,32,22,L,2);seg(32,22,33,26,L,2)
 }
 })
 streetCache.set(key,img)
 return img
}
function streetProp(x,y,kind,variant){
 const img=streetSprite(kind,variant)
 c.drawImage(img,Math.round(x)-24,Math.round(y)-49,48,50)
}
function barrel(x,y){streetProp(x,y,0,0)}
function creature(e,p){
 if(e.form)return transformed(e)
 if(e.hunter){
   at(e.x,e.y+22,angle(e,p),()=>{
     for(let q of [-19,-10]){
       let d='M'+q+' -7 l7 7 -7 7'
       line(d,ink,7);line(d,'#ff5538',3)
     }
   })
 }
 let k=e.skin??e.i,phase=t+e.x*.002,x=e.x,y=e.y+(e.big?47:25),flip=e.big&&e.i===4?false:e.faceLeft??(x>p.x)
 let col=e.hit>0?4:dist(e,p)<45?3:[0,1,0,2][Math.floor(phase*8)%4]
 if(k<4&&!e.big)mob(k,x,y,[63,60,90,68][k],flip,phase,e.hit>0,dist(e,p)<45)
 else{
   let size=e.big?[122,145,131,140,159][e.i]:[69,65,58,66,79,73,71,77,76,80][k-4]
   shadow(x,y,size*.33)
   c.save();c.translate(x,y);c.scale(flip?-1:1,1)
   let bob=Math.round(sin(phase*8)*3)
   if(e.big)bossLook(e)
   else if(k<9)sprite('mutants',k-4,col,0,k===7?-13+bob:0,size)
   else if(k===9){ // walking bin
     sprite('mutants',2,col,0,0,50);item(7,0,-12+bob,55);beastEye(6,-44+bob,9)
   }else if(k===10){ // flying sound system
     sprite('mon',1,col,0,-11+bob,76);punkIcon(5,-3,-35+bob,45);beastEye(-4,-36+bob,7)
   }else if(k===11){ // rolling skull
     printSprite(0,0,-28,59,phase*5);punkIcon(4,0,-35+bob,51,.1*bob)
     if(col===3)burstTeeth(26,-25)
   }else if(k===12){ // flesh balloon
     line('M0 -10 Q-20 -19 0 -35',ink,2);printSprite(9,0,-51+bob,56)
     beastEye(2,-56+bob,11);burstTeeth(0,-43+bob)
   }else{
     sprite('mutants',4,col,0,0,56);sprite('mon',3,col,-9,-26+bob,51)
   }
   c.restore()
 }
 if(e.frozen>t)freezeArt(e)
}
function beastEye(x,y,r){
 dot(x,y,r+2,ink);dot(x,y,r,'#ffed93');dot(x+2,y,Math.ceil(r*.68),red);dot(x+3,y,Math.ceil(r*.4),ink);R(x+1,y-3,3,3,white)
}
function burstTeeth(x,y){
 R(x-13,y-3,26,10,ink)
 for(let j=-10;j<=10;j+=5){R(x+j,y-2,3,4,white);R(x+j+2,y+4,3,2,white)}
}
function fireArt(h){
 const n=Math.floor(t*10+h.x*.17+h.y*.09)%4
 c.save();c.globalAlpha=clip((h.until-t)*4,0,1)
 // Keep the burning footprint fixed while the flame lifts.
 const w=h.r*[2.27,2.1,1.94,2.15][n]
 riot(n,h.x,h.y-h.r*.49,w,1.87*h.r)
 for(let i=0;i<6;i++){
   let u=(t*1.6+i*.37+h.x)%1
   R(h.x+h.r*(.75*sin(i*7)+u*.28),h.y-h.r*(.15+u*1.36),2,3,i%2?gold:red)
 }
 c.restore()
}
const pulseCels=[]
function soundCel(n,magenta){
 let key=n+(magenta?16:0)
 return pulseCels[key]??=art(184,184,()=>{
   let v=n/16,r=7+67*(1-(1-v)**3)
   c.translate(92,92)
   for(let j=0;j<12;j++){
     if(v>.72&&j%3===0)continue
     const a=j*TAU/12,front=[],back=[]
     for(let i=0;i<=12;i++){
       let b=a+TAU*(i/12*.97)/12
       const spike=i===4||i===9?10+6*sin(27*j+i+n*1.4):i%2?2:-2
       let d=r+spike*Math.min(1,r/32)*(1-.45*v)
       front.push(Math.round(d*cos(b)),Math.round(d*sin(b)))
       back.push(Math.round((d-5)*cos(b+.024)),Math.round((d-5)*sin(b+.024)))
     }
     streak(back,4,ink);streak(front,4,ink)
     streak(back,2,magenta?'#27ffdc':'#ff1872')
     streak(front,2,magenta?'#ff1872':'#12efd9')
     streak(front.slice(6,12),1.2,white)
     if(j%2===0){
       let x=cos(a),y=sin(a)
       streak([x*r,y*r,x*(r+8)-y*3,y*(r+8)+x*3,x*(r+7)+y,y*(r+7)-x,x*(r+16),y*(r+16)],2,white)
     }
   }
 })
}
function soundArt(f){
 let v=clip(1-f.life/f.duration,0,.999)
 c.save();c.globalAlpha=Math.min(1,(1-v)*4)
 put(soundCel(Math.floor(v*16),f.f===pink),f.x,f.y,f.ring/74)
 c.restore()
}
function poison(s,u){
 const phase=Math.floor(u*10)
 const lift=H<300?23:35
 at(player.x+(cos(s.a)<0?-13:13),player.y-lift,s.a,()=>{
   for(let j=0;j<10;j++){
     const v=(j/10+u*1.22)%1,x=v*(184+sin(s.a)*lift),y=v*17*sin(j*9+u*6)+cos(s.a)*lift*v
     c.globalAlpha=Math.min(.94,2*(1-v))
     riot(8,x,y,22+v*87)
   }
   for(let i=-1;i<=1;i++){
     let x=158+sin(s.a)*lift+10*sin(phase*.56+i),y=i*48+cos(s.a)*lift+6*sin(phase*.61+i)
     at(x,y,-s.a,()=>{c.globalAlpha=.72;riot(8+(Math.floor(phase/2)+i+1)%3,0,0,i===0?122:97)})
   }
 })
}
function flag(x,y){
 at(x,y,-.15,()=>{
   R(-15,-15,3,34,ink);R(-14,-14,1,31,white)
   for(let i=0;i<30;i++){
     let z=Math.round(sin(clock*16-i*.22)*2)
     R(i-12,z-14,1,22,ink);R(i-12,z-12,1,18,i<20?'#f8222d':'#cc1122')
   }
   let z=Math.round(sin(clock*16-1)*2)
   path('M-7 -12 L-6 -9 -3 -9 -5 -7 -4 -4 -7 -6 -10 -4 -9 -7 -11 -9 -8 -9Z',gold,null)
   for(let [a,b] of [[-1,-11],[2,-8],[2,-5],[-1,-2]])R(a,b+z,2,2,gold)
 })
}
function tweet(x,y,a){
 at(x,y,0,()=>{
   if(cos(a)<0)c.scale(-1,1)
   path('M-14 -9 Q-8 -3 0 -3 C-2 -10 6 -14 10 -10 L15 -12 L12 -8 L16 -9 L12 -5 Q10 15 -14 10 L-6 7 L-11 3 L-8 3 L-13 -2 L-10 -2 Q-15 -4 -14 -9Z','#31bbff',ink,3)
   line('M2 -6 Q4 -10 8 -8',white,1.6)
 })
}
// Fixed aim during the wind-up gives the player a chance to dodge sideways.
function warning(h){
 const v=clip(1-(h.due-t)/1.12,0,1),r=h.r
 at(h.x,h.y,0,()=>{
   dot(0,0,r,v>.8?'#ff263f9e':'#f50a4645')
   for(let i=0;i<24;i++)at(0,0,i*TAU/24,()=>{
     R(r-4,-5,7,10,ink)
     R(r-3,-4,5,8,i<24*v?'#fff54f':'#ff3963')
     if(i%6===0){
       let x=r*(1.34-.72*v)
       line('M'+x+' -10 l-10 10 10 10',ink,8)
       line('M'+x+' -10 l-10 10 10 10',white,4)
     }
   })
   R(-5,-16,10,22,ink);R(-5,8,10,10,ink)
   R(-3,-14,6,18,gold);R(-3,10,6,6,gold)
 })
}
function drawBlast(f){
 const v=clip(1-f.life/f.duration,0,1),k=v<.13?0:v<.46?1:v<.72?2:3
 const r=f.r,accent=[gold,pink,'#ccff25',red,'#43eaff'][f.palette]||gold
 at(f.x,f.y,0,()=>{
   if(Math.floor(f.x)%2)c.scale(-1,1)
   c.globalAlpha=Math.min(1,(1-v)*3)
   riot(4+k,0,-r*v*.58,r*(k===0?.8+6*v:k===1?1.38+v*1.5:2.1-v*.38))
   for(let j=0;j<13;j++){
     const a=j*TAU/13,d=r*(.22+v*(1.1+(j%4)*.21)),x=d*cos(a),y=d*sin(a)+r*v*(v-.85)
     if(j%3===0){
       R(x-3,y-3,7,6,ink);R(x-2,y-2,5,3,'#916779');R(x-2,y-2,3,1,white)
     }else{
       let size=(1-v)*r*.35
       let z=[x-size*cos(a),y-size*sin(a),x,y]
       streak(z,5,ink);streak(z,3,accent);R(x-1,y-1,2,2,white)
     }
   }
 })
}
// Fixed blue base and pivoting, ribbed foot pads.
function waistArt(x,y,turn,k,icon=false){
 at(x,y,0,()=>{
   c.scale(k,k)
   const light='#98fbf6',blue='#218fdf',edge='#2949a0'
   const deck=(dy,w,h,col)=>{for(let j=-h;j<=h;j++){
     let u=Math.round(Math.sqrt(1-(j/h)**2)*w)
     R(-u,dy+j,2*u+1,1,col)
   }}
   deck(5,25,11,ink);deck(4,23,10,edge);deck(3,22,9,light)
   for(let i=-19;i<=19;i+=3)R(i,10-Math.round(i*i/81),1,3,ink)
   deck(0,25,11,ink);deck(-2,24,11,light);deck(-2,22,10,blue)
   c.save();c.translate(0,-2);c.scale(1,.46);c.rotate(turn)
   for(let side of [-1,1]){
     c.save();c.translate(9*side,0);c.rotate(.17*side)
     R(-5,-12,11,23,ink);R(-4,10,9,5,ink);R(-4,-15,9,4,ink)
     R(-4,-11,9,20,edge);R(-3,10,7,3,edge);R(-3,-13,7,4,edge)
     for(let j=-10;j<=11;j+=4)R(-3,j,7,2,light)
     c.restore()
   }
   c.restore()
   R(-2,-3,5,3,ink);R(-1,-3,2,2,white)
   if(icon){
     line('M-20 -13 Q-3 -28 18 -15',ink,6)
     line('M-20 -13 Q-3 -28 18 -15',gold,3)
     path('M10 -12 L23 -11 17 -24 16 -17Z',gold,ink,2)
   }
 })
}
function canArt(b){
 const v=1.75-b.life
 at(b.x,b.y,b.a,()=>{
   for(let j=1;j<=6;j++){
     let h=2+Math.floor(j%3)
     R(-8-j*4,5*sin(v*19+j*4),h,h,j%2?white:gold)
   }
   c.rotate(v*11)
   R(-9,-12,18,24,ink);R(-7,-14,14,28,ink)
   R(-7,-11,14,22,'#bb3818');R(-6,-11,10,22,'#ffa318')
   R(-5,-10,3,20,'#ffe73b');R(-6,-12,12,2,white);R(-6,10,12,2,'#b4d7eb')
   R(-7,-6,14,12,'#ba1446');R(-6,-5,12,10,ink)
   R(-4,-4,8,6,white);R(-3,2,6,2,white)
   R(-3,-2,2,3,ink);R(1,-2,2,3,ink)
   R(-5,-9,2,3,white);R(4,6,2,3,gold)
 })
}
function gymTurn(p,feet,v,size){
 const dir=timers.spinDir||1,angle=TAU*v*dir
 shadow(p.x,feet+4,42)
 waistArt(p.x,feet-2,angle,1.42)
 // Feet stay locked to the rotating deck. The attack direction cannot reset the turn.
 const frame=Math.floor(v*12+.5)%12
 const pose=[0,1,1,2,2,2,2,1,1,0,0,0][frame]
 const flip=(frame>5&&frame<11)!==(dir<0)
 const wheel=front=>{
   for(let j=0;j<3;j++){
     const a=angle+TAU*j/3
     for(let k=0;k<11;k++){
       const u=a-dir*k*.128
       if((sin(u)>0)!==front)continue
       const x=82*cos(u),y=51*sin(u)
       at(p.x+x,p.y+y,u,()=>{
         c.scale(1,dir)
         const w=6-k*.41
         R(-w,-7,2*w,14,ink);R(-w+2,-7,2*w-4,14,j===0?gold:j===1?mint:pink)
         if(k===0)path('M-9 -3 L-2 17 10 -8 1 -4 3 -14Z',white,ink,2)
         if(k%3===0)R(9,-2,4,4,white)
       })
     }
   }
 }
 wheel(false)
 at(p.x,feet-6,0,()=>{
   c.scale(flip?-1:1,1)
   if(!pose)sprite('h'+Math.floor(id/5),id%5,0,0,0,size,false,true)
   else{
     const w=Math.round(size*84/88*([3,6].includes(frame)?.82:1))
     c.drawImage(sheets.turn,id%7*84,(Math.floor(id/7)+(pose===1?2:0))*88,84,88,-Math.round(w/2),-size,w,size)
   }
 })
 wheel(true)
}
function pitTile(n,x,y,w){
 c.drawImage(sheets.pit,n%3*112,Math.floor(n/3)*112,112,112,Math.round(x-w/2),Math.round(y-w/2),Math.round(w),Math.round(w))
}
function pitArt(x,y,age,icon=false){
 const n=icon?2:age<.11?0:age<.24?1:age>1.86?5:2+Math.floor(age*10)%3
 if(icon)return pitTile(n,x,y,66)
 at(x,y,0,()=>{
   for(let j=0;j<20;j++){
     let v=(age*1.35+j*.277)%1,r=132-86*v,a=j*2.4-v*1.9
     at(cos(a)*r,sin(a)*r,a-.6,()=>{
       R(-6,-3,13,6,ink);R(-5,-1,10,3,j%3?pink:mint);R(-4,-1,4,2,white)
     })
   }
   c.scale(1,.83)
   pitTile(n,0,0,180)
 })
}
function skillStamp(f){
 at(f.x,f.y,0,()=>{
   c.globalAlpha=Math.min(1,f.life*6)
   if(f.stamp===8)pitTile(8,0,-(.42-f.life)*52,42)
   else pitTile(7,0,12-Math.max(0,f.life-.22)*420,81)
 })
}
