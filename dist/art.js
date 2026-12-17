const $=id=>document.getElementById(id),ctx=$('world').getContext('2d'),ink='#211735',gold='#ffd443',white='#fff7e2',skin='#ffbe86',red='#ff474c',mint='#55efce',pink='#ff4693',blue='#469bf8',dark='#36223e',brown='#763930',blond='#eab262',black='#282239';
let c=ctx,W,H,S,clock=0;
function R(x,y,w,h,f){c.fillStyle=f;c.fillRect(Math.round(x),Math.round(y),Math.round(w),Math.round(h))}
function dot(x,y,r,f){for(let j=-r;j<=r;j++){let w=Math.round(Math.sqrt(r*r-j*j));R(x-w,y+j,2*w+1,1,f)}}
function label(t,x,y,size=9,f=white){c.font='900 '+size+'px Arial';c.textAlign='center';c.fillStyle=ink;c.fillText(t,x+1,y+1);c.fillStyle=f;c.fillText(t,x,y)}
function art(w,h,draw){let a=document.createElement('canvas'),old=c;a.width=w;a.height=h;c=a.getContext('2d');draw();c=old;return a}
function put(a,x,y,k=1){c.drawImage(a,Math.round(x-a.width*k/2),Math.round(y-a.height*k/2),a.width*k,a.height*k)}
const hair=['#68322a','#632e3c','#98442c','#432839',blond,'',brown,'#5d3134',blond,'#633326','#492d29',blond,black,'#603834'],shirt=[black,'#833055',white,black,pink,white,'#c7af92',white,'#7dbdef',black,'#cafa27',black,black,'#879499'];
const outline='#1b1225',steel='#536079',shine='#fff3be';
function path(d,f,b=outline,w=2){let p=new Path2D(d);c.lineJoin='round';c.lineCap='round';if(b){c.lineWidth=w;c.strokeStyle=b;c.stroke(p)}if(f){c.fillStyle=f;c.fill(p)}}
function line(d,f,w=1){path(d,null,f,w)}
function oval(x,y,a,b,f,s=outline,w=1.6){c.beginPath();c.ellipse(x,y,a,b,0,0,Math.PI*2);if(s){c.strokeStyle=s;c.lineWidth=w;c.stroke()}c.fillStyle=f;c.fill()}
function ramp(x,y,u,v,...colors){let g=c.createLinearGradient(x,y,u,v);colors.forEach((f,i)=>g.addColorStop(i/(colors.length-1),f));return g}
function at(x,y,r,fn){c.save();c.translate(x,y);c.rotate(r);fn();c.restore()}
const letters=['001111100/001001100/001001100/011001100/011001100/111111111/110000011','111111/110000/110000/111110/110000/110000/111111','11011011/11011011/01111110/00111100/01111110/11011011/11011011','110011/110011/110011/011111/000011/000011/111110','111110/110011/110011/111110/110000/110000/110000','110011/110011/110011/111111/110011/110011/110011','11000011/11000011/11000011/11110011/11001011/11001011/11110011','1100011/1100111/1101111/1111011/1110011/1100011/1100011'];
c=$('logo').getContext('2d');for(let pass=0;pass<2;pass++){let x=5;for(let l of letters){let rows=l.split('/');rows.forEach((s,j)=>[...s].forEach((b,k)=>{if(+b){let u=x+2*k,v=5+j*2;if(!pass)R(u-2,v-2,6,9,ink);else{R(u,v,2,4,'#e25329');R(u,v,2,2,j<1?white:j<4?'#ffe96b':'#ffb32d')}}}));x+=rows[0].length*2+3}R(x-14,0,10,4,ink);R(x-12,1,6,2,gold)}c=ctx;
