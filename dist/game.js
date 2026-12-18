const chatter=[["Но пива выпью", "А я победил", "Какой-то фестиваль хуйни", "Сварили в небесной пивоварне?", "Нехватка пива", "Давай, удачи, игрок ебаный", "Так, мне нехватает полтинника до пива", "Пиво выпито?"], ["ой я бы тоже хотела", "я правда в 6 заканчиваю", "осторожно злая собака", "я стараюсь на каждые ходить", "можно мне тоже ссаной пощады", "тяжелый случай", "во имба моя", "в 6:30 не успею наверное"], ["Какая хуйня", "Загадка на сегодня", "Ты че ебнулся?", "Расслабься и выпей пива лучше", "Я вообще не понимаю че происходит", "Надо ехать разбираться в вопросе", "Еще сука пиво по 500…", "А по бару только пиво?"], ["Ебан бобан", "С праздником получается", "Илья! Ты по жизни победил", "Пиздец не хочу стоять больше", "Хочу уже выйти из образа", "Друзья и крендельки", "Я могу гриль взять", "Хочу шашлыки"], ["Слабоумие и отвага", "Макс тоже в планке", "Спортсмены на месте", "Но это не точно", "Собака съела домашнее задание", "Тут 17 собак", "Папа мама я спортивная семья", "Я с псами пойду гулять"], ["Жесть ебашит", "И тут мы пили...", "Пивко потом пойдете пить?", "Но мне похуй", "То ли я старый, то ли чуть ебанутый", "И тут звучит та самая музыка", "У меня пару банок пива", "Без пивка никто не гуляет получается"], ["Че кто то гуляет?", "Это увлекательный был аттракцион", "21 век блять", "Ну нахуй", "Сериалы заебали", "Ну че, смотрим и кринжуем))", "Я очень хочу посмотреть его", "Япония страна стариков"], ["Это что за покемон", "1 минута мощно", "Мама мия", "А кто что делает?", "У Линара ничего не болит", "Линара выпустили из убежища", "Заработало", "Красивый закат"], ["Ваще пиздец я обожаю", "мы в полном ахуе", "Жестко бляха муха", "Нифига себе", "Не поняла что там за песня", "И исполнила для вас концерт", "Угадайте песню", "Песня нам строить и жить помогает"], ["Но есть и хорошие новости", "Пиздец гремело да", "Ну слава богу", "Почему не мы", "А всё уже всё", "Не ждём, а готовимся", "Хоть какие-то хорошие новости", "К действительно важным новостям", "На Кинопоиске рейтинг высокий", "Это потому что я лысый?"], ["ебать схема", "я победил две картошки, герой", "Ебать там орут все бешеные", "победителю пиво", "У меня робот пылесос второй день  не работает", "Все что есть в любой тачки китайской", "Зарядку беспроводную", "Охота побухать в тачке чтоб тебя возили", "Китайские стоят норм", "Китайское Лего техник"], ["Вот така хуйня собачка", "Это была Я", "Или работать из дома", "Можно, но вот улицы разбитых фонарей вызовут вопросы"], ["Пизда сзади", "Твоя правда", "Очень красиво", "да ебаный рот", "не ходи туда", "Ты полетел что ли?", "какие планы на отпуска?", "отпуск что ли взять"], ["Это что такое", "Конкурсы заебашим", "Страшно что дома там твориться", "Ебаные качели", "Че за рабочий день вообще", "Тоже одним пальцем работаю", "Денег ток накидать надо", "Довольный безработный беззаботный"]];
let worldScale=1,viewW=0,viewH=0
let nextTalk=3,spoken=-1,saidAt=-10,facing=1;
let upAt=-10,voiceCue=-1,voiceLine=-1
function banter(){
 if(mode==="play"&&t>=nextTalk&&buff<3.6){spoken=(spoken+1)%chatter[id].length;saidAt=t
   let cue=player.hp/player.max<.28?0:boss||eventId===0||eventId===3?1:eventId===2||t-upAt<4?2:eventId===1?3:-1
   let line=cue>=0&&cue!==voiceCue&&chatter[id].length>4?4+cue:spoken
   if(line===voiceLine)line=(line+1)%chatter[id].length
   voiceLine=line;voiceCue=cue;nextTalk=t+10+rnd()*8}
 let age=t-saidAt;if(age>2.8||buff>4.1||spoken<0)return
 let msg=chatter[id][voiceLine],px=(player.x-camX)*worldScale,py=(player.y-camY)*worldScale;
 c.save();c.font='900 10px Arial';let w=Math.min(W-12,Math.ceil(c.measureText(msg).width)+15),x=clip(px,w/2+4,W-w/2-4),below=py<132,y=Math.round(py+(below?35:-49)-(below?-1:1)*Math.min(1,age*5)*6)
 c.globalAlpha=clip(Math.min(age*7,(2.8-age)*4),0,1)
 tear(x-w/2,y-10,w,20,'#fff1c8',ink)
 let m=clip(px,x-w/2+9,x+w/2-9),dir=below?-1:1
 for(let j=0;j<7;j++){R(m-7+j,y+dir*(9+j),15-2*j,dir*2,outline);R(m-5+j,y+dir*(8+j),Math.max(0,11-2*j),dir*2,'#fff4cc')}
 c.textAlign='center';c.fillStyle=ink;c.fillText(msg,x,y+3,w-9);c.restore()
}
const roster=[["Илья", "С пивка вот НДС уплатится", "Кидает взрывные банки пива.", "Ебанутым нет покоя", "Илья неуязвим 6 секунд."], ["Надя", "ну есть моментик)", "Роняет дом на ближайшего врага.", "там бля пока найдешь", "На толпу падают до 14 домов."], ["Даня", "Рука пиздатая там кстати", "Зига выпускает свастику.", "Опять зиговал?", "В каждого врага на экране летит вытянутая рука."], ["Некая Женя Л.", "Это мои шары", "Запускает взрывные воздушные шары.", "Друзья и крендельки", "До 8 врагов станут кренделями и исчезнут через 3 с. Босс теряет 24% HP."], ["Маргарита", "Ведет себя как Макс", "Макс сам преследует и кусает врагов.", "Слава богу я собаку не проебала", "Макс становится гигантом и кусает всю толпу рядом."], ["Саня старый", "Не понимаю ажиотажа", "Бросает старый постер сквозь пять врагов.", "Напиздел и умер", "Отбрасывает всю толпу."], ["Женя Старцева", "Я хочу в Японию осенью", "Рубит катаной по кругу.", "Ранимая душа блять", "Выпускает 32 клинка во все стороны."], ["Таня", "В чате декораторов скинули", "Бьёт гирляндой по кругу.", "Линар, вставай на работу", "Линар 15 с сражается рядом с Таней."], ["Маженя", "Big city life", "Стреляет английскими словами.", "Party like it’s 2005", "Язык Rolling Stones охотится на врагов 20 с."], ["Ярик", "Плохие новости", "Строчит синими птицами Твиттера.", "Но есть и хорошие новости", "Блик от лысины и 32 твита во все стороны."], ["Бачик", "Вот в Китае что есть", "Метает флаги Китая с двух сторон.", "станем машинами", "По толпе проезжают 11 китайских внедорожников."], ["Оля", "Или работать из дома", "Бросает пять учебников веером.", "Это была Я", "Враги станут двойками и исчезнут через 5 с. Босс теряет 24% HP."], ["Артём Варченко", "Сладкая парочка", "Кидает арбузы. При взрыве летят восемь косточек.", "арбузер ебаный", "Разбрасывает 32 арбуза вокруг себя."], ["Линар", "Мноооого денег у тебя будет", "Атакует картой Тинькофф. Пробивает пять целей.", "Проебал работу", "Зловонное дыхание травит врагов зелёным дымом 6 с."]];

