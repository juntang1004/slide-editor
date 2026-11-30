/* Self-contained Canvas demonstrations. Actual Studio runtime is not changed. */
window.drawMotion=(canvas,card,time)=>{
const c=canvas.getContext('2d'),W=640,H=360,t=time%4,clamp=x=>Math.max(0,Math.min(1,x)),ease=x=>1-Math.pow(1-clamp(x),3),p=ease(t/1.65),raw=clamp(t/1.65),ink='#183f48',teal='#159a91',coral='#e68c68',light='#e7f3ef';
c.setTransform(1,0,0,1,0,0);c.globalAlpha=1;c.filter='none';c.shadowBlur=0;c.clearRect(0,0,W,H);
const rect=(x,y,w,h,color,r=0)=>{c.fillStyle=color;c.beginPath();c.roundRect(x,y,Math.max(0,w),Math.max(0,h),r);c.fill();};
const circle=(x,y,r,color)=>{c.fillStyle=color;c.beginPath();c.arc(x,y,Math.max(0,r),0,Math.PI*2);c.fill();};
const line=(pts,color=ink,width=3)=>{c.strokeStyle=color;c.lineWidth=width;c.lineCap='round';c.lineJoin='round';c.beginPath();pts.forEach((v,i)=>i?c.lineTo(...v):c.moveTo(...v));c.stroke();};
const text=(s,x,y,size=22,color=ink,weight=500)=>{c.font=`${weight} ${size}px "Segoe UI","Malgun Gothic",sans-serif`;c.fillStyle=color;c.textAlign='left';c.fillText(s,x,y);};
const center=(s,y,size=40,color=ink)=>{c.font=`700 ${size}px "Segoe UI","Malgun Gothic",sans-serif`;c.fillStyle=color;c.textAlign='center';c.fillText(s,320,y);c.textAlign='left';};
const alpha=(a,fn)=>{c.save();c.globalAlpha*=clamp(a);fn();c.restore();};
const base=(dark=false)=>{rect(0,0,W,H,dark?'#102c36':'#f0f6f4');c.strokeStyle=dark?'#ffffff06':'#2a756d06';c.lineWidth=1;for(let x=0;x<W;x+=32){c.beginPath();c.moveTo(x,0);c.lineTo(x,H);c.stroke();}for(let y=0;y<H;y+=32){c.beginPath();c.moveTo(0,y);c.lineTo(W,y);c.stroke();}};
const cardbox=(x=190,y=102,w=260,h=156,label='IDEA')=>{c.save();c.shadowColor='#1b605020';c.shadowBlur=18;c.shadowOffsetY=8;rect(x,y,w,h,'#fff',18);c.restore();rect(x+24,y+25,36,6,teal,3);text(label,x+24,y+86,37,ink,700);rect(x+24,y+h-38,w*.56,5,'#d9e8e4',2);rect(x+24,y+h-24,w*.35,5,'#e8efeb',2);};
const art=(variant=0)=>{rect(0,0,W,H,variant?'#f5e9d6':'#def1ea');circle(460,90,43,variant?'#e8a35f':'#ebc47c');c.fillStyle=variant?'#cfb583':'#95cbb9';c.beginPath();c.moveTo(0,300);c.bezierCurveTo(140,120,220,180,350,270);c.bezierCurveTo(470,130,530,160,640,220);c.lineTo(640,360);c.lineTo(0,360);c.fill();c.fillStyle=variant?'#a3805a':'#407c70';c.beginPath();c.moveTo(0,330);c.bezierCurveTo(180,300,250,170,400,260);c.bezierCurveTo(500,350,590,240,640,290);c.lineTo(640,360);c.lineTo(0,360);c.fill();text('새로운 시선',45,84,29,variant?'#77513d':ink,700);text('A DIFFERENT PERSPECTIVE',46,111,11,variant?'#a78462':'#689086',600);};
const axes=()=>{line([[86,67],[86,286],[576,286]],'#c7dad4',2);for(let i=1;i<4;i++){line([[86,286-i*55],[576,286-i*55]],'#e1ebe7',1);}['A','B','C','D'].forEach((s,i)=>text(s,143+i*115,311,15,'#7d9693'));};
const bars=(progress=1,seq=false)=>{axes();[95,148,119,190].forEach((h,i)=>{let q=seq?ease((t-i*.23)/1):progress;rect(122+i*115,286-h*q,58,h*q,i===3?coral:teal,5);});};
const curvePts=Array.from({length:51},(_,i)=>[90+i*9.3,260-i*2.4-Math.sin(i*.16)*33]);
const linechart=(q=1,area=false)=>{axes();if(area){c.fillStyle='#159a9130';c.beginPath();c.moveTo(90,286);curvePts.forEach(([x,y])=>c.lineTo(x,286-(286-y)*q));c.lineTo(555,286);c.closePath();c.fill();}line(curvePts.slice(0,Math.max(1,Math.ceil(51*q))),teal,5);};
const splittext=(s,q,spacing=0)=>{let chars=Array.from(s),size=40; c.font=`700 ${size}px "Malgun Gothic",sans-serif`;let widths=chars.map(ch=>c.measureText(ch).width),x=(W-widths.reduce((a,b)=>a+b,0)-spacing*(chars.length-1))/2;chars.forEach((ch,i)=>{let a=clamp(q*1.6-i*.09);alpha(a,()=>text(ch,x,200+(1-ease(a))*35,size,ink,700));x+=widths[i]+spacing;});};
base();
switch(card.id){
case 'move':c.save();c.translate(0,(1-p)*95);alpha(p,()=>cardbox());c.restore();break;
case 'fade':alpha(p,()=>cardbox());break;
case 'zoom':c.save();c.translate(320,180);c.scale(.55+.45*p,.55+.45*p);c.translate(-320,-180);alpha(p,()=>cardbox());c.restore();break;
case 'wipe':c.save();c.beginPath();c.rect(0,0,W*p,H);c.clip();art();c.restore();break;
case 'reveal':c.save();c.beginPath();c.arc(320,180,400*p,0,Math.PI*2);c.clip();art();c.restore();break;
case 'spring':{let q=t>2?1:1-Math.exp(-4*t)*Math.cos(11*t);line([[490,82],[490,279]],'#b1d4c8',2);c.save();c.translate((q-1)*300,0);cardbox(340,105,220,150,'SPRING');c.restore();break;}
case 'bounce':{let b=raw<.5?4*raw*raw:1-Math.abs(Math.sin((raw-.5)*Math.PI*5))*Math.pow(1-raw,1.7);line([[125,285],[515,285]],'#b8d6cd',3);circle(320,80+b*160,44,teal);alpha(.12+.2*b,()=>{c.save();c.translate(320,291);c.scale(1,.17);circle(0,0,50*b+10,ink);c.restore();});break;}
case 'flip':c.save();c.translate(320,180);c.scale(Math.max(.02,Math.sin(p*Math.PI/2)),1);c.translate(-320,-180);cardbox();c.restore();break;
case 'focus':c.save();c.filter=`blur(${(1-p)*18}px)`;alpha(p,()=>{center('핵심을 선명하게',195,43);});c.restore();break;
case 'pulse':{let q=1+Math.sin(clamp(t/1.2)*Math.PI)*.16;c.save();c.translate(320,180);c.scale(q,q);c.translate(-320,-180);cardbox(210,105,220,150,'72%');c.restore();break;}
case 'ping':{for(let i=0;i<3;i++){let q=clamp((t-i*.4)/1.5);alpha((1-q)*.6,()=>{c.strokeStyle=teal;c.lineWidth=3;c.beginPath();c.arc(320,180,40+q*100,0,Math.PI*2);c.stroke();});}circle(320,180,35,teal);circle(320,180,11,'white');break;}
case 'shake':c.save();c.translate(t<1.3?Math.sin(t*35)*14*(1-t/1.3):0,0);cardbox();c.restore();break;
case 'highlight':cardbox();alpha(Math.sin(clamp(t/1.8)*Math.PI)*.6,()=>rect(190,102,260,156,'#f6c967',18));break;
case 'marker':rect(105,184,430*p,29,'#f2d985',3);center('중요한 한 문장',207,43);break;
case 'dim':[0,1,2].forEach(i=>alpha(i===1?1:1-.78*p,()=>{cardbox(38+i*197,112,174,138,['BEFORE','FOCUS','AFTER'][i]);}));break;
case 'kenburns':c.save();c.translate(320,180);c.scale(1+.14*raw,1+.14*raw);c.translate(-320-raw*22,-180);art();c.restore();break;
case 'float':c.save();c.translate(0,Math.sin(t*Math.PI)*18);cardbox(210,105,220,150,'FLOAT');c.restore();break;
case 'path':{let pts=Array.from({length:80},(_,i)=>[65+i*6.5,190+Math.sin(i/79*Math.PI*2)*65]);c.setLineDash([5,9]);line(pts,'#bad5cc',3);c.setLineDash([]);let q=clamp(t/2.5),x=65+q*513,y=190+Math.sin(q*Math.PI*2)*65;circle(x,y,23,teal);circle(x-6,y-6,5,'#ffffff90');break;}
case 'morph':{let q=(1-Math.cos(clamp(t/2)*Math.PI))/2;rect(250,110,140,140,teal,70*(1-q));break;}
case 'layout':for(let i=0;i<6;i++){let x=78+i*83,y=158,tx=196+(i%3)*84,ty=99+Math.floor(i/3)*84;rect(x+(tx-x)*p,y+(ty-y)*p,66,66,i===2?coral:teal,10);text(String(i+1),x+(tx-x)*p+25,y+(ty-y)*p+43,22,'white',600);}break;
case 'parallax':{rect(0,0,W,H,'#e7eee4');circle(470+Math.sin(t)*8,90,43,'#e6bd71');c.save();c.translate(Math.sin(t)*16,0);line([[0,270],[150,110],[310,280],[450,150],[680,290]],'#adcbbb',90);c.restore();c.save();c.translate(Math.sin(t)*45,0);line([[-80,350],[170,240],[320,330],[580,200],[740,300]],'#3b7e72',110);c.restore();break;}
case 'type':{let s='아이디어가 자라는 순간',n=Math.floor(clamp(t/2)*s.length);center(s.slice(0,n)+(t<2.4&&Math.floor(t*5)%2?'│':''),194,37);break;}
case 'split':splittext('아이디어를 움직이다',raw);break;
case 'scramble':{let s='DESIGN IN MOTION',chars='*#$%0123456789',n=Math.floor(clamp(t/2)*s.length);center(Array.from(s).map((ch,i)=>i<n||ch===' '?ch:chars[(i*7+Math.floor(t*15))%chars.length]).join(''),194,35);break;}
case 'tracking':splittext('새로운 관점',1,18*(1-p));break;
case 'glow':base(true);c.save();c.shadowBlur=8+Math.sin(clamp(t/2)*Math.PI)*26;c.shadowColor='#80e8df';center('빛나는 아이디어',199,43,'#d2f6ed');c.restore();break;
case 'shimmer':{base(true);let g=c.createLinearGradient(-200+t*310,0,t*310+40,0);g.addColorStop(0,'#4c8b91');g.addColorStop(.5,'#ffffff');g.addColorStop(1,'#4c8b91');c.font='700 46px "Malgun Gothic",sans-serif';c.fillStyle=g;c.textAlign='center';c.fillText('SHINE THROUGH',320,199);c.textAlign='left';break;}
case 'counter':center(Math.round(72*p)+'%',210,86);text('CHANGE OVER TIME',221,250,12,'#79958e',600);break;
case 'odometer':{const v=Math.floor(72*p);for(let i=0;i<2;i++){let d=String(v).padStart(2,'0')[i];rect(228+i*96,105,84,135,'white',10);c.save();c.beginPath();c.rect(228+i*96,105,84,135);c.clip();let off=raw<1?(t*8%1)*100:0;text(d,245+i*96,198-off,72,teal,600);if(raw<1)text(String((+d+1)%10),245+i*96,298-off,72,teal,600);c.restore();}break;}
case 'stagger':['연구 질문','핵심 근거','다음 단계'].forEach((s,i)=>{let q=ease((t-i*.3)/.7);alpha(q,()=>{let y=67+i*80+(1-q)*20;rect(100,y,440,62,'white',10);circle(130,y+31,9,[teal,coral,'#8facc7'][i]);text(s,157,y+39,23,ink,600);});});break;
case 'steps':for(let i=0;i<3;i++){let q=ease((t-i*.5)/.5);alpha(q,()=>{circle(140+i*180,180,40,[teal,'#6db1a2',coral][i]);text(String(i+1),131+i*180,190,27,'white',700);text(['관찰','분석','해석'][i],118+i*180,248,19,ink,600);if(i<2)line([[187+i*180,180],[258+i*180,180]],'#bad6cf',4);});}break;
case 'marquee':{c.save();c.beginPath();c.rect(40,120,560,120);c.clip();for(let i=0;i<3;i++)text('IDEAS • MOTION • ',45+i*460-t*95,200,42,teal,700);c.restore();break;}
case 'bars':bars(p,true);break;
case 'line':linechart(p);break;
case 'area':linechart(p,true);break;
case 'points':axes();for(let i=0;i<22;i++){let q=ease((t-i*.055)/.6);alpha(q,()=>circle(110+i*20,250-i*5+Math.sin(i*1.8)*38,7,teal));}break;
case 'progress':rect(90,160,460,34,'#d4e6df',17);rect(90,160,460*.72*p,34,teal,17);center(Math.round(72*p)+'%',138,44);break;
case 'donut':{c.lineWidth=30;c.strokeStyle='#d8e7e1';c.beginPath();c.arc(320,180,89,0,Math.PI*2);c.stroke();c.strokeStyle=teal;c.beginPath();c.arc(320,180,89,-Math.PI/2,-Math.PI/2+Math.PI*2*.72*p);c.stroke();center(Math.round(72*p)+'%',195,44);break;}
case 'errorbars':bars(1);[95,148,119,190].forEach((h,i)=>{let q=ease((t-i*.15)/.7),x=151+i*115,y=286-h;line([[x,y-q*29],[x,y+q*29]],ink,3);line([[x-11*q,y-q*29],[x+11*q,y-q*29]],ink,3);line([[x-11*q,y+q*29],[x+11*q,y+q*29]],ink,3);});break;
case 'arrow':{cardbox(48,123,178,124,'START');cardbox(414,123,178,124,'NEXT');let pts=Array.from({length:40},(_,i)=>{let q=i/39;return [236+q*168,180-Math.sin(q*Math.PI)*75];});line(pts.slice(0,Math.max(1,Math.ceil(p*40))),teal,4);if(p>.98)line([[388,159],[404,180],[381,179]],teal,4);break;}
case 'callout':linechart(1);alpha(p,()=>{line([[438,140],[438,91],[367,91]],ink,2);rect(230,49,180,65,'white',9);text('주요 변화 지점',247,89,20,ink,600);circle(438,140,8,coral);});break;
case 'crossfade':art(0);alpha(p,()=>art(1));break;
case 'push':c.save();c.translate(-p*640,0);art();c.translate(640,0);art(1);c.restore();break;
case 'black':art();alpha(1-p,()=>rect(0,0,W,H,'#07131a'));break;
case 'compare':art();c.save();c.beginPath();c.rect(0,0,W*p,H);c.clip();art(1);c.restore();line([[W*p,0],[W*p,H]],'white',4);circle(W*p,180,18,'white');line([[W*p-7,180],[W*p+7,180]],teal,2);break;
case 'shared':{rect(0,0,W,H,'#f0f5ee');text('같은 그림, 다음 장면',42,59,20,ink,600);c.save();let w=200+440*p,h=112+248*p,x=45*(1-p),y=190*(1-p);c.translate(x,y);c.scale(w/W,h/H);art();c.restore();break;}
case 'twoface':{let q=clamp(t/2),s=Math.cos(q*Math.PI);c.save();c.translate(320,180);c.scale(Math.max(.02,Math.abs(s)),1);c.translate(-320,-180);cardbox(185,94,270,170,s>=0?'QUESTION':'ANSWER');c.restore();break;}
case 'theme':art();c.save();c.beginPath();c.arc(130,230,630*p,0,Math.PI*2);c.clip();base(true);circle(460,90,43,'#f0dc9b');line([[0,350],[160,200],[340,300],[470,180],[650,340]],'#38616b',100);text('고요한 밤',45,84,29,'#d3e4de',700);c.restore();break;
case 'tilt':{let q=Math.sin(t*2);c.save();c.translate(320,180);c.transform(1,q*.07,q*.1,1,0,0);c.translate(-320,-180);cardbox(170,85,300,190,'PERSPECTIVE');c.restore();break;}
case 'spotlight':{base(true);for(let i=0;i<4;i++)rect(57+i*140,105,110,150,'#183943',10);let x=80+(Math.sin(t*1.4)*.5+.5)*480,g=c.createRadialGradient(x,160,0,x,160,120);g.addColorStop(0,'#75d9c180');g.addColorStop(1,'#75d9c100');rect(0,0,W,H,g);text('FOLLOW THE LIGHT',155,195,27,'#c4e8dd',600);break;}
case 'border':{base(true);c.save();c.beginPath();c.roundRect(185,83,270,194,20);c.clip();c.translate(320,180);c.rotate(t*2);let g=c.createLinearGradient(-150,0,150,0);g.addColorStop(0,'#1c454f');g.addColorStop(.55,'#53d3bc');g.addColorStop(.7,'#fff2b3');g.addColorStop(1,'#1c454f');rect(-230,-230,460,460,g);c.restore();rect(190,88,260,184,'#15313c',16);center('LUMINOUS',193,30,'#dcf0e6');break;}
case 'confetti':{center('새로운 시작',203,43);for(let i=0;i<45;i++){let q=t*.8,angle=(i*2.399),speed=45+(i*37%125),x=320+Math.cos(angle)*q*speed,y=170+Math.sin(angle)*q*speed+q*q*47;alpha(1-clamp((t-2.8)/1),()=>{c.save();c.translate(x,y);c.rotate(t*2+i);rect(-4,-7,8,14,[teal,coral,'#e3bc61','#8cb1d2'][i%4],1);c.restore();});}break;}
case 'scrollstory':{rect(30,30,580,300,'white',13);rect(48,47,230,266,'#e0eee6',8);circle(163,158,62,'#94b9a8');line([[163,96],[163,220]],'#ffffff70',2);let n=Math.min(2,Math.floor(t/.95));text(['첫 번째 관점','새로운 근거','핵심 메시지'][n],314,118,27,ink,700);for(let i=0;i<3;i++)rect(315,150+i*25,205-i*29,8,i===n?teal:'#dce8e2',4);for(let i=0;i<3;i++)circle(329+i*28,263,4,i===n?teal:'#d4e4db');break;}
case 'horizontal':{c.save();c.translate(-p*600,0);for(let i=0;i<3;i++){rect(30+i*400,55,370,250,['#d6eae0','#ecdcb8','#d5e3ed'][i],12);circle(310+i*400,120,34,['#91b5a0','#d3b36c','#8fb0c4'][i]);text(['관찰','이해','발견'][i],66+i*400,201,42,ink,700);}c.restore();break;}
case 'seqgraph':bars(ease((t-1.1)/1.2),false);alpha(1-ease(t/.9),()=>rect(0,0,W,H,'#0b222c'));break;
case 'seqcontent':{alpha(ease(t/.6),()=>text('변화를 읽는 방법',45,67,31,ink,700));['관찰에서 출발해','근거를 비교하고','다음 방향을 찾습니다'].forEach((s,i)=>alpha(ease((t-.7-i*.2)/.5),()=>text(s,47,137+i*41,19,'#64867c')));c.save();c.translate(295,86);c.scale(.48,.64);bars(ease((t-1.7)/.9));c.restore();break;}
default:cardbox();
}
};
