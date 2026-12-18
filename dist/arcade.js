// Run-local event deck and upgrade recipes.
const happenings=[
 ['Чат проснулся','Вдвое больше монстров',14],
 ['Все вышли покурить','Монстры замерли. Собирай лут!',9],
 ['Скинули зарплату','Дождь из опыта и аптечек',11],
 ['Начался срач','Монстры дерутся друг с другом',13]
]
const ingredients={construction:'flame',static:'arc',confetti:'fan',print:'ice',encore:'fan',bulbs:'arc',chorus:'fan',viral:'crit',grid:'arc',exam:'finish'}
const pairs={
 returnable:['caps','magnet'],aftershock:['stomp','spikes'],
 mine:['mine','orb'],guard:['guard','spikes'],
 thursday:['waist','fan'],carousel:['waist','wave'],inferno:['pit','flame'],vacuum:['pit','magnet'],
 expose:['flashbulb','crit'],short:['flashbulb','arc'],permafrost:['ice','mine'],coil:['orb','arc']
}
const upgradeKeys=['dmg','rate','magnet','speed','hp','orb','wave',...ups.slice(7).map(u=>u[3])]
function hasPart(k){return k==='wave'?aoe>0:k==='orb'?orb>0:!!perks[k]}
function requirements(k){return pairs[k]||[ingredients[k]||k]}
function nextPart(k){return requirements(k).filter(x=>!hasPart(x))}
const newCombos=[
 ['returnable','Рикошет + Магнит','Сдай тару','Крышка бьёт до 5 разных врагов вместо 3. До 110 урона за один запуск.'],
 ['aftershock','Топот + Шипы','Второй ботинок','Через 0,35 с на месте топота проходит второй удар на 25 урона в радиусе 125.'],
 ['thursday','Диск здоровья + Залп','Пивной четверг','Раз в 3 с в начале оборота разлетаются 6 банок пива. Каждая бьёт одну цель на 12 урона. Обычный залп остаётся.'],
 ['carousel','Диск здоровья + Ударная волна','Единственная доступная карусель','На половине оборота раз в 3 с проходит ещё одна волна. Она наносит 24 урона в радиусе 120 и отбрасывает обычных врагов на 42.'],
 ['inferno','Воронка + Огонь','Адский слэм','На месте воронки остаётся огонь на 2,6 с. По 12 урона каждые 0,34 с.'],
 ['vacuum','Воронка + Магнит','Всё моё','Когда воронка схлопывается, все крышки и аптечки в радиусе 210 летят к тебе.'],
 ['expose','Вспышка + Критический удар','Поймали в кадре','В течение 2 с первое попадание по каждой засвеченной цели гарантированно наносит двойной урон.'],
 ['short','Вспышка + Молния','Выбило пробки','Вспышка бьёт током до 5 целей в радиусе 160. Каждой по 32 урона.'],
 ['permafrost','Заморозка + Мина','Гололёд','Взрыв мины замораживает обычных врагов в радиусе 105 на 1,8 с.'],
 ['coil','Орбита + Молния','Кольцевая линия','Удар черепом передаёт 26 урона соседу в радиусе 120. Раз в 0,4 с.']
]
let pits=[]
function waistTurn(p,returning){
 for(let e of enemies)if(active(e)&&dist(p,e)<=82)hit(e,22*p.dmg)
 if(!returning){
   if(evos.has('thursday')){
     const target=nearestLive(p),a=target?angle(p,target):0
     for(let j=0;j<6;j++)shoot(p,a+TAU*j/6,16,12*p.dmg,1,230)
   }
 }else if(evos.has('carousel')){
   ring(p,120,24*p.dmg,mint,null,true,'carousel')
   for(let e of enemies)if(active(e)&&!e.big&&dist(p,e)<120+e.r){
     let a=angle(p,e)
     e.x=clip(e.x+cos(a)*42,45,1215);e.y=clip(e.y+sin(a)*42,164,950)
   }
 }
}
function periodicSkills(p,dt,due){
 if(due('waist',3)){
   timers.twist=t;timers.spinDir=facing
   waistTurn(p,false)
   later(.42,()=>waistTurn(p,true))
 }
 if(due('pit',8)){
   let e=nearestLive(p,260)
   if(e)pits.push({x:e.x,y:e.y,end:t+2})
   else timers.pit=t+.25
 }
 for(let o of pits){
   if(t>=o.end){
     if(evos.has('inferno'))groundFire(o,64)
     if(evos.has('vacuum'))for(let l of loot)if(dist(l,o)<210)l.pull=true
     ring(o,80,40*p.dmg,pink,1)
   }else for(let e of enemies)if(active(e)&&!e.big&&dist(o,e)<132){
     let a=angle(e,o),v=Math.min(dist(e,o),dt*172)
     e.x+=cos(a)*v;e.y+=sin(a)*v
   }
 }
 pits=pits.filter(o=>o.end>t)
 if(due('flashbulb',7)){
   fx.push({x:p.x,y:p.y,ring:160,life:.42,duration:.42,f:pink,soundWave:true,style:'flash'})
   let left=5
   for(let e of enemies)if(active(e)&&dist(p,e)<=160){
     if(!e.big)e.frozen=Math.max(e.frozen||0,t+1.15)
     if(evos.has('short')&&left-- > 0)zap(p,e,32*p.dmg)
     if(evos.has('expose'))e.exposed=t+2
   }
 }
}
const combos=[
 ...newCombos.map(r=>[null,...r]),
 [1,'construction','Дом + огонь','Сдали с огоньком','Дом оставляет огонь радиусом 42 на 2,6 с. По 12 урона каждые 0,34 с.'],
 [2,'static','Ладонь + молния','Статика','Каждое попадание ладонью оглушает обычного врага на 0,55 с.'],
 [3,'confetti','Шар + залп','Конфетти','Шар выпускает 6 осколков по 32% базового урона шара.'],
 [5,'print','Постер + заморозка','Холодная печать','При попадании постер замораживает обычного врага на 0,8 с.'],
 [6,'encore','Катана + залп','Вторая серия','Второй удар наносит 11 урона в радиусе 132.'],
 [7,'bulbs','Гирлянда + молния','Короткое замыкание','До 3 разрядов по 28 урона от героя. Дальность скачка 160.'],
 [8,'chorus','Слова + залп','Бэк-вокал','При попадании вылетает копия слова. Она пробивает до двух целей и наносит каждой 60% урона исходного слова.'],
 [9,'viral','Твит + критический удар','Залетело','Шанс 20% взорвать обычный твит. Ещё 16 урона в радиусе 46.'],
 [10,'grid','Флаг + молния','Сделано в Китае','При попадании флага разряд бьёт ближайшего соседа в радиусе 90 на 50% урона флага.'],
 [11,'exam','Учебник + добивание','На пересдачу','Учебник добивает обычных врагов при 40% HP и ниже. Для боссов порог остаётся 5%.'],
 [0,'flame','Пиво + огонь','Коктейль Молотова','Лужа на 2,6 с наносит 12 урона каждые 0,34 с в радиусе 64.'],
 [null,'mine','Мина + Орбита','Самонаводящиеся мины','Взведённая мина преследует ближайшую цель в радиусе 330 со скоростью 108 в секунду.'],
 [4,'arc','Макс + молния','Электрический пинчер','Укус запускает цепь до 3 разрядов по 28 урона. Дальность скачка 160.'],
 [12,'ice','Арбуз + заморозка','Ледяная бахча','Арбуз замораживает обычных врагов в радиусе 84 на 1,4 с.'],
 [null,'guard','Щит + шипы','Обратка','При блоке волна наносит 32 урона в радиусе 108. При контакте атакующий получает ещё 55, босс — 120.'],
 [13,'magnet','Карты + магнит','Принудительное списание','Карта притягивает добычу в радиусе 120 и лечит на 1 HP раз в 1,5 с.']
]
let nextEvent,eventId,eventEnd,deck,rainAt,evos,notices,patches,eventHistory
function initArcade(){
 pits=[];nextEvent=60+30*rnd();eventId=-1;eventEnd=rainAt=0;deck=[];evos=new Set();notices=[];patches=[];eventHistory=[]
 lastSfx=-1
}
function recipes(){return combos.filter(r=>r[0]===null||r[0]===id)}
function recipeDone(k,picked=''){
 return requirements(k).every(x=>x===picked||hasPart(x))
}
const combatTips={
 returnable:'Крышка бьёт до 5 врагов',aftershock:'Топот бьёт второй раз через 0,35 с',
 thursday:'6 банок пива по 12 урона',
 carousel:'Пол-оборота — волна на 24 с толчком',
 inferno:'Воронка оставляет огонь на 2,6 с',
 vacuum:'Воронка притягивает крышки и аптечки',
 expose:'После вспышки первый удар ×2 за 2 с',
 short:'Вспышка бьёт до 5 целей по 32 урона',
 permafrost:'Мина замораживает на 1,8 с',
 coil:'Череп бьёт соседа током на 26 урона',
 construction:'Дом поджигает землю на 2,6 с',
 static:'Ладонь оглушает на 0,55 с',
 confetti:'Из шара летят 6 осколков по 32%',
 print:'Постер замораживает на 0,8 с',
 encore:'Катана бьёт ещё раз на 11 урона',
 bulbs:'Гирлянда даёт до 3 разрядов по 28',
 chorus:'У слов появилось эхо с 60% урона',
 viral:'Шанс взрыва твита — 20%',
 grid:'Сосед получает половину урона флага',
 exam:'Учебник добивает при HP до 40%',
 flame:'Пиво оставляет огонь на 2,6 с',
 mine:'Мины сами преследуют врагов',
 arc:'Макс даёт до 3 разрядов по 28',
 ice:'Арбуз замораживает толпу на 1,4 с',
 guard:'При блоке щит бьёт волной на 32',
 magnet:'Карта притягивает добычу и лечит'
}
function evolve(){
 for(let [,key,,name,desc] of recipes())if(!evos.has(key)&&recipeDone(key)){
   evos.add(key);notices.push({name,desc:combatTips[key]||desc,until:Math.max(t,notices.at(-1)?.until||0)+3.4});burst(player,16,gold);jingle([440,660,880,1320])
 }
}
function beginEvent(){
 if(!deck.length){
   deck=[0,1,2,3]
   for(let j=3;j>0;j--){let i=Math.floor(rnd()*(j+1));[deck[i],deck[j]]=[deck[j],deck[i]]}
   if(deck[3]===eventHistory.at(-1))deck.reverse()
 }
 eventId=deck.pop();eventHistory.push(eventId)
 eventEnd=t+happenings[eventId][2];nextEvent=t+60+rnd()*30;rainAt=t
 if(eventId===0)spawn=0
 jingle([[196,247,294,392],[392,330,262],[523,659,784,1047],[311,294,233,196]][eventId])
}
function nearestLive(o,max=Infinity,skip=null){
 let best=null
 for(let e of enemies)if(e!==o&&active(e)&&!skip?.has(e)){
   let r=dist(e,o);if(r<max){best=e;max=r}
 }
 return best
}
function zap(o,e,d){
 fx.push({x:o.x,y:o.y,tx:e.x,ty:e.y,arc:true,life:.21});hit(e,d)
}
function electricBite(){
 let from=id===7?player:pet,seen=new Set()
 for(let n=0;n<3;n++){let e=nearestLive(from,160,seen);if(!e)break;seen.add(e);zap(from,e,28*player.dmg);from=e}
}
function groundFire(o,r){
 if(patches.length>=24)patches.shift()
 patches.push({x:o.x,y:o.y,r,until:t+2.6,next:t})
}
function arcadeTick(dt){
 if(t>=nextEvent)beginEvent()
 if(t>=eventEnd)eventId=-1
 if(eventId===2&&t>=rainAt){
   rainAt=t+.33
   let x=clip(player.x+(rnd()-.5)*Math.min(viewW*.78,510),52,1200)
   let y=clip(player.y+(rnd()-.5)*Math.min(viewH*.7,410),180,930)
   let v=rnd()<.18?-1:3
   fx.push({rain:true,x,y,v,life:.64})
   later(.64,()=>{loot.push({x,y,v});burst({x,y},4,gold)})
 }
 if(evos.has('mine'))for(let m of fx)if(m.mine&&m.armed&&m.life>0){
   let e=nearestLive(m,330);if(e){let a=angle(m,e);m.x+=cos(a)*dt*108;m.y+=sin(a)*dt*108}
 }
 if(perks.flame&&t>=(timers.flame||0)){groundFire(player,48);timers.flame=t+2}
 patches=patches.filter(h=>h.until>t)
 for(let h of patches)if(h.next<=t){
   h.next=t+.34;for(let e of enemies)if(active(e)&&dist(e,h)<h.r+e.r&&!(e.burn>t)){
     e.burn=t+.29;hit(e,12*player.dmg)
   }
 }
 while(notices.length&&notices[0].until<t)notices.shift()
}
function angryTarget(e){
 if(!active(e.foe||{})||!(e.seek>t)){e.foe=nearestLive(e);e.seek=t+.55}
 if(e.foe&&dist(e,e.foe)<e.r+e.foe.r+10&&!(e.punch>t)&&!(e.frozen>t)){
   e.punch=t+.56;hit(e.foe,22+t*.035);burst(e.foe,3,gold)
 }
 return e.foe||player
}
function drawGroundFX(){
 for(let o of pits)pitArt(o.x,o.y,2+t-o.end)
 for(let h of patches)if(h.x>camX-100&&h.x<camX+viewW+100&&h.y>camY-100&&h.y<camY+viewH+100)fireArt(h)
}
function eventHUD(){
 const n=notices[0],ev=happenings[eventId]
 if(!n&&!ev)return
 let y=boss?(W<450?96:77):65
 let title=n?'СИНЕРГИЯ · '+n.name:ev[0]+' · '+Math.ceil(eventEnd-t)+' с'
 let sub=n?n.desc:ev[1],full=n||eventEnd-t>ev[2]-3.2
 let w=Math.min(W-12,full?278:184),x=(W-w)/2,h=full?34:19
 R(x,y,w,h,ink);R(x+2,y+2,3,h-4,n?mint:gold);R(x+w-5,y+2,3,h-4,n?mint:gold)
 type(title,W/2,y+14,Math.min(12,(w-14)/(title.length*.69)),n?mint:gold)
 if(full)type(sub,W/2,y+28,10,white)
}
// Synthesized 16-bar score. The combat clock pauses at dialogs.
let music=true,theme,themePlaying=false,noiseBuffer,lastSfx=-1
try{music=localStorage.dutyMusic!=='0';sound=localStorage.dutySound!=='0'}catch{}
function unlock(){
 if(!theme&&typeof Audio!=='undefined'){
   theme=new Audio('theme.mp3')
   theme.loop=true
 }
 musicTick()

 try{
   ac??=new AudioContext();ac.resume()
   if(!noiseBuffer){
     noiseBuffer=ac.createBuffer(1,Math.floor(ac.sampleRate*.25),ac.sampleRate)
     let a=noiseBuffer.getChannelData(0);for(let i=0;i<a.length;i++)a[i]=Math.random()*2-1
   }
 }catch{}
}
function tone(hz,len,amp,wave='square',end=hz,delay=0){
 if(!ac||!sound||!noiseBuffer)return
 const when=ac.currentTime+delay,g=ac.createGain(),noise=wave==='noise'
 let osc=noise?ac.createBufferSource():ac.createOscillator()
 if(noise)osc.buffer=noiseBuffer
 else{osc.type=wave;osc.frequency.setValueAtTime(hz,when);osc.frequency.exponentialRampToValueAtTime(end,when+len)}
 g.gain.setValueAtTime(.0001,when);g.gain.linearRampToValueAtTime(amp,when+.005);g.gain.exponentialRampToValueAtTime(.0001,when+len)
 osc.connect(g);g.connect(ac.destination);osc.start(when);osc.stop(when+len+.01)
}
function jingle(notes){notes.forEach((v,i)=>tone(v,.17,.036,'square',v,i*.08))}
// Keep the same playhead when leaving the lobby or choosing upgrades.
function musicTick(){
 if(!theme)return
 const play=music&&!document.hidden&&(mode==='menu'||mode==='play')
 const volume=mode==='menu'?.94:.60
 if(Math.abs(theme.volume-volume)>.01&&theme.mixVolume!==volume){
   theme.mixVolume=volume
   try{theme.volume=volume}catch{}
 }
 if(play===themePlaying)return
 themePlaying=play
 if(!play){theme.pause();return}
 theme.play().catch(err=>{
   if(err.name==='AbortError')return
   music=false;themePlaying=false;audioLabels()
 })
}
function weaponSound(){
 if(t-lastSfx<.12)return;lastSfx=t
 if([6,7,2,11].includes(id))tone(1,.115,.029,'noise')
 else if(id===9||id===10)tone(155,.065,.028,'sawtooth',45)
 else tone(415,.09,.019,'triangle',110)
}

