let c=$('logo').getContext('2d'),W,H,Y
const ink='#12283b',white='#fffced',green='#008660',red='#f23446',R=(x,y,w,h,col)=>{c.fillStyle=col;c.fillRect(Math.round(x*2)/2,Math.round(y*2)/2,Math.ceil(w*2)/2,Math.ceil(h*2)/2)},rand=n=>Math.abs(Math.sin(n*234.744+17)*8736)%1
function oval(x,y,w,h,col){for(let j=-h;j<=h;j++){let a=Math.round(w*Math.sqrt(1-j*j/h/h));R(x-a,y+j,2*a+1,1,col)}}
function line(x,y,X,B,col,s=1){let n=Math.max(1,Math.abs(X-x),Math.abs(B-y));for(let j=0;j<=n;j++)R(x+(X-x)*j/n,y+(B-y)*j/n,s,s,col)}
R(2,1,16,17,white);R(4,0,12,2,white);R(3,4,14,8,green);R(4,5,12,5,ink);R(2,13,16,2,red);R(4,14,3,2,ink);R(13,14,3,2,ink);R(6,2,8,1,green);line(5,18,2,21,white,2);line(13,18,16,21,white,2);R(5,20,10,1,white)
let canvas=$('world');c=canvas.getContext('2d')
function cloud(x,y,s){
for(let k=0;k<3;k++)for(let j=0;j<10;j++){let a=Math.round((5+rand(j)*10)*s),b=Math.round((2+Math.sin(j*.35)*rand(j+11)*21)*s);oval(x+j*7*s,y-b+k*-3,a,b,['#addef4','#e2f5fc','#fffef5'][k])}
}
function tree(x,y,s,n){
R(x-1,y-s,3,s,'#424840')
for(let j=0;j<12;j++){let a=x+(rand(n+j)-.5)*s,b=y-s+rand(j+n+23)*s*.48,r=3+Math.floor(rand(j)*s*.3);oval(a,b,r,r,'#104948');oval(a,b-3,r,r,'#177050');oval(a-1,b-5,r-1,r-2,j%2?'#49a54d':'#87c746')}
}
function palm(x,y,s){
for(let j=0;j<s;j++)R(x+Math.sin(j/s*2)*4,y-j,3,1,j%4?'#624538':'#96613d')
for(let a=-4;a<=4;a++){for(let j=0;j<25;j++){let u=x+5+j*a*.33,b=y-s-j*(1.9-Math.abs(a)*.32)+j*j*.054;R(u,b,3,2,'#093f39');if(j%2)line(u,b,u+a,b+7-j*.16,a%2?'#18613d':'#348c43',2)}}
}
function tower(x,b,w,h,n,far){
let y=b-h,col=far?'#71b3c6':['#ffd2a2','#e9ebda','#ecaa88','#b3dadb','#ffd991'][n%5],shade=far?'#599db6':'#817f89'
R(x,y,w,h,col);R(x,y,w*.31,h,shade);R(x-1,y,w+2,2,shade);R(x+3,y-4,6,4,shade)
if(n%3===1)R(x+w-5,y-12,1,12,shade)
for(let j=4;j<h;j+=7){for(let z=2;z<w-2;z+=5)R(x+z,y+j,3,4,weather===2&&rand(j*z+n)>.56?'#fff2a3':far?'#579bb4':z<w*.31?'#435c78':'#527e96');if(!far&&n%2)R(x+w*.31,y+j+4,w*.7,1,'#fff1d9')}
}
function flag(x,y){
R(x,y,2,46,ink);R(x,y,1,46,white)
for(let j=0;j<29;j++){let a=y+2+Math.round(Math.sin(j*.25-t*3)*1.5);R(x+j+2,a,1,17,'#00664d');if(Math.abs(j-13)<=5){let r=Math.round(Math.sqrt(25-(j-13)**2));R(x+j+2,a+8-r,1,2*r+1,red)}}
}
function landmark(k,x,b){
let brick='#bc6043'
if(k===0){flag(x,b-65);return}
if(k===1||k===2){for(let j=0;j<4;j++)tower(x+j*22,b,20,40+j*5,3,false);return}
if(k===9){R(x-50,b-32,112,32,'#dda77e');R(x-24,b-53,57,53,'#c68e71');oval(x+5,b-31,14,14,'#624a48');for(let j of [-43,38])for(let a=0;a<18;a++)R(x+j-a/2+8,b-26+a,a+1,1,'#664e48');return}
if(k===13){for(let j=-2;j<=2;j++){let u=x+j*22,h=j?31:46;R(u,b-h,22,h,brick);oval(u+11,b-h,10,8,'#823e38');R(u+10,b-h-13,2,7,ink);for(let a=4;a<20;a+=7){oval(u+a,b-h+9,2,4,ink);R(u+a-2,b-h+8,5,15,ink)}}return}
if(k===8||k===12||k===14){R(x-55,b-33,110,33,k===12?'#ebae72':'#f8eed8');for(let a=-50;a<53;a+=8)R(x+a,b-28,4,24,'#476379');R(x-58,b-35,116,4,'#ba7055');flag(x,b-68);return}
if(k===15||k===11){for(let a=0;a<3;a++){let h=[58,87,69][a];R(x+a*26,b-h,25,h,'#276182');for(let j=2;j<h;j+=4)R(x+a*26,b-h+j,22,3,'#62b7ca')}return}
if(k===5||k===10){R(x-60,b-25,120,6,'#536779');for(let j=-60;j<60;j+=5)R(x+j,b-31,1,6,ink);R(x-60,b-31,120,1,ink);line(x-60,b-24,x-78,b,ink,4);return}
for(let a=0;a<5;a++){R(x+a*15,b-16,15,16,brick);R(x+a*15,b-17,15,5,a%2?green:'#ffce53');R(x+a*15+3,b-11,9,11,ink)}
}
function train(x,y){
for(let j=5;j>=0;j--){
let a=x-149-j*155
if(a<-160)continue
R(a-7,y-28,10,22,ink);R(a+7,y-6,130,7,ink)
for(let u of [12,22,118,128]){oval(a+u,y,4,4,ink);oval(a+u,y,2,2,'#536374')}
R(a+5,y-41,128,5,'#596e7a');R(a+9,y-43,44,4,'#c1d0ce');R(a+74,y-43,42,4,'#ccd4ce')
for(let u=12;u<50;u+=3)R(a+u,y-42,1,2,'#637780')
if(j%2){line(a+53,y-43,a+68,y-51,ink,2);line(a+68,y-51,a+51,y-58,ink);R(a+42,y-59,22,2,ink)}
for(let z=0;z<35;z++){let w=j?149:149-Math.max(0,Math.floor((22-z)*.41),z-30);R(a,y-39+z,w,1,ink);if(z>0&&z<34)R(a+1,y-39+z,w-2,1,z<3?'#d5e5e1':z<7?white:z<10?green:z<23?'#e7f0eb':z<25?red:z<29?green:z<31?'#8caaac':'#d1d9d6')}
for(let u=5;u<(j?145:123);u+=34){
R(a+u,y-31,15,25,'#607580');R(a+u+1,y-30,13,24,'#c6d5d4')
for(let q of [2,9]){R(a+u+q,y-28,4,10,ink);R(a+u+q,y-27,3,5,'#37627a')}
R(a+u+7-Math.round(openAmt*6),y-30,1+Math.round(openAmt*12),24,ink)
if(u<110){R(a+u+17,y-29,14,12,ink);R(a+u+18,y-28,12,8,'#315771');line(a+u+19,y-21,a+u+25,y-28,'#53859b',2);R(a+u+24,y-28,1,11,ink);R(a+u+18,y-28,12,.5,'#82ccdb');R(a+u+17,y-16,14,.5,'#abc3cd')}
}
R(a+2,y-36,131,.5,'#ffffff');R(a+2,y-9,135,.5,'#7a898e')
for(let u=5;u<120;u+=34){R(a+u+1,y-26,13,.5,'#b5edff55');R(a+u+5,y-17,1,1.5,'#455a6b');R(a+u+9,y-17,1,1.5,'#455a6b')}
if(!j){for(let z=0;z<14;z++)R(a+128,y-34+z,10+Math.floor(z*.45),1,z<3?'#172332':'#102136');line(a+133,y-30,a+138,y-22,'#426580',2);R(a+130,y-33,6,1,'#ffc85b');R(a+140,y-14,7,4,ink);R(a+142,y-13,5,2,'#fff99d');R(a+129,y-25,1,19,ink)}
}}
function draw(){
let w=canvas.clientWidth,h=canvas.clientHeight,scale=Math.min(h/225,Math.max(w/550,h/280))*Math.min(zoom,h/194/Math.min(h/225,Math.max(w/550,h/280)))
W=Math.round(w/scale);H=Math.round(h/scale);if(canvas.width!==2*W||canvas.height!==2*H){canvas.width=2*W;canvas.height=2*H;c.scale(2,2)}
Y=Math.floor(H*.754);let b=Y-47,m=(km[i]*1000+dir*d),f=d/lengthM(),k=f<.5?i:i+dir,travel=dir*m
let grad=c.createLinearGradient(0,0,0,b);grad.addColorStop(0,['#359bdf','#915fa2','#0c1532','#55728e'][weather]);grad.addColorStop(1,['#bef2f6','#ffbe78','#375681','#b1c9ce'][weather]);R(0,0,W,H,grad)
if(weather===2)for(let j=0;j<80;j++)R(rand(j)*W,rand(j+1)*b,1,1,white)
oval(W*.73,b*.33,17,17,'#fff3ae');oval(W*.73,b*.33,14,14,white)
if(weather!==2)for(let j=0;j<9;j++)cloud(((j*113-t*1.1-travel*.017)%(W+140)+W+140)%(W+140)-110,b*(.32+rand(j+4)*.46),.42+rand(j)*.84)
for(let j=0;j<7;j++){let x=(W*.44+j*8+t*3)%W,y=b*.27+Math.sin(j*6.7)*5+j%3*3;line(x-3,y-2,x,y,ink);line(x,y,x+3,y-2,ink)}
for(let layer of [0,1]){
let off=travel*(layer?.14:.054),stride=layer?26:15
for(let j=-2;j<W/stride+2;j++){let n=Math.floor(off/stride)+j,x=j*stride-off%stride+(off%stride<0?-stride:0),r=Math.abs(n+101)
let ht=([21,32,36,52,61,48,64,56,38,29,63,72,26,23,55,83][k])*(.35+rand(n+7)*.8)
if(layer&&rand(n+2)<[.78,.6,.52,.23,.11,.25,.05,.08,.42,.7,.1,.1,.8,.77,.38,.05][k])continue
tower(x,b,stride-2,Math.round(ht*(layer?.84:1)),r,!layer)
}}
if(k<3){campus(m,b);flag(Math.min(W-34,W*.89),b-54)}else landmark(k,W*.63+(f<.5?-d:lengthM()-d)*.24,b)
for(let j=-2;j<W/12+3;j++)tree(j*12-((travel*.26%12+12)%12),b+3,7+j*j%6,j)
if(k<3||k===9){R(0,b+3,W,H,'#38acbd');for(let j=0;j<250;j++)R((rand(j)*W+t*3)%W,b+4+rand(j+10)*37,rand(j+4)*15,1,j%2?'#87dfda':'#22869f')}
else{R(0,b+3,W,H,'#59667a');for(let j=0;j<12;j++){let x=((j*81-t*15-travel*.4)%W+W)%W;R(x,b+8,25,9,[red,green,white][j%3]);R(x+1,b+9,22,4,ink)}}
for(let j=-1;j<W/137+2;j++){let x=j*137-((travel*.52%137+137)%137);tree(x,Y+6,27,j);if(k<4||k===12||k===13)palm(x+23,Y+6,69+j%3*7)}
if(weather) {R(0,0,W,H,['','#aa36453b','#04153388','#23405c44'][weather]);if(weather===2)for(let j=0;j<70;j++)R(rand(j)*W,b-rand(j+21)*24,2,1,'#ffd590')}
for(let j=-1;j<W/180+2;j++){let x=j*180-((travel*1.65%180+180)%180);R(x,Y-97,3,98,'#345267');R(x,Y-96,1,96,'#85949b');line(x,Y-93,x+26,Y-64,ink);R(x,Y-66,32,2,ink);R(x+25,Y-66,2,7,ink);line(x,Y-86,x+90,Y-78,ink);line(x+90,Y-78,x+180,Y-86,ink);for(let z=0;z<180;z+=45)R(x+z,Y-78,1,19,'#485662')}
R(0,Y-59,W,1,ink)
let sx=W*.14+(f<.5?-d:lengthM()-d)*1.65
platform(k,sx)
train(Math.round(W*.81),Y)
R(0,Y+4,W,3,'#85939e');R(0,Y+7,W,7,ink)
for(let j=-1;j<W/10+2;j++)R(j*10-travel*1.65%10,Y+8,6,3,'#886f62')
R(0,Y+13,W,5,'#dbd5be');R(0,Y+18,W,4,'#889399');R(0,Y+22,W,8,'#354656');R(0,Y+30,W,3,'#697876')
for(let j=-1;j<W/146+2;j++){let x=j*146-travel*1.65%146;R(x,Y+14,2,8,'#60636a');R(x,Y+32,29,90,'#535e65');R(x+6,Y+33,19,90,'#988f81');for(let q=0;q<10;q++)R(x-13+q,Y+33+q,55-q*2,1,'#46515b')}
for(let j=-2;j<W/19+3;j++)tree(j*19-travel*2.1%19,H+23,22+Math.floor(rand(j)*12),j)
if(weather===3)for(let j=0;j<300;j++){let x=rand(j)*W,y=(rand(j+11)*H+t*185)%H;line(x,y,x-2,y+6,'#d2f2ff88')}
}
let last=0
function loop(now){let delta=Math.min(.1,(now-last)/1000)*rate;last=now;if(!paused&&!$('panel').open)while(delta>0){step(Math.min(.025,delta));delta-=.025}draw();ui();requestAnimationFrame(loop)}
requestAnimationFrame(loop)