let id=0,mode='menu',bg,arena,zoom,player,enemies,shots,loot,fx,t,score,xp,need,lvl,spawn,fire,cd,buff,immune,boss,wave,orb,pet,flash,aoe,boost,record=0,ac,sound=true,keys={},stick=null,camX,camY;
const TAU=Math.PI*2,cos=Math.cos,sin=Math.sin,rnd=Math.random,dist=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y),angle=(a,b)=>Math.atan2(b.y-a.y,b.x-a.x),clip=(n,a,b)=>Math.max(a,Math.min(n,b)),menu=$('menu'),modal=$('modal'),ability=$('ability'),pause=$('pause');
try{record=+localStorage.dutyBest||0}catch{}
function beep(n,d=.07){tone(n,d,.028)}
function select(i){id=(i+14)%14;let [name,skill,desc,quote,special]=roster[id];$('info').innerHTML='<strong>'+name+'</strong><div><b>Атака</b> '+desc+'</div><div><b>Суперспособность</b> <em>«'+quote+'»</em> — '+special+'</div>';$('info').className=id===10?'withXi':'';[...$('roster').children].forEach((b,j)=>b.className=j===id?'on':'');if(mode==='menu')requestAnimationFrame(resize);beep(320+id*24)}
const portraits=[]
function resize(){
 S=Math.max(.6,Math.min(innerWidth/320,innerHeight/276,Math.max(innerWidth/720,innerHeight/360)))
 if(innerWidth>=innerHeight)S=Math.max(innerWidth/850,innerHeight/360)
 W=Math.round(innerWidth/S);H=Math.round(innerHeight/S);// The HUD keeps its original coordinate system while the arena zooms out.
 worldScale=Math.max(W<450?.60:.53,W/1370,H/1180)
 viewW=W/worldScale;viewH=H/worldScale
 const density=2
 $('world').width=W*density;$('world').height=H*density;ctx.setTransform(density,0,0,density,0,0);ctx.imageSmoothingEnabled=false
 sceneBase=Math.round(($('bottom').getBoundingClientRect().top||innerHeight*.63)/S)
}
onresize=resize;resize();document.fonts.ready.then(resize)
function lobby(){
 background(true)
 let y=sceneBase-9,h=Math.min(W*.45,sceneBase-$('brand').getBoundingClientRect().bottom/S-2,145)
 if(h<32)h=32
 for(let dir of [-1,1]){let j=(id*2+(dir===1?2:0))%5;mob(j,W/2+dir*W*.31,y,Math.min(h*.89,W*.282),dir>0,clock)}
 if(H>W*1.35&&y-h>200){
 let msg=chatter[id][Math.floor(clock/5)%chatter[id].length],x=W/2,v=y-h-28
 c.font='900 11px Arial';let w=Math.min(W-8,Math.ceil(c.measureText(msg).width)+19)
 R(x-w/2-2,v-13,w+4,26,ink);R(x-w/2,v-11,w,22,white);path('M'+(x-8)+' '+(v+10)+' l8 10 5 -10',white,ink,1)
 c.fillStyle=ink;c.textAlign='center';c.fillText(msg,x,v+4,w-8)
 }
 let pose=clock%5;actor(id,W/2,y,h+Math.round(sin(clock*4)),pose<.4&&id===2?9:pose<.16?5:pose<.4?4:0)
 if(id===4)sprite('h2',4,0,W/2+h*.26,y,h*.38)
 if(id===10)flag(W/2+h*.35,y-h*.47)
 if(id===9)tweet(W/2+h*.36,y-h*.51,0)
}
async function bootGame(){
 let names=['perm','effects','riot','bosses','turn','pit',...Object.keys(sizes)]
 await Promise.all(names.map(async key=>{let im=new Image();im.src=key+'.png';await im.decode();sheets[key]=im}))
 roster.forEach(([name],i)=>{
 let b=document.createElement('button');b.title=name;b.ariaLabel=name
 let img=art(56,56,()=>{let row=i%5,key='h'+Math.floor(i/5),dh=sizes[key][row][0][1]
 c.drawImage(sheets[key],i===9?60:73,160*row+158-dh,58,58,0,0,56,56)})
 portraits.push(img);b.append(img);b.onclick=()=>{unlock();select(i)};$('roster').append(b)
 })
 $('loading').remove();$('menu').hidden=false;select(0);resize();ready=true;requestAnimationFrame(frame)
}
function ui(m){mode=m;musicTick();resetTouches();keys={};menu.hidden=m!=='menu';modal.hidden=['play','menu'].includes(m);pause.hidden=ability.hidden=m!=='play';if(m==='menu')resize()}
function dialog(m,title,msg,actions){
 ui(m);modal.className=m;modal.innerHTML='<h2></h2><div class="message">'+msg+'</div>'
 let h=modal.querySelector?.('h2')
 if(h){h.ariaLabel=title;h.append(pixelTitle(title))}
 actions.forEach(([txt,fn,icon,cls],i)=>{
   let b=document.createElement('button');b.className=cls||(!i?'go':'');b.innerHTML=txt
   if(icon)b.prepend?.(icon)
   b.onclick=fn;modal.append(b)
 })
 modal.scrollTop=0
}
function start(){unlock();$('stamps').hidden=id!==10;let icon=$('icon').getContext('2d');icon.clearRect(0,0,64,64);icon.imageSmoothingEnabled=false;let prev=c;c=icon;let prop=[0,15,10,1,7,3,3,9,13,12,14,3,2,11][id];if(id===9||id===10)at(32,32,0,()=>{c.scale(1.7,1.7);if(id===9)tweet(0,0,0);else flag(0,0)});else if(id===7)put(portraits[13],32,32,.85);else if([3,8,11,13].includes(id))badge(({3:'pretzel',8:'stones',11:'grade',13:'gas'})[id],32,32,53);else if(id===4)sprite('h2',4,0,32,55,50);else if([2,6,7,9,11].includes(id))put(portraits[id],32,32,.85);else at(32,32,-.32,()=>item(prop,0,sizes.props[prop>>2][prop%4][1]*.16,50));c=prev;spoken=Math.floor(rnd()*chatter[id].length);upAt=-10;voiceCue=-1;voiceLine=-1;nextTalk=2.8;saidAt=-10;facing=1;resetBuild();beep(600);setupObjects();player={x:630,y:222,hp:100,max:100,speed:94,dmg:1,rate:1,range:73};pet={...player};enemies=[];loot=[];shots=[];fx=[];t=score=xp=spawn=fire=buff=wave=orb=flash=aoe=boost=0;cd=5;immune=1;boss=null;lvl=1;need=19;ui('play');for(let [x,y,i] of [[-176,0,0],[182,9,2],[-129,-41,1],[212,-26,1],[-86,113,0],[132,117,0]]){add(i);Object.assign(enemies.at(-1),{x:630+x,y:222+y})}}
$('start').onclick=start;
function hold(){if(mode==='pause')return ui('play');if(mode==='play')dialog('pause','Перекур','Галочкой отмечено то, что уже есть.'+recipeList(),[['Продолжить',()=>ui('play')],['Сменить героя',()=>ui('menu')]])}
pause.onclick=hold;document.onvisibilitychange=()=>{if(document.hidden&&mode==='play')hold();musicTick()}
function end(win){jingle(win?[392,494,587,784]:[330,294,220,110]);winning=win;finishAt=clock;mode="finish";pause.hidden=ability.hidden=true}
function results(win){record=Math.max(score,record);try{localStorage.dutyBest=record}catch{}beep(win?800:90,.5);dialog('end',win?'Пермь спасена!':'Смену не вывезли', (win?'А я победил':'Ебанутым нет покоя')+'<br>'+time()+' · '+score+' убито · рекорд '+record+executionStats()+'<br>Событий '+eventHistory.length+' · Синергий '+evos.size+recipes().filter(r=>evos.has(r[1])).map(r=>'<br>'+r[3]).join(''),[['Ещё раз',start],['Выбрать героя',()=>ui('menu')]])}
function time(){return [Math.floor(t/60),Math.floor(t%60)].map(n=>('0'+n).slice(-2)).join(':')}
const ups=[['Пивной четверг чек','+24% к силе атак',()=>player.dmg+=.24],['И кто быстрее пиво выпьет','+25% к темпу атак',()=>player.rate+=.25],['Магнитная буря','Радиус сбора +35',()=>{player.range+=35;perks.magnet=1}],['У меня с ВПН быстрее крутит','+10 к скорости бега',()=>player.speed+=10],['Ваше здоровье','+25 к запасу жизни и лечение на 28',()=>{player.max+=25;heal(28)}],['Ну в кружок точно не влезет','Ещё один череп вокруг героя',()=>orb++],['Пиздец гремело да','Ударная волна каждые 4 с, +1 к силе',()=>aoe++]]
const talents=[
 'Вторая банка летит следом за первой',
 'На второго врага тоже падает дом',
 'Снаряд возвращается и бьёт повторно',
 'Шар взрывается дважды',
 'Макс оглушает укушенных на 1 с',
 'Постеры летят веером по три',
 'Катана бьёт второй раз с задержкой',
 'Гирлянда замораживает толпу на 1 с',
 'Буквы летят очередью по три',
 'Каждый пятый твит взрывается',
 'Двойной залп флагами с каждой стороны',
 'Семь учебников вместо пяти, пробивают 4 цели',
 'Из арбуза вылетает 16 косточек вместо 8',
 'Каждое восьмое убийство возвращает 3 HP'
]
let perks={},timers={},delayed=[],rounds=0
function resetBuild(){hazards=[];nextStrike=36;packIndex=0;introduced=0;initArcade();helpers=[];homing=[];perks={};timers={};delayed=[];rounds=0}
function later(time,run){delayed.push({due:t+time,run})}
function extra(key,i,j,desc,cap=3){
 return [chatter[i][j],desc,()=>perks[key]=(perks[key]||0)+1,key,cap]
}
ups.push(
 extra('crit',5,0,'+10% шанс двойного урона'),
 extra('guard',4,1,'Блокирует один удар каждые 12 с',1),
 extra('mine',12,0,'Мина под ногами раз в 3 с. +38 урона'),
 extra('ice',1,1,'Заморозка рядом на 1,5 с каждые 7 с',1),
 extra('arc',10,0,'Молния каждые 3 с. Ещё 2 цели'),
 extra('fan',3,1,'Залп каждые 4 с. Ещё 6 осколков'),
 extra('regen',2,3,'+2 HP каждые 5 с'),
 extra('cool',7,1,'Суперспособность готова на 3 с раньше'),
 extra('spikes',2,2,'При ранении взрыв вокруг тебя. +55 урона'),
 extra('finish',11,3,'После удара добиваешь обычных врагов, если осталось до 25% HP, и боссов при 5% HP или меньше.',1),
 extra('flame',0,3,'Каждые 2 с оставляешь огненный след',1)
)
let packIndex=0, introduced=0
function spawnVariant(){
 const unlocked=clip(Math.floor((t-45)/45)+1,0,10)
 let k=introduced<unlocked?4+introduced++:Math.floor(rnd()*(Math.min(4,1+Math.floor(t/24))+unlocked))
 add(k<4?k:[0,1,2,1,3,2,1,3,0,3][k-4],false,k)
 // Interceptors cut across the path instead of joining the tail of the pack.
 if(t>35&&++packIndex%(t<150?7:t<330?5:4)===0){
   let e=enemies.at(-1)
   e.hunter=true;e.speed=Math.max(e.speed,85+t*.065);e.max=e.hp*=1.24
 }
}
const perkQuotes=['Вдруг следущим взорвут пиво','Нихуя ты скорострел','Магнитные бури','Скорость - мое второе имя','Ваше здоровье','и так по кругу','Пиздец гремело да','Вот это мощно','Вот это броня','Пизда сзади','В Перми холодно','И током ебашить','Блядь, второй залп, сука...','Суп все лечит','Так что ускоряйся','И кусают сильно больно','Да убейте его уже','Красиво горит']
ups.forEach((u,i)=>u[0]=perkQuotes[i])
ups.push(
 ['Встаешь и крутишься','Раз в 3 с делаешь полный оборот на синем диске. Два удара вокруг себя по 22 урона в радиусе 82.',()=>perks.waist=1,'waist',1],
 ['всех жестко затянуло','Раз в 8 с стягивает обычных врагов на 2 с. В финале взрыв на 40 урона.',()=>perks.pit=1,'pit',1],
 ['Так можно и послепнуть','Раз в 7 с оглушает обычных врагов в радиусе 160 на 1,15 с.',()=>perks.flashbulb=1,'flashbulb',1],
 ['крышку убрать можно','За каждые 5 собранных крышек запускаешь одну в ближайшего врага. Рикошетом бьёт до 3 разных целей по 22 урона. Опыт сохраняется.',()=>perks.caps=1,'caps',1],
 ['Пиздить ногами','За каждые 250 единиц пути топаешь ботинком. Удар наносит 35 урона всем в радиусе 93.',()=>perks.stomp=1,'stomp',1]
)
const firstLines=['Но пива выпью','ой я бы тоже хотела','Ты че ебнулся?','Это мои шары','Слабоумие и отвага','Жесть ебашит','Это увлекательный был аттракцион','Мама мия','И исполнила для вас концерт','К действительно важным новостям','Вот в Китае что есть','Или работать из дома','Сладкая парочка','Мноооого денег у тебя будет']
const second=[
 ['Пиво выпито?','За здоровье! Суперспособность лечит на 30 HP.'],
 ['тяжелый случай','Долгострой. Дом задерживает врагов на 1,1 с.'],
 ['Надо ехать разбираться в вопросе','Длинные руки. Снаряд отбрасывает обычных врагов.'],
 ['Грустный праздник','Гелий. Взрыв шара обездвиживает на 1,2 с.'],
 ['Спортсмены на месте','Пробежка. Пока ты бежишь, Макс кусает на 9 урона сильнее.'],
 ['Вот это афиша, вот это я понимаю','Ещё один постер летит за спину.'],
 ['Ну че, смотрим и кринжуем))','Третья серия. Каждый третий взмах выпускает три клинка.'],
 ['Линара выпустили из убежища','Сдельная оплата. Линар бросает карты почти вдвое чаще.'],
 ['Угадайте песню','При ударе язык посылает звуковую волну.'],
 ['Не ждём, а готовимся','Ретвит. Каждая четвёртая птица летит к следующей цели.'],
 ['Все что есть в любой тачки китайской','Встречка. Ещё семь машин едут навстречу колонне.'],
 ['Это была Я','Оставить после уроков. Учебники тормозят врагов на 0,45 с.'],
 ['отпуск что ли взять','Всё включено. Взрыв арбуза лечит на 1 HP раз в секунду.'],
 ['Тоже одним пальцем работаю','Кешбэк. Каждое восьмое убийство снимает секунду перезарядки.']
]
function extraImpact(b,e){
 if(perks.personal){
   if(b.typ===2&&!e.big){e.x=clip(e.x+cos(b.a)*27,45,1215);e.y=clip(e.y+sin(b.a)*27,164,950)}
   if(b.typ===11&&!e.big)e.frozen=Math.max(e.frozen||0,t+.45)
   if(b.typ===9&&!b.copy&&(perks.tweets=(perks.tweets||0)+1)%4===0){
     let next=nearestLive(e,175)
     if(next){shoot(e,angle(e,next),9,b.d,1,295);let copy=shots.at(-1);copy.copy=true;copy.seen.add(e)}
   }
 }
 if(evos.has('static')&&b.typ===2&&!e.big)e.frozen=t+.55
 if(evos.has('print')&&b.typ===5&&!e.big)e.frozen=t+.8
 if(evos.has('chorus')&&b.typ===8&&!b.echo){
   shoot(b,b.a+.12,8,b.d*.6,2);shots.at(-1).echo=true
 }
 if(evos.has('viral')&&b.typ===9&&rnd()<.2)ring(e,46,16*player.dmg,gold,4)
 if(evos.has('grid')&&b.typ===10){let other=nearestLive(e,90);if(other)zap(e,other,b.d*.5)}
 if(b.typ===17&&b.left>1)launchCap(e,b.seen,b.left-1)
}

