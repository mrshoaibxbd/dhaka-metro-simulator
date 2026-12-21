const $=id=>document.getElementById(id),names='Uttara North|Uttara Center|Uttara South|Pallabi|Mirpur 11|Mirpur 10|Kazipara|Shewrapara|Agargaon|Bijoy Sarani|Farmgate|Karwan Bazar|Shahbag|Dhaka University|Bangladesh Secretariat|Motijheel'.split('|'),km=[0,1.6,2.9,5.5,6.7,7.5,8.5,9.5,11.73,13.3,14.5,15.6,17.1,18,19.2,20.1]
let i=0,dir=1,d=0,v=0,p=0,doors=false,auto=false,paused=false,sound=true,rate=1,t=0,wait=0,weather=0,zoom=1,ctx,em=false,openAmt=0,served=true
function tone(f,len=.2,g=.045){if(!sound||!window.AudioContext)return;ctx??=new AudioContext();ctx.resume();let o=ctx.createOscillator(),a=ctx.createGain();o.frequency.value=f;o.connect(a);a.connect(ctx.destination);a.gain.value=g;a.gain.exponentialRampToValueAtTime(.0001,ctx.currentTime+len);o.start();o.stop(ctx.currentTime+len)}
const bell=()=>{tone(740,.6);setTimeout(()=>tone(988,.7),160)},horn=()=>[293,370,440].forEach(f=>tone(f,1,.08))
function btn(parent,id,name,path,fn,cl=''){let el=document.createElement('button');el.id=id;el.className=cl;el.title=name;el.setAttribute('aria-label',name);el.innerHTML='<svg viewBox="0 0 24 24"><path d="'+path+'"/></svg>'+(parent==='drive'||id==='map'?'<span>'+name+'</span>':'');el.onclick=()=>{fn();el.blur()};$(parent).append(el)}
document.querySelector('nav').id='nav'
function show(title,html){$('title').textContent=title;$('body').innerHTML=html;$('panel').showModal()}
$('close').onclick=()=>$('panel').close()
function jump(n){i=n;if(!n)dir=1;if(n===15)dir=-1;d=v=p=wait=0;served=true;openAmt=0;auto=doors=em=paused=false;$('panel').close()}
function map(){show('MRT Line 6','<p>Select a station to start there.</p><div id=list>'+names.map((n,k)=>'<button onclick="jump('+k+')" class="'+(i===k?'on':'')+'">'+(k+1)+' · '+n+'</button>').join('')+'</div>')}
btn('nav','map','Route','M2 5L9 2 15 5 22 2V19L15 22 9 19 2 22ZM9 2V19M15 5V22',map)
btn('nav','sun','Environment','M17 12A5 5 0 1 1 7 12A5 5 0 1 1 17 12M12 1V5M12 19V23M1 12H5M19 12H23M4 4L7 7M17 17L20 20M4 20L7 17M17 7L20 4',()=>show('Environment','<p>Light & weather</p><div class=row>'+['Day','Dusk','Night','Rain'].map((x,k)=>'<button onclick="weather='+k+';$(\'panel\').close()">'+x+'</button>').join('')+'</div><p>Simulation speed</p><div class=row>'+[1,2,4,8].map(x=>'<button onclick="rate='+x+';$(\'panel\').close()">'+x+'×</button>').join('')+'</div><p>Camera</p><div class=row><button onclick="zoom=1;$(\'panel\').close()">Wide</button><button onclick="zoom=1.4;$(\'panel\').close()">Close</button></div>'))
btn('nav','audio','Sound','M3 9H7L12 4V20L7 15H3ZM15 8Q19 12 15 16M18 4Q26 12 18 20',()=>{sound=!sound;tone(550)})
btn('nav','pause','Pause / Resume','M8 4V20H6V4ZM18 4V20H16V4Z',()=>paused=!paused)
btn('nav','full','Fullscreen','M3 9V3H9M15 3H21V9M3 15V21H9M15 21H21V15',async()=>{try{document.fullscreenElement?await document.exitFullscreen():await document.documentElement.requestFullscreen()}catch{show('Fullscreen','Use your browser’s fullscreen command.')}})
btn('nav','help','Controls','M22 12A10 10 0 1 1 2 12A10 10 0 1 1 22 12M9 9C9 4 17 6 15 10L12 13V15M12 17V19',()=>show('Driver controls','<p>W / S　Increase power or brake one notch per tap. Zero coasts. The safety system brakes at each platform.</p><p>D　Open, then close doors at every stop.<br>A　Automatic driving and boarding<br>H　Horn　 •　 Space　Emergency stop<br>P　Pause　 •　 M　Sound　 •　 R　Route</p><p>Use the sun for weather, zoom and time speed. Reverse at a platform with the train stopped.</p><div class=row><button onclick="jump(0)">Restart</button><button '+(d||v||!names[i-dir]?'disabled':'')+' onclick="if(names[i-dir])dir*=-1;auto=false;p=0;$(\'panel\').close()">Reverse</button></div>'))
function power(n){if(doors||openAmt||em||!served)return;auto=false;p=Math.max(-4,Math.min(4,p+n));tone(240,.08)}
function door(){if(v||d)return;auto=false;p=0;doors=!doors;served=true;bell()}
btn('drive','auto','Auto','M4 6H20V19H4ZM12 6V2M8 10V14M16 10V14M1 10V15M23 10V15',()=>{auto=!auto;p=0;wait=0;tone(620)})
btn('drive','door','Doors','M3 21V3H21V21ZM12 3V21M8 10V14M16 10V14',door)
btn('drive','horn','Horn','M3 9H8L16 4V20L8 15H3ZM6 15L8 21H11L10 16M19 8Q24 12 19 16',horn)
btn('drive','stop','E-Stop','M8 2H16L22 8V16L16 22H8L2 16V8ZM12 6V14M12 16V18',()=>{em=!!v;p=0;auto=false;tone(130,.6)},'red')
btn('drive','brake','Brake','M20 12A8 8 0 1 1 4 12A8 8 0 1 1 20 12M8 12H16',()=>power(-1))
btn('drive','go','Power','M5 13L12 6L19 13M5 20L12 13L19 20',()=>power(1),'go')
onkeydown=e=>{if($('panel').open)return;let key=({w:'go',s:'brake',h:'horn',d:'door',a:'auto',p:'pause',m:'audio',r:'map',' ':'stop',arrowup:'go',arrowdown:'brake'})[e.key.toLowerCase()];if(key){e.preventDefault();if(!e.repeat||['go','brake'].includes(key))$(key).click()}}
$('track').innerHTML='<i id=fill></i>'+names.map((n,k)=>'<div class=stop title="'+n+'" onclick="jump('+k+')"><span></span></div>').join('')
const lengthM=()=>Math.abs(km[i+dir]-km[i])*1000
function step(dt){
t+=dt;openAmt=Math.min(1,Math.max(0,openAmt+(doors?dt:-dt)*1.6))
let left=lengthM()-d
if(auto&&!em){if(!served||doors){wait+=dt;if(!doors){doors=true;bell()}if(wait>5){served=true;doors=false;bell();wait=0}}p=doors||openAmt?0:4}
if(doors||openAmt||!served)return
let old=v;v=Math.max(0,Math.min(27.78,v+dt*(em?-2.6:p*.32-.045),Math.sqrt(2.3*left)))
if(!v&&em)em=false
d+=dt*(old+v)/2
if(lengthM()-d<.08){i+=dir;d=v=p=0;served=false;em=false;bell();if(!names[i+dir])dir*=-1}
}
function ui(){
let left=lengthM()-d,txt=(id,x)=>{if($(id).textContent!==x)$(id).textContent=x}
txt('place',names[i]);txt('speed',String(Math.round(v*3.6)).padStart(2,'0'));$('meter').style.setProperty('--v',v*3.6+'%')
txt('next','NEXT STOP · '+(left>=1000?(left/1000).toFixed(2)+' km':Math.ceil(left)+' m'));txt('dest',names[i+dir])
txt('state',paused?'Paused':em?'Emergency braking':doors?'Doors open':openAmt?'Closing doors':!served?'Open doors to board':v&&v*v>=2.3*left-.2?'Station braking':p>0?'Power '+p:p<0?'Brake '+(-p):v?'Coasting':'Ready to depart')
txt('direction','MRT 6　'+(dir===1?'Motijheel':'Uttara North')+' bound');txt('mode',(auto?'Auto':'Manual')+' · '+rate+'×')
txt('clock',['☀  09','◒  17','☾  20','☂  14'][weather].slice(0,3)+new Date((([9,17,20,14][weather]*3600+900)+t)*1000).toISOString().slice(11,19))
for(let [id,val] of Object.entries({auto,door:doors,pause:paused,stop:em}))$(id).classList.toggle('on',val)
$('audio').style.opacity=sound?1:.45;$('pause').querySelector('path').setAttribute('d',paused?'M6 3L21 12 6 21Z':'M8 4V20H6V4ZM18 4V20H16V4Z')
let q=i+dir*d/lengthM();$('fill').style.width=q/15*92+'%'
document.querySelectorAll('.stop').forEach((el,k)=>{el.className='stop'+(k<=q?' done':'')+(k===i?' here':'');txtStop(el,[0,15,3,5,8,10,12].includes(k)&&(innerWidth>1050||![3,10,12].includes(k))?names[k]:'')})
}
function txtStop(el,s){if(el.firstChild.textContent!==s)el.firstChild.textContent=s}
let motor,volume
function hum(){
if(!ctx)return
if(!motor){motor=ctx.createOscillator();volume=ctx.createGain();motor.type='triangle';volume.gain.value=0;motor.connect(volume);volume.connect(ctx.destination);motor.start()}
motor.frequency.setTargetAtTime(52+v*6,ctx.currentTime,.12)
volume.gain.setTargetAtTime(sound&&!paused&&!$('panel').open?Math.min(.026,v*.003):0,ctx.currentTime,.09)
}
setInterval(hum,100)
