(()=> {
const root=document.querySelector('#math-lab'),shell=document.querySelector('.shell'),btn=document.querySelector('#math-mode');
const topics=['Place value','Addition','Subtraction','Multiplication','Long division','Fractions','Shapes','Patterns','Measurement','Time','Money'];
const icons=['🔢','➕','➖','✖️','➗','🍕','📐','🔷','📏','🕒','💰'];
let questionCount=0; let topic=0,a=84,b=3,steps=[],pos=0,visual='',counter=0,manual=false,completed=false;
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
   v=x+y+carry;carry=Math.floor(v/10);r=(v%10)+r;
   if(carry)marks[w-i-2]=String(carry);
   out.push(note(x+' + '+y+(old?' + carry '+old:'')+' = ?',v,shown,board()));
  }else{
   let d=x-y-old;carry=d<0?1:0;v=d+10*carry;r=v+r;
   if(carry)marks[w-i-2]='↓';
   out.push(note((x-old)+' − '+y+(carry?' (borrow 10)':'')+' = ?',v,shown,board()));
  }
 }
 if(op==='+'&&carry){let shown=board();r=carry+r;out.push(note('Write the final carry.',carry,shown,board()))}
 return out;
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
   let v=product+carry,old=carry;carry=Math.floor(v/10);r=(v%10)+r;if(carry)marks[w-i-j-2]=String(carry);
   out.push(note('Write '+product+(old?' + carry '+old:'')+'; ones digit?',v%10,before,board()));
  }
  if(carry){let before=board();r=carry+r;out.push(note('Write the remaining carry.',carry,before,board()))}
  rows.push(pad(Number(r)*10**j,w));
 }
 if(rows.length>1){let before=pre(base+'\n'+rows.join('\n')+'\n'+line(w));out.push(note('Add all partial products.',A*B,before,pre(base+'\n'+rows.join('\n')+'\n'+line(w)+'\n'+pad(A*B,w))))}
 return out;
}
function divide(A,B){
 const digits=String(A).split('').map(Number),offset=String(B).length+3,rows=[],out=[];let q='',rem=0,tableRows=[],started=false;
 const board=()=>'<div style="position:relative;display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:8px;text-align:left;padding:8px 4px 12px 22px;background:linear-gradient(90deg,transparent 10px,#e7a0a0 10px,#e7a0a0 11px,transparent 11px,transparent 15px,#e7a0a0 15px,#e7a0a0 16px,transparent 16px)"><div style="min-width:0;color:#243c83"><div style="font-size:18px">'+A+' ÷ '+B+'</div><pre style="font:clamp(14px,4vw,25px)/1.65 monospace;margin:16px 0;white-space:pre;text-align:left">'+esc(' '.repeat(offset)+q+'\n'+' '.repeat(offset)+line(digits.length+1)+'\n'+B+' ) '+A+'\n'+rows.join('\n'))+'</pre></div><div style="font:clamp(14px,3.8vw,23px)/1.65 sans-serif;color:#243c83;padding-top:24px">Table of '+B+tableRows.map(r=>'<div style="color:#16803d;white-space:nowrap">'+r+'</div>').join('')+'</div></div>';
 digits.forEach((d,i)=>{
  let n=rem*10+d;if(!started&&n<B&&i<digits.length-1){rem=n;q+=' ';return}
  let quo=Math.floor(n/B),product=quo*B,before;
  if(started){before=board();rows.push(' '.repeat(Math.max(offset,offset+i-String(n).length+1))+n);out.push(note('Bring down the next digit',d,before,board()))}
  started=true;tableRows=[];for(let k=1;k<=quo;k++){before=board();tableRows.push(B+' × '+k+' = '+B*k);out.push(note(B+' × '+k+' = ?',B*k,before,board()))}
  before=board();q+=quo;out.push(note('Select the quotient',quo,before,board()));
  before=board();rows.push(' '.repeat(Math.max(offset-1,offset+i-String(product).length))+'−'+product);rows.push(' '.repeat(offset)+line(i+1));out.push(note('Select the product to subtract',product,before,board()));
  before=board();rem=n-product;rows.push(' '.repeat(Math.max(offset,offset+i-String(rem).length+1))+rem);out.push(note(n+' − '+product+' = ?',rem,before,board()));
 });
 out[out.length-1].after=out[out.length-1].after+'<div style="color:#16803d;text-align:left;padding-left:22px">Excellent! ✓<br>Answer = '+Math.floor(A/B)+' · Remainder = '+A%B+'</div>';return out;
}
const pic=(s)=>'<div class="math-picture">'+s+'</div>';
function other(t,A,B){
 if(t===0){let digits=String(A).split(''),out=[];digits.forEach((d,i)=>{let v=+d*10**(digits.length-i-1);out.push(note('Place value of digit '+d+' (position '+(i+1)+' from left)?',v,pic(digits.map((x,j)=>j===i?'🟨 '+x:x).join('　')),pic(d+' = '+v)))});return out}
 if(t===5){let v=Array.from({length:B},(_,i)=>'<span class="fraction-piece '+(i<A?'yes':'')+'" title="Part '+(i+1)+'">🍕</span>').join('');return [note('How many equal parts are shown?',B,pic(v),pic(v)),note('How many highlighted parts?',A,pic(v),pic(A+' / '+B)),note('Write the fraction (example 1/4).',A+'/'+B,pic(v),pic(A+' / '+B))]}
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
 return '<div style="display:grid;grid-template-columns:'+ (right?'minmax(0,1fr) minmax(0,1fr)':'minmax(0,1fr)')+';gap:8px;text-align:left;padding:10px 5px 12px 22px;background:linear-gradient(90deg,transparent 10px,#e7a0a0 10px,#e7a0a0 11px,transparent 11px,transparent 15px,#e7a0a0 15px,#e7a0a0 16px,transparent 16px);color:#243c83"><div style="min-width:0">'+left+'</div>'+(right?'<div style="min-width:0;font:clamp(14px,3.8vw,23px)/1.65 sans-serif">'+right+'</div>':'')+'</div>';
}
function expandTables(list){
 if(topic===4)return list;
 let rows=[],factor=null;
 return list.flatMap(s=>{
 if(topic!==3)return [{...s,board:notebook(s.board),after:notebook(s.after)}];
 const table=()=>factor===null?'':'Table of '+factor+rows.map(r=>'<div style="color:#16803d;white-space:nowrap">'+r+'</div>').join('');
 if(!s.table)return [{...s,board:notebook(s.board,table()),after:notebook(s.after,table())}];
 let max=s.table.max;factor=s.table.factor;rows=[];let out=[];
 for(let i=max===0?0:1;i<=max;i++){let before=notebook(s.board,table());rows.push(factor+' × '+i+' = '+factor*i);out.push(note(factor+' × '+i+' = ?',factor*i,before,notebook(s.board,table())));}
 return out;
 });
}
function finishStep(){let s=steps[pos];visual=s.after;pos++;counter=0;beep(true);if(pos===steps.length){completed=true;questionCount++;event('practice');}render(completed)}
function render(after=false){
 let s=steps[pos],t=topics[topic],l=labels[topic],[[lo,hi],[l2,h2]]=bounds(topic);
 root.innerHTML='<div class="math-wrap"><div class="math-toolbar"><h2>🧮 Maths Lab</h2><button class="math-action" id="math-back">Back to chapter</button></div><label>Topic <select id="math-topic">'+topics.map((n,i)=>'<option value="'+i+'" '+(topic===i?'selected':'')+'>'+icons[i]+' '+n+'</option>').join('')+'</select></label><div class="math-inputs"><label>'+l[0]+' <input id="math-a" type="number" min="'+lo+'" max="'+hi+'" value="'+a+'"></label>'+(l[1]?'<label>'+l[1]+' <input id="math-b" type="number" min="'+l2+'" max="'+h2+'" value="'+b+'"></label>':'')+'<button class="math-action" id="math-start">Start</button><button class="math-action" id="math-random">🔀 New question</button></div><div id="math-message" role="status"></div><div class="math-status"><span>'+esc(t)+'</span><span>'+Math.min(questionCount+(completed?0:1),10)+' / 10 questions · '+Math.min(pos,steps.length)+' / '+steps.length+' steps</span></div><div class="math-sheet">'+(after?visual:s?s.board:visual)+'</div><div class="math-task">'+(completed?'<h3>🎉 Excellent! All steps complete!</h3><p>Practice saved. Your completed chapters are unchanged.</p><button class="math-action" id="math-next">'+(questionCount>=10?'Start new set':'Next question')+'</button>':after?'<h3>⭐ Correct!</h3><button class="math-action" id="math-next">Next step →</button>':'<h3>'+esc(s.question)+' <button class="math-action secondary" id="math-speak" aria-label="Listen to question">🔊</button></h3>'+'<div class="math-answer" style="display:flex;gap:10px;flex-wrap:wrap">'+options(s).map(v=>'<button class="math-action math-option" data-answer="'+esc(v)+'">'+esc(v)+'</button>').join('')+'</div>'+'<button class="math-action secondary" id="math-hint">💡 Hint</button><p id="math-feedback" role="status"></p>')+'</div><button class="math-action secondary" id="math-reset">↻ Reset calculation</button></div>';
 const $m=x=>root.querySelector(x);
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