function level(){
 xp-=need;need+=lvl<5?6:8;lvl++;beep(830,.19)
 let pool=ups.filter(u=>!u[3]||(perks[u[3]]||0)<u[4]),opts=[]
 if(!perks.signature&&lvl%3===0)opts.push([firstLines[id],talents[id],()=>perks.signature=1])
 if(!perks.personal&&lvl>=5&&(lvl-5)%3===0)opts.push([second[id][0],second[id][1],()=>perks.personal=1])
 // Regular chances to finish a pair without displacing the personal talent.
 if(lvl%2===0){
   let wanted=[]
   for(let [who,key] of recipes())if(!evos.has(key)){
     let missing=nextPart(key)
     if(missing.length===1)wanted.push(upgradeKeys.indexOf(missing[0]))
     if(who!==null&&missing.length)wanted.push(upgradeKeys.indexOf(missing[0]))
   }
   let pick=ups[wanted[Math.floor(rnd()*wanted.length)]]
   if(pool.includes(pick))opts.push(pool.splice(pool.indexOf(pick),1)[0])
 }
 while(opts.length<3)opts.push(pool.splice(Math.floor(rnd()*pool.length),1)[0])
 dialog('level','Уровень '+lvl,'Выбери усиление'+guide(),opts.map(perkCard))
}
function frost(o,r,duration){
 for(let e of enemies)if(!e.big&&dist(o,e)<=r+e.r)e.frozen=t+duration
 fx.push({x:o.x,y:o.y,ring:r,life:.52,duration:.52,f:mint,style:"ice"})
}
function passives(dt){

 let p=player
 for(let i=delayed.length-1;i>=0;i--)if(delayed[i].due<=t)delayed.splice(i,1)[0].run()
 function due(k,delay){
   if(!perks[k]||timers[k]>t)return false
   timers[k]=t+delay;return true
 }
 periodicSkills(p,dt,due)
 if(due('regen',5))heal(2*perks.regen)
 if(due('ice',7))frost(p,150,1.5)
 if(due('mine',3)){
   let mine={x:p.x,y:p.y,life:8,mine:true};fx.push(mine)
   later(.4,()=>mine.armed=true)
 }
 for(let m of fx)if(m.mine&&m.armed&&m.life>0&&enemies.some(e=>active(e)&&dist(m,e)<36)){
   if(evos.has("permafrost"))frost(m,105,1.8);m.life=0;tone(1,.24,.085,"noise");tone(110,.25,.13,"sine",32);ring(m,88,perks.mine*38*p.dmg,pink,0)
 }
 if(due('fan',4)){
   let n=perks.fan*6
   for(let j=0;j<n;j++)shoot(p,t+j*TAU/n,6,18*p.dmg,3)
 }
 if(due('arc',3)){
   let prev=p,seen=new Set()
   for(let j=0;j<1+2*perks.arc;j++){
     let best=null,r=193
     for(let e of enemies)if(active(e)&&!seen.has(e)&&dist(prev,e)<r){best=e;r=dist(prev,e)}
     if(!best)break
     fx.push({x:prev.x,y:prev.y,tx:best.x,ty:best.y,arc:true,life:.23})
     hit(best,23*p.dmg);seen.add(best);prev=best
   }
 }
}
function heal(n){player.hp=Math.min(player.max,player.hp+n)}
function add(i,big=false,skin=i){let a=rnd()*TAU,r=Math.min(560,Math.max(viewW,viewH)*.51),x=clip(player.x+cos(a)*r,55,1205),y=clip(player.y+sin(a)*r,178,933);if(Math.hypot(x-player.x,y-player.y)<102){x=player.x+(player.x>630?-1:1)*180}
 let hp=big?(i===4?9200:Math.round((460+wave*310)*2.25)):[16,11,43,26][i]*(1.13+t/124);
 enemies.push({x,y,hp,max:hp,i,skin,big,r:big?26:10,speed:(big?49:[37,66,29,44][i])+t*.054,hit:0,mark:0});if(big){hazards=[];boss=enemies.at(-1);beep(114,.45)}}
