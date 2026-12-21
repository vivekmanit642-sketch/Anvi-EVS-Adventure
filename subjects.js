// Original Class 3 foundation units; stable original EVS chapter IDs are preserved.
const subjectMeta={
 EVS:{icon:'🌿',scene:['🌴','🌳','🌿','🐦']},
 Mathematics:{icon:'🧮',scene:['🔢','📐','🧮','⭐']},
 English:{icon:'📖',scene:['📚','✏️','🔤','📝']},
 Hindi:{icon:'🪷',scene:['🪷','📚','✏️','🌼']},
 Computer:{icon:'💻',scene:['💻','🖱️','⌨️','🤖']},
 GK:{icon:'🌍',scene:['🌎','🚀','🏛️','🌟']}
};
const subjectUnits=[];
function unit(subject,title,icon,groups,words,rows,art='ball'){
 const cards=rows.split('\n').map((row,i)=>{
  const [q,fact,example]=row.split('|');return [['🔵','🟢','🟡','🟣','🟠','🔴'][i],q,q,fact,example,example];
 });
 const vocab=[...new Set(words.split(' '))];
 if(vocab.length!==25)throw Error(title+' must have 25 unique words: '+vocab.length);
 const descriptor=[title,icon,subjectMeta[subject].scene,Array.from({length:5},(_,i)=>vocab.slice(i*5,i*5+5).join(' ')).join('|'),cards,groups,cards.map(c=>c[1]),[0,0,0,1,1,1],art];
 const c=makeChapter(descriptor);c.subject=subject;
 // Abstract concepts do not have a unique pictorial answer; use fact quizzes instead.
 c.data[0].forEach(l=>{l.a=icon;l.lines=l.lines.slice(0,2);l.hi='';});
 if(subject==='Hindi')c.data[1]=cards.map((card,i)=>({a:icon,q:card[4]+' विषय:',end:'',choices:[card[1],cards[(i+2)%6][1],cards[(i+4)%6][1]],correct:0}));
 c.data[6][0].q='Sort: '+groups.join(' / ');
 c.data[3]=cards.map((card,i)=>({a:icon,q:'Which fact describes '+card[1]+'?',choices:[card[3],cards[(i+2)%6][3],cards[(i+4)%6][3]],correct:0}));
 for(const S of [1,3])c.data[S]=c.data[S].map((q,i)=>{const n=i%q.choices.length;return {...q,choices:q.choices.map((_,j)=>q.choices[(j+n)%q.choices.length]),correct:(q.correct-n+q.choices.length)%q.choices.length}});
 subjectUnits.push(c);return c;
}
function maths(title,icon,groups,words,rows,formula,art){
 const c=unit('Mathematics',title,icon,groups,words,rows,art);
 const questions=Array.from({length:18},(_,i)=>{const [q,a]=formula(i);const choices=[String(a),String(typeof a==='number'?a+1:a+'0'),String(typeof a==='number'?a+5:'Not '+a)];return {a:icon,q,choices,correct:0}});
 const rotate=(q,i)=>({...q,choices:q.choices.map((_,j)=>q.choices[(j+i)%3]),correct:(3-i%3)%3});c.data[1]=questions.slice(0,9).map((q,i)=>rotate({...q,end:''},i));c.data[3]=questions.slice(9).map(rotate);return c;
}
maths('Numbers & Place Value','🔢',['Place values','Number comparisons'],'one two three four five six seven eight nine ten eleven twelve hundred thousand digit number before after greater smaller equal place value compare expanded',`Ones|The last digit tells the ones.|In 326 the ones digit is 6.
Tens|The second digit from the right tells tens.|In 326 the tens digit is 2.
Hundreds|The third digit from the right tells hundreds.|In 326 the hundreds digit is 3.
Greater than|The greater number has a larger value.|420 is greater than 240.
Smaller than|The smaller number has a lesser value.|120 is smaller than 210.
Equal to|Equal numbers have the same value.|300 is equal to 300.`,i=>{let n=100+i*37;return ['How many hundreds are in '+n+'?',Math.floor(n/100)]});
maths('Addition & Subtraction','➕',['Adding','Subtracting'],'add sum plus total join more carry tens ones count subtract minus take away less fewer borrow difference left answer regroup column calculate check result',`Sum|A sum is the result of adding.|12 plus 8 gives 20.
Addend|An addend is a number being added.|In 4 plus 6 both numbers are addends.
Carry|Regroup ten ones as one ten.|8 plus 7 makes one ten and five ones.
Difference|A difference is the result of subtraction.|15 minus 4 gives 11.
Borrow|Regroup one ten as ten ones.|For 32 minus 8 borrow one ten.
Take away|Subtraction can mean taking away.|Take 3 from 10 and get 7.`,i=>i%2?[''+(40+i*3)+' − '+(i+8)+' =',32+i*2]:[''+(12+i*4)+' + '+(9+i)+' =',21+i*5]);
maths('Multiplication & Division','✖️',['Multiplication','Division'],'times groups equal array multiply double triple product rows columns skip count table factor divide share split quotient remainder groupsize repeated addition sharing equally divisor',`Product|A product is a multiplication answer.|3 times 4 equals 12.
Array|An array has equal rows of objects.|Two rows of four make eight.
Factor|A factor is a number being multiplied.|2 and 5 are factors of 10.
Quotient|A quotient is a division answer.|12 divided by 3 is 4.
Sharing|Division can share things equally.|Share 15 sweets among 5 children.
Remainder|A remainder is what is left after dividing.|Seven divided by two leaves one.`,i=>{let a=2+i%8,b=2+Math.floor(i/3);return i%2?[a*b+' ÷ '+a+' =',b]:[a+' × '+b+' =',a*b]});
maths('Fractions','🍕',['Equal parts','Fraction vocabulary'],'half whole part share equal third fourth quarter slice piece fraction numerator denominator divide circle shape unit halves thirds quarters portion compare smaller larger number',`Half|A half is one of two equal parts.|Two halves make one whole.
Third|A third is one of three equal parts.|Three thirds make one whole.
Quarter|A quarter is one of four equal parts.|Four quarters make one whole.
Numerator|The numerator counts selected parts.|In 2/5 the numerator is 2.
Denominator|The denominator counts all equal parts.|In 2/5 the denominator is 5.
Whole|A whole is the complete object.|Four equal quarters form a whole.`,i=>{let n=2+i;return ['One piece out of '+n+' equal pieces is 1 divided by',n]},'apple');
maths('Shapes & Patterns','📐',['Flat shapes','Solid shapes'],'line side corner circle square triangle rectangle shape pattern straight curved cube cone sphere cylinder edge face vertex solid flat round symmetry repeat design measure',`Triangle|A triangle has three sides.|A triangular sign has three corners.
Square|A square has four equal sides.|A chessboard square has four corners.
Circle|A circle has no corners.|A coin face is circular.
Cube|A cube has six square faces.|A dice is shaped like a cube.
Sphere|A sphere is round like a ball.|A sphere has no flat face.
Cylinder|A cylinder has two circular flat faces.|A tin can is cylindrical.`,i=>['Complete the pattern: '+[i+1,i+3,i+5].join(', ')+',',i+7],'kite');
maths('Measurement, Time & Money','⏰',['Measurement','Time and money'],'long short tall metre litre gram ruler clock hour minute rupee coin note price change length weight capacity kilogram centimetre calendar week month money bills',`Length|Length measures how long something is.|A ruler measures centimetres.
Mass|Mass tells how much matter an object has.|A bag can weigh two kilograms.
Capacity|Capacity tells how much a container holds.|A bottle may hold one litre.
Hour|An hour has sixty minutes.|Two hours have 120 minutes.
Rupee|The rupee is the currency of India.|One hundred paise make one rupee.
Change|Change is money returned after payment.|Pay 20 rupees for an item costing 15 and get 5.`,i=>i%2?['You pay ₹'+(50+i)+' for an item costing ₹'+(20+i%5)+'. Change in rupees:',30+i-i%5]:['Minutes in '+(1+i/2)+' hours:',60*(1+i/2)],'wheel');
unit('English','Nouns & Pronouns','📚',['Nouns','Pronouns'],'name boy girl book school city place animal person thing noun common proper pencil teacher pronoun she he they we it you subject sentence plural',`Person|A person noun names someone.|Teacher is a noun.
Place|A place noun names a location.|School is a place noun.
Thing|A thing noun names an object.|Pencil is a thing noun.
He|He can replace a boy’s name.|Rohan reads becomes He reads.
She|She can replace a girl’s name.|Anvi sings becomes She sings.
They|They can replace names of several people.|The children play becomes They play.`,'house');
unit('English','Verbs & Adjectives','🏃',['Action words','Describing words'],'run jump read sing write swim walk play dance draw eat drink sleep green small big happy kind soft bright smooth adjective action describe verb',`Run|Run is an action verb.|I run in the park.
Read|Read is an action verb.|We read a story.
Write|Write is an action verb.|She writes a letter.
Small|Small describes size.|A small bird sits on a tree.
Bright|Bright describes light or colour.|The bright sun shines.
Kind|Kind describes helpful behaviour.|A kind friend shares toys.`,'flower');
unit('English','Sentences & Punctuation','✏️',['Sentence types','Punctuation marks'],'word sentence question answer ask tell order request full stop comma point capital letter beginning ending mark exclaim command period statement quotation polite grammar meaning',`Statement|A statement tells something.|The sky is blue.
Question|A question asks something.|Where is my book?
Command|A command tells someone what to do.|Please close the door.
Full stop|A full stop ends a statement.|I like mangoes.
Question mark|A question mark ends a question.|Are you ready?
Exclamation mark|An exclamation mark shows strong feeling.|What a lovely day!`,'lamp');
unit('English','Tenses & Word Families','📝',['Time words','Word relationships'],'past present future today yesterday tomorrow now soon before after walk walked walking play played playing happy unhappy kind unkind like dislike help helpful word',`Past|Past tense tells what already happened.|I played yesterday.
Present|Present tense tells what happens now.|I play every day.
Future|Future tense tells what will happen.|I will play tomorrow.
Synonym|A synonym has a similar meaning.|Happy and glad are similar.
Antonym|An antonym has an opposite meaning.|Hot and cold are opposites.
Prefix|A prefix is added before a word.|Un plus kind makes unkind.`,'kite');
unit('English','Reading, Vocabulary & Writing','📖',['Reading skills','Writing skills'],'story poem title author character beginning middle ending setting problem solution read listen speak write letter greeting paragraph message detail topic idea example meaning describe',`Title|A title names a piece of writing.|The title helps us predict a story.
Character|A character is someone in a story.|A rabbit may be a character.
Setting|A setting tells where or when a story happens.|A forest can be a setting.
Greeting|A greeting starts a letter politely.|Dear Friend is a greeting.
Paragraph|A paragraph groups related sentences.|Write three sentences about your pet.
Ending|An ending finishes a story or message.|A story can end with a solution.`,'tree');
unit('Hindi','स्वर, व्यंजन और मात्राएँ','🔤',['स्वर','व्यंजन'],'कमल कलम घर फल जल वन मन राम नाम बाल राजा माला खाना पानी आकाश बादल किताब गुलाब सूरज चिड़िया विद्यालय परिवार कहानी कविता दोस्त',`अ|अ एक स्वर है।|अ से अनार बनता है।
आ|आ एक दीर्घ स्वर है।|आ से आम बनता है।
इ|इ एक ह्रस्व स्वर है।|इ से इमली बनती है।
क|क एक व्यंजन है।|क से कमल बनता है।
म|म एक व्यंजन है।|म से मछली बनती है।
न|न एक व्यंजन है।|न से नल बनता है।`,'flower');
unit('Hindi','संज्ञा और सर्वनाम','📕',['संज्ञा','सर्वनाम'],'बालक बालिका नदी पर्वत शहर गांव पुस्तक मेज कुर्सी बच्चा माता पिता दादी चाचा शिक्षक छात्र वह मैं तुम हम आप वे मेरा तुम्हारा उनका',`व्यक्ति|व्यक्ति का नाम संज्ञा होता है।|राम व्यक्ति का नाम है।
स्थान|स्थान का नाम संज्ञा होता है।|दिल्ली एक स्थान है।
वस्तु|वस्तु का नाम संज्ञा होता है।|पुस्तक एक वस्तु है।
मैं|मैं अपने लिए सर्वनाम है।|मैं खेलता हूँ।
तुम|तुम सामने वाले के लिए सर्वनाम है।|तुम पढ़ते हो।
वह|वह किसी अन्य व्यक्ति का सर्वनाम है।|वह हँसती है।`,'house');
unit('Hindi','क्रिया और विशेषण','🎨',['क्रिया','विशेषण'],'खाना पीना चलना दौड़ना पढ़ना लिखना गाना खेलना सोना हँसना रोना नाचना सुंदर बड़ा छोटा मीठा खट्टा लाल नीला हरा अच्छा नया पुराना नरम ठंडा',`पढ़ना|पढ़ना काम बताने वाली क्रिया है।|बच्चा किताब पढ़ता है।
खेलना|खेलना एक क्रिया है।|हम मैदान में खेलते हैं।
लिखना|लिखना एक क्रिया है।|अन्वी पत्र लिखती है।
लाल|लाल रंग बताने वाला विशेषण है।|लाल फूल सुंदर है।
मीठा|मीठा स्वाद बताने वाला विशेषण है।|मीठा आम स्वादिष्ट है।
बड़ा|बड़ा आकार बताने वाला विशेषण है।|बड़ा पेड़ छाया देता है।`,'apple');
unit('Hindi','लिंग, वचन और शब्द अर्थ','🪷',['एकवचन','बहुवचन'],'लड़का लड़की घोड़ा घोड़ी राजा रानी बेटा बेटी शेर शेरनी माला फूल फल पत्ता पत्ते किताब किताबें चिड़िया चिड़ियाँ बच्चा बच्चे तारा तारे रास्ता रास्ते',`लड़का|लड़का एकवचन है।|एक लड़का खेलता है।
किताब|किताब एकवचन है।|एक किताब मेज पर है।
पत्ता|पत्ता एकवचन है।|हरा पत्ता सुंदर है।
लड़के|लड़के बहुवचन है।|दो लड़के खेलते हैं।
किताबें|किताबें बहुवचन है।|कई किताबें मेज पर हैं।
पत्ते|पत्ते बहुवचन है।|पेड़ पर अनेक पत्ते हैं।`,'tree');
unit('Hindi','वाक्य, कहानी और कविता','📗',['कहानी','भाषा अभ्यास'],'कहानी कविता वाक्य शब्द अर्थ प्रश्न उत्तर मित्र विद्यालय बगीचा ईमानदारी मेहनत सहायता दया साहस खुशी दुख सुबह शाम रात दिन सपना पुस्तक संदेश सीख',`पात्र|कहानी में पात्र होते हैं।|खरगोश एक पात्र हो सकता है।
स्थान|कहानी किसी स्थान पर होती है।|जंगल कहानी का स्थान हो सकता है।
सीख|कहानी से अच्छी सीख मिलती है।|सच बोलना अच्छी सीख है।
वाक्य|वाक्य पूरा अर्थ देता है।|मैं स्कूल जाता हूँ।
प्रश्न|प्रश्न कुछ पूछता है।|तुम कहाँ जाते हो?
उत्तर|उत्तर प्रश्न का जवाब देता है।|मैं घर जाता हूँ।`,'lamp');
unit('Computer','Computer & Its Parts','💻',['Input','Output'],'computer monitor keyboard mouse screen printer speaker input output click type display cursor device machine desktop laptop tablet button cable power system hardware digital microphone',`Keyboard|A keyboard is used to type text.|Press keys to enter letters.
Mouse|A mouse moves the pointer.|Click to select an item.
Microphone|A microphone captures sound.|Speak into a microphone.
Monitor|A monitor displays information.|See pictures on the screen.
Printer|A printer puts information on paper.|Print a drawing on paper.
Speaker|A speaker plays sound.|Listen to music through a speaker.`,'house');
unit('Computer','Files, Desktop & Software','📁',['Files and folders','Software and tools'],'file folder icon desktop window menu open close save copy paste rename delete recycle software program paint text document picture edit tool select create application',`File|A file stores information.|A picture can be saved as a file.
Folder|A folder organises files.|Keep school files in a folder.
Filename|A filename identifies a file.|Give your drawing a useful name.
Paint|Paint is software for drawing.|Use a brush to draw pictures.
Text editor|A text editor lets you type words.|Type and save a short note.
Calculator|A calculator helps with arithmetic.|Use it to check a sum.`,'kite');
unit('Computer','Typing, Drawing & Coding','⌨️',['Typing tools','Drawing and coding'],'space enter shift erase typing letter number keyboard brush pencil line colour fill shape select undo redo command code step block repeat loop sequence algorithm',`Spacebar|The spacebar adds a space.|Separate two words with a space.
Enter|Enter can begin a new line.|Press Enter after a sentence.
Backspace|Backspace removes the character before the cursor.|Correct a typing mistake.
Brush|A brush draws strokes.|Choose a colour before drawing.
Sequence|A sequence puts instructions in order.|First move then turn.
Loop|A loop repeats an instruction.|Repeat four steps to make a pattern.`,'flower');
unit('Computer','Internet & Digital Safety','🛡️',['Internet tools','Safety habits'],'internet web browser website search link online email message password private safe trust adult report help share stranger address photo permission account protect security respect',`Browser|A browser opens web pages.|Use a browser with adult guidance.
Search|A search helps find information.|Search for a school topic.
Email|Email sends electronic messages.|Ask an adult before sending.
Password|A password helps protect an account.|Keep passwords private.
Personal details|Personal details should not be shared with strangers.|Ask a trusted adult first.
Report|Report worrying online messages to a trusted adult.|Close the page and tell a grown-up.`,'lamp');
unit('GK','India & National Symbols','🇮🇳',['National symbols','Places in India'],'india flag tiger lotus peacock anthem emblem capital delhi river mountain state city village country nation culture festival map ocean language unity heritage freedom wheel',`Tiger|The tiger is India’s national animal.|Tigers live in forest habitats.
Lotus|The lotus is India’s national flower.|Lotus grows in water.
Peacock|The Indian peafowl is India’s national bird.|A peacock has colourful feathers.
New Delhi|New Delhi is the capital of India.|It is the seat of the national government.
Himalayas|The Himalayas are mountains in northern India.|Many high peaks are found there.
Ganga|The Ganga is a major river in India.|Rivers support farms and communities.`,'flower');
unit('GK','Earth, Space & Sky','🌎',['Earth features','Space objects'],'earth water land ocean river mountain island planet moon sun star sky cloud orbit space rocket satellite galaxy light shadow day night globe continent world',`Ocean|An ocean is a vast body of salt water.|Earth has five named oceans.
Mountain|A mountain is a high landform.|Some mountains have snow.
Island|An island is land surrounded by water.|Islands can be large or small.
Sun|The Sun is a star.|It gives Earth light and warmth.
Moon|The Moon is Earth’s natural satellite.|It reflects sunlight.
Mars|Mars is a planet in the solar system.|Mars is called the Red Planet.`,'ball');
unit('GK','Sports, Arts & Culture','🏅',['Sports','Arts'], 'sport cricket football hockey tennis chess race run swim medal team player coach match goal bat ball racket music dance painting drama song rhythm culture',`Cricket|Cricket uses a bat and ball.|Teams score runs.
Football|Football players mainly use their feet.|Teams try to score goals.
Chess|Chess is a board game.|Players move pieces according to rules.
Music|Music uses sounds and rhythm.|A flute can play a tune.
Dance|Dance uses body movement.|Dancers move to rhythm.
Painting|Painting uses colour to create pictures.|Artists use brushes and other tools.`,'ball');
unit('GK','Community Helpers & Transport','🚒',['Helpers','Transport'],'doctor nurse teacher farmer driver police firefighter postman pilot train bus car bicycle boat ship plane road rail air water service school hospital traffic safety',`Doctor|A doctor helps people who are ill.|Doctors work in clinics and hospitals.
Teacher|A teacher helps children learn.|Teachers work in schools.
Farmer|A farmer grows crops or raises animals.|Farmers help produce food.
Train|A train travels on railway tracks.|Trains can carry many passengers.
Boat|A boat travels on water.|Boats can cross rivers.
Plane|A plane travels through the air.|Planes carry people and goods.`,'wheel');
unit('GK','Science, Inventions & Nature','🔬',['Natural things','Human-made tools'],'plant seed flower leaf root bird insect water rock soil sunlight magnet wheel clock phone bulb telescope microscope camera compass battery invention science nature discover',`Plant|A plant is a living thing.|Plants need water and light.
Rock|A rock is a natural solid material.|Rocks differ in colour and size.
Bird|A bird is an animal with feathers.|Many birds can fly.
Compass|A compass helps find direction.|Its needle points roughly north.
Telescope|A telescope helps us see distant objects.|Astronomers use telescopes.
Microscope|A microscope makes small objects appear larger.|Scientists use it to study cells.`,'tree');
// Extra exam-style questions are appended: previously completed activity IDs never move.
const examBanks=[
['Write the expanded form of 482.|400 + 80 + 2|40 + 80 + 2|400 + 8 + 2','Which number is greatest?|921|219|192','What comes just before 700?|699|701|690'],
['Riya has 32 pencils and gets 19 more. How many now?|51|41|13','A shop has 70 balls and sells 28. How many remain?|42|48|52','Which operation finds the total?|Addition|Subtraction|Division'],
['There are 5 bags with 6 apples each. How many apples?|30|11|25','24 sweets shared equally among 4 children. Each gets?|6|8|4','What is the remainder of 17 ÷ 5?|2|3|1'],
['One of four equal pieces is called?|One quarter|One half|One third','Which fraction is greater?|3/4|1/4|2/4','How many halves make a whole?|2|3|4'],
['How many corners does a rectangle have?|4|3|5','Find the next term: 5, 10, 15, __.|20|18|25','Which shape has no straight sides?|Circle|Square|Triangle'],
['What unit measures milk?|Litre|Metre|Kilogram','How many minutes are in two hours?|120|60|100','You pay ₹50 for ₹32 of fruit. Change?|₹18|₹22|₹12'],
['Choose the pronoun: Riya is tired. ___ needs rest.|She|They|He','Select the noun in: The cat sleeps.|cat|sleeps|the','Which is a proper noun?|India|city|river'],
['Choose the adjective: The red kite flies.|red|kite|flies','Choose the verb: Children play.|play|children|the','Complete: The elephant is very ___.|large|runs|under'],
['Arrange the sentence correctly.|I like mangoes.|Mangoes I like does.|Like I mangoes are.','Which punctuation ends a question?|?|!|,','Choose a command.|Close the door.|The door is red.|Is the door open?'],
['Choose the past tense of walk.|walked|walks|walking','Opposite of tall?|short|long|high','A synonym of happy?|glad|sad|angry'],
['Read: Anvi packed a lunch and went to the park. Where did she go?|Park|School|Shop','Read: The rabbit hid behind a tree. Who hid?|Rabbit|Tree|Bird','Which is a polite letter greeting?|Dear Friend|Stop now|Goodbye'],
['कौन-सा शब्द आ की मात्रा वाला है?|माला|कमल|फल','स्वर चुनिए।|ई|त|प','किस शब्द में इ की मात्रा है?|किताब|कमल|राम'],
['संज्ञा पहचानिए: राधा गाती है।|राधा|गाती|है','सर्वनाम चुनिए।|वह|कमल|किताब','स्थान का नाम कौन-सा है?|दिल्ली|मोहन|कलम'],
['क्रिया पहचानिए: बच्चे खेलते हैं।|खेलते|बच्चे|हैं','विशेषण पहचानिए: मीठा आम।|मीठा|आम|एक','रंग बताने वाला शब्द चुनिए।|नीला|चलना|पानी'],
['लड़का का बहुवचन?|लड़के|लड़की|लड़कियाँ','राजा का स्त्रीलिंग?|रानी|राजे|राजकुमार','दिन का विलोम?|रात|सुबह|दोपहर'],
['सही वाक्य चुनिए।|मैं घर जाता हूँ।|घर मैं हूँ जाता।|जाता मैं घर हैं।','प्रश्नवाचक वाक्य चुनिए।|तुम कहाँ रहते हो?|मैं खेलता हूँ।|यह फूल है।','कहानी में कौन काम करता है?|पात्र|शीर्षक|पृष्ठ'],
['Which device prints a drawing on paper?|Printer|Monitor|Keyboard','Which part moves the pointer?|Mouse|Speaker|Printer','Which device lets you hear sound?|Speaker|Keyboard|Mouse'],
['Where should related school files be stored?|Folder|Mouse|Screen','Which command keeps your work?|Save|Delete|Close','Which program draws pictures?|Paint|Calculator|Clock'],
['Which key removes the previous letter?|Backspace|Spacebar|Enter','Which key adds a blank space?|Spacebar|Shift|Enter','What repeats a set of coding instructions?|Loop|File|Folder'],
['A stranger asks for your address online. What should you do?|Tell a trusted adult|Send it|Share your password','Which information should stay private?|Password|Favourite colour|Name of a planet','What opens web pages?|Browser|Printer|Keyboard'],
['Which is the capital of India?|New Delhi|Mumbai|Chennai','India’s national flower?|Lotus|Rose|Sunflower','Which is India’s national animal?|Tiger|Lion|Elephant'],
['Which object orbits Earth naturally?|Moon|Sun|Mars','Which planet is called the Red Planet?|Mars|Earth|Venus','Which gives Earth light and heat?|Sun|Moon|Cloud'],
['Which sport uses a racket?|Tennis|Football|Chess','Which game uses kings and queens?|Chess|Cricket|Hockey','Which activity uses brushes and colours?|Painting|Running|Swimming'],
['Who grows crops?|Farmer|Doctor|Pilot','Which vehicle runs on tracks?|Train|Boat|Plane','Who helps children learn at school?|Teacher|Farmer|Pilot'],
['Which instrument helps us see very small objects?|Microscope|Telescope|Compass','Which tool shows direction?|Compass|Camera|Clock','Which is a natural living thing?|Plant|Wheel|Bulb']
];
subjectUnits.forEach((c,i)=>{
  for(const [j,entry] of (examBanks[i]||[]).entries()){
    const [q,correct,...wrong]=entry.split('|'),choices=[correct,...wrong],n=j%choices.length;
    c.data[3].push({a:c.icon,q,choices:choices.map((_,k)=>choices[(k+n)%choices.length]),correct:(choices.length-n)%choices.length});
  }
  // Larger fresh math question bank; each calculation is specific to its chapter.
  if(c.subject==='Mathematics'){
    for(let j=0;j<18;j++){
      let q,ans;
      if(i===0){let x=200+j*31;q='What is the tens digit in '+x+'?';ans=Math.floor(x/10)%10}
      if(i===1){let x=75+j*7,y=17+j;q=j%2?x+' − '+y+' = ?':x+' + '+y+' = ?';ans=j%2?x-y:x+y}
      if(i===2){let x=3+j%7,y=2+Math.floor(j/3);q=j%2?(x*y)+' ÷ '+x+' = ?':x+' × '+y+' = ?';ans=j%2?y:x*y}
      if(i===3){let x=2+j;q='Denominator of one of '+x+' equal parts?';ans=x}
      if(i===4){let x=j+4;q='Complete: '+[x,x+4,x+8].join(', ')+', ___';ans=x+12}
      if(i===5){let x=j+12;q='Change from ₹100 after spending ₹'+x+'?';ans=100-x}
      const v=[ans,ans+1,ans+4].map(String),n=j%3;c.data[3].push({a:c.icon,q,choices:v.map((_,k)=>v[(k+n)%3]),correct:(3-n)%3});
    }
  }
});
