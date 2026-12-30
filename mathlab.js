(()=> {
const root=document.querySelector('#math-lab'),shell=document.querySelector('.shell'),btn=document.querySelector('#math-mode');
const topics=['Place value','Addition','Subtraction','Multiplication','Long division','Fractions','Shapes','Patterns','Measurement','Time','Money'];
const icons=['🔢','➕','➖','✖️','➗','🍕','📐','🔷','📏','🕒','💰'];
let level=1; let questionCount=0; let topic=0,a=84,b=3,steps=[],pos=0,visual='',counter=0,manual=false,completed=false;
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const pad=(n,w)=>String(n).padStart(w,' '),line=(w)=>'─'.repeat(w);
const note=(question,answer,board,after,table=null)=>({question,answer:String(answer),board,after,table});
const pre=s=>'<pre class="math-copy">'+esc(s)+'</pre>';
function arithmetic(A,B,op){
 const w=Math.max(String(A).length,String(B).length,String(A+B).length)+3,base=pad(A,w)+'\n'+op+pad(B,w-1)+'\n'+line(w),out=[];
 let digitsA=String(A).split('').reverse().map(Number),digitsB=String(B).split('').reverse().map(Number),n=Math.max(digitsA.length,digitsB.length),carry=0,r='',marks=Array(w).fill(' ');
 const board=()=>pre(marks.join('')+'\n'+base+'\n'+pad(r||'_',w));
 for(let i=0;i<n;i++){
  let x=digitsA[i]||0,y=digitsB[i]||0,old=carry,shown=board(),v;
  if(op==='+'){
   v=x+y+carry;carry=i===n-1?0:Math.floor(v/10);r=String(i===n-1?v:v%10)+r;
   if(carry)marks[w-i-2]=String(carry);
   out.push(note(x+' + '+y+(old?' + carry '+old:'')+' = ?',v,shown,board()));
  }else{
   let d=x-y-old;carry=d<0?1:0;v=d+10*carry;r=v+r;
   if(carry)marks[w-i-2]='↓';
   out.push(note((x-old)+' − '+y+(carry?' (borrow 10)':'')+' = ?',v,shown,board()));
  }
 }
 if(op==='+'&&carry){let shown=board();r=String(carry)+r;out.push(note('Select the complete final carry.',carry,shown,board()))}
 if(out.length)out[out.length-1].after=pre(base+'\n'+pad(op==='+'?A+B:A-B,w));return out;
}
function multiply(A,B){
 const w=Math.max(String(A*B).length,String(A).length,String(B).length)+3,base=pad(A,w)+'\n×'+pad(B,w-1)+'\n'+line(w),rows=[],out=[];
 let aa=String(A).split('').reverse().map(Number),bb=String(B).split('').reverse().map(Number);
 for(let j=0;j<bb.length;j++){
  let carry=0,r='',marks=Array(w).fill(' ');
  const board=()=>pre(marks.join('')+'\n'+base+'\n'+rows.join('\n')+(rows.length?'\n':'')+pad(r+'0'.repeat(j),w));
  for(let i=0;i<aa.length;i++){
   let x=aa[i],y=bb[j],before=board(),product=x*y;
   out.push(note('Build the table: '+y+' × '+x+' = ?',product,before,pre(y+' × '+x+' = '+product),{factor:y,max:x}));
   let v=product+carry,old=carry;carry=i===aa.length-1?0:Math.floor(v/10);r=String(i===aa.length-1?v:v%10)+r;if(carry)marks[w-i-j-2]=String(carry);
   out.push(note(i===aa.length-1?product+(old?' + '+old:'')+' = ?':product+(old?' + carry '+old:'')+'; ones digit?',i===aa.length-1?v:v%10,before,board()));
  }
  if(carry){let before=board();r=String(carry)+r;out.push(note('Select the complete final carry.',carry,before,board()))}
  rows.push(pad(Number(r)*10**j,w));
 }
 if(rows.length>1){let before=pre(base+'\n'+rows.join('\n')+'\n'+line(w));out.push(note('Add all partial products.',A*B,before,pre(base+'\n'+rows.join('\n')+'\n'+line(w)+'\n'+pad(A*B,w))))}
 if(out.length){let final=pre(base+'\n'+(rows.length>1?rows.join('\n')+'\n'+line(w)+'\n':'')+pad(A*B,w));out[out.length-1].after=final;}return out;
}
function divide(A,B){
 const digits=String(A).split('').map(Number),out=[],rows=[];let q='',rem=0,table=[],started=false,done=false,active='';
 const board=()=>{
 const fs=digits.length>3||B>9?17:25, dx=digits.length>3?12:16, x=145, y=112, h=Math.max(340,done?240+rows.length*28:150+rows.length*28,90+table.length*28);
 const txt=(x,y,t,c='#243c83',size=fs,anchor='end')=>'<text x="'+x+'" y="'+y+'" fill="'+c+'" font-size="'+size+'" text-anchor="'+anchor+'">'+esc(t)+'</text>';
 let v='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 340 '+h+'" style="display:block;width:100%;height:auto;border-radius:12px;background:#fffdf2" font-family="Arial,sans-serif"><rect width="340" height="'+h+'" fill="#fffdf2"/>';
 for(let i=27;i<h;i+=28)v+='<path d="M0 '+i+' H340" stroke="#bed6ed"/>';
 v+=txt(36,20,A+' ÷ '+B,'#243c83',18,'start')+txt(190,48,'Table of '+B,'#243c83',19,'start');
 let left=x-digits.length*dx-8;
 v+='<path d="M'+left+' 82 H'+(x+4)+' M'+(left-3)+' 83 Q'+(left+10)+' 103 '+(left-3)+' 122" fill="none" stroke="#243c83" stroke-width="2"/>'+txt(left-12,y,B)+txt(x,y,A);
 if(q.trim()){v+='<rect x="'+(x-q.trim().length*dx-4)+'" y="47" width="'+(q.trim().length*dx+8)+'" height="28" rx="6" fill="#d8f1dc"/>'+txt(x,69,q.trim(),'#16803d',fs);}
 else v+='<rect x="'+(x-30)+'" y="47" width="30" height="28" rx="6" fill="#e2ebfb"/>'+txt(x-7,69,'?');
 rows.forEach((r,i)=>{let yy=143+i*28;if(r.line)v+='<path d="M'+(left-8)+' '+(yy-17)+' H'+(r.x+4)+'" stroke="#243c83" stroke-width="2"/>';else if(/^\d+$/.test(r.t)){[...r.t].forEach((digit,j)=>{v+=txt(r.x-(r.t.length-1-j)*dx,yy,digit,'#16803d')});}else if(/^\d+$/.test(r.t)){[...r.t].forEach((digit,j)=>{v+=txt(r.x-(r.t.length-1-j)*dx,yy,digit,'#16803d')});}else v+=txt(r.x,yy,r.t,'#16803d');});
 table.forEach((r,i)=>{v+=txt(190,77+i*28,r,'#16803d',19,'start')});
 if(active&&table.length<9)v+=txt(190,77+table.length*28,active,'#243c83',19,'start');
 if(done){let yy=Math.max(245,170+rows.length*28);v+=txt(36,yy,'Excellent! ✓','#16803d',18,'start')+txt(36,yy+28,'Answer = '+Math.floor(A/B),'#243c83',18,'start')+txt(36,yy+56,'Remainder = '+A%B,'#243c83',16,'start');}
 return v+'</svg>';
 };
 digits.forEach((d,i)=>{
 let n=rem*10+d;if(!started&&n<B&&i<digits.length-1){rem=n;q+=' ';return}
 let quo=Math.floor(n/B),product=quo*B,before,xx=145-(digits.length-1-i)*(digits.length>3?12:16);
 if(started){before=board();rows[rows.length-1]={x:xx,t:String(rem)+String(d)};out.push(note('Bring down the next digit',d,before,board()))}
 started=true;table=[];
 for(let k=level===2?quo:1;k<=quo;k++){active=B+' × '+k+' = ?';before=board();table.push(B+' × '+k+' = '+B*k);active='';out.push(note(B+' × '+k+' = ?',B*k,before,board()))}
 before=board();q+=quo;out.push(note('Select the quotient',quo,before,board()));
 before=board();rows.push({x:xx,t:'− '+product},{x:xx,line:true});out.push(note('Select the product to subtract',product,before,board()));
 before=board();rem=n-product;rows.push({x:xx,t:String(rem)});out.push(note(n+' − '+product+' = ?',rem,before,board()));
 });
 done=true;out[out.length-1].after=board();return out;
}
const pic=(s)=>'<div class="math-picture">'+s+'</div>';
function other(t,A,B){
 if(t===0){
 const ds=String(A).split('').map(Number), names=['Ones','Tens','Hundreds','Thousands'],vals=ds.map((d,i)=>d*10**(ds.length-1-i)),out=[];
 const board=k=>'<div style="display:grid;grid-template-columns:repeat('+ds.length+',minmax(0,1fr));gap:5px;text-align:center">'+ds.map((d,i)=>{let p=ds.length-1-i,c=['#91d5a1','#f4ca76','#8db8ed','#c3a5e8'][p];return '<div><small>'+names[p]+'</small><div style="background:'+c+';border-radius:8px;font-size:28px">'+d+'</div><div style="display:flex;flex-wrap:wrap;justify-content:center;gap:3px;min-height:75px;padding:5px">'+Array.from({length:d},()=>'<span style="display:inline-block;background:'+c+';border:1px solid #64748b;width:'+(p===1?7: p===0?13:22)+'px;height:'+(p===1?48:p===0?13:22)+'px;border-radius:2px;'+(p===2?'background-image:linear-gradient(#ffffff66 1px,transparent 1px),linear-gradient(90deg,#ffffff66 1px,transparent 1px);background-size:3px 3px;':'')+'"></span>').join('')+'</div><strong style="color:'+(i<k?'#16803d':'#243c83')+'">'+(i<k?vals[i]:'?')+'</strong></div>'}).join('')+'</div><div style="text-align:center;font-size:clamp(16px,4vw,24px);padding:12px 0;color:#243c83">'+A+' = '+vals.map((v,i)=>i<k?v:'?').join(' + ')+'</div>';
 ds.forEach((d,i)=>out.push(note('Place value of '+d+' in the '+names[ds.length-1-i]+' place?',vals[i],board(i),board(i+1))));return out;
 }
 if(t===5){let v='<div style="display:flex;flex-wrap:wrap;gap:4px;justify-content:center">'+Array.from({length:B},(_,i)=>'<span style="display:inline-block;width:32px;height:48px;border:2px solid #5487c2;border-radius:4px;background:'+(i<A?'#91d5a1':'#fffdf2')+'" title="Part '+(i+1)+'"></span>').join('')+'</div>';return [note('How many equal parts are shown?',B,pic(v),pic(v)),note('How many highlighted parts?',A,pic(v),pic(A+' / '+B)),note('Write the fraction (example 1/4).',A+'/'+B,pic(v),pic(A+' / '+B))]}
 if(t===6){let shapes=['','', '','▲','■','⬟','⬢','⬟','🛑','⬟','⬟','⬟','⬟'];let polygon=Array.from({length:A},(_,i)=>{let angle=2*Math.PI*i/A-Math.PI/2;return (50+45*Math.cos(angle))+'% '+(50+45*Math.sin(angle))+'%'}).join(',');let shape='<div class="math-shape" style="clip-path:polygon('+polygon+')"></div>';return [note('Count the sides of this shape.',A,shape,shape+pic(A+' sides')),note('How many corners?',A,shape,pic(A+' corners'))]}
 if(t===7)return [note('Find the next number.',A+3*B,pic([A,A+B,A+2*B,'?'].join(' · ')),pic([A,A+B,A+2*B,A+3*B].join(' · '))),note('How much is added each time?',B,pic([A,A+B,A+2*B,A+3*B].join(' · ')),pic('+'+B))];
 if(t===8){let scale='<div class="math-ruler">'+Array.from({length:11},(_,i)=>'<span>'+i+'</span>').join('')+'</div>';return [note('Object extends from 0 to '+A+' cm. How long?',A,'<div class="math-pencil" style="width:'+A*10+'%"></div>'+scale,pic(A+' cm')),note('Convert '+B+' metres to centimetres.',B*100,pic('📏 '+B+' m'),pic(B*100+' cm'))]}
 if(t===9){let clock='<div class="math-clock">'+Array.from({length:12},(_,i)=>'<span style="left:'+(50+40*Math.sin(i*Math.PI/6))+'%;top:'+(50-40*Math.cos(i*Math.PI/6))+'%">'+(i||12)+'</span>').join('')+'<i style="transform:rotate('+A*30+'deg)"></i><i class="minute"></i></div>';return [note('Read the hour.',A,clock,pic(A+':00')),note('What hour will it be after '+B+' hours?',(A+B-1)%12+1,clock,pic(((A+B-1)%12+1)+':00'))]}
 return [note('Price ₹'+A+', paid ₹'+B+'. How much change?',B-A,pic('🛍️ ₹'+A+'　💵 ₹'+B),pic('₹'+(B-A)+' change'))];
}
function bounds(t){return t===0?[[0,9999],[0,0]]:t===5?[[1,12],[2,12]]:t===6?[[3,12],[0,0]]:t===7?[[0,999],[1,99]]:t===8?[[1,10],[1,99]]:t===9?[[1,12],[1,12]]:t===10?[[1,999],[1,9999]]:[[0,9999],[t===4?1:0,t>=3?99:9999]]}
const labels=[['Number',''],['First number','Second number'],['Larger number','Smaller number'],['Multiplicand','Multiplier'],['Dividend','Divisor'],['Selected parts','Total parts'],['Number of sides',''],['Start number','Repeat increment'],['Length (cm)','Metres'],['Hour (1–12)','Hours later'],['Price (₹)','Paid (₹)']];
function random(){let r=(x,y)=>x+Math.floor(Math.random()*(y-x+1));if(topic===0)[a,b]=[r(100,999),0];else if(topic===2){a=r(30,999);b=r(1,a)}else if(topic===5){b=r(2,9);a=r(1,b)}else if(topic===6)[a,b]=[r(3,8),0];else if(topic===8)[a,b]=[r(1,10),r(1,9)];else if(topic===9)[a,b]=[r(1,12),r(1,6)];else if(topic===10){a=r(10,90);b=100}else if(topic===7)[a,b]=[r(1,20),r(1,9)];else [a,b]=[r(20,99),r(2,9)];manual=false;start()}
function start(){window.anviMathActivity='Mathematics · '+topics[topic]+' (practice)';pos=0;counter=0;completed=false;steps=topic===1?arithmetic(a,b,'+'):topic===2?arithmetic(a,b,'−'):topic===3?multiply(a,b):topic===4?divide(a,b):other(topic,a,b);steps=expandTables(steps);render()}
function valid(A,B){let [[lo,hi],[l2,h2]]=bounds(topic);return Number.isInteger(A)&&Number.isInteger(B)&&A>=lo&&A<=hi&&B>=l2&&B<=h2&&!(topic===2&&A<B)&&!(topic===5&&A>B)&&!(topic===10&&A>B)}
function options(s){let v=s.answer, n=Number(v);let choices=Number.isFinite(n)?[v,String(n+1),String(n+2),String(n>0?n-1:n+3)]:[v,...[1,2,3].map(k=>{let [a,b]=v.split('/').map(Number);return a+'/'+(b+k)})];return shuffle([...new Set(choices)]);}
function notebook(left,right=''){
 return '<div style="display:grid;grid-template-columns:'+ (right?'minmax(0,1fr) minmax(0,1fr)':'minmax(0,1fr)')+';gap:8px;text-align:left;padding:10px 5px 12px 22px;color:#243c83"><div style="min-width:0">'+left+'</div>'+(right?'<div style="min-width:0;font:clamp(14px,3.8vw,23px)/1.65 sans-serif">'+right+'</div>':'')+'</div>';
}
function expandTables(list){
 if(topic===4)return list;
 let rows=[],factor=null;
 return list.flatMap(s=>{
 if(topic!==3)return [{...s,board:notebook(s.board),after:notebook(s.after)}];
 const table=()=>factor===null?'':'Table of '+factor+rows.map(r=>'<div style="color:#16803d;white-space:nowrap">'+r+'</div>').join('');
 if(!s.table)return [{...s,board:notebook(s.board,table()),after:notebook(s.after,table())}];
 let max=s.table.max;factor=s.table.factor;rows=[];let out=[];
 for(let i=level===2?max:max===0?0:1;i<=max;i++){let before=notebook(s.board,table());rows.push(factor+' × '+i+' = '+factor*i);out.push(note(factor+' × '+i+' = ?',factor*i,before,notebook(s.board,table())));}
 return out;
 });
}
function finishStep(){let s=steps[pos];visual=s.after;pos++;counter=0;beep(true);if(pos===steps.length){completed=true;questionCount++;event('practice');}render(completed)}
function render(after=false){
 let s=steps[pos],t=topics[topic],l=labels[topic],[[lo,hi],[l2,h2]]=bounds(topic);
 root.innerHTML='<div class="math-wrap"><div class="math-toolbar"><h2>🧮 Maths Lab</h2><button class="math-action" id="math-back">Back to chapter</button></div><div style="display:flex;gap:8px;margin:12px 0"><button class="math-action" id="math-level1" aria-pressed="'+(level===1)+'" style="opacity:'+(level===1?1:.65)+'">Level 1 · Guided</button><button class="math-action" id="math-level2" aria-pressed="'+(level===2)+'" style="opacity:'+(level===2?1:.65)+'">Level 2 · Direct</button></div><label>Topic <select id="math-topic">'+topics.map((n,i)=>'<option value="'+i+'" '+(topic===i?'selected':'')+'>'+icons[i]+' '+n+'</option>').join('')+'</select></label><div class="math-inputs"><label>'+l[0]+' <input id="math-a" type="number" min="'+lo+'" max="'+hi+'" value="'+a+'"></label>'+(l[1]?'<label>'+l[1]+' <input id="math-b" type="number" min="'+l2+'" max="'+h2+'" value="'+b+'"></label>':'')+'<button class="math-action" id="math-start">Start</button><button class="math-action" id="math-random">🔀 New question</button></div><div id="math-message" role="status"></div><div class="math-status"><span>'+esc(t)+'</span><span>'+Math.min(questionCount+(completed?0:1),10)+' / 10 questions · '+Math.min(pos,steps.length)+' / '+steps.length+' steps</span></div><div class="math-sheet">'+(after?visual:s?s.board:visual)+'</div><div class="math-task">'+(completed?'<h3>🎉 Excellent! All steps complete!</h3><p>Practice saved. Your completed chapters are unchanged.</p><button class="math-action" id="math-next">'+(questionCount>=10?'Start new set':'Next question')+'</button>':after?'<h3>⭐ Correct!</h3><button class="math-action" id="math-next">Next step →</button>':'<h3>'+esc(s.question)+' <button class="math-action secondary" id="math-speak" aria-label="Listen to question">🔊</button></h3>'+'<div class="math-answer" style="display:flex;gap:10px;flex-wrap:wrap">'+options(s).map(v=>'<button class="math-action math-option" data-answer="'+esc(v)+'">'+esc(v)+'</button>').join('')+'</div>'+'<button class="math-action secondary" id="math-hint">💡 Hint</button><p id="math-feedback" role="status"></p>')+'</div><button class="math-action secondary" id="math-reset">↻ Reset calculation</button></div>';
 const $m=x=>root.querySelector(x);for(const n of [1,2])$m('#math-level'+n).onclick=()=>{if(level!==n){level=n;questionCount=0;start()}};
 $m('#math-back').onclick=()=>document.querySelector('#learning-mode').click();
 $m('#math-topic').onchange=e=>{topic=+e.target.value;questionCount=0;random()};
 $m('#math-random').onclick=random;$m('#math-start').onclick=()=>{let av=$m('#math-a').value,bv=$m('#math-b')?.value??'0',A=Number(av),B=Number(bv);if(!av||!bv||!valid(A,B)){$m('#math-message').textContent='Enter whole numbers within the allowed range. Check that the divisor is positive, subtraction is nonnegative, and parts or price do not exceed the total.';return}a=A;b=B;manual=true;start()};
 $m('#math-reset').onclick=start;
 if($m('#math-next'))$m('#math-next').onclick=()=>completed?(questionCount>=10?(questionCount=0,random()):random()):render();
 if(after||completed)return;
 function check(value){let v=value;if(v!==s.answer){$m('#math-feedback').textContent='Try again — you can do it!';beep(false);event('wrong');return}finishStep()}
 root.querySelectorAll('.math-option').forEach(b=>b.onclick=()=>check(b.dataset.answer));if($m('#math-speak'))$m('#math-speak').onclick=()=>say(s.question);
 $m('#math-hint').onclick=()=>{$m('#math-feedback').textContent='Hint: '+s.answer;event('hint')};
}
function close(){window.anviMathActivity='';root.hidden=true;shell.classList.remove('math-mode');btn.classList.remove('on')}
function open(){questionCount=0;document.querySelector('#learning-mode').click();if(chapters[currentChapter].subject!=='Mathematics')switchChapter(chapters.findIndex(c=>c.subject==='Mathematics'));const ix=chapters.filter(c=>c.subject==='Mathematics').indexOf(chapters[currentChapter]);topic=[0,1,3,5,6,8][ix]??0;root.hidden=false;shell.classList.add('math-mode');document.querySelector('#learning-mode').classList.remove('on');btn.classList.add('on');random()}
btn.onclick=open;for(const id of ['learning-mode','battle-mode','practice-mode','dashboard-mode','account-mode'])document.getElementById(id).addEventListener('click',close);
document.addEventListener('learningchapterchange',()=>{if(!root.hidden){if(chapters[currentChapter].subject!=='Mathematics')close();else{let index=chapters.filter(c=>c.subject==='Mathematics').indexOf(chapters[currentChapter]);topic=[0,1,3,5,6,8][index]??0;random()}}});
})();