function burst(e,n,f){for(let i=0;i<n;i++)fx.push({x:e.x,y:e.y,vx:rnd()*128-64,vy:-rnd()*100,life:.25+rnd()*.35,f:i%3?f:ink,s:1+rnd()*4})}
// Count only the health that a nonlethal hit would have left behind.
function executeTarget(e,threshold){
 if(!perks.finish||!active(e)||e.hp>e.max*threshold)return
 timers.executed=(timers.executed||0)+1
 fx.push({x:e.x,y:e.y-22,life:.42,stamp:8})
 e.hp=0
}
function executionStats(){
 return perks.finish?'<br>Добиваний за забег · '+(timers.executed||0):''
}
function capVolley(){
 if(!perks.caps)return
 timers.caps=(timers.caps||0)+1
}
function launchCap(o,seen=new Set(),left=evos.has('returnable')?5:3){
 const target=nearestLive(o,240,seen)
 if(!target)return false
 shoot(o,angle(o,target),17,22*player.dmg,1,415)
 Object.assign(shots.at(-1),{seen,left,target})
 return true
}
function stomp(p){
 const point={x:p.x,y:p.y}
 fx.push({...point,life:.32,stamp:7})
 ring(point,93,35*p.dmg,gold,null,false,'guard')
 if(evos.has('aftershock'))later(.35,()=>ring(point,125,25*player.dmg,pink,null,false,'guard'))
}
function hit(e,d,canCrit=true,book=false){if(!active(e)||mode!=='play')return;if(canCrit&&e.exposed>t){d*=2;e.exposed=0}else if(canCrit&&perks.crit&&rnd()<perks.crit*.1)d*=2;e.hp-=d;executeTarget(e,e.big?.05:book&&evos.has('exam')?.4:.25);spark(e,d);e.hit=.14;if(e.hp<=0){fx.push({x:e.x,y:e.y,vx:72*rnd()-36,vy:-109,life:.63,eye:true});burst(e,12,'#e62452');burst(e,5,[mint,pink,'#bb75ff',gold,red][e.i]);reward(e)}}
function reward(e,converted=false){score++;loot.push({x:e.x,y:e.y,v:e.big?18:!converted&&rnd()<.009?-1:1});if(id===13&&perks.personal&&score%8===0)cd=Math.max(0,cd-1);if(id===13&&perks.signature&&score%8===0)heal(3);if(e===boss){for(let l of loot)l.pull=true;boss=null;if(e.i===4)end(true)}}
function explosion(p,r,palette=0){
 const duration=r>70?.56:.44
 fx.push({blastFX:true,x:p.x,y:p.y,r,palette,life:duration,duration})
}
function ring(p,r,d,f,palette=null,soundWave=false,style="burst"){for(let o of objects)if(!o.broken&&dist(p,o)<r)breakable(o);let duration=r>160?.62:r>75?.46:.34;if(palette!==null)explosion(p,r,palette);else fx.push({x:p.x,y:p.y,ring:r,life:duration,duration,f,soundWave,style});for(let e of enemies)if(dist(p,e)<r+e.r)hit(e,d)}
function shoot(o,a,typ,d,pierce=1,speed=235){let hand=o===player&&typ===id&&t-ultAt>.1;shots.push({hand,x:o.x,y:o.y,a,typ,d,pierce,speed,life:1.75,seen:new Set()})}
let helpers=[],homing=[]
function active(e){return e.hp>0&&!e.form}
function special(){
 let p=player,list=enemies.filter(active)
 if(id===2){
   for(let e of list){
     let w=e.big?48:25
     if(e.x+w<camX||e.x-w>camX+viewW||e.y+w<camY||e.y-w*2>camY+viewH)continue
     homing.push({x:p.x,y:p.y-20,a:angle(p,e),target:e,speed:Math.max(500,dist(p,e)/.34)})
   }
 }else if(id===3||id===11){
   if(id===3)list=list.sort((a,b)=>dist(p,a)-dist(p,b)).slice(0,8)
   for(let e of list){
     e.cast=null;e.form=id===3?'pretzel':'grade';e.until=t+(id===3?3:5);burst(e,9,id===3?gold:red)
   }
 }else if([7,8,13].includes(id)){
   helpers.push({kind:id,x:p.x,y:p.y-18,start:t,end:t+({7:15,8:20,13:6})[id],last:-1,a:facing<0?Math.PI:0})
 }else return false
 return true
}
function specialsTick(dt){
 for(let e of enemies)if(e.form&&t>=e.until){
   let color=e.form==='grade'?red:gold
   e.form=null;if(e.big){hit(e,e.max*.24,false);if(mode!=='play')return;continue}e.hp=0;burst(e,10,color);reward(e,true)
   if(mode!=='play')return
 }
 homing=homing.filter(h=>{
   let e=h.target
   if(!active(e))return false
   h.a=angle(h,e)
   if(dist(h,e)<=dt*h.speed+e.r){hit(e,90*player.dmg);return false}
   h.x+=cos(h.a)*dt*h.speed;h.y+=sin(h.a)*dt*h.speed;return true
 })
 helpers=helpers.filter(s=>t<s.end)
 for(let s of helpers){
   let origin=s.kind===13?player:s,target=null,best=Infinity
   for(let e of enemies)if(active(e)){
     let r=dist(e,origin)
     if(s.kind===8&&e.musicUntil>t)continue
     if(s.kind===7)r+=dist(e,player)*.7
     if(r<best){best=r;target=e}
   }
   if(s.kind===13){
     if(target)s.a=angle(player,target)
     if(t-s.last>=.2){
       s.last=t
       for(let e of enemies)if(active(e)&&dist(e,player)<220+e.r&&(dist(e,player)<32||cos(angle(player,e)-s.a)>.855)){
         hit(e,16*player.dmg);burst(e,3,'#9bf936')
       }
     }
   }else if(s.kind===7){
     let dest=target&&dist(target,player)<260?target:player
     let a=angle(s,dest),v=clip(dist(s,dest)-(dest===player?55:88),0,dt*165)
     s.walk=v>0;s.left=dest.x<s.x;s.x+=v*cos(a);s.y+=v*sin(a)
     if(target&&dist(s,target)<300&&t-s.last>(perks.personal?.22:.38)){
       s.last=t;s.left=target.x<s.x;shoot(s,angle(s,target),13,27*player.dmg,5,330)
     }
   }else{
     let dest=target||{x:player.x+66*cos(t*4),y:player.y+66*sin(t*4)}
     s.a=angle(s,dest);let v=Math.min(dt*380,dist(s,dest));s.x+=v*cos(s.a);s.y+=v*sin(s.a)
     for(let e of enemies)if(active(e)&&!(e.musicUntil>t)&&dist(s,e)<e.r+27){
       e.musicUntil=t+.42;hit(e,48*player.dmg);if(perks.personal)ring(e,62,20*player.dmg,pink,null,true,'music');burst(e,5,red)
     }
   }
 }
}
function ultimate(){
 if(mode!=='play'||cd>0)return
 cd=24-3*(perks.cool||0);buff=6;ultAt=t;shake=4;beep(920,.25);let p=player;flash=.12
 if(special())return
 if(id===0){immune=6;if(perks.personal)heal(30)}
 if(id===5)for(let e of enemies){let a=angle(p,e);e.x+=cos(a)*130;e.y+=sin(a)*130}
 if(id===10&&perks.personal)for(let j=-3;j<=3;j++)shoot({x:p.x+420,y:p.y+j*50},Math.PI,30,90*p.dmg,999,540)
 if(id===10)for(let i=-5;i<=5;i++)shoot({x:p.x-420,y:p.y+i*43},0,id+20,180*p.dmg,999,540)
 if(id===1)for(let e of enemies.slice(0,14))drop(e);
 if([6,9,12].includes(id))for(let j=0;j<32;j++)shoot(p,j*TAU/32,id,p.dmg*65,5)
 ring(p,id===9?500:125,48*p.dmg,gold,null,false,'super')}
