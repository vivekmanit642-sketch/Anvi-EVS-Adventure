const $=s=>document.querySelector(s), colors=['#ffe08e','#b7e6ff','#e0bdff','#ffbacc','#b3edbf','#ffcf9f'], stickers=['🐘','🦁','🐯','🦋','🐼','🐨','🐸','🦜','🦓','🐬','🦌','🦉'];
const names=['Learn','Fill blanks','Spelling','Tick correct','Matching','Definition','Difference','Q & A','Drawing'],icons=['📖','✏️','🔤','✅','🧩','💡','⚖️','💬','🎨'];
let data=[
[{a:'🐘',q:'Where do animals live?',lines:['Wild animals live in natural habitats.','Domestic animals live with or are cared for by people.','Fish live in water.']},{a:'🐯',q:'What do animals eat?',lines:['Herbivores eat plants.','Carnivores eat other animals.','Omnivores eat both plants and animals.']},{a:'🐦',q:'How do animals move?',lines:['Birds use wings to fly.','Fish swim with fins and tails.','Many land animals walk or run.']},{a:'🐶',q:'Animals and their young',lines:['A dog has puppies.','A cat has kittens.','A cow has calves.']}],
[{a:'🐘',q:'An elephant has a',end:'.',choices:['wing','trunk','fin'],correct:1},{a:'🐟',q:'A fish lives in',end:'.',choices:['water','sand','tree'],correct:0},{a:'🐄',q:'A cow eats',end:'.',choices:['meat','fish','grass'],correct:2},{a:'🐦',q:'A bird builds a',end:'.',choices:['den','nest','hive'],correct:1},{a:'🐕',q:'A young dog is a',end:'.',choices:['kitten','calf','puppy'],correct:2}],
[{a:'🐯',word:'TIGER'},{a:'🦓',word:'ZEBRA'},{a:'🦁',word:'LION'},{a:'🐘',word:'ELEPHANT'},{a:'🐇',word:'RABBIT'}],
[{a:'🦁',q:'Which animal is a carnivore?',choices:['🐇 Rabbit','🦁 Lion','🐄 Cow'],correct:1},{a:'🐦',q:'Which animal can fly?',choices:['🐘 Elephant','🐦 Sparrow','🐟 Fish'],correct:1},{a:'🐄',q:'Which is a domestic animal?',choices:['🐯 Tiger','🦁 Lion','🐄 Cow'],correct:2},{a:'🐝',q:'Which animal makes honey?',choices:['🐝 Bee','🦋 Butterfly','🐜 Ant'],correct:0},{a:'🐬',q:'Which animal lives in water?',choices:['🐈 Cat','🐬 Dolphin','🐎 Horse'],correct:1}],
[{q:'Match animals with their homes.',left:['🐝 Bee','🐦 Bird','🐕 Dog','🐟 Fish'],right:['Nest','Water','Kennel','Hive'],pairs:[3,0,2,1]},{q:'Match animals with their sounds.',left:['🐄 Cow','🦁 Lion','🐕 Dog','🐈 Cat'],right:['Bark','Meow','Roar','Moo'],pairs:[3,2,0,1]},{q:'Match animals with their young.',left:['🐄 Cow','🐈 Cat','🐕 Dog','🐔 Hen'],right:['Kitten','Chick','Calf','Puppy'],pairs:[2,0,3,1]}],
[{q:'Define herbivores.',parts:['Animals that','eat plants','are called herbivores.']},{q:'Define carnivores.',parts:['Animals that','eat other animals','are called carnivores.']},{q:'Define omnivores.',parts:['Animals that eat','plants and animals','are called omnivores.']},{q:'Define domestic animals.',parts:['Animals that','are kept and cared for','by people.']}],
[{q:'Domestic or wild?',groups:['Domestic 🏠','Wild 🌳'],parts:['🐄 Cow','🦁 Lion','🐕 Dog','🐯 Tiger','🐈 Cat','🦓 Zebra'],answers:[0,1,0,1,0,1]},{q:'Herbivore or carnivore?',groups:['Herbivore 🍃','Carnivore 🍖'],parts:['🐰 Rabbit','🐯 Tiger','🦌 Deer','🦁 Lion','🐄 Cow','🐊 Crocodile'],answers:[0,1,0,1,0,1]},{q:'Land or water?',groups:['Land 🌳','Water 🌊'],parts:['🦒 Giraffe','🐟 Fish','🐎 Horse','🐬 Dolphin'],answers:[0,1,0,1]}],
[{q:'Why do birds have wings?',parts:['Birds have wings','to help them','fly.']},{q:'Where do fish live?',parts:['Fish','live in','water.']},{q:'Why do animals need food?',parts:['Animals need food','for energy','and growth.']},{q:'How does a fish breathe?',parts:['A fish','breathes through','its gills.']},{q:'Name two domestic animals.',parts:['A cow','and a dog','are domestic animals.']}],
[{q:'Colour the butterfly!',art:'butterfly'},{q:'Colour the fish!',art:'fish'},{q:'Colour the elephant!',art:'elephant'}]];
// Expanded chapter curriculum and five spelling levels.
const animalLessons=[
['🐘','Elephant','हाथी','Grass, leaves and fruit','Forests and grasslands','Calf','A long trunk helps it drink and pick up food.'],
['🦁','Lion','शेर','Other animals','Grasslands','Cub','A lion roars.'],
['🐯','Tiger','बाघ','Other animals','Forests and grasslands','Cub','Its stripes help it blend into tall grass.'],
['🐄','Cow','गाय','Grass and hay','Farm','Calf','A cow moos.'],
['🐕','Dog','कुत्ता','Meat and other foods','Home','Puppy','A dog barks.'],
['🐈','Cat','बिल्ली','Meat','Home','Kitten','A cat meows.'],
['🐎','Horse','घोड़ा','Grass and hay','Farm or grassland','Foal','A horse runs on four legs.'],
['🐇','Rabbit','खरगोश','Grass and leafy plants','Burrow','Kit','Long ears help it hear.'],
['🦓','Zebra','ज़ेब्रा','Grass','Grasslands','Foal','Every zebra has a different stripe pattern.'],
['🦒','Giraffe','जिराफ़','Leaves','Savanna','Calf','Its long neck helps it reach tall trees.'],
['🐒','Monkey','बंदर','Fruit, leaves and insects','Trees and forests','Infant','Many monkeys climb trees easily.'],
['🐻','Bear','भालू','Food varies by species','Forests and other habitats','Cub','Many bears eat both plants and animals.'],
['🐑','Sheep','भेड़','Grass','Farm or grassland','Lamb','Sheep have woolly coats.'],
['🐫','Camel','ऊँट','Desert plants','Desert','Calf','A camel stores fat in its hump.'],
['🐟','Fish','मछली','Food varies by species','Water','Fry','Fish use gills to breathe.'],
['🐬','Dolphin','डॉल्फिन','Fish and squid','Water','Calf','A dolphin breathes air.'],
['🐦','Sparrow','गौरैया','Seeds and insects','Trees and buildings','Chick','It uses wings to fly.'],
['🦜','Parrot','तोता','Seeds, fruit and nuts','Trees and forests','Chick','Its curved beak cracks seeds.'],
['🐝','Bee','मधुमक्खी','Nectar and pollen','Hive or nest','Larva','Honeybees make honey.'],
['🦋','Butterfly','तितली','Nectar','Gardens and other habitats','Caterpillar','Its wings have colourful patterns.']
];
data[0]=animalLessons.map(([a,q,hi,food,home,baby,feature])=>({a,q,hi,lines:['🍎 Food: '+food,'🏡 Home: '+home,'🐣 Baby: '+baby,'✨ '+feature]}));
let spellLevels=[
[['🐈','CAT'],['🐕','DOG'],['🐄','COW'],['🐜','ANT'],['🐔','HEN']],
[['🦁','LION'],['🐻','BEAR'],['🦌','DEER'],['🐸','FROG'],['🦆','DUCK']],
[['🐯','TIGER'],['🦓','ZEBRA'],['🐎','HORSE'],['🐑','SHEEP'],['🐫','CAMEL']],
[['🐇','RABBIT'],['🐒','MONKEY'],['🫏','DONKEY'],['🦜','PARROT'],['🐢','TURTLE']],
[['🐘','ELEPHANT'],['🦒','GIRAFFE'],['🐊','CROCODILE'],['🦋','BUTTERFLY'],['🦏','RHINOCEROS']]
];
data[2]=spellLevels.flat().map(([a,word])=>({a,word}));
data[1].push(
{a:'🐝',q:'A honeybee makes',end:'.',choices:['milk','honey','wool'],correct:1},
{a:'🦒',q:'A giraffe has a long',end:'.',choices:['neck','fin','wing'],correct:0},
{a:'🐈',q:'A baby cat is a',end:'.',choices:['cub','calf','kitten'],correct:2},
{a:'🐑',q:'Sheep give us',end:'.',choices:['wool','honey','eggs'],correct:0},
{a:'🐟',q:'A fish breathes through its',end:'.',choices:['ears','gills','wings'],correct:1});
data[3].push(
{a:'🦒',q:'Which animal has a long neck?',choices:['🐈 Cat','🦒 Giraffe','🐕 Dog'],correct:1},
{a:'🐘',q:'Which animal has a trunk?',choices:['🐘 Elephant','🐯 Tiger','🐇 Rabbit'],correct:0},
{a:'🐇',q:'Which animal is a herbivore?',choices:['🦁 Lion','🐯 Tiger','🐇 Rabbit'],correct:2},
{a:'🐈',q:'Which animal says meow?',choices:['🐈 Cat','🐄 Cow','🐕 Dog'],correct:0},
{a:'🐫',q:'Which animal has a hump?',choices:['🐎 Horse','🐫 Camel','🦓 Zebra'],correct:1});
data[4].push(
{q:'Match animals with body features.',left:['🐘 Elephant','🐦 Bird','🐟 Fish','🦒 Giraffe'],right:['Fins','Long neck','Trunk','Wings'],pairs:[2,3,0,1]},
{q:'Match animals with the products they give us.',left:['🐄 Cow','🐑 Sheep','🐝 Honeybee','🐔 Hen'],right:['Eggs','Honey','Milk','Wool'],pairs:[2,3,1,0]});
data[5].push({q:'Define wild animals.',parts:['Animals that','live in nature','are called wild animals.']});
data[6].push(
{q:'Birds or mammals?',groups:['Birds 🪶','Mammals 🐾'],parts:['🦜 Parrot','🐄 Cow','🐦 Sparrow','🐘 Elephant'],answers:[0,1,0,1]},
{q:'Animals that fly or swim?',groups:['Fly 🕊️','Swim 🌊'],parts:['🦋 Butterfly','🐟 Fish','🐝 Bee','🐬 Dolphin'],answers:[0,1,0,1]});
data[7].push(
{q:'What does a giraffe eat?',parts:['A giraffe','eats leaves','from trees.']},
{q:'What is a baby dog called?',parts:['A baby dog','is called','a puppy.']},
{q:'What do sheep give us?',parts:['Sheep','give us','wool.']},
{q:'Why does an elephant use its trunk?',parts:['An elephant uses its trunk','to drink water','and pick up food.']},
{q:'What does a honeybee make?',parts:['A honeybee','makes','honey.']});
data[8].push({q:'Colour the turtle!',art:'turtle'},{q:'Colour the bird!',art:'bird'});
const art={butterfly:[['path','M146 100 C108 -12 18 7 25 62 C29 90 90 112 146 100Z'],['path','M154 100 C195 -12 282 7 275 62 C271 90 210 112 154 100Z'],['path','M146 105 C43 80 26 159 72 177 C110 189 136 145 146 105Z'],['path','M154 105 C257 80 274 159 228 177 C190 189 164 145 154 105Z'],['ellipse','cx="150" cy="109" rx="13" ry="47"'],['circle','cx="150" cy="57" r="16"']],fish:[['path','M95 100 L24 38 L24 162Z'],['path','M126 56 L160 16 L197 64Z'],['path','M122 144 L165 183 L191 140Z'],['ellipse','cx="170" cy="100" rx="88" ry="58"'],['path','M163 96 Q107 55 115 115 Q130 134 163 96Z']],elephant:[['ellipse','cx="125" cy="103" rx="80" ry="67"'],['rect','x="61" y="140" width="36" height="45" rx="8"'],['rect','x="133" y="140" width="36" height="45" rx="8"'],['path','M207 99 Q260 108 252 150 Q244 182 212 162 L218 143 Q238 154 236 141 Q232 125 202 129Z'],['circle','cx="195" cy="83" r="52"'],['ellipse','cx="157" cy="85" rx="30" ry="42"']]};
const detail={butterfly:'<path d="M142 43 Q125 14 114 22 M158 43 Q175 14 186 22" fill="none" stroke="#49394b" stroke-width="3"/><circle cx="144" cy="54" r="2.5"/><circle cx="156" cy="54" r="2.5"/><path d="M145 62 Q150 68 155 62" fill="none" stroke="#49394b" stroke-width="2"/>',fish:'<circle cx="219" cy="80" r="6" fill="#49394b"/><path d="M238 112 Q249 117 255 106" fill="none" stroke="#49394b" stroke-width="3"/>',elephant:'<circle cx="212" cy="76" r="5" fill="#49394b"/><path d="M45 94 Q18 104 30 137" fill="none" stroke="#49394b" stroke-width="4"/>'};
art.turtle=[['ellipse','cx="145" cy="113" rx="83" ry="60"'],['circle','cx="242" cy="107" r="29"'],['ellipse','cx="91" cy="166" rx="22" ry="20"'],['ellipse','cx="190" cy="166" rx="22" ry="20"'],['path','M64 110 L30 88 L39 128Z'],['path','M145 55 L194 87 L192 140 L145 170 L99 140 L96 87Z']];detail.turtle='<circle cx="250" cy="100" r="5"/><path d="M244 116 Q253 121 260 113" fill="none" stroke="#49394b" stroke-width="2"/>';
art.bird=[['path','M84 112 L20 60 L44 139Z'],['ellipse','cx="145" cy="117" rx="77" ry="54"'],['circle','cx="209" cy="65" r="42"'],['path','M242 61 L287 74 L243 86Z'],['path','M90 111 Q150 75 173 124 Q135 164 90 111Z']];detail.bird='<circle cx="222" cy="60" r="5"/><path d="M129 166 L122 185 M161 166 L172 185" fill="none" stroke="#49394b" stroke-width="4"/>';
Object.assign(art,extraArt);for(const key of Object.keys(extraArt)) detail[key]='';
const animalChapter={title:'Animals World (Bonus)',icon:'🦁',scene:['🌴','🌳','🌿','🌿'],levels:spellLevels,data};
const chapters=[...curriculum.map(makeChapter),animalChapter,...subjectUnits];
chapters.forEach(c=>{c.subject??='EVS';if(c.subject==='Mathematics'){c.data[1]=c.data[1].slice(0,10);c.data[3]=c.data[3].slice(0,10);}});
const letters=word=>!word?[]:typeof Intl.Segmenter==='function'?Array.from(new Intl.Segmenter('hi',{granularity:'grapheme'}).segment(word),x=>x.segment):Array.from(word);
// Three learning levels; all original words remain in the practice and battle banks.
const oldWordIndices=[0,1,2,3,4,10,11,12,13,14,20,21,22,23,24];
for(const c of chapters){
 const old=c.levels; c.practiceLevels=[old.slice(0,2).flat(),old.slice(2,4).flat(),old[4]];
 c.levels=[old[0],old[2],old[4]];c.data[2]=c.levels.flat().map(([a,word])=>({a,word}));
}
let currentChapter=0;
let spellingPreview=false;
const seenSpellings=new Set();
let section=0,index=0,earned=new Set(),celebrated=new Set(),balance=0,assembled=[],used=[],matched=[],sorted=[],selected=-1,answer=-1,painted={},ink='#ff709f',done=false,learn=0,timers=[],order=[],practice=false,practiceItem=null;
const storageKey='evs-progress-v4';
let activeKey=storageKey;
const emptyState=()=>({chapter:0,theme:'jungle',progress:{},events:{}});
function readState(key,migrate=false){
 try {const raw=localStorage.getItem(key);if(raw){const x=JSON.parse(raw);return {...emptyState(),...x,progress:x.progress||{},events:x.events||{}}}
 if(migrate){let x=JSON.parse(localStorage.getItem('evs-progress-v3')||'null');
 if(!x){const old=JSON.parse(localStorage.getItem('evs-progress-v2')||'{}');x={...emptyState(),theme:old.theme||'jungle',progress:{12:old}}}
 for(const p of Object.values(x.progress||{})){let archive=[];p.earned=(p.earned||[]).flatMap(id=>{if(!id.startsWith('2:'))return [id];let n=oldWordIndices.indexOf(+id.split(':')[1]);if(n<0){archive.push(id);return []}return ['2:'+n]});p.archived=archive;p.celebrated=(p.celebrated||[]).flatMap(id=>{if(!id.startsWith('spelling-'))return [id];let n=[0,2,4].indexOf(+id.split('-')[1]);return n<0?[]:['spelling-'+n]});}
 return {...emptyState(),...x,events:{}}}
 }catch{}return emptyState();
}
let state=readState(storageKey,true);
$('#subject').innerHTML=Object.entries(subjectMeta).map(([name,m])=>'<option value="'+name+'">'+m.icon+' '+name+'</option>').join('');
function chapterOptions(subject){$('#subject').value=subject;let list=chapters.map((c,i)=>({c,i})).filter(x=>x.c.subject===subject);$('#chapter').innerHTML=list.map(({c,i},n)=>'<option value="'+i+'">'+c.icon+' '+(i===12?'Bonus':(n+1)+'.')+' '+c.title+'</option>').join('');}
$('#subject').onchange=e=>{let subject=e.target.value;let options=chapters.map((c,i)=>({c,i})).filter(x=>x.c.subject===subject);let saved=options.filter(x=>state.progress[x.i]?.updatedAt).sort((a,b)=>state.progress[b.i].updatedAt-state.progress[a.i].updatedAt)[0];switchChapter((saved||options[0]).i);};
function save(){try{state.chapter=currentChapter;state.theme=$('#theme').value;state.progress[currentChapter]={...state.progress[currentChapter],earned:[...earned],celebrated:[...celebrated],balance,cursor:{section,index},updatedAt:Date.now()};localStorage.setItem(activeKey,JSON.stringify(state));window.evsCloud?.schedule();}catch{}}
function loadAccount(key,remote){activeKey=key;state=remote||readState(key,key===storageKey);$('#theme').value=state.theme||'jungle';document.body.className=$('#theme').value;switchChapter(Math.max(0,Math.min(chapters.length-1,+state.chapter||0)),true);}
function event(type){const id=crypto.randomUUID?.()||Date.now()+'-'+Math.random();state.events[id]={type,chapter:currentChapter,section,index,practice:practice||earned.has(section+':'+index),at:Date.now()};save()}
function activity(){return practiceItem||data[section][index]}
function switchChapter(i,initial=false){
 if(!initial)save();
 currentChapter=i;const c=chapters[i];data=c.data;spellLevels=c.levels;
 const p=state.progress[i]||{};earned=new Set(p.earned||[]);celebrated=new Set(p.celebrated||[]);balance=p.balance||0;if(initial)practice=false;practiceItem=null;
 $('#chapter').value=String(i);chapterOptions(c.subject);$('#chapter').value=String(i);document.body.dataset.subject=c.subject;$('.subtitle').textContent='Class 3 · '+c.subject+' · '+(i===12?'Bonus practice':'Chapter '+(chapters.filter((x,j)=>j<=i&&x.subject===c.subject).length));$('.logo').textContent=c.icon;
 document.querySelectorAll('.land span').forEach((e,j)=>e.textContent=c.scene[j]);
 $('#party').hidden=true;section=Math.max(0,Math.min(8,+p.cursor?.section||0));index=Math.max(0,Math.min(data[section].length-1,+p.cursor?.index||0));
 if(section===2&&!levelUnlocked(Math.floor(index/5)))index=0;init();stats();save();document.dispatchEvent(new Event('learningchapterchange'));
}
function shuffle(a){let b=[...a];for(let i=b.length-1;i>0;i--){let j=Math.floor(Math.random()*(i+1));[b[i],b[j]]=[b[j],b[i]]}return b}
function say(s){try{speechSynthesis.cancel();let u=new SpeechSynthesisUtterance(s);u.lang=/[\u0900-\u097F]/.test(s)?'hi-IN':'en-IN';u.rate=.78;speechSynthesis.speak(u)}catch{}}
let audio;function beep(ok){try{audio??=new (window.AudioContext||window.webkitAudioContext)();audio.resume();let t=audio.currentTime,o=audio.createOscillator(),g=audio.createGain();o.frequency.setValueAtTime(ok?660:210,t);o.frequency.setValueAtTime(ok?990:150,t+.08);g.gain.setValueAtTime(.07,t);g.gain.exponentialRampToValueAtTime(.001,t+.21);o.connect(g);g.connect(audio.destination);o.start();o.stop(t+.23)}catch{}}
function burst(x,y){for(let i=0;i<12;i++){let e=document.createElement('span');e.className='spark';e.textContent=['✨','⭐','🎉'][i%3];e.style.left=x+'px';e.style.top=y+'px';e.style.setProperty('--x',Math.cos(i*.52)*95+'px');e.style.setProperty('--y',Math.sin(i*.52)*95+'px');document.body.append(e);setTimeout(()=>e.remove(),850)}}
function status(s,bad=false){let e=$('.status');if(e){e.textContent=s;e.classList.toggle('bad',bad)}}
function error(b){event('wrong');beep(false);b.classList.add('wrong');status('Try again! You can do it. 😊',true);setTimeout(()=>b.classList.remove('wrong'),700)}
function levelUnlocked(l){return l===0||Array.from({length:l*5},(_,i)=>earned.has('2:'+i)).every(Boolean)}
function celebrationKey(){return section===2?'spelling-'+Math.floor(index/5):'section-'+section}
function finish(){if(done)return;done=true;let id=section+':'+index;let repeat=practice||earned.has(id);event(repeat?'practice':'complete');if(!repeat){earned.add(id);save()}if(repeat){beep(true);stats();return}beep(true);stats();const start=section===2?Math.floor(index/5)*5:0,end=section===2?start+5:data[section].length;const complete=Array.from({length:end-start},(_,i)=>earned.has(section+':'+(start+i))).every(Boolean);if(complete&&!celebrated.has(celebrationKey())){celebrated.add(celebrationKey());balance+=10;save();stats();const label=section===2?'Spelling Level '+(Math.floor(index/5)+1):names[section];timers.push(setTimeout(()=>showParty(label),250))}else{let b=$('#board').getBoundingClientRect();burst(b.x+b.width/2,b.y+b.height/3)}}
function showParty(label){const modal=$('#party');modal.hidden=false;$('#partytitle').textContent=label+' complete!';let remaining=10;$('#partyresult').textContent='Pop all 10 balloons!';$('#partygrid').innerHTML=Array.from({length:10},(_,i)=>'<button class="partyballoon" style="--h:'+(i*42)+'deg" aria-label="Pop reward balloon">🎈</button>').join('');$('#partygrid').querySelectorAll('button').forEach(b=>b.onclick=()=>{if(b.disabled)return;let r=b.getBoundingClientRect();burst(r.x+r.width/2,r.y+r.height/2);b.textContent='✨';b.disabled=true;remaining--;balance=Math.max(0,balance-1);beep(true);save();stats();if(!remaining)$('#partyresult').textContent='🏆 Learning Champion! New sticker unlocked!';});$('#partydone').focus()}
$('#partydone').onclick=()=>{$('#party').hidden=true};

