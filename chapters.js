// Original practice material aligned with Class 3 Our Wondrous World.
const curriculum = [
// title, icon, scenery, five sets of five spelling words, concept cards, groups, classification, colouring subject
['Family and Friends','🏡',['🏡','🌳','👨‍👩‍👧','🪴'],
'HOME MUM DAD AUNT LOVE|UNCLE SISTER FATHER MOTHER FRIEND|COUSIN FAMILY PARENT CARING SHARING|RESPECT NEIGHBOUR TOGETHER HELPFUL CHILDREN|GRANDMOTHER GRANDFATHER KINDNESS RELATIONSHIP COMMUNITY',
[
['👪','Family','परिवार','A family is a group of people who care for one another.','We can help each other at home.','Families can be of different sizes and types.'],
['👵','Grandparents','दादा-दादी / नाना-नानी','Grandparents are the parents of our parents.','They can share memories and stories with us.','We can listen to and help older family members.'],
['🤝','Friends','दोस्त','Friends enjoy spending time together.','Good friends listen, share and respect differences.','We can welcome someone who is new.'],
['🏘️','Neighbours','पड़ोसी','Neighbours are people living near us.','Neighbours can help one another.','We should keep shared spaces clean.'],
['🧹','Helping at home','घर में मदद','Everyone can help with suitable household tasks.','Putting toys away keeps the home tidy.','Work is not limited to boys or girls.'],
['💛','Respect','सम्मान','Respect means treating others with care.','Listen when someone is speaking.','Ask before borrowing another person’s things.']],
['Caring actions','Unkind actions'],['Share a toy','Push a friend','Help at home','Laugh at someone','Listen kindly','Break someone’s toy'],[0,1,0,1,0,1],'house'],
['Going to Mela','🎡',['🎡','🎪','🎠','🎈'],
'FAIR RIDE TOY GAME FOOD|STALL SWEET TICKET MUSIC DRUM|CROWD WHEEL MONEY DANCE MARKET|BALLOON PUPPET SAFETY VISITOR VENDOR|CELEBRATION ENTERTAINMENT HANDICRAFTS EXHIBITION COMMUNITY',
[
['🎡','Mela','मेला','A mela is a fair where people gather.','There may be games, rides and stalls.','People enjoy meeting friends and family.'],
['🛍️','Stall','दुकान','A stall is a small temporary shop.','Vendors sell food, toys or crafts.','We pay for things we choose to buy.'],
['🎟️','Ticket','टिकट','A ticket may allow entry or a ride.','Wait for your turn in a queue.','Follow instructions at rides.'],
['🪆','Puppet show','कठपुतली खेल','Puppets can tell stories.','Performers move puppets using hands or strings.','Traditional arts can be enjoyed at fairs.'],
['🧑‍🤝‍🧑','Crowd safety','भीड़ में सुरक्षा','Stay with your trusted adult at a busy fair.','If lost, ask an identified helper for assistance.','Do not wander away alone.'],
['🗑️','Clean mela','स्वच्छ मेला','Put rubbish in the correct bin.','Use shared spaces politely.','Avoid wasting food.']],
['At a fair','Safe habits'],['Toy stall','Wait in line','Puppet show','Stay with adult','Giant wheel','Use a bin'],[0,1,0,1,0,1],'wheel'],
['Celebrating Festivals','🪔',['🪔','🎉','🌸','🎊'],
'LAMP GIFT SONG STAR RICE|SWEET COLOR MUSIC DANCE LIGHT|DIWALI HOLI PONGAL ONAM EID|CHRISTMAS VAISAKHI RANGOLI LANTERN HARVEST|FESTIVAL TRADITION CELEBRATION DECORATION TOGETHER',
[
['🪔','Diwali','दीवाली','Many people celebrate Diwali with lamps.','Families may decorate homes and share sweets.','Celebrate safely and consider animals.'],
['🌈','Holi','होली','Holi is often celebrated with colours.','Ask permission before putting colour on someone.','Use water carefully.'],
['🌙','Eid','ईद','Many families celebrate Eid with prayers and greetings.','People may share meals and help others.','We can wish our friends well.'],
['🎄','Christmas','क्रिसमस','Christmas is celebrated by many people in December.','Some families decorate trees and exchange gifts.','Kindness and sharing are important.'],
['🌾','Harvest festivals','फसल के त्योहार','Harvest festivals celebrate crops and farming.','Pongal, Onam and Vaisakhi are examples.','Different regions have their own customs.'],
['🤝','Celebrating together','मिलकर उत्सव','People celebrate in many different ways.','Respect other traditions and choices.','Keep celebrations safe and clean.']],
['Festival activities','Careful habits'],['Decorate a home','Ask before applying colour','Sing songs','Save water','Share sweets','Use a bin'],[0,1,0,1,0,1],'lamp'],
['Getting to Know Plants','🌱',['🌳','🌻','🌿','🌷'],
'SEED ROOT LEAF STEM TREE|FRUIT GRASS HERB SHRUB WATER|FLOWER BRANCH GARDEN THORN PLANT|CLIMBER CREEPER SAPLING PETAL SHADOW|GERMINATION SUNLIGHT VEGETABLE EVERGREEN POLLEN',
[
['🌱','Seed','बीज','Many plants grow from seeds.','A seed needs suitable conditions to sprout.','Water, warmth and air help many seeds germinate.'],
['🌿','Roots','जड़ें','Roots hold a plant in the soil.','They take up water and minerals.','Some roots store food.'],
['🍃','Leaves','पत्तियाँ','Leaves are often green.','Green leaves use sunlight to make food.','Leaves have different shapes and textures.'],
['🌻','Flower','फूल','Flowers are parts of many plants.','Some flowers later develop into fruits.','Insects may visit flowers.'],
['🌳','Trees and shrubs','पेड़ और झाड़ियाँ','Trees usually have a tall woody trunk.','Shrubs usually have several woody stems.','Herbs often have soft stems.'],
['🍇','Climbers and creepers','बेलें','Climbers need support to grow upwards.','Creepers spread along the ground.','A grapevine climbs and a pumpkin plant can creep.']],
['Plant parts','Things plants need'],['Root','Water','Leaf','Sunlight','Stem','Air'],[0,1,0,1,0,1],'flower'],
['Plants and Animals Live Together','🦋',['🌳','🐦','🌻','🦋'],
'BEE ANT BIRD NEST LEAF|DEER FROG SEED FRUIT GRASS|FOREST FLOWER INSECT SHELTER MONKEY|POLLEN HABITAT ANIMAL GARDEN OXYGEN|POLLINATION HERBIVORE CARNIVORE OMNIVORE BUTTERFLY',
[
['🐝','Pollination','परागण','Some insects carry pollen from flower to flower.','This helps many plants make seeds.','Bees often visit flowers for nectar.'],
['🐦','Shelter','आश्रय','Trees provide shelter to many animals.','Some birds build nests on branches.','Tree holes can shelter small creatures.'],
['🦌','Plant eaters','शाकाहारी','Herbivores eat plants.','Deer and rabbits are examples.','They depend on plants for food.'],
['🦊','Animal eaters','मांसाहारी','Carnivores eat other animals.','They are part of nature.','Animals have different food needs.'],
['🐒','Seed dispersal','बीज का फैलाव','Animals sometimes carry seeds away from a plant.','Seeds may fall from fruits eaten by birds.','This can help new plants grow elsewhere.'],
['🌳','Habitat','प्राकृतिक आवास','A habitat is a living thing’s natural home.','It provides food, water and shelter.','Protecting habitats helps plants and animals.']],
['Plant eaters','Animal eaters'],['Deer','Lion','Rabbit','Tiger','Cow','Eagle'],[0,1,0,1,0,1],'butterfly'],
['Living in Harmony','🤝',['🏞️','🌳','🕊️','🏡'],
'CARE HELP KIND SAFE TEAM|PEACE SHARE WATER FRIEND CLEAN|RESPECT ANIMAL GARDEN SHELTER LISTEN|TOGETHER COMMUNITY NEIGHBOUR PROTECT GENTLE|COOPERATION COMPASSION RESPONSIBILITY ENVIRONMENT DIFFERENCE',
[
['🤝','Cooperation','सहयोग','Cooperation means working together.','A group can share tasks.','Everyone can contribute in their own way.'],
['🐕','Care for animals','जानवरों की देखभाल','Animals need food, water and shelter.','Do not tease or chase animals.','Ask an adult to help an injured animal.'],
['🌳','Care for plants','पौधों की देखभाल','Plants need suitable water and light.','Avoid breaking branches for fun.','Enjoy flowers without damaging plants.'],
['🧑‍🤝‍🧑','Inclusion','सबको साथ लेना','People have different abilities and interests.','Invite others to join games.','Respect another person’s choices.'],
['🕊️','Peace','शांति','Talk calmly when you disagree.','Listen to another person’s ideas.','Ask a trusted adult for help if needed.'],
['🏞️','Shared spaces','साझा जगहें','Parks and playgrounds are shared places.','Keep them clean and safe.','Take turns using swings and other equipment.']],
['Helpful choices','Harmful choices'],['Water a plant','Break a branch','Share a swing','Tease an animal','Invite a friend','Litter in a park'],[0,1,0,1,0,1],'tree'],
['Water – A Precious Gift','💧',['🌊','☁️','🌧️','🏞️'],
'TAP RAIN DROP WELL WASH|WATER RIVER CLOUD POND DRINK|BUCKET BOTTLE STREAM OCEAN CLEAN|DROPLET STORAGE SAVING FILTER SPRING|EVAPORATION CONDENSATION RAINWATER COLLECTION CONSERVATION',
[
['💧','Water','पानी','All living things need water.','We use water for drinking, cooking and washing.','Clean drinking water is important.'],
['🌧️','Rain','बारिश','Rain is a natural source of fresh water.','Rain can fill ponds, rivers and lakes.','Rainwater can also soak into soil.'],
['☁️','Water cycle','जल चक्र','Water can evaporate into water vapour.','Cooling vapour can form tiny droplets in clouds.','Water can return to Earth as rain.'],
['🚰','Saving water','जल बचाना','Turn off the tap while brushing.','Tell an adult about a leaking tap.','Use only the water you need.'],
['🪣','Storing water','पानी का भंडारण','Use a clean covered container for drinking water.','Do not put dirty hands into stored water.','Ask an adult about safe drinking water.'],
['🏞️','Water sources','जल स्रोत','Rivers, lakes and wells are sources of water.','Water may come to homes through pipes.','Keep water sources free of rubbish.']],
['Water sources','Ways to save water'],['Rain','Close tap','River','Fix leaks','Well','Use a bucket wisely'],[0,1,0,1,0,1],'drop'],
['Food We Eat','🍎',['🍎','🥕','🌾','🍇'],
'RICE MILK DAL EGG FOOD|FRUIT WHEAT BREAD PULSE WATER|CARROT POTATO BANANA GRAINS PROTEIN|VEGETABLE BREAKFAST FARMER HEALTHY COOKING|NUTRITION INGREDIENTS AGRICULTURE WHOLESOME BALANCED',
[
['🌾','Grains','अनाज','Rice and wheat are grains.','Grains are common foods in many homes.','Farmers grow crops that become food.'],
['🥦','Vegetables','सब्जियाँ','We eat different parts of plants as vegetables.','Carrot is a root and spinach is a leaf.','Wash produce before eating or cooking it.'],
['🍎','Fruits','फल','Many fruits grow on trees or other plants.','Mangoes and guavas are examples.','Different fruits grow in different seasons.'],
['🥛','Milk and other foods','दूध और अन्य खाद्य','Milk, pulses and other foods provide nutrients.','People eat different foods in different families.','A variety of foods helps us grow.'],
['🧑‍🌾','From farm to plate','खेत से थाली तक','Farmers grow and harvest crops.','Food may travel to markets and shops.','Many people help bring food to our homes.'],
['🍽️','Food care','भोजन की देखभाल','Wash hands before eating.','Keep food clean and covered.','Take only what you can eat and avoid waste.']],
['Food from plants','Food from animals'],['Rice','Milk','Carrot','Egg','Mango','Curd'],[0,1,0,1,0,1],'apple'],
['Staying Healthy and Happy','😊',['🏃','🌞','🌈','⚽'],
'SOAP REST PLAY SLEEP WASH|TEETH BRUSH WATER SMILE HAPPY|HEALTH TOWEL EXERCISE CLEAN SAFETY|HYGIENE FITNESS FEELINGS KINDNESS ROUTINE|TOOTHBRUSH HANDWASHING PROTECTION WELLBEING FRIENDSHIP',
[
['🧼','Clean hands','साफ हाथ','Wash hands with soap and water.','Wash before eating and after using the toilet.','Clean hands help prevent the spread of germs.'],
['🪥','Clean teeth','साफ दाँत','Brush teeth in the morning and before bed.','Use a suitable toothbrush.','Ask a trusted adult or dentist for help with tooth care.'],
['🏃','Active play','खेलना','Running and playing help us stay active.','Choose games you enjoy.','Rest and drink water when you need to.'],
['😴','Rest','आराम','Our bodies need sleep and rest.','A regular bedtime can help.','Tell an adult if you feel unwell.'],
['😊','Feelings','भावनाएँ','Everyone has different feelings.','It is okay to feel sad or worried.','Talk to a trusted adult when you need help.'],
['🛡️','Personal safety','व्यक्तिगत सुरक्षा','Your body belongs to you.','You can say no to unsafe or unwanted touch.','Tell a trusted adult if anything makes you feel unsafe.']],
['Healthy habits','Unhelpful habits'],['Wash hands','Skip brushing','Play safely','Hide feeling unwell','Rest when tired','Leave rubbish around'],[0,1,0,1,0,1],'ball'],
['The World of Things','🧱',['🪵','🧱','🪟','📦'],
'WOOD IRON CLAY ROCK GLASS|PAPER METAL CLOTH STONE PLASTIC|RUBBER COTTON SMOOTH ROUGH STRONG|MATERIAL OBJECT NATURAL OPAQUE FLEXIBLE|TRANSPARENT TRANSLUCENT TEXTURE PROPERTY OBSERVATION',
[
['🪵','Wood','लकड़ी','Wood comes from trees.','It is used for many kinds of furniture.','Wood can have different textures.'],
['🥄','Metal','धातु','Many spoons and pots are made of metal.','Some metals are shiny and strong.','Different metals have different properties.'],
['🪟','Glass','काँच','Clear glass lets light pass through.','Glass can be used for windows.','Broken glass can be sharp; ask adults for help.'],
['📄','Paper','कागज़','Paper is used for books and drawing.','Paper can be folded or torn.','Used paper can often be recycled.'],
['🧶','Cloth','कपड़ा','Cloth is made from fibres.','Cotton is one natural fibre.','Cloth can be soft, rough, thin or thick.'],
['🔍','Light and materials','प्रकाश और पदार्थ','Transparent materials let us see clearly through them.','Translucent materials let some light through.','Opaque materials do not let us see through them.']],
['Natural objects','Human-made objects'],['Pebble','Book','Leaf','Chair','Shell','Bottle'],[0,1,0,1,0,1],'kite'],
['Making Things','🧵',['🪚','🧵','🏺','🧱'],
'CLAY TOOL POT WOOD WORK|CRAFT PAPER THREAD WHEEL CLOTH|BASKET NEEDLE TAILOR POTTER HAMMER|CARPENTER WEAVING MODEL DESIGN MATERIAL|HANDICRAFT CONSTRUCTION DECORATION CREATIVITY TRADITION',
[
['🏺','Potter','कुम्हार','A potter makes objects from clay.','Clay can be shaped when soft.','Clay pots are often dried and fired.'],
['🧵','Tailor','दर्जी','A tailor stitches fabric to make clothes.','A tailor measures and cuts fabric.','Needles and scissors must be used safely.'],
['🪚','Carpenter','बढ़ई','A carpenter works with wood.','Carpenters make and repair furniture.','They use tools to measure, cut and join wood.'],
['🧺','Weaving','बुनाई','Weaving joins strands in a pattern.','Baskets and cloth can be woven.','Different fibres make different products.'],
['🏠','Making a home','घर बनाना','Homes can be made with different materials.','Builders choose materials to suit local needs.','Many people work together to build a home.'],
['✂️','Design and craft','डिजाइन और शिल्प','Plan what you want to make.','Choose materials and safe tools.','Try, improve and reuse materials where possible.']],
['Materials','Made objects'],['Clay','Pot','Wood','Chair','Thread','Cloth'],[0,1,0,1,0,1],'pot'],
['Taking Charge of Waste','♻️',['🌱','🗑️','🌳','♻️'],
'BIN BAG CAN WASTE CLEAN|PAPER PEEL GLASS REUSE REDUCE|RECYCLE COMPOST PLASTIC GARBAGE LITTER|DRYWASTE WETWASTE SORTING DUSTBIN LEFTOVER|BIODEGRADABLE SEGREGATION ENVIRONMENT RECYCLING RESPONSIBILITY',
[
['🗑️','Waste','कचरा','Waste is material we no longer need.','Some waste can be reused or recycled.','Put waste in the correct container.'],
['🍌','Wet waste','गीला कचरा','Fruit and vegetable peels are organic waste.','Suitable kitchen scraps can become compost.','Keep wet waste apart from dry recyclables.'],
['📦','Dry waste','सूखा कचरा','Clean dry paper and boxes are examples.','Some dry materials can be recycled.','Follow the waste rules in your area.'],
['♻️','Three Rs','तीन आर','Reduce means using fewer unnecessary things.','Reuse means using an item again.','Recycle means making useful material from waste.'],
['🌱','Compost','खाद','Compost can be made from suitable organic waste.','It becomes material that can enrich soil.','An adult can help set up a compost bin.'],
['🌍','Clean surroundings','स्वच्छ परिवेश','Do not throw waste in streets or water.','Carry a reusable bag when suitable.','Ask adults to handle broken glass or hazardous waste.']],
['Wet organic waste','Dry recyclable waste'],['Banana peel','Clean paper','Apple core','Cardboard','Vegetable peel','Clean metal can'],[0,1,0,1,0,1],'bin']
];
const extraArt={
house:[['path','M45 82 L150 13 L255 82Z'],['rect','x="64" y="82" width="172" height="105"'],['rect','x="130" y="120" width="43" height="67"'],['rect','x="80" y="105" width="36" height="36"'],['rect','x="185" y="105" width="36" height="36"']],
wheel:[['circle','cx="150" cy="90" r="70"'],['path','M150 90 L100 183 H200Z'],['circle','cx="150" cy="25" r="15"'],['circle','cx="85" cy="90" r="15"'],['circle','cx="215" cy="90" r="15"'],['circle','cx="150" cy="155" r="15"'],['circle','cx="150" cy="90" r="15"']],
lamp:[['path','M150 95 Q106 67 150 10 Q194 67 150 95Z'],['path','M38 104 Q150 135 262 104 Q245 185 150 185 Q55 185 38 104Z'],['ellipse','cx="150" cy="104" rx="112" ry="19"'],['path','M72 145 Q150 190 228 145 Q150 165 72 145Z']],
flower:[['rect','x="143" y="88" width="14" height="103" rx="5"'],['path','M145 150 Q63 92 65 160 Q108 191 145 150Z'],['path','M157 160 Q231 100 234 163 Q193 196 157 160Z'],['circle','cx="150" cy="33" r="29"'],['circle','cx="104" cy="66" r="29"'],['circle','cx="196" cy="66" r="29"'],['circle','cx="150" cy="78" r="24"']],
tree:[['rect','x="130" y="90" width="40" height="100" rx="5"'],['circle','cx="95" cy="92" r="56"'],['circle','cx="205" cy="92" r="56"'],['circle','cx="150" cy="54" r="51"'],['circle','cx="150" cy="105" r="43"']],
drop:[['path','M150 10 Q245 115 230 153 Q210 192 150 192 Q90 192 70 153 Q55 115 150 10Z'],['ellipse','cx="118" cy="115" rx="13" ry="28"'],['circle','cx="160" cy="151" r="14"']],
apple:[['path','M149 63 Q75 15 57 83 Q38 160 112 186 Q150 199 188 186 Q262 160 243 83 Q225 15 149 63Z'],['path','M150 63 Q145 35 167 15 L178 20 Q160 40 161 65Z'],['path','M164 37 Q221 1 234 29 Q223 68 164 37Z']],
ball:[['circle','cx="150" cy="100" r="87"'],['path','M63 100 Q150 51 237 100 Q150 149 63 100Z'],['path','M150 13 Q100 100 150 187 Q200 100 150 13Z'],['circle','cx="150" cy="100" r="20"']],
kite:[['path','M150 12 L247 90 L150 165 L53 90Z'],['path','M150 12 L150 90 L53 90Z'],['path','M150 90 L247 90 L150 165Z'],['path','M150 165 L140 194 L168 190Z']],
pot:[['path','M90 57 Q40 95 76 164 Q150 202 224 164 Q260 95 210 57Z'],['ellipse','cx="150" cy="54" rx="70" ry="20"'],['path','M64 119 Q150 145 236 119 L230 143 Q150 169 70 143Z']],
bin:[['path','M82 63 H218 L203 190 H97Z'],['rect','x="71" y="45" width="158" height="20" rx="8"'],['rect','x="130" y="24" width="40" height="21" rx="7"'],['path','M150 92 L175 134 L125 134Z'],['path','M117 143 H183 L150 171Z']]
};
function makeChapter(c){
 const [title,icon,scene,words,cards,groups,parts,answers,art]=c;
 const levels=words.split('|').map(level=>level.split(' ').map(word=>[icon,word]));
 const lessons=cards.map(([a,q,hi,...lines])=>({a,q,hi,lines}));
 // Each prompt is grounded in a concept card, with contrasting answers from the same chapter.
 const pick=(i,k)=>cards[(i+k)%cards.length];
 const blanks=cards.map((card,i)=>{
  const sentence=card[3].replace(/\.$/,'');const split=sentence.lastIndexOf(' '),word=sentence.slice(split+1);
  const alternatives=cards.map(c=>c[3].replace(/\.$/,'').split(' ').at(-1)).filter(x=>x.toLowerCase()!==word.toLowerCase());
  const distinct=[...new Set(alternatives)];return {a:card[0],q:sentence.slice(0,split),end:'.',choices:[word,distinct[0],distinct[1]],correct:0};
 });
 const quiz=cards.map((card,i)=>({a:card[0],q:'Which statement is true about '+card[1].toLowerCase()+'?',choices:[pick(i,2)[3],card[3],pick(i,4)[3]],correct:1}));
 // deterministic rotation with matching answer index
 const rotate=q=>{const n=q.q.length%3;return {...q,choices:q.choices.map((_,i)=>q.choices[(i+n)%3]),correct:(q.correct-n+3)%3}};
 const match=[0,3].map(start=>({q:'Match each topic with its fact.',left:cards.slice(start,start+3).map(x=>x[0]+' '+x[1]),right:[cards[start+1][3],cards[start+2][3],cards[start][3]],pairs:[2,0,1]}));
 const blocks=s=>{const w=s.replace(/[.。]$/,'').split(' ');let a=Math.ceil(w.length/3),b=Math.ceil((w.length-a)/2);return [w.slice(0,a).join(' '),w.slice(a,a+b).join(' '),w.slice(a+b).join(' ')+'.'].filter(x=>x!=='.')};
 const definitions=cards.map(card=>({q:'Explain '+card[1].toLowerCase()+'.',parts:blocks(card[3])}));
 const qa=cards.map(card=>({q:'Tell one more fact about '+card[1].toLowerCase()+'.',parts:blocks(card[4])}));
 return {title,icon,scene,levels,data:[lessons,blanks.map(rotate),levels.flat().map(([a,word])=>({a,word})),quiz.map(rotate),match,definitions,[{q:'Sort these into the right groups.',groups,parts,answers}],qa,[{q:'Colour the '+art+'!',art}]]};
}