ability.onclick=ultimate;
function drop(e){if(id===1&&perks.personal)frost(e,52,1.1);if(evos.has("construction"))groundFire(e,42);fx.push({x:e.x,y:e.y,house:true,life:.5});ring(e,52,32*player.dmg,gold,0)}
function attack(e){weaponSound();attackAt=t;attackDir=e.x>player.x?1:-1;let p=player,a=angle(p,e),d=p.dmg*(buff>0?1.65:1);fire=[.49,.88,.53,.74,.36,.4,.42,.55,.31,.14,.56,.58,.72,.42][id]/p.rate;
 const sig=perks.signature,point={x:p.x,y:p.y}
 rounds++
 if(id===1){
   drop(e)
   if(sig){let other=enemies.find(m=>m!==e&&m.hp>0);if(other)drop(other)}
 }else if(id===2)shoot(p,a,2,35*d,5,325)
 else if(id===6||id===7){
   ring(p,id===6?99:112,d*23,id===6?mint:pink,null,false,id===6?'slash':'bulbs')
   if(sig&&id===6)later(.15,()=>ring(point,99,d*23,mint,null,false,'slash'))
   if(sig&&id===7)frost(p,112,1)
   if(perks.personal&&id===6&&rounds%3===0)for(let j=-1;j<=1;j++)shoot(p,a+j*.24,6,20*d,3)
   if(evos.has('encore'))ring(p,132,11*d,mint,null,false,'slash')
   if(evos.has('bulbs'))electricBite()
 }else if(id===4){
   if(dist(pet,e)<35){let r=buff>0?85:37;ring(pet,r,d*29,gold,null,false,'bite');if(evos.has("arc"))electricBite();if(sig)frost(pet,r,1);if(perks.personal&&p.move)ring(pet,r,9*d,gold,null,false,'bite')}
   else{fire=.05;attackAt=-1}
 }else if(id===10){
   for(let s of [-1,1]){let o={x:p.x+s*27,y:p.y-16},dir=angle(o,e);shoot(o,dir,10,d*17,2);if(sig)later(.09,()=>shoot(o,dir,10,d*17,2))}
 }else if(id===11){let n=sig?3:2;for(let j=-n;j<=n;j++)shoot(p,a+j*.19,11,d*17,sig?4:2)}
 else{
   let damage=d*([25,0,0,36,0,21,0,0,19,10,0,0,31,20][id])
   shoot(p,a,id,damage,[5,13].includes(id)?5:1,id===3?155:295)
   if(sig&&id===9&&rounds%5===0)shots.at(-1).blast=true
   if(id===5&&perks.personal)shoot(p,a+Math.PI,5,damage,5,295)
   if(sig&&id===5)for(let side of [-1,1])shoot(p,a+side*.25,5,damage,5,295)
   if(sig&&(id===0||id===8))for(let j=1;j<=(id===8?2:1);j++)later(.08*j,()=>shoot(point,a,id,damage,1,295))
 }
}
function hurt(e,damage){
 let p=player
 if(immune>0||mode!=='play')return
 if(perks.guard&&!(timers.guard>t)){timers.guard=t+12;tone(1300,.23,.05,"triangle",124);if(evos.has("guard")){if(e)hit(e,(e.big?120:55)*p.dmg);ring(p,108,32*p.dmg,mint,null,false,'guard')}fx.push({brokenGuard:true,x:p.x,y:p.y-11,life:.38});immune=.66;burst(p,12,mint);return}
 hurtAt=t;shake=5;p.hp-=damage;immune=.66;beep(105);if(p.hp<=0)return end(false);if(perks.spikes)ring(p,110,55*perks.spikes*p.dmg,pink,1)}
