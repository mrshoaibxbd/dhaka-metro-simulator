const bn='উত্তরা উত্তর|উত্তরা সেন্টার|উত্তরা দক্ষিণ|পল্লবী|মিরপুর ১১|মিরপুর ১০|কাজীপাড়া|শেওড়াপাড়া|আগারগাঁও|বিজয় সরণি|ফার্মগেট|কারওয়ান বাজার|শাহবাগ|ঢাকা বিশ্ববিদ্যালয়|বাংলাদেশ সচিবালয়|মতিঝিল'.split('|')
function lettering(s,x,y,size,col,max,font='monospace'){
 c.fillStyle=col;c.font='bold '+size+'px '+font;c.textAlign='center';c.fillText(s,x,y,max)
}
function campus(m,b){
 let scale=Math.min(1.25,(b-15)/103,W/178),x=W*(W<350?.54-.035*Math.sin(m/660):.685-.082*Math.sin(m/660)),lit=weather===2
 c.save();c.translate(Math.round(x),b+6);c.scale(scale,Math.min(1.42,(b-15)/103))
 const glass=c.createLinearGradient(0,-90,0,0)
 glass.addColorStop(0,lit?'#152e60':'#0797c6');glass.addColorStop(.46,lit?'#183766':'#74deef');glass.addColorStop(1,'#104775')
 R(-55,-83,107,84,'#525f75');R(-47,-91,88,11,'#d4dad5');R(-41,-94,19,4,'#8f9eaa');R(25,-93,12,8,'#b0bdbd')
 for(let j=0;j<3;j++){
 let a=[-60,-29,28][j],w=[31,57,31][j],y=[-73,-88,-77][j]
 R(a,y,w,-y,'#e4e4d9');R(a+2,y+2,w-4,-y-2,glass)
 for(let u=3;u<w-3;u+=4){
 R(a+u,y+2,.5,-y-2,'#114566')
 for(let l=y+3;l<-5;l+=6)if(rand(l*u+j)>.66)R(a+u+.5,l,3,4,lit?'#ffce74':'#e3ffff55')
 }
 for(let l=y+2;l<0;l+=6){
 R(a+1,l,w-2,1,'#205370');R(a+1,l+1,w-2,.5,'#a5effd')
 if(j!==1){R(a-1,l,w+2,1.5,'#eee7db');R(a,l+1.5,w,1,'#798795')}
 }
 for(let u=0;u<w;u+=j===1?26:13){R(a+u,y,2,-y,'#fff9eb');R(a+u+2,y,1,-y,'#82919a')}
 R(a-1,y-1,w+2,2,'#fffdf0')
 }
 R(-47,-85,94,15,'#223451');R(-46,-84,92,13,'#133975');R(-46,-71,92,1,'#ffc137')
 lettering('UTTARA UNIVERSITY',0,-75,8.4,'#ffffff',88)
 R(-19,-18,38,18,'#173650');R(-23,-20,46,4,'#fff9e2')
 for(let j=0;j<6;j++)R(-20-j,-6+j,40+j*2,1,j%2?'#dce6e8':'#728797')
 c.restore()
}
function platform(k,sx){
 const a=Math.round(sx-W*.14),w=Math.max(182,Math.round(W*.44)),y=Y-105
 if(a>W||a+w<0)return
 const dark='#263e56',metal='#879bad',edge='#e9f5fa'
 R(a,Y-7,w,12,dark);R(a,Y-8,w,2,'#ffcc30')
 R(a,y+5,w,5,dark);R(a,y+5,w,1,edge)
 for(let j=0;j<w-10;j+=12){R(a+j,y+9,12,7,'#3e576b');line(a+j,y+9,a+j+6,y+15,edge);line(a+j+6,y+15,a+j+12,y+9,metal)}
 R(a,y+16,w,1.5,metal);R(a,y+17,w,1,dark)
 for(let j=0;j<w-15;j+=24){
 R(a+j,y+2,23,4,'#9eafba');R(a+j,y+2,22,1,edge)
 R(a+j+2,y+18,16,1.5,'#fffcd7')
 }
 for(let x of [a+11,a+w-13]){
 R(x,y+16,6,81,dark);R(x+1,y+17,3,80,'#c1d3dc')
 for(let s of [-1,1])line(x+2,y+32,x+2+12*s,y+17,metal,2)
 R(x,y+48,6,3,'#00ac72')
 }
 let cx=a+w*.49,sw=Math.min(w-38,Math.max(100,names[k].length*5.1+33)),l=cx-sw/2
 for(let x of [l+5,l+sw-6])R(x,y+17,1.5,6,dark)
 R(l-1,y+22,sw+2,27,ink);R(l,y+23,sw,24,'#f6fff9');R(l+1,y+24,sw-2,22,'#006247');R(l+2,y+25,19,20,'#f7faf2')
 lettering('MRT',l+11.5,y+32,5,'#035b47',17);lettering(String(k+1).padStart(2,'0'),l+11.5,y+42,10,ink,17)
 lettering(bn[k],cx+10,y+34,9,white,sw-26,'sans-serif')
 lettering(names[k].toUpperCase(),cx+10,y+43,7.5,white,sw-25)
 for(let j=0;j<w-21;j+=21){R(a+j,Y-24,20,15,'#56b6c588');R(a+j,Y-24,1,16,metal);R(a+j,Y-24,21,1.5,ink)}
}