// Five-bit rows for the original Cyrillic display face.
const glyphs={
 А:[14,17,17,31,17,17,17],Б:[31,16,16,30,17,17,30],В:[30,17,17,30,17,17,30],Г:[31,16,16,16,16,16,16],Д:[6,10,10,10,10,31,17],Е:[31,16,16,30,16,16,31],Ж:[21,21,21,14,21,21,21],З:[30,1,1,14,1,1,30],И:[17,17,19,21,25,17,17],Й:[10,4,17,19,21,25,17],К:[17,18,20,24,20,18,17],Л:[7,9,9,9,9,9,17],М:[17,27,21,21,17,17,17],Н:[17,17,17,31,17,17,17],О:[14,17,17,17,17,17,14],П:[31,17,17,17,17,17,17],Р:[30,17,17,30,16,16,16],С:[15,16,16,16,16,16,15],Т:[31,4,4,4,4,4,4],У:[17,17,17,15,1,1,30],Ф:[4,14,21,21,14,4,4],Х:[17,17,10,4,10,17,17],Ц:[18,18,18,18,18,31,1],Ч:[17,17,17,15,1,1,1],Ш:[21,21,21,21,21,21,31],Щ:[21,21,21,21,21,31,1],Ы:[17,17,17,29,21,21,29],Ь:[16,16,16,30,17,17,30],Э:[30,1,1,15,1,1,30],Ю:[18,21,21,29,21,21,18],Я:[15,17,17,15,5,9,17],
 0:[14,17,19,21,25,17,14],1:[4,12,4,4,4,4,14],2:[14,17,1,2,4,8,31],3:[30,1,1,14,1,1,30],4:[2,6,10,18,31,2,2],5:[31,16,16,30,1,1,30],6:[14,16,16,30,17,17,14],7:[31,1,2,4,4,4,4],8:[14,17,17,14,17,17,14],9:[14,17,17,15,1,1,14]
}
function pixelTitle(txt){
 const a=art(txt.length*6-1,8,()=>{
  Array.from(txt.toUpperCase()).forEach((ch,i)=>glyphs[ch]?.forEach((row,y)=>{
   for(let j=0;j<5;j++)if(row&(16>>j)){
     R(i*6+j,y+1,1,1,'#93392e');R(i*6+j,y,1,1,y<2?'#fff5b3':y<5?'#ffcd51':'#ff9031')
   }
  }))
 })
 a.title=txt;return a
}
function recipeList(){
 const list=recipes().sort((a,b)=>nextPart(a[1]).length-nextPart(b[1]).length)
 return '<div class="recipes"><b>СИНЕРГИИ · '+evos.size+' / '+list.length+'</b>'+executionStats()+'<small>Достаточно взять каждый навык один раз, в любом порядке. Оружие героя уже есть. Урон указан до бонусов героя.</small>'+list.map(([who,k,req,name,desc])=>{
   const keys=pairs[k]||[null,ingredients[k]||k]
   const missing=nextPart(k)
   const parts=req.split(' + ').map((n,i)=>!keys[i]||hasPart(keys[i])?'<i>'+n+'</i>':n)
   return '<div class="'+(missing.length?'':'done')+'"><strong>'+name+'</strong> · '+(missing.length?'Нужно ещё '+missing.length:'Работает')+'<span>'+parts.join(' + ')+'</span><small>'+desc+'</small></div>'
 }).join('')+'</div>'
}
function guide(){
 return '<details class="guide"><summary>Все синергии · '+evos.size+' из '+recipes().length+'</summary>'+recipeList()+'</details>'
}
function preview(k){
 return recipes().filter(([,v])=>requirements(v).includes(k)).sort((a,b)=>nextPart(a[1]).length-nextPart(b[1]).length).map(([,v,req,name,desc])=>{
   if(evos.has(v))return '<em class="active">✓ Уже работает · '+name+'</em>'
   const ready=recipeDone(v,k)
   const other=req.split(' + ')[pairs[v]?1-pairs[v].indexOf(k):0]
   return '<em class="'+(ready?'ready':'pending')+'">'+(ready?'Сразу включится':'<span>Не хватает навыка «'+other+'»</span>')+' · '+name+'</em><small>'+(ready?req+' → ':'')+desc+'</small>'
 }).join('')
}
function perkCard(u){
 let [n,d,f,key]=u,index=ups.indexOf(u),k=key||['dmg','rate','magnet','speed','hp','orb','wave'][index]
 const icon=['beer',0,1,2,3,4,5,6,'guard','mine',7,8,9,10,11,12,13,14][index]
 const canvas=art(64,64,()=>{
   c.imageSmoothingEnabled=false
   if(index===-1)put(portraits[id],32,32,1)
   else if(index===18)waistArt(32,36,-.18,1.2,true)
   else if(index===19)pitArt(32,32,0,true)
   else if(index===16||index===21||index===22)pitTile(index===16?8:index-15,32,32,62)
   else if(index===20){put(soundCel(8,true),32,32,.38);punkIcon(8,32,32,32)}
   else if(index===17)riot(2,32,32,62)
   else if(index===5)riot(13,32,32,72)
   else if(index===8)riot(12,32,32,62)
   else if(index===9)riot(14,32,32,69)
   else if(index===10)riot(15,32,32,60)
   else if(index===6){put(soundCel(8,false),32,32,.37)}
   else if(typeof icon==='string')printSprite({beer:8,guard:0,mine:1}[icon],32,32,58)
   else punkIcon(icon,32,32,58)
 })
 const unlocked=recipes().filter(([,v])=>!evos.has(v)&&recipeDone(v,k))
 let tag=index===-1?'Талант · '+roster[id][0]:['Урон','Скорострельность','Магнит','Скорость','Здоровье','Орбита','Ударная волна','Критический удар','Щит','Мина','Заморозка','Молния','Залп','Лечение','Перезарядка','Шипы','Добивание','Огонь','Диск здоровья','Воронка','Вспышка','Рикошет','Топот'][index]
 const note=preview(k)
 return ['<span><strong>'+n.replace(/^★ /,'')+'</strong><b>'+tag+'</b><small>'+d+'</small>'+note+'</span>', ()=>{f();upAt=t;evolve();beep(552);ui('play')},canvas,unlocked.length?'fusion':index===-1?'talent':'perk']
}
function audioLabels(){
 $('music').title='Доктор Александров · Stop Narcotics · 8-bit'
 $('sound').textContent=sound?'SFX':'SFX ×';$('music').textContent=music?'♫':'♫ ×'
 $('sound').ariaPressed=String(sound);$('music').ariaPressed=String(music)
}
$('sound').onclick=()=>{unlock();sound=!sound;audioLabels();beep(540);try{localStorage.dutySound=+sound}catch{}}
$('music').onclick=()=>{music=!music;unlock();audioLabels();try{localStorage.dutyMusic=+music}catch{}}
audioLabels()

bootGame().catch(e=>{$('loading').textContent='Ошибка загрузки. Обнови страницу.';console.error(e)})