// Lock the impact point once. Moving out of the paint always dodges the hit.
let hazards=[],nextStrike
function barrage(dx,dy){
 if(boss){nextStrike=t+3;bossTick(boss);return}
 if(eventId===1||eventId===3){hazards=[];nextStrike=Math.max(nextStrike,t+2);return}
 const p=player
 if(t>=nextStrike&&enemies.some(active)){
   let r=43
   nextStrike=t+(11-5*Math.min(1,t/600))
   let a=Math.atan2(dy,dx),lead=(dx||dy)?Math.min(150,p.speed*(t<75?.52:t<180?.87:1.04)):0
   for(let j of t>210?[0,packIndex%2?1:-1]:[0]){
     let x=clip(p.x+cos(a)*lead-sin(a)*j*101,45,1215)
     let y=clip(p.y+sin(a)*lead+cos(a)*j*101,164,950)
     if(!hazards.some(h=>Math.hypot(x-h.x,y-h.y)<r))hazards.push({x,y,r,due:t+1.12})
   }
   tone(380,.12,.04,'square',720)
 }
 while(hazards.length&&hazards[0].due<=t){
   let h=hazards.shift()
   explosion(h,h.r,3)
   if(dist(p,h)<h.r)hurt(null,18)
 }
}
function tick(dt){
 let p=player;t+=dt;fire-=dt;spawn-=dt;cd-=dt;buff-=dt;immune-=dt;flash-=dt;boost-=dt;
 let dx=(keys.KeyD||keys.ArrowRight?1:0)-(keys.KeyA||keys.ArrowLeft?1:0),dy=(keys.KeyS||keys.ArrowDown?1:0)-(keys.KeyW||keys.ArrowUp?1:0);if(stick){dx=stick.dx;dy=stick.dy}
 const oldX=p.x,oldY=p.y;if(dx)facing=Math.sign(dx);let len=Math.max(1,Math.hypot(dx,dy))*(inBeer()?1.6:1);p.move=!!(dx||dy);p.x=clip(p.x+p.speed*dx/len*dt,55,1205);p.y=clip(p.y+p.speed*dy/len*dt,177,936);
 if(perks.stomp){
   timers.walked=(timers.walked||0)+Math.hypot(p.x-oldX,p.y-oldY)
   if(timers.walked>=250){timers.walked-=250;stomp(p)}
 }
 if(timers.caps>=5&&!(timers.capAt>t)&&launchCap(p)){timers.caps-=5;timers.capAt=t+.14}
 if(mode!=='play')return
 arcadeTick(dt);if(mode!=='play')return;barrage(dx,dy);if(mode!=='play')return;specialsTick(dt);if(mode!=='play')return;passives(dt);if(mode!=='play')return;
 if(eventId!==1&&spawn<=0&&enemies.length<145){spawn=(eventId===0?.33:.66)/(1+t/130);spawnVariant()}
 if(t>=120*(wave+1)&&!boss&&wave<5){wave++;add(wave===5?4:wave-1,true)}
 let target=null,min=1e6;
 for(let e of enemies){
 if(!active(e))continue
 let a=angle(e,eventId===3&&!e.big?angryTarget(e):p),s=(e.frozen>t||eventId===1?0:1)*dt*e.speed;e.hit-=dt;e.mark-=dt;
 if(e.hunter&&eventId!==3&&dist(e,p)>42){
   let lead=Math.min(.83,(dist(e,p)-42)/128)
   a=angle(e,{x:p.x+dx/len*p.speed*lead,y:p.y+dy/len*p.speed*lead})
 }
 if(e.big&&e.cast&&t<e.cast.due+.68)s=0
 if(s>0&&Math.abs(cos(a))>.025)e.faceLeft=cos(a)<0
 e.x=clip(e.x+cos(a)*s,45,1215);e.y=clip(e.y+sin(a)*s,164,950);
 let r=dist(e,p);if(r<min){min=r;target=e}
 if(mode==='play'&&eventId!==1&&(eventId!==3||e.big)&&r<e.r+7&&immune<=0){hurt(e,e.big?35:18);if(mode!=='play')return}
 if(orb&&Math.abs(r-47)<e.r+8&&e.mark<=0)for(let j=0;j<orb;j++){let v=t*3+TAU*j/orb;if(Math.hypot(e.x-p.x-47*cos(v),e.y-p.y-47*sin(v))<e.r+8){hit(e,17*p.dmg);e.mark=.22
 if(evos.has('coil')&&!(timers.coil>t)){
   let other=nearestLive(e,120)
   if(other){zap(e,other,26*p.dmg);timers.coil=t+.4}
 }
 break}}
 }
 if(mode!=='play')return;if(aoe&&boost<0){boost=4;ring(p,145,aoe*26*p.dmg,mint,null,true)}
 if(id===4){let dest=target||p,a=angle(pet,dest),s=Math.min(dist(pet,dest),dt*250);pet.x+=cos(a)*s;pet.y+=sin(a)*s}
 if(target&&fire<=0&&min<Math.min(230,Math.min(viewW,viewH)*.46))attack(target)
 for(let b of shots){b.life-=dt;if(b.life>1.695&&b.typ<20)continue;if(b.typ===2&&perks.signature&&b.life<1.01){
   if(!b.back){b.back=true;b.seen.clear();b.pierce=5}
   b.a=angle(b,p);b.speed=420;if(dist(b,p)<10){b.life=0;continue}
 }
 if(b.typ===17&&active(b.target))b.a=angle(b,b.target)
 breakable(b);b.x+=cos(b.a)*b.speed*dt;b.y+=sin(b.a)*b.speed*dt;
 for(let e of enemies)if(active(e)&&!b.seen.has(e)&&dist(b,e)<e.r+(b.typ>20?23:b.typ===2?13:5)){b.seen.add(e);
 if([0,3,12].includes(b.typ)){if(b.typ===0){mark(b,1);if(evos.has("flame"))groundFire(b,64)}if(b.typ===12&&evos.has("ice"))frost(b,84,1.4);ring(b,b.typ===3?(68):39,b.d,b.typ===3?pink:gold,b.typ===3?1:b.typ===12?2:0);if(b.typ===3&&perks.personal)frost(b,68,1.2);if(b.typ===3&&evos.has("confetti"))for(let j=0;j<6;j++)shoot(b,j*TAU/6,15,b.d*.32);if(b.typ===3&&perks.signature){let loc={x:b.x,y:b.y},rad=68;later(.22,()=>ring(loc,rad,b.d,pink,1))}
 if(b.typ===12){if(perks.personal&&!(timers.melon>t)){heal(1);timers.melon=t+1}let n=perks.signature?16:8;for(let j=0;j<n;j++)shoot(b,j*TAU/n,15,b.d*.48)}}
 else if(b.blast)ring(b,56,b.d*2,gold,4)
 else {
   hit(e,b.d,true,b.typ===11);extraImpact(b,e)
   if(b.typ===13&&evos.has('magnet')){
     if(!b.paid&&!(timers.cash>t)){heal(1);timers.cash=t+1.5;b.paid=true}
     for(let l of loot)if(dist(l,e)<120)l.pull=true
   }
 }
 if(--b.pierce<=0){if(b.typ===2&&perks.signature&&!b.back){b.life=1.01;b.pierce=1}break}}}
 shots=shots.filter(b=>b.life>0&&b.pierce>0);enemies=enemies.filter(e=>e.hp>0);
 for(let l of loot){let r=dist(l,p);if(r<p.range||l.pull||l.v>1){l.pull=true;let a=angle(l,p);l.x+=cos(a)*dt*240;l.y+=sin(a)*dt*240;if(r<12){if(l.v<0)heal(12);else{xp+=l.v;capVolley()}l.v=0;beep(510,.035)}}}
 loot=loot.filter(l=>l.v);if(loot.length>450)loot.shift();
 for(let f of fx){f.life-=dt;if(f.vx!=null){f.x+=f.vx*dt;f.y+=f.vy*dt;f.vy+=310*dt}}
 fx=fx.filter(f=>f.life>0);if(xp>=need&&mode==='play')level()
}
function projectile(b){if(b.life>1.695&&b.typ<20)return;
 if(b.typ===17)return at(b.x,b.y,b.a,()=>pitTile(6,-3,0,37))
 if(b.typ===16)return canArt(b)
 if(b.typ===2)return badge('symbol',b.x,b.y,33,Math.PI/4)
 if(b.typ===11)return badge('book',b.x,b.y,31,b.a+t*7)
 if(b.hand&&b.typ!==10){let u=Math.max(0,1-(1.695-b.life)/.32);b={...b,x:b.x+Math.sign(cos(b.a))*39*u,y:b.y-24*u}}
 if(b.typ===6)return effect(7,b.x,b.y,35,b.a)
 if(b.typ===10)return flag(b.x,b.y)
 if(b.typ===9)return tweet(b.x,b.y,b.a)
 if(b.typ===13)return effect(8,b.x,b.y,26,t*6)
 if([0,3,12].includes(b.typ)){let n=Math.min(16,Math.floor((1.695-b.life)*100));for(let j=1;j<n;j++){let v=j*3;R(b.x-cos(b.a)*v,b.y-sin(b.a)*v+sin(v+t*29)*2,2,2,j%2?white:gold)}}
 c.save();c.translate(Math.round(b.x),Math.round(b.y));c.rotate(b.typ>20?0:b.a+t*7);switch(b.typ){
case 0:item(0,0,10,19);break;
case 3:item(1,0,16,32);break;
case 12:item(2,0,12,24);break;
case 5:item(3,0,7,23);break;
case 8:R(-15,-8,30,16,ink);R(-13,-6,26,12,'#70318d');R(-13,-6,26,2,pink);label(['WTF','LIFE','BIG','COOL'][Math.abs(Math.floor(b.a*9))%4],0,4,10,white);break;
case 30:item(14,0,15,79,cos(b.a)<0);break;
default:dot(0,0,3,ink);dot(0,0,2,b.typ===15?black:gold)}c.restore()}
function render(){
 let p=player
 const top=155-Math.min(H*.42/worldScale,350)
 camX=viewW>=1260?(1260-viewW)/2:clip(p.x-viewW/2,0,1260-viewW)
 camY=clip(p.y-viewH*.525,top,Math.max(top,1000-viewH))
 // Quantize the camera and apply shake before painting the complete viewport.
 camX=Math.round(camX*worldScale+Math.sin(clock*120)*shake*.6)/worldScale
 camY=Math.round(camY*worldScale+Math.cos(clock*97)*shake*.6)/worldScale
 shake*=.84
 background()
 c.save();c.scale(worldScale,worldScale);c.translate(-camX,-camY);floor();drawGroundFX()
 const inView=o=>o.x>camX-100&&o.x<camX+viewW+100&&o.y>camY-100&&o.y<camY+viewH+100
 for(let m of fx)if(m.mine&&inView(m))mineArt(m)
 for(let l of loot)if(inView(l))crystal(l)
 for(let f of fx)if(f.ring)shockwave(f)
 for(let f of fx)if(f.blastFX&&inView(f))drawBlast(f)
 bossFloor()
 for(let h of hazards)warning(h)
 stage(p,inView);bossFront();drawSpecial()
 if(hazards.length&&hazards.some(h=>dist(h,p)<h.r)){
   let x=p.x,y=p.y-78
   R(x-41,y-12,82,18,ink);R(x-39,y-10,78,14,'#bb1233')
   type('УХОДИ!',x,y+1,12,white)
 }
 for(let b of shots)projectile(b)
 for(let f of fx){if(f.ring||f.mine||f.blastFX)continue;if(f.stamp)skillStamp(f);else if(f.brokenGuard)guardBreak(f);else if(f.arc){perkEffect(f)}else if(f.value){flashHit(f)}else if(f.chunk!=null){let [w,h]=sizes.mon[f.chunk][0];at(f.x,f.y,f.life*13,()=>{c.drawImage(sheets.mon,8+f.j*43,160*f.chunk+158-h*.7,34,32,-7,-7,14,14)})}else if(f.eye){dot(f.x,f.y,4,red);dot(f.x,f.y,3,white);dot(f.x+1,f.y,2,ink)}else if(f.house){let y=f.y-38-Math.max(0,f.life-.32)*270;item(15,f.x,y+49,71)}else R(f.x,f.y,f.s,f.s,f.f)}
 c.restore();
 if(flash>0)R(0,0,W,H,'#fff8')
 hud(p);eventHUD()
 if(helpers.length){
   let remain=Math.ceil(Math.max(...helpers.map(s=>s.end-t)))
   type(({7:'ЛИНАР',8:'STONES',13:'ДЫМ'})[id]+' · '+remain+' с',9,H-12,12,mint,'left')
 }
 if(eventId<0&&!notices.length)banter();if(t<2.6)type(W<450?"Свайп — бег · двойной тап — спецприём":"Двигайся и собирай крышки",W/2,H*.80,11)
 if(stick){dot(stick.x,stick.y,24,'#17143466');let k=17/Math.max(17,Math.hypot(stick.dx,stick.dy));dot(stick.x+k*stick.dx,stick.y+k*stick.dy,9,'#ffffffaa')}
 if(buff>4.1&&eventId<0&&!notices.length){let msg=roster[id][3];tear(W/2-120,H*.23-14,240,31,ink,gold);type(msg,W/2,H*.23,Math.min(12,348/msg.length),white);type('СУПЕРСПОСОБНОСТЬ',W/2,H*.23+12,9,gold)}
 let txt=cd>0?Math.ceil(cd)+'':'★';if($('seconds').textContent!==txt){$('seconds').textContent=txt;ability.className=cd>0?'':'go';ability.ariaLabel=ability.title='Суперспособность · '+roster[id][3]}
}
onkeydown=e=>{keys[e.code]=1;if(e.repeat)return;if(!ready)return;if(mode==='menu'){unlock();if(e.code==='ArrowRight')select(id+1);if(e.code==='ArrowLeft')select(id-1);if(e.code==='Enter'){e.preventDefault();start()}}else if(e.code==='Escape'||e.code==='KeyP')hold();else if(e.code==='Space'&&mode==='play'){e.preventDefault();ultimate()}}
onkeyup=e=>delete keys[e.code];const canvas=$('world'),presses=new Map()
let lastTap=null
function resetTouches(){presses.clear();lastTap=null;stick=null}
canvas.onpointerdown=e=>{
 if(mode!=='play'||e.button!==0)return
 canvas.setPointerCapture(e.pointerId)
 const canTap=!stick||presses.get(stick.id)?.drag
 if(!canTap){lastTap=null;for(let tap of presses.values())tap.block=true}
 presses.set(e.pointerId,{x:e.clientX,y:e.clientY,time:e.timeStamp,block:!canTap})
 if(!stick)stick={id:e.pointerId,x:e.clientX/S,y:e.clientY/S,dx:0,dy:0}
}
canvas.onpointermove=e=>{
 const tap=presses.get(e.pointerId)
 if(!tap)return
 if(Math.hypot(e.clientX-tap.x,e.clientY-tap.y)>12&&!tap.drag){tap.drag=true;lastTap=null}
 if(stick?.id===e.pointerId){
   stick.dx=e.clientX/S-stick.x;stick.dy=e.clientY/S-stick.y
 }
}
canvas.onpointerup=e=>{
 const tap=presses.get(e.pointerId)
 if(!tap)return
 presses.delete(e.pointerId)
 if(stick?.id===e.pointerId)stick=null
 if(mode!=='play'||tap.block||tap.drag||e.timeStamp-tap.time>230||Math.hypot(e.clientX-tap.x,e.clientY-tap.y)>12){
   lastTap=null;return
 }
 if(lastTap&&e.timeStamp-lastTap.time<=330&&Math.hypot(lastTap.x-tap.x,lastTap.y-tap.y)<=44){
   lastTap=null;ultimate()
 }else lastTap={x:tap.x,y:tap.y,time:e.timeStamp}
}
canvas.onlostpointercapture=canvas.onpointercancel=e=>{
 if(!presses.delete(e.pointerId))return
 if(stick?.id===e.pointerId)stick=null
 lastTap=null
}
let last=0;function frame(ms){musicTick();
 let dt=Math.min(.06,(ms-last)/1000);last=ms;clock+=dt
 if(mode==='menu')lobby()
 else{
 if(stop>0){stop-=dt;dt=0}
 if(slow>0){slow-=dt;dt*=.35}
 while(dt>0&&mode==='play'){tick(Math.min(dt,.02));dt-=.02}
 if(mode==='finish'){for(let f of fx){f.life-=dt;if(f.vx!=null){f.x+=f.vx*dt;f.y+=f.vy*dt;f.vy+=310*dt}}fx=fx.filter(f=>f.life>0);if(clock-finishAt>1.48)results(winning)}
 render()
 }
 requestAnimationFrame(frame)
}