function stats(){let total=data.reduce((a,b)=>a+b.length,0);$('#score').textContent='⭐ '+(earned.size+(state.progress[currentChapter]?.archived?.length||0))*10;$('#count').textContent=earned.size+' / '+total+' completed';$('#progress').style.width=(earned.size/total*100)+'%';$('#stickertext').textContent=celebrated.size?'You earned '+celebrated.size+' sticker'+(celebrated.size===1?'':'s')+'!':'Your chapter stickers will appear here.';$('#collection').textContent=[...celebrated].slice(-12).map((_,i)=>stickers[i%stickers.length]).join(' ');$('#rewardmessage').textContent=balance?'Pop your reward balloons!':earned.size?'Keep learning for more balloons!':'Complete a section or spelling level to earn balloons!';$('#balloons').replaceChildren();for(let i=0;i<Math.min(balance,12);i++){let b=document.createElement('button');b.className='balloon';b.textContent='🎈';b.setAttribute('aria-label','Pop balloon');b.onclick=()=>{let r=b.getBoundingClientRect();burst(r.x+r.width/2,r.y+r.height/2);balance--;beep(true);save();stats()};$('#balloons').append(b)}}
function token(s){return '<span class="token">'+s+'</span>'}
function button(s,i,cl=''){return '<button class="choice '+cl+'" data-i="'+i+'" style="--c:'+colors[i%colors.length]+'">'+s+'</button>'}
function init(){practiceItem=null;if(practice&&section===2){const bank=chapters[currentChapter].practiceLevels[Math.floor(index/5)];const [a,word]=bank[Math.floor(Math.random()*bank.length)];practiceItem={a,word}}timers.forEach(clearTimeout);timers=[];try{speechSynthesis.cancel()}catch{};assembled=[];used=[];matched=[];sorted=[];selected=-1;answer=-1;painted={};done=false;learn=0;let d=activity();order=shuffle(Array.from({length:(letters(d.word).length||d.parts?.length||0)},(_,i)=>i));const key=activeKey+':'+currentChapter+':'+d.word;spellingPreview=section===2&&(practice||!earned.has('2:'+index))&&!seenSpellings.has(key)&&!state.progress[currentChapter]?.seenWords?.includes(d.word);render();save()}
function move(dir){if(dir===1&&section===3&&chapters[currentChapter].subject==='Mathematics'&&(index+1)%10===0&&index+1<data[section].length){if(!confirm('Set complete. Start the next set of up to 10 questions?'))return;}let targetSection=section,targetIndex=index+dir;if(targetIndex>=data[targetSection].length){if(targetSection===names.length-1){if(currentChapter<chapters.length-1){switchChapter(currentChapter+1);return}status('You reached the final activity!');return}targetSection++;targetIndex=0}else if(targetIndex<0){if(targetSection===0){if(currentChapter>0){switchChapter(currentChapter-1);return}return}targetSection--;targetIndex=data[targetSection].length-1}if(!practice&&targetSection===2&&!levelUnlocked(Math.floor(targetIndex/5))){status('Finish the previous spelling level first!');return}section=targetSection;index=targetIndex;init()}
function render(){let d=activity();$('#nav').innerHTML=names.map((n,i)=>'<button data-s="'+i+'" class="'+(i===section?'current':'')+'"><span>'+icons[i]+'</span>'+n+'</button>').join('');document.querySelectorAll('[data-s]').forEach(b=>b.onclick=()=>{section=+b.dataset.s;index=0;init()});let nav=$('#nav'),cur=nav.querySelector('.current');if(cur.offsetLeft<nav.scrollLeft||cur.offsetLeft+cur.offsetWidth>nav.scrollLeft+nav.clientWidth)nav.scrollLeft=cur.offsetLeft-12;
let h='<div class="meta">'+(practice?'🔁 Practice · ':earned.has(section+':'+index)?'✅ Completed · Practice · ':'')+names[section]+' · '+(section===2?'Level '+(Math.floor(index/5)+1)+' • Word '+(index%5+1)+' of 5':(chapters[currentChapter].subject==='Mathematics'&&section===3?('Set '+(Math.floor(index/10)+1)+' · '+(index%10+1)+' of '+Math.min(10,data[section].length-Math.floor(index/10)*10)):(index+1)+' of '+data[section].length))+'</div>';
if(section===0)h+='<div class="animalLesson"><div class="portrait"><div class="animal">'+d.a+'</div><h2 class="chalk">'+d.q+'</h2><span>'+d.hi+'</span><button class="speakname" id="speakname" aria-label="Listen to topic">🔊</button></div><div class="factarea">'+(learn?d.lines.slice(0,learn).map((l,i)=>'<div class="learnline fact" style="--fact:'+colors[i]+'">'+l+'</div>').join(''):'<p class="chalk">Let’s learn about '+d.q+'!</p>')+'<button class="choice" style="--c:#ffdf81" id="teach">🔊 '+(learn===0?'Let us learn':learn===d.lines.length?'Read again':'Next fact')+'</button></div></div>';
if(section===1)h+='<h2>Fill in the blank</h2><div class="animal">'+d.a+'</div><div class="chalk">'+d.q+' <span style="color:#ffda75">'+(answer<0?'_______':d.choices[answer])+'</span>'+d.end+'</div><div class="pool">'+d.choices.map((x,i)=>button(x,i,answer===i?'good':'')).join('')+'</div>';
if(section===2){h+='<div class="levels">'+spellLevels.map((l,i)=>'<button data-level="'+i+'" '+(!practice&&!levelUnlocked(i)?'disabled':'')+' class="'+(Math.floor(index/5)===i?'active':'')+'">'+(!practice&&!levelUnlocked(i)?'🔒 ':'⭐ ')+['Easy','Medium','Hard'][i]+'</button>').join('')+'</div><h2>'+(spellingPreview?'Remember this word!':'Arrange the letters')+'</h2><div class="animal">'+d.a+'</div>';
h+=(spellingPreview?'<div class="wordprompt spelling-peek" aria-live="polite">'+d.word+'</div><p>Look at the word, then choose the first letter to hide it.</p>':'')+'<div class="wordprompt">Listen and spell <button id="speakword" class="speakname" aria-label="Listen to word">🔊</button></div><div class="slots">'+Array.from(letters(d.word),(_,i)=>'<div class="slot">'+(assembled[i]||'')+'</div>').join('')+'</div><div class="pool">'+order.filter(i=>!used.includes(i)).map(i=>button(letters(d.word)[i],i)).join('')+'</div>'}


if(section===3)h+='<div class="animal">'+d.a+'</div><h2>'+d.q+'</h2><div class="pool">'+d.choices.map((x,i)=>button((answer===i?'✔ ':'')+x,i,answer===i?'good':'')).join('')+'</div>';
if(section===4)h+='<h2>'+d.q+'</h2><div class="match"><div>'+d.left.map((x,i)=>matched.includes(i)?'<div class="vanish">✨</div>':button(x,i,selected===i?'selected':'')).join('')+'</div><div>'+d.right.map((x,i)=>matched.some(j=>d.pairs[j]===i)?'<div class="vanish">✨</div>':button(x,i+d.left.length)).join('')+'</div></div>';
if(section===5||section===7)h+='<h2>'+d.q+'</h2><div class="answer">'+(assembled.length?assembled.map(token).join(''):'Choose the blocks in the correct order')+'</div><div class="pool">'+order.filter(i=>!used.includes(i)).map(i=>button(d.parts[i],i)).join('')+'</div>';
if(section===6)h+='<h2>'+d.q+'</h2><div class="match">'+d.groups.map((x,i)=>'<div class="groupbox"><strong>'+x+'</strong>'+sorted.filter(j=>d.answers[j]===i).map(j=>token(d.parts[j])).join('')+'<button class="choice" style="--c:#fff0ad" data-group="'+i+'">Place here</button></div>').join('')+'</div><div class="pool">'+d.parts.map((x,i)=>sorted.includes(i)?'':button(x,i,selected===i?'selected':'')).join('')+'</div>';
if(section===8)h+='<h2>'+d.q+'</h2><svg class="art" viewBox="0 0 300 200" aria-label="Drawing for colouring"><g stroke="#49394b" stroke-width="3.5" stroke-linejoin="round">'+art[d.art].map(([tag,v],i)=>'<'+tag+' '+(tag==='path'?'d="'+v+'"':v)+' fill="'+(painted[i]||'#fff')+'" role="button" tabindex="0" aria-label="Colour part '+(i+1)+'" data-part="'+i+'"/>').join('')+'</g>'+detail[d.art]+'</svg><div class="palette">'+['#ff709f','#ffc843','#996ce6','#48caff','#66c46f','#f28d43','#8d5a3d','#7485a5'].map((c,i)=>'<button class="swatch '+(ink===c?'selected':'')+'" style="background:'+c+'" data-ink="'+c+'" aria-label="Colour '+(i+1)+'"></button>').join('')+'</div><p>Pick a colour, then tap the drawing.</p>';
$('#practice-mode').classList.toggle('on',practice);$('#board').innerHTML=h+'<div class="status" aria-live="polite">'+(done?'🌟 Excellent! Your activity is complete.':'')+'</div>';bind(d)}
function bind(d){const board=$('#board');if(d.q&&section!==0){const audioButton=document.createElement('button');audioButton.className='speakname';audioButton.textContent='🔊';audioButton.setAttribute('aria-label','Listen to question');audioButton.onclick=()=>say(d.q+(section===1?' blank':''));const heading=board.querySelector(section===1?'.chalk':'h2');if(heading)heading.append(' ',audioButton);else board.prepend(audioButton);}if($('#ready-word'))$('#ready-word').onclick=()=>{timers.forEach(clearTimeout);timers=[];spellingPreview=false;render()};if($('#speakword'))$('#speakword').onclick=()=>say(d.word);document.querySelectorAll('[data-level]').forEach(b=>b.onclick=()=>{let l=+b.dataset.level;if(practice||levelUnlocked(l)){index=l*5;init()}});if($('#speakname'))$('#speakname').onclick=()=>say(d.q);document.querySelectorAll('[data-i]').forEach(b=>b.onclick=()=>{if(done)return;let i=+b.dataset.i;if(section===1||section===3){if(i!==d.correct)return error(b);answer=i;finish()}else if(section===2){if(spellingPreview){spellingPreview=false;seenSpellings.add(activeKey+':'+currentChapter+':'+d.word);state.progress[currentChapter]??={};state.progress[currentChapter].seenWords=[...new Set([...(state.progress[currentChapter].seenWords||[]),d.word])];save();if(letters(d.word)[i]!==letters(d.word)[assembled.length]){render();return error(document.querySelector('[data-i="'+i+'"]'))}}if(letters(d.word)[i]!==letters(d.word)[assembled.length])return error(b);used.push(i);assembled.push(letters(d.word)[i]);if(assembled.length===letters(d.word).length)finish()}else if(section===4){if(i<d.left.length){selected=i;render();return}if(selected<0)return status('Choose an item first.');if(d.pairs[selected]!==i-d.left.length)return error(b);matched.push(selected);selected=-1;beep(true);if(matched.length===d.left.length)finish()}else if(section===5||section===7){if(i!==assembled.length)return error(b);assembled.push(d.parts[i]);used.push(i);if(assembled.length===d.parts.length)finish()}else if(section===6){selected=i}render()});
document.querySelectorAll('[data-group]').forEach(b=>b.onclick=()=>{if(done)return;if(selected<0)return status('Choose an item first.');if(d.answers[selected]!==+b.dataset.group)return error(b);sorted.push(selected);selected=-1;if(sorted.length===d.parts.length)finish();render()});
document.querySelectorAll('[data-ink]').forEach(b=>b.onclick=()=>{ink=b.dataset.ink;render()});
document.querySelectorAll('[data-part]').forEach(b=>{const fill=()=>{painted[b.dataset.part]=ink;if(Object.keys(painted).length===art[d.art].length)finish();render()};b.onclick=fill;b.onkeydown=e=>{if(e.key===' '||e.key==='Enter'){e.preventDefault();fill()}}});
if($('#teach'))$('#teach').onclick=()=>{if(learn===d.lines.length)learn=0;let line=d.lines[learn];learn++;say(line.replace('🍎','').replace('🏡','').replace('🐣','').replace('✨',''));if(learn===d.lines.length)finish();render()}}
$('#hint').onclick=()=>{if(spellingPreview)return;event('hint');let d=activity();let h=section===0?'Tap Let us learn or Next fact to hear the lesson.':section===1||section===3?d.choices[d.correct]:section===2?'Next letter: '+(letters(d.word)[assembled.length]||'Done'):section===4?selected<0?'Choose an item first.':'Match with '+d.right[d.pairs[selected]]:section===5||section===7?'Next block: '+(d.parts[assembled.length]||'Done'):section===6?selected<0?'Choose an item first.':'Place in '+d.groups[d.answers[selected]]:'Choose any colour and touch a white part.';status('💡 '+h)};
$('#retry').onclick=init;$('#next').onclick=()=>move(1);$('#prev').onclick=()=>move(-1);$('#theme').onchange=e=>{document.body.className=e.target.value;save()};$('#chapter').onchange=e=>switchChapter(+e.target.value);$('#theme').value=state.theme||'jungle';document.body.className=$('#theme').value;switchChapter(Math.max(0,Math.min(chapters.length-1,Number(state.chapter)||0)),true);

