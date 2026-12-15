/* Ha Kate Test Center – Supersonic Spelling Friends (UK phonics, higher levels)
   Thẻ từ + 3 game (dễ → khó) + 1 bài test cho mỗi chủ đề. Nạp sau gspec.js và gui.js. */
(function () {
"use strict";
var BOOK = "Supersonic Spelling Friends";
/* [gốc, từ mới, nghĩa, hình] – phần đầu lấy từ phiếu của trường, phần sau là từ bổ sung khó hơn */
var U = [
{ n: 1, t: "Suffix -ed", s: "-ed", rule: "To change to the past, add -ed.", suf: "ed", kind: "ed",
  w: [["melt","melted","tan chảy","🫠"],["jump","jumped","nhảy","🦘"],["work","worked","làm việc","💼"],["grasp","grasped","nắm chặt","✊"],["wash","washed","rửa","🧼"],["crash","crashed","đâm sầm","💥"],
      ["relax","relaxed","thư giãn","🛋️"],["play","played","chơi","⚽"],["shock","shocked","làm sốc","😱"],["frown","frowned","cau mày","😠"],["shout","shouted","hét to","📢"],["mix","mixed","trộn","🥣"],
      ["land","landed","hạ cánh","🛬"],["quack","quacked","kêu quạc quạc","🦆"],["buzz","buzzed","kêu vo vo","🐝"],["bark","barked","sủa","🐕"],["thrill","thrilled","làm hồi hộp, phấn khích","🤩"],["start","started","bắt đầu","🏁"],
      ["whisper","whispered","thì thầm","🤫"],["splash","splashed","té nước","💦"],["scream","screamed","hét lên","😫"],["crunch","crunched","nhai rôm rốp","🥕"],["squeak","squeaked","kêu chít chít","🐭"],["twist","twisted","vặn, xoắn","🌀"],
      ["sprint","sprinted","chạy nước rút","🏃"],["groan","groaned","rên rỉ","😩"],["scratch","scratched","cào, gãi","🐈"],["explain","explained","giải thích","🧑‍🏫"],
      ["phone","phoned","gọi điện","📞"],["bake","baked","nướng bánh","🧁"],["smile","smiled","mỉm cười","😊"],["dance","danced","nhảy múa","💃"],["hope","hoped","hy vọng","🤞"],["live","lived","sống","🏡"],["surprise","surprised","làm ngạc nhiên","🎁"],["change","changed","thay đổi","🔄"],["arrive","arrived","đến nơi","🚉"],["tie","tied","buộc","🎀"]],
  sen: [["Grandma [phoned] me on my birthday.","📞"],["We [baked] a chocolate cake.","🧁"],["The train [arrived] on time.","🚉"],["Mum [smiled] at the baby.","😊"],["The snowman [melted] in the sun.","⛄"],["The dog [barked] at the postman.","🐕"],["We [played] football after school.","⚽"],["The plane [landed] at the airport.","🛬"],["The duck [quacked] loudly.","🦆"],["Mum [mixed] the eggs and flour.","🥣"],["The bee [buzzed] around the flowers.","🐝"],["The cars [crashed] into each other.","💥"],["She [whispered] a secret to her friend.","🤫"],["The mouse [squeaked] and ran away.","🐭"],["The teacher [explained] the spelling rule.","🧑‍🏫"],["He [splashed] in the puddles.","💦"]] },
{ n: 2, t: "Suffix -ing", s: "-ing", rule: "You don't have to do anything – simply just add -ing.", suf: "ing", kind: "ing",
  w: [["buzz","buzzing","kêu vo vo","🐝"],["jump","jumping","nhảy","🦘"],["hack","hacking","chặt, đốn","🪓"],["huff","huffing","thở phì phò","😤"],["mix","mixing","trộn","🥣"],["yell","yelling","la hét","🗣️"],
      ["quack","quacking","kêu quạc quạc","🦆"],["sing","singing","hát","🎤"],["float","floating","nổi","🛟"],["paint","painting","vẽ, sơn","🎨"],["cook","cooking","nấu ăn","🍳"],["frown","frowning","cau mày","😠"],
      ["blink","blinking","chớp mắt","😉"],["repair","repairing","sửa chữa","🔧"],["think","thinking","suy nghĩ","💭"],["snow","snowing","có tuyết rơi","🌨️"],["growl","growling","gầm gừ","🐻"],["glow","glowing","phát sáng","✨"],
      ["whistle","whistling","huýt sáo","😗"],["splash","splashing","té nước","💦"],["squeak","squeaking","kêu chít chít","🐭"],["crunch","crunching","nhai rôm rốp","🥕"],["scratch","scratching","cào, gãi","🐈"],["dream","dreaming","mơ","😴"],
      ["roast","roasting","nướng","🍗"],["groan","groaning","rên rỉ","😩"],["shout","shouting","hét to","📢"],["sprint","sprinting","chạy nước rút","🏃"],
      ["phone","phoning","gọi điện","📞"],["bake","baking","nướng bánh","🧁"],["smile","smiling","mỉm cười","😊"],["dance","dancing","nhảy múa","💃"],["hope","hoping","hy vọng","🤞"],["change","changing","thay đổi","🔄"],["arrive","arriving","đến nơi","🚉"],["lie","lying","nằm","🛌"],["tie","tying","buộc","🎀"],["fly","flying","bay","🦅"],["cry","crying","khóc","😢"]].filter(function (x) { return x[0] !== "whistle"; }),
  sen: [["The bee is [buzzing] near the window.","🐝"],["Dad is [cooking] pancakes.","🍳"],["It is [snowing] outside!","🌨️"],["The bear is [growling] at the wolf.","🐻"],["Look! The boat is [floating] on the lake.","🛟"],["She is [painting] a rainbow.","🎨"],["The fireflies are [glowing] in the dark.","✨"],["Grandad is [repairing] my bike.","🔧"],["I am [thinking] about my answer.","💭"],["The children are [splashing] in the pool.","💦"],["The cat is [scratching] the sofa.","🐈"],["We are [singing] a song.","🎤"],["Holly and James are [dancing] at the party.","💃"],["The baby is [crying] for milk.","😢"],["Look! The kite is [flying] high.","🪁"],["We are [baking] bread today.","🧁"]] },
{ n: 3, t: "Suffix -er", s: "-er", rule: "Add -er to compare two things (taller), or to make a person who does something (worker).", suf: "er", kind: "er",
  w: [["tall","taller","cao hơn","🦒"],["small","smaller","nhỏ hơn","🐜"],["fast","faster","nhanh hơn","🐆"],["loud","louder","to (tiếng) hơn","📢"],["long","longer","dài hơn","🐍"],["cold","colder","lạnh hơn","🥶"],
      ["dark","darker","tối hơn","🌑"],["bright","brighter","sáng hơn","☀️"],["smooth","smoother","mịn hơn","🧈"],["sharp","sharper","sắc hơn","🔪"],["quick","quicker","nhanh hơn","⚡"],["rich","richer","giàu hơn","💰"],
      ["soft","softer","mềm hơn","🧸"],["neat","neater","gọn gàng hơn","🧹"],["green","greener","xanh hơn","🌿"],["young","younger","trẻ hơn","👶"],["strong","stronger","khỏe hơn","💪"],["thick","thicker","dày hơn","📚"],
      ["deep","deeper","sâu hơn","🌊"],["fresh","fresher","tươi hơn","🍓"],["slow","slower","chậm hơn","🐢"],["kind","kinder","tốt bụng hơn","💗"],["damp","damper","ẩm hơn","💧"],["clean","cleaner","sạch hơn","🫧"],
      ["work","worker","người lao động","👷","agent"],["play","player","người chơi, cầu thủ","⚽","agent"],["dance","dancer","vũ công","💃","agent"],["bake","baker","thợ làm bánh","🧑‍🍳","agent"],["paint","painter","họa sĩ, thợ sơn","🎨","agent"],["sing","singer","ca sĩ","🎤","agent"],["teach","teacher","giáo viên","🧑‍🏫","agent"],["farm","farmer","nông dân","🧑‍🌾","agent"]],
  sen: [["My Dad was the best [dancer] at the disco.","💃"],["My brother is a very hard [worker] at school.","👷"],["We were short of one netball [player] for our team.","🏐"],["The [baker] makes fresh bread every morning.","🧑‍🍳"],["A giraffe is [taller] than a horse.","🦒"],["A cheetah is [faster] than a dog.","🐆"],["A snake is [longer] than a worm.","🐍"],["The sea is [deeper] than a pond.","🌊"],["A tortoise is [slower] than a rabbit.","🐢"],["An ant is [smaller] than a mouse.","🐜"],["Winter is [colder] than summer.","🥶"],["The sun is [brighter] than the moon.","☀️"],["My baby brother is [younger] than me.","👶"],["A teddy is [softer] than a rock.","🧸"],["An elephant is [stronger] than a cat.","🐘"],["A drum is [louder] than a whisper.","🥁"]] },
{ n: 4, t: "Suffix -est", s: "-est", rule: "To make the root word mean the most, simple just add -est.", suf: "est", kind: "est",
  w: [["young","youngest","trẻ nhất","👶"],["cold","coldest","lạnh nhất","🥶"],["long","longest","dài nhất","🐍"],["rich","richest","giàu nhất","💰"],["smart","smartest","thông minh nhất","🎓"],["soft","softest","mềm nhất","🧸"],
      ["sharp","sharpest","sắc nhất","🔪"],["small","smallest","nhỏ nhất","🐜"],["bright","brightest","sáng nhất","☀️"],["tall","tallest","cao nhất","🦒"],["quick","quickest","nhanh nhất","⚡"],["loud","loudest","to (tiếng) nhất","📢"],
      ["green","greenest","xanh nhất","🌿"],["dark","darkest","tối nhất","🌑"],["dull","dullest","buồn tẻ / xỉn màu nhất","🌫️"],["neat","neatest","gọn gàng nhất","🧹"],["smooth","smoothest","mịn nhất","🧈"],["damp","dampest","ẩm nhất","💧"],
      ["strong","strongest","khỏe nhất","💪"],["deep","deepest","sâu nhất","🌊"],["fresh","freshest","tươi nhất","🍓"],["thick","thickest","dày nhất","📚"],["kind","kindest","tốt bụng nhất","💗"],["clean","cleanest","sạch nhất","🫧"]],
  sen: [["The blue whale is the [longest] animal in the sea.","🐋"],["The giraffe is the [tallest] animal in the zoo.","🦒"],["The baby is the [youngest] in the family.","👶"],["Winter is the [coldest] season.","🥶"],["The sun is the [brightest] star in our sky.","☀️"],["The ant is the [smallest] bug in the picture.","🐜"],["The lion has the [loudest] roar.","🦁"],["Midnight is the [darkest] time of night.","🌑"],["The teddy is the [softest] toy I have.","🧸"],["This knife is the [sharpest] in the kitchen.","🔪"],["The king is the [richest] man in the land.","👑"],["The Pacific is the [deepest] ocean.","🌊"]] },
{ n: 5, t: "Plurals: s, es, ies, ves", s: "s · es · ies · ves · irregular", rule: "Add -s. Fizzy words (s, ss, x, z, zz, sh, ch) add -es. Consonant + y → ies. f / fe → ves. Some plurals are irregular.", kind: "pl",
  w: [["dog","dogs","những con chó","🐶"],["cat","cats","những con mèo","🐱"],["rock","rocks","những hòn đá","🪨"],["chair","chairs","những cái ghế","🪑"],["frog","frogs","những con ếch","🐸"],["bee","bees","những con ong","🐝"],
      ["eye","eyes","đôi mắt","👀"],["tree","trees","những cái cây","🌳"],["snake","snakes","những con rắn","🐍"],["present","presents","những món quà","🎁"],["bear","bears","những con gấu","🐻"],["dream","dreams","những giấc mơ","💭"],
      ["dish","dishes","những cái đĩa","🍽️"],["glass","glasses","những cái cốc thủy tinh","🥛"],["stitch","stitches","những mũi khâu","🧵"],["lunch","lunches","những bữa trưa","🍱"],["kiss","kisses","những nụ hôn","😘"],["fox","foxes","những con cáo","🦊"],
      ["bench","benches","những ghế dài","🪵"],["watch","watches","những đồng hồ đeo tay","⌚"],["box","boxes","những cái hộp","📦"],["match","matches","những que diêm","🔥"],["buzz","buzzes","những tiếng vo vo","🔊"],["wish","wishes","những điều ước","🌠"],
      ["church","churches","những nhà thờ","⛪"],["torch","torches","những đèn pin","🔦"],["bunch","bunches","những bó (hoa)","💐"],["sandwich","sandwiches","những cái bánh kẹp","🥪"],["beach","beaches","những bãi biển","🏖️"],["quiz","quizzes","những bài đố","❓"],["peach","peaches","những quả đào","🍑"],["flash","flashes","những tia chớp","⚡"],["waltz","waltzes","những điệu van","💃"],["tax","taxes","những khoản thuế","🧾"],["crash","crashes","những vụ va chạm","💥"],
      ["baby","babies","những em bé","👶"],["city","cities","những thành phố","🏙️"],["berry","berries","những quả mọng","🫐"],["fly","flies","những con ruồi","🪰"],["story","stories","những câu chuyện","📖"],["party","parties","những bữa tiệc","🎉"],
      ["leaf","leaves","những chiếc lá","🍂"],["wolf","wolves","những con sói","🐺"],["knife","knives","những con dao","🔪"],["loaf","loaves","những ổ bánh mì","🍞"],["shelf","shelves","những cái kệ","📚"],["half","halves","những nửa","🌗"],
      ["child","children","những đứa trẻ","🧒"],["mouse","mice","những con chuột","🐭"],["tooth","teeth","những cái răng","🦷"],["foot","feet","đôi bàn chân","🦶"],["man","men","những người đàn ông","👨"],["woman","women","những người phụ nữ","👩"],["goose","geese","những con ngỗng","🪿"],["person","people","mọi người","🧑‍🤝‍🧑"],["sheep","sheep","những con cừu","🐑"]],
  irr: { child: ["childs","childrens","childes"], mouse: ["mouses","mices","mousies"], tooth: ["tooths","teeths","toothes"], foot: ["foots","feets","footes"], man: ["mans","mens","manes"], woman: ["womans","womens","womanes"], goose: ["gooses","geeses","goosies"], person: ["persones","peoples","persons"], sheep: ["sheeps","sheepes","shoop"] },
  sen: [["I can see three [foxes] in the wood.","🦊"],["There are two [babies] in the pram.","👶"],["The [leaves] fall in autumn.","🍂"],["We ate our [sandwiches] at the beach.","🥪"],["The dentist checked my [teeth].","🦷"],["Five [wolves] howled at the moon.","🐺"],["The [children] played in the park.","🧒"],["Mum washed all the [dishes].","🍽️"],["Three [mice] ran under the bed.","🐭"],["We read two [stories] at bedtime.","📖"],["There are lots of [benches] in the park.","🪑"],["The farmer has ten [sheep].","🐑"]] },
{ n: 6, t: "Suffixes -ful and -less", s: "-ful · -less", rule: "Add -ful to mean 'full of'. Add -less to mean 'without'.", kind: "fl",
  w: [["smile","smileless","không cười","😐"],["sleep","sleepless","mất ngủ","🥱"],["love","loveless","không có tình yêu","💔"],["home","homeless","vô gia cư","🏚️"],["cloud","cloudless","không mây","☀️"],["thought","thoughtless","thiếu suy nghĩ","🙈"],
      ["fear","fearless","không sợ hãi","🦸"],["taste","tasteless","nhạt nhẽo","😑"],["sun","sunless","không có nắng","🌥️"],["hair","hairless","không có tóc","👨‍🦲"],["self","selfless","vị tha","🤝"],["joy","joyless","buồn bã, không niềm vui","😞"],
      ["spot","spotless","sạch bong","✨"],["speech","speechless","không nói nên lời","😶"],["odour","odourless","không mùi","👃"],["motion","motionless","bất động","🗿"],["harm","harmless","vô hại","🐛"],["luck","luckless","không may mắn","🍀"],
      ["care","careful","cẩn thận","⚠️"],["help","helpful","hay giúp đỡ","🙋"],["hope","hopeful","đầy hy vọng","🌈"],["play","playful","tinh nghịch","🐶"],["colour","colourful","nhiều màu sắc","🎨"],["pain","painful","đau đớn","🤕"],
      ["thank","thankful","biết ơn","🙏"],["joy","joyful","vui sướng","😄"],["power","powerful","mạnh mẽ","⚡"],["peace","peaceful","yên bình","🕊️"],["use","useful","hữu ích","🧰"],["wonder","wonderful","tuyệt vời","🌟"],
      ["cheer","cheerful","vui vẻ","😊"],["truth","truthful","trung thực","🗣️"],["fear","fearful","sợ hãi","😨"],["harm","harmful","có hại","☠️"],["care","careless","bất cẩn","🙀"],["hope","hopeless","vô vọng","😔"],
      ["mercy","merciful","nhân từ","😇"],["penny","penniless","không một xu dính túi","🪙"],["beauty","beautiful","xinh đẹp","🌸"],["pity","pitiful","đáng thương","🥺"],["plenty","plentiful","dồi dào","🧺"],["force","forceful","mạnh mẽ, quyết liệt","💥"],["thought","thoughtful","chu đáo","💝"]],
  mean: { "careful": "full of care", "careless": "without care", "helpful": "full of help", "hopeful": "full of hope", "hopeless": "without hope", "homeless": "without a home", "fearless": "without fear", "fearful": "full of fear", "harmless": "without harm", "harmful": "full of harm", "cloudless": "without clouds", "sleepless": "without sleep", "painful": "full of pain", "colourful": "full of colour", "joyful": "full of joy", "joyless": "without joy", "speechless": "without speech", "spotless": "without spots", "hairless": "without hair", "powerful": "full of power", "peaceful": "full of peace", "thankful": "full of thanks", "tasteless": "without taste", "odourless": "without odour", "motionless": "without motion", "playful": "full of play", "useful": "full of use", "cheerful": "full of cheer", "truthful": "full of truth", "merciful": "full of mercy", "penniless": "without a penny", "beautiful": "full of beauty", "plentiful": "full of plenty", "thoughtful": "full of thought", "thoughtless": "without thought" },
  sen: [["Be [careful] when you cross the road.","⚠️"],["The sky was blue and [cloudless].","☀️"],["Thank you for being so [helpful].","🙋"],["The [fearless] knight fought the dragon.","🦸"],["The kitten is very [playful].","🐱"],["My new jumper is bright and [colourful].","🎨"],["The ladybird is [harmless].","🐞"],["The cat sat [motionless], watching the bird.","🐈"],["I had a [sleepless] night before my birthday.","🥱"],["Falling off my bike was [painful].","🤕"],["The kitchen was clean and [spotless].","✨"],["The view from the hill was [wonderful].","🌟"],["The injection was [painless].","💉"],["My mum always thinks about other people. She is very [thoughtful].","💝"],["I helped Dad to wash the car. He said I was very [helpful].","🚗"]] },
{ n: 7, t: "Digraphs and diphthongs", s: "ai ay a-e · ee ea · igh ie · oa ow · oo ew ue · ar or ur ir · ow ou · oi oy · air ear ure", kind: "ph",
  /* [từ, nghĩa, hình, âm/chữ, 3 cách viết sai nghe giống] */
  w: [["rain","mưa","🌧️","ai",["rane","rayn","rean"]],["play","chơi","⚽","ay",["plai","plae","pley"]],["snake","con rắn","🐍","a-e",["snaik","snayk","snak"]],["sheep","con cừu","🐑","ee",["sheap","shepe","shiep"]],["beach","bãi biển","🏖️","ea",["beech","beche","biech"]],
      ["night","ban đêm","🌃","igh",["nite","niet","nyte"]],["pie","bánh nướng","🥧","ie",["pigh","pye","piy"]],["boat","con thuyền","⛵","oa",["bote","bowt","boet"]],["snow","tuyết","❄️","ow",["snoa","snoe","sno"]],["bone","xương","🦴","o-e",["boan","bown","bon"]],
      ["moon","mặt trăng","🌙","oo",["mune","mewn","moun"]],["screw","đinh vít","🔩","ew",["scroo","scrue","scrw"]],["blue","màu xanh dương","🔵","ue",["bloo","blu","bloe"]],["star","ngôi sao","⭐","ar",["staar","stur","stor"]],["fork","cái nĩa","🍴","or",["fawk","furk","fourk"]],
      ["burn","đốt cháy","🔥","ur",["bern","birn","burne"]],["bird","con chim","🐦","ir",["burd","berd","bierd"]],["cow","con bò","🐄","ow",["cou","cowe","coe"]],["cloud","đám mây","☁️","ou",["clowd","claud","clood"]],["coin","đồng xu","🪙","oi",["coyn","coen","cion"]],
      ["boy","cậu bé","👦","oy",["boi","boe","bouy"]],["chair","cái ghế","🪑","air",["chare","chear","chaer"]],["hear","nghe","👂","ear",["heer","hiar","hiere"]],["sure","chắc chắn","✅","ure",["shure","shur","suer"]],["shell","vỏ sò","🐚","sh",["chell","shel","sell"]],
      ["chin","cằm","🧔","ch",["shin","tchin","chinn"]],["thumb","ngón cái","👍","th",["fumb","thum","tumb"]],["king","nhà vua","🤴","ng",["kink","kin","kingg"]],["toy","đồ chơi","🧸","oy",["toi","toye","tooy"]],["sauce","nước sốt","🥫","au",["sorce","sawce","soss"]],
      ["claw","móng vuốt","🐾","aw",["clor","clau","claa"]],["cube","khối lập phương","🧊","u-e",["cueb","kewb","cuub"]],["tie","cà vạt","👔","ie",["tigh","tye","tiy"]],["throat","cổ họng","🗣️","oa",["throte","throwt","throt"]],["shirt","áo sơ mi","👔","ir",["shurt","shert","shiet"]],["stair","bậc cầu thang","🪜","air",["stayr","stear","staer"]]],
  sen: [["The [rain] made big puddles.","🌧️"],["The [moon] is shining in the [night] sky.","🌙"],["We built a castle on the [beach].","🏖️"],["The [cow] said moo.","🐄"],["A [bird] is singing in the tree.","🐦"],["I sat on the [chair] at the table.","🪑"],["The dog dug up a [bone].","🦴"],["I found a [shell] on the sand.","🐚"],["The [boat] sailed across the lake.","⛵"],["My favourite colour is [blue].","🔵"]] },
{ n: 8, t: "Difficult sight words", s: "Year 2 common exception words", kind: "sw",
  /* [từ, nghĩa, hình, câu, 3 cách viết sai] */
  w: [["because","bởi vì","❓","I wore a coat [because] it was cold.",["becos","becuase","beacause"]],["beautiful","đẹp","🌸","The garden is [beautiful] in spring.",["butiful","beutiful","beautifull"]],["children","những đứa trẻ","🧒","The [children] played in the snow.",["childrun","chilldren","childern"]],["Christmas","Giáng sinh","🎄","We open presents on [Christmas] Day.",["Crismas","Chrismas","Christmass"]],["clothes","quần áo","👕","Put your [clothes] in the drawer.",["cloathes","cloaths","clothz"]],
      ["could","có thể (quá khứ)","🤔","I [could] see the sea from my window.",["cood","culd","coud"]],["should","nên","☝️","You [should] brush your teeth twice a day.",["shood","shuld","shoud"]],["would","sẽ / muốn","🙂","[Would] you like some juice?",["wud","wuld","woud"]],["people","mọi người","🧑‍🤝‍🧑","Lots of [people] came to the party.",["peple","peeple","poeple"]],["water","nước","💧","Plants need [water] to grow.",["warter","watter","wotter"]],
      ["again","lại, lần nữa","🔁","Can we play that game [again]?",["agen","agian","agane"]],["every","mỗi, mọi","📅","I read a book [every] night.",["evry","evrey","everry"]],["everybody","mọi người","🙌","[Everybody] clapped at the end.",["everbody","evrybody","everybodie"]],["break","nghỉ giải lao","☕","We play outside at [break] time.",["braek","breake","braik"]],["great","tuyệt","👍","We had a [great] day at the zoo.",["grayt","graet","grait"]],
      ["climb","leo, trèo","🧗","Monkeys [climb] trees.",["clime","clim","climbe"]],["parents","bố mẹ","👪","My [parents] took me to the park.",["parints","perents","parrents"]],["improve","cải thiện","📈","Reading every day will [improve] your spelling.",["impruve","improov","imprve"]],["money","tiền","💷","I saved my [money] in a piggy bank.",["muny","mony","monney"]],["whole","toàn bộ","🍕","He ate the [whole] pizza!",["holle","hoal","wole"]],
      ["busy","bận rộn","🏃","Mum is very [busy] today.",["bizzy","bisy","buzy"]],["hour","giờ","⏰","The film lasted one [hour].",["owr","howr","hower"]],["half","một nửa","🌗","I ate [half] of the cake.",["harf","haff","halph"]],["sugar","đường","🍬","Don't put too much [sugar] in your tea.",["shugar","suger","shuger"]],["move","di chuyển","➡️","Please [move] your chair.",["moove","muve","moov"]],
      ["eye","con mắt","👁️","I have something in my [eye].",["ie","eie","eey"]],["pretty","xinh đẹp","🎀","She has a [pretty] dress.",["pritty","prety","pritey"]],["behind","phía sau","🙈","The cat is hiding [behind] the sofa.",["behynd","beehind","bihind"]],["improve","cải thiện","📈","",[]],["wild","hoang dã","🐯","Tigers are [wild] animals.",["wiled","wyld","wilde"]],["poor","nghèo","🥺","The [poor] man had no money.",["pooer","pur","poar"]],["sure","chắc chắn","👌","Are you [sure] it's right?",["shure","shur","suer"]],["steak","miếng thịt bò","🥩","Dad cooked a [steak] for dinner.",["stayk","staek","steik"]]].filter(function (x, i, a) { return x[3]; })
},
{ n: 9, t: "Prefix un-", s: "un-", rule: "Just add un- to the root word – don't change the spelling. un- means NOT, or DO THE OPPOSITE.", pre: "un", kind: "un",
  /* [gốc, từ mới, nghĩa, hình, cách viết sai, nghĩa tiếng Anh] – Supersonic Spelling Friends: Prefix un- */
  w: [["well","unwell","ốm, không khỏe","🤒",["unwel","unnwell","onwell","anwell"],"poorly – feeling ill"],["tie","untie","cởi (nút, dây)","👟",["untye","unntie","untei","ontie"],"make a knot or laces loose"],
      ["happy","unhappy","không vui, buồn","😢",["unhapy","unnhappy","unhappey","onhappy"],"not happy"],["pleasant","unpleasant","khó chịu, khó ưa","🦨",["unpleasent","unplesant","unpleazant","unnpleasant"],"nasty – like a skunk's smell"],
      ["lock","unlock","mở khóa","🔑",["unlok","unnlock","unlokc","onlock"],"open with a key"],["kind","unkind","không tử tế","😠",["unkined","unnkind","unkynd","onkind"],"not kind – mean"],
      ["cover","uncover","mở nắp, để lộ ra","🦴",["uncuver","unkover","uncovr","oncover"],"take the cover off"],["afraid","unafraid","không sợ hãi","🦸",["unafrayed","unnafraid","unafriad","unafrade"],"brave – not scared"],
      ["zip","unzip","kéo khóa (mở)","🧥",["unzipp","unnzip","unzep","onzip"],"open a zip"],["pack","unpack","dỡ đồ ra (khỏi vali)","🧳",["unpak","unnpack","unpakc","onpack"],"take things out of a suitcase"],
      ["expected","unexpected","bất ngờ","😲",["unexpectid","unexspected","unexpeckted","unnexpected"],"a big surprise"],["lucky","unlucky","không may","⚽",["unluky","unluckey","unlukky","unnlucky"],"not lucky"],
      ["comfortable","uncomfortable","không thoải mái","🪨",["uncomfortible","unconfortable","uncomfterble","unncomfortable"],"not comfy"],["tidy","untidy","bừa bộn","🧦",["untydy","untidey","untidie","unntidy"],"messy"],
      ["safe","unsafe","không an toàn","⚠️",["unsayf","unnsafe","unsaff","onsafe"],"not safe – dangerous"],["do","undo","gỡ ra, hoàn tác","↩️",["undoo","unndo","ondo","undu"],"go back to how it was"],
      ["fold","unfold","mở (tờ gấp) ra","🗺️",["unfoald","unnfold","unfowld","onfold"],"open out a folded map"],["wrap","unwrap","mở giấy gói","🎁",["unrap","unwrapp","unnwrap","unwrop"],"take the paper off a present"]],
  sen: [["I had a sore throat and felt [unwell], so I stayed in bed.","🤒"],["Can you help me [untie] this knot in my shoelace?","👟"],["Leo dropped his ice cream and felt very [unhappy].","😢"],["The skunk left an [unpleasant] smell in the garden.","🦨"],["Use the golden key to [unlock] the treasure chest.","🔑"],["It is [unkind] to laugh when someone falls over.","😠"],["The archaeologist used a brush to [uncover] the old bones.","🦴"],["The girl rolled down the big ramp. She was [unafraid]!","🦸"],["Please [unzip] your pencil case and take out a ruler.","✏️"],["After the holiday, we had to [unpack] our suitcases.","🧳"],["A parcel came that nobody was waiting for. It was [unexpected].","📦"],["We lost the match 0–7. We were so [unlucky].","⚽"],["These new shoes are too tight. They are [uncomfortable].","👞"],["Toys and socks all over the floor! What an [untidy] room!","🧦"],["Playing near a busy road is [unsafe].","🚗"],["I pressed the wrong button. How do I [undo] it?","↩️"],["Let's [unfold] the map and find the beach.","🗺️"],["It's my birthday! I can't wait to [unwrap] my presents.","🎁"]],
  /* câu chọn: từ gốc hay từ có un- (2 phương án) */
  pair: [["It's cold outside. Please ___ your coat before you go out.",["zip","unzip"],0,"🧥"],["It's very hot in class. You can ___ your coat now.",["unzip","zip"],0,"🥵"],["Remember to ___ the front door when you leave the house.",["unlock","lock"],1,"🚪"],["Ben shared his snack with the new boy. That was very ___.",["unkind","kind"],1,"🍪"],["Laughing at someone who falls over is ___.",["unkind","kind"],0,"😠"],["She took her medicine and now she is ___ again.",["well","unwell"],0,"💊"],["Please ___ your laces so you don't trip.",["tie","untie"],0,"👟"],["Our new sofa is soft and ___.",["comfortable","uncomfortable"],0,"🛋️"],["The roses had a sweet, ___ smell.",["pleasant","unpleasant"],0,"🌹"],["My little brother is ___ of the dark.",["afraid","unafraid"],0,"🌑"],["Can you ___ your paper in half to make a card?",["fold","unfold"],0,"💌"],["Before the trip, we ___ our suitcases.",["pack","unpack"],0,"🧳"]],
  /* câu hỏi cố định thêm: [cấp độ, câu hỏi, phương án, đáp án, hình] */
  ex: [[2,"Which word does NOT have the prefix un- ?",["under","unkind","unwell","unsafe"],0,""],[2,"Which word does NOT have the prefix un- ?",["untie","uncle","unlock","undo"],1,""],[2,"Which word does NOT have the prefix un- ?",["unhappy","unit","unpack","unzip"],1,""],[2,"Which word does NOT have the prefix un- ?",["uniform","unlucky","untidy","unfold"],0,""],
      [2,"When we add the prefix un- to a word, …",["it means \"very\"","it means more than one","it means NOT or the opposite","it means it happened yesterday"],2,"💡"],[2,"un + necessary = ?",["unecessary","unnecessary","unnecesary","unecesary"],1,"🔤"],[2,"un + natural = ?",["unatural","unnatural","unnatrual","unnaturel"],1,"🔤"],
      [3,"🔑📦 Choose the best sentence.",["I unfolded the box with the key.","I unzipped the box with the key.","I unlocked the box with the key.","I untied the box with the key."],2,""],[3,"⚽ HOME 0 – AWAY 7. Choose the best sentence.",["The home team was unafraid today.","The home team was unlucky today.","The home team was unexpected today.","The home team was untidy today."],1,""],
      [3,"🦨 Choose the best sentence.",["The skunk made an unpleasant smell.","The skunk made an unsafe smell.","The skunk made an untidy smell.","The skunk made an unkind smell."],0,""],[3,"🧳 Choose the best sentence.",["We unlocked our suitcase into the cupboard.","We untied our clothes after the trip.","We unpacked our suitcase after the trip.","We unwrapped our suitcase after the trip."],2,""],
      [3,"🎁 Choose the best sentence.",["She untied her present into pieces.","She unpacked her present from the paper.","She unzipped her present and smiled.","She unwrapped her present and smiled."],3,""],[3,"Tom's bedroom has toys and socks all over the floor. It is ___.",["unlucky","untidy","unafraid","unwell"],1,"🧸"]],
  /* bài đọc trong bài test: [câu hỏi, phương án, đáp án] */
  read: { title: "The Unexpected Parcel", pic: "📦",
    text: "On Saturday morning, an unexpected parcel arrived at Sam's house. Sam was unwell, so he was in bed, feeling unhappy. Mum brought the parcel upstairs. It was tied up with string in a big knot. Sam tried to untie it, but the knot was too tight, so Mum helped him.\nNext, Sam began to unwrap the shiny paper. Inside was a small wooden box with a lock. \"How can I unlock it?\" asked Sam. Then he saw a tiny key stuck under the box!\nInside the box was a folded note. Sam unfolded it and read: \"Get well soon, Sam! Love from Grandpa.\" Under the note were his favourite sweets. Sam wasn't unhappy any more.",
    q: [["Why was the parcel a surprise?",["Nobody was expecting it.","It was very big.","Sam ordered it.","It was from the shop."],0],["Why was Sam in bed?",["He was unlucky.","He was unwell.","He was tired after a party.","It was night time."],1],["What did Mum help Sam to do?",["unlock the door","unzip his coat","untie the string","unpack his bag"],2],["What did Sam do with the shiny paper?",["He folded it.","He wrapped a box in it.","He threw it away first.","He unwrapped it."],3],["How did Sam open the wooden box?",["He untied it.","He unlocked it with a tiny key.","Mum opened it with a knife.","He unzipped it."],1],["What did Sam do to the note before he read it?",["He unwrapped it.","He unpacked it.","He unfolded it.","He uncovered it."],2],["\"Sam wasn't unhappy any more.\" This means Sam felt …",["happy","unhappy","unwell","unafraid"],0]] } },
/* ===== 05/12/2026 – 3 chủ đề mới từ "Phiếu tháng 12.2026" (không làm thẻ từ: nc=1; mỗi chủ đề 3 game + 2 test: two=1) ===== */
{ n: 10, t: "Singular – Plural", s: "y → ies · ys · s · es · ves · e + s · irregular", rule: "If a word ends in a consonant + y, change the y to an i and add -es (lady → ladies). If there is a vowel before the y, just add -s (boy → boys).", kind: "pl", nc: 1, two: 1, irr: {},
  /* [gốc, số nhiều, nghĩa, hình, "v" = động từ (she dries)] – 18 từ của phiếu là chính (05/12 tối: cô dặn ưu tiên từ trong phiếu), thêm ít từ so sánh */
  w: [["party","parties","những bữa tiệc","🎉"],["city","cities","những thành phố","🏙️"],["lady","ladies","những quý bà","👒","np"],["butterfly","butterflies","những con bướm","🦋"],["reply","replies","những lời hồi âm","✉️","np"],["spy","spies","những điệp viên","🕵️"],
      ["bunny","bunnies","những chú thỏ con","🐰"],["baby","babies","những em bé","👶"],["dry","dries","(cô ấy) phơi khô","👕","v"],["strawberry","strawberries","những quả dâu tây","🍓"],["cry","cries","(em bé) khóc","😭","v"],["story","stories","những câu chuyện","📖"],
      ["fry","fries","(bố) rán","🍳","v"],["country","countries","những đất nước","🌍"],["penny","pennies","những đồng xu penny","🪙"],["puppy","puppies","những chú chó con","🐶"],["fly","flies","những con ruồi","🪰"],["study","studies","(anh ấy) học bài","📚","v"],
      ["family","families","những gia đình","👨‍👩‍👧"],["library","libraries","những thư viện","🏛️"],["cherry","cherries","những quả anh đào","🍒"],["battery","batteries","những cục pin","🔋"],
      ["boy","boys","những cậu bé","👦"],["day","days","những ngày","📅","np"],["key","keys","những chiếc chìa khóa","🔑"],["toy","toys","những món đồ chơi","🧸"],["monkey","monkeys","những con khỉ","🐒"],["holiday","holidays","những kỳ nghỉ","🏖️"]],
  sen: [["We went to two birthday [parties] last weekend.","🎉"],["London and Paris are big [cities].","🏙️"],["Three [butterflies] landed on the flowers.","🦋"],["Our dog had five [puppies].","🐶"],["Grandma read us two [stories] at bedtime.","📖"],["We picked a basket of [strawberries].","🍓"],
        ["The twin [babies] are asleep in the pram.","👶"],["I sent ten letters and got three [replies].","✉️"],["Mum [dries] the washing on the rack.","👕"],["The baby [cries] when she is hungry.","😭"],["Dad [fries] an egg for breakfast.","🍳"],["My brother [studies] maths every evening.","📚"],
        ["France and Spain are [countries] in Europe.","🌍"],["Two [flies] buzzed around the jam.","🪰"],["I saved ten [pennies] in my piggy bank.","🪙"],["The [monkeys] swung from tree to tree.","🐒"],["I lost my [keys] on the way home.","🔑"],["We went on two [holidays] this year.","🏖️"],
        ["Put new [batteries] in the torch.","🔋"],["The [boys] lined up for lunch.","👦"],["Two fluffy [bunnies] are eating carrots.","🐰"],["The [spies] hid behind the curtain.","🕵️"],["Two kind [ladies] helped us cross the road.","👒"]],
  xq: [
    mc(2, "Spelling rule · consonant + y → ies, vowel + y → s.", "Which plural does NOT change y to ies?", ["babies", "cities", "monkeys", "parties"], 2, "🐒"),
    mc(2, "Spelling rule · consonant + y → ies, vowel + y → s.", "Which plural does NOT change y to ies?", ["toys", "puppies", "stories", "ladies"], 0, "🧸"),
    mc(2, "Spelling rule · consonant + y → ies, vowel + y → s.", "Why is the plural of “key” → “keys” (not “keies”)?", ["There is a vowel (e) before the y.", "Key is a short word.", "Key ends in a consonant.", "Key is irregular."], 0, "🔑"),
    mc(2, "Spelling rule · consonant + y → ies, vowel + y → s.", "Why is the plural of “spy” → “spies”?", ["There is a consonant (p) before the y.", "There is a vowel before the y.", "Spy is irregular.", "Spy ends in -sh."], 0, "🕵️"),
    mc(3, "Choose the sentence with the correct spelling.", "🎂", ["I had two birthday parties.", "I had two birthday partys.", "I had two birthdaies parties.", "I had two birthdays partyes."], 0, ""),
    mc(3, "Choose the sentence with the correct spelling.", "🐰", ["The bunnys hopped over the logs.", "The bunnies hopped over the logs.", "The bunnyes hopped over the logs.", "The bunnis hopped over the logs."], 1, ""),
    mc(3, "Choose the sentence with the correct spelling.", "🐒", ["The monkeies ate the bananas.", "The monkies ate the bananas.", "The monkeys ate the bananas.", "The monkeyes ate the bananas."], 2, ""),
    mc(3, "Choose the sentence with the correct spelling.", "📚", ["She studys hard for her test.", "She studyes hard for her test.", "She studdies hard for her test.", "She studies hard for her test."], 3, ""),
    mc(3, "Singular or plural? Choose the word that makes sense.", "I ate one juicy ____.", ["cherry", "cherries"], 0, "🍒"),
    mc(3, "Singular or plural? Choose the word that makes sense.", "There are three ____ in our town.", ["library", "libraries"], 1, "🏛️"),
    mc(3, "Singular or plural? Choose the word that makes sense.", "Every ____ in the street has a cat.", ["family", "families"], 0, "👨‍👩‍👧"),
    mc(3, "Singular or plural? Choose the word that makes sense.", "Two ____ hopped across the grass.", ["bunny", "bunnies"], 1, "🐰"),
    od(4, "The puppies chased the butterflies", ".", "🐶"),
    od(4, "Two ladies picked strawberries", ".", "🍓"),
    od(4, "The boys read stories on holiday", ".", "📖")
  ],
  t2: [
    mc(1, "Part 1 · Make it plural. Choose the correct word.", "one city → two ____", ["citys", "cities", "cityes", "citties"], 1, "🏙️"),
    mc(1, "Part 1 · Make it plural. Choose the correct word.", "one lady → two ____", ["ladies", "ladys", "ladyes", "laddies"], 0, "👒"),
    mc(1, "Part 1 · Make it plural. Choose the correct word.", "one day → two ____", ["daies", "dayes", "days", "dais"], 2, "📅"),
    mc(1, "Part 1 · Make it plural. Choose the correct word.", "one penny → two ____", ["pennys", "penies", "pennyes", "pennies"], 3, "🪙"),
    mc(1, "Part 1 · Make it plural. Choose the correct word.", "one donkey → two ____", ["donkeys", "donkies", "donkeies", "donkeyes"], 0, "🫏"),
    mc(1, "Part 1 · Make it plural. Choose the correct word.", "one dictionary → two ____", ["dictionarys", "dictionaries", "dictionarries", "dictionaryes"], 1, "📕"),
    mc(2, "Part 2 · Which rule? Choose how we make the plural.", "factory → ?", ["change y to i, add -es", "just add -s", "add -es", "change f to v, add -es"], 0, "🏭"),
    mc(2, "Part 2 · Which rule? Choose how we make the plural.", "valley → ?", ["change y to i, add -es", "just add -s", "add -es", "change f to v, add -es"], 1, "🏞️"),
    mc(2, "Part 2 · Which rule? Choose how we make the plural.", "chimney → ?", ["change y to i, add -es", "just add -s", "add -es", "change f to v, add -es"], 1, "🏠"),
    mc(2, "Part 2 · Which rule? Choose how we make the plural.", "battery → ?", ["change y to i, add -es", "just add -s", "add -es", "change f to v, add -es"], 0, "🔋"),
    mc(2, "Part 3 · Find the root word (one).", "“diaries” – what is the singular?", ["diarie", "diary", "diar", "diarys"], 1, "📔"),
    mc(2, "Part 3 · Find the root word (one).", "“journeys” – what is the singular?", ["journie", "journ", "journey", "journy"], 2, "🧳"),
    mc(2, "Part 3 · Find the root word (one).", "“flies” – what is the singular?", ["flie", "fli", "flys", "fly"], 3, "🪰"),
    mc(3, "Part 4 · Choose the word to finish the sentence.", "Mum always ____ about me when I am late.", ["worries", "worrys", "worryes", "woories"], 0, "😟"),
    mc(3, "Part 4 · Choose the word to finish the sentence.", "The baby ____ every night.", ["crys", "cries", "cryes", "criies"], 1, "😭"),
    mc(3, "Part 4 · Choose the word to finish the sentence.", "We saw lots of ____ on our trip to the zoo.", ["monkies", "monkeyes", "monkeys", "monkeies"], 2, "🐒"),
    mc(3, "Part 4 · Choose the word to finish the sentence.", "There are two big toy ____ in our city.", ["factorys", "factoryes", "factoreis", "factories"], 3, "🏭"),
    mc(3, "Part 5 · Read the story and choose the best answer.", "1. What did Lily have for her birthday?", ["two puppies", "two kittens", "two bunnies", "two monkeys"], 2, "", { pass: passH("Lily's Busy Birthday", "On Lily's birthday, her family gave her two fluffy bunnies. She named them Pip and Pop.\nIn the afternoon, three of her friends came to her party. They ate cupcakes and juicy cherries, and they played with lots of toys in the garden.\nSuddenly, the bunnies hopped away! The children looked in the bushes and under the trees. At last, Lily found them next to the strawberries – they were eating them all!\nThat night, Lily wrote about her busy day in her diary. “It was the best of all my birthdays,” she wrote.") }),
    mc(3, "Part 5 · Read the story and choose the best answer.", "2. Which plural from the story follows the rule “vowel + y → just add -s”?", ["bunnies", "cherries", "toys", "strawberries"], 2, "", { pass: "same" }),
    mc(3, "Part 5 · Read the story and choose the best answer.", "3. Where did Lily find Pip and Pop?", ["under the trees", "next to the strawberries", "in the bushes", "in her bedroom"], 1, "", { pass: "same" }),
    mc(3, "Part 5 · Read the story and choose the best answer.", "4. In the story, which word is the plural of “cherry”?", ["cherrys", "cherries", "cherryes", "cheries"], 1, "", { pass: "same" }),
    mc(3, "Part 5 · Read the story and choose the best answer.", "5. What did Lily do that night?", ["She wrote in her diary.", "She went to a library.", "She baked a cake.", "She went on a journey."], 0, "", { pass: "same" }),
    tl(3, "spies", "🕵️"),
    tl(3, "turkeys", "🦃"),
    ty(4, "Part 6 · Listen and write the plural.", "one country → two …", "countries", "🌍", "countries"),
    ty(4, "Part 6 · Listen and write the plural.", "one strawberry → lots of …", "strawberries", "🍓", "strawberries"),
    ty(4, "Part 6 · Listen and write the word.", "Dad … chips for dinner. (fry)", "fries", "🍳", "Dad fries chips for dinner."),
    ty(4, "Part 6 · Listen and write the plural.", "one birthday → two …", "birthdays", "🎂", "birthdays"),
    ty(4, "Part 6 · Listen and write the plural.", "one family → two …", "families", "👨‍👩‍👧", "families"),
    ty(4, "Part 6 · Listen and write the missing word.", "The ____ played in the playground.", "boys", "👦", "The boys played in the playground.")
  ] },
{ n: 11, t: "Compound words", s: "word + word = new word (no finger space!)", rule: "Two different words that can stand alone join into one new word. No finger space needed! (cow + boy = cowboy)", kind: "cw", nc: 1, two: 1,
  /* [từ thứ 1, từ ghép, nghĩa, hình, từ thứ 2] – 18 từ đầu theo phiếu, sau đó từ PDF / PowerPoint Twinkl và từ khó hơn */
  w: [["foot","football","bóng đá","⚽","ball"],["art","artwork","tác phẩm nghệ thuật","🎨","work"],["play","playground","sân chơi","🛝","ground"],["farm","farmyard","sân trang trại","🚜","yard"],["surf","surfboard","ván lướt sóng","🏄","board"],["cow","cowboy","chàng cao bồi","🤠","boy"],
      ["scare","scarecrow","bù nhìn","🌾","crow"],["rain","rainbow","cầu vồng","🌈","bow"],["light","lighthouse","ngọn hải đăng","💡🏠","house"],["cup","cupcake","bánh nướng nhỏ","🧁","cake"],["pine","pineapple","quả dứa","🍍","apple"],["snow","snowman","người tuyết","⛄","man"],
      ["lady","ladybird","con bọ rùa","🐞","bird"],["rain","raincoat","áo mưa","🧥","coat"],["butter","butterfly","con bướm","🦋","fly"],["sun","sunshine","ánh nắng","☀️","shine"],["tree","treehouse","nhà trên cây","🌳🏠","house"],["arm","armchair","ghế bành","🛋️","chair"],
      ["earth","earthquake","động đất","🌍💥","quake"],["eye","eyeball","nhãn cầu","👁️","ball"],["pop","popcorn","bỏng ngô","🍿","corn"],["black","blackberry","quả mâm xôi đen","🫐","berry"],["basket","basketball","bóng rổ","🏀","ball"],["tooth","toothbrush","bàn chải đánh răng","🪥","brush"],
      ["snow","snowflake","bông tuyết","❄️","flake"],["fire","fireplace","lò sưởi","🔥🧱","place"],["star","starfish","sao biển","⭐🐟","fish"],["dragon","dragonfly","con chuồn chuồn","🐉🪰","fly"],["pan","pancake","bánh kếp","🥞","cake"],["hand","handbag","túi xách","👜","bag"],
      ["sun","sunflower","hoa hướng dương","🌻","flower"],["sea","seashell","vỏ sò","🐚","shell"],["bath","bathtub","bồn tắm","🛁","tub"],["key","keyboard","bàn phím","⌨️","board"],["gold","goldfish","cá vàng","🐠","fish"],["jelly","jellyfish","con sứa","🪼","fish"],
      ["home","homework","bài tập về nhà","📝","work"],["bed","bedroom","phòng ngủ","🛏️","room"],["news","newspaper","tờ báo","📰","paper"],["grass","grasshopper","con châu chấu","🦗","hopper"],["birth","birthday","sinh nhật","🎂","day"],["thunder","thunderstorm","cơn giông","⛈️","storm"],
      ["foot","footprint","dấu chân","👣","print"],["sand","sandcastle","lâu đài cát","🏖️🏰","castle"]],
  sen: [["We play [football] on the field after school.","⚽"],["Look! There is a [rainbow] in the sky!","🌈"],["The [lighthouse] shines its light out to sea.","💡🏠"],["I put on my [raincoat] because it was raining.","🧥"],["The farmer put a [scarecrow] in the field to scare the birds.","🌾"],["A red [ladybird] landed on my hand.","🐞"],
        ["We built a [snowman] with a carrot nose.","⛄"],["Grandad sat in his comfy [armchair].","🛋️"],["Brush your teeth with your [toothbrush].","🪥"],["We ate warm [popcorn] at the cinema.","🍿"],["A [starfish] was hiding in the rock pool.","⭐🐟"],["We found a pretty [seashell] on the beach.","🐚"],
        ["Don't forget to do your [homework]!","📝"],["The children ran around the [playground] at break time.","🛝"],["A [grasshopper] jumped in the long grass.","🦗"],["I had a [cupcake] with pink icing.","🧁"],["A [sunflower] can grow taller than a man.","🌻"],["The ground shook in the [earthquake].","🌍💥"]],
  xq: [
    mc(1, "What is a compound word?", "A compound word is …", ["two words joined together to make a new word", "a word with a prefix", "a very long word", "a word that rhymes"], 0, "🧩"),
    mc(1, "No finger space needed! Which compound word is written correctly?", "☀️", ["sun shine", "sunshine", "sun-shine", "shinesun"], 1, ""),
    mc(1, "No finger space needed! Which compound word is written correctly?", "🧁", ["cup cake", "cakecup", "cupcake", "cup-cake"], 2, ""),
    mc(2, "Which word is NOT a compound word?", "Choose the odd one out.", ["rainbow", "happy", "snowman", "cupcake"], 1, "🔎"),
    mc(2, "Which word is NOT a compound word?", "Choose the odd one out.", ["teacher", "football", "ladybird", "armchair"], 0, "🔎"),
    mc(2, "Which word is NOT a compound word?", "Choose the odd one out.", ["popcorn", "toothbrush", "garden", "starfish"], 2, "🔎"),
    mc(2, "Which word is NOT a compound word?", "Choose the odd one out.", ["sunflower", "eyeball", "pancake", "yellow"], 3, "🔎"),
    mc(3, "Read the clue. Choose the compound word.", "A fish shaped like a star.", ["goldfish", "starfish", "jellyfish", "sunfish"], 1, "⭐🐟"),
    mc(3, "Read the clue. Choose the compound word.", "A coat you wear in the rain.", ["raincoat", "rainbow", "overcoat", "coatrain"], 0, "🧥"),
    mc(3, "Read the clue. Choose the compound word.", "A brush for your teeth.", ["hairbrush", "paintbrush", "toothbrush", "brushtooth"], 2, "🪥"),
    mc(3, "Read the clue. Choose the compound word.", "A room with a bed in it.", ["bathroom", "classroom", "bedtime", "bedroom"], 3, "🛏️"),
    mc(3, "How many compound words are in the sentence?", "The cowboy ate a pancake in the farmyard.", ["one", "two", "three", "four"], 2, "🤠"),
    mc(3, "How many compound words are in the sentence?", "A ladybird sat on my sunflower.", ["one", "two", "three", "none"], 1, "🐞"),
    od(4, "The butterfly sat on the sunflower", ".", "🦋"),
    od(4, "We found a starfish and a seashell", ".", "🐚"),
    od(4, "I wore my raincoat to the playground", ".", "🧥")
  ],
  t2: [
    mc(1, "Part 1 · Join the two words. Choose the compound word.", "lady + bird = ____", ["lady bird", "ladybird", "birdlady", "ladibird"], 1, "🐞"),
    mc(1, "Part 1 · Join the two words. Choose the compound word.", "scare + crow = ____", ["scarecrow", "scarcrow", "scare crow", "crowscare"], 0, "🌾"),
    mc(1, "Part 1 · Join the two words. Choose the compound word.", "pine + apple = ____", ["pinapple", "pine-apple", "pineapple", "pineaple"], 2, "🍍"),
    mc(1, "Part 1 · Join the two words. Choose the compound word.", "butter + fly = ____", ["buterfly", "butter fly", "flybutter", "butterfly"], 3, "🦋"),
    mc(1, "Part 1 · Join the two words. Choose the compound word.", "earth + quake = ____", ["earthquake", "erthquake", "earth quake", "earthqake"], 0, "🌍💥"),
    mc(1, "Part 1 · Join the two words. Choose the compound word.", "grass + hopper = ____", ["grasshoper", "grasshopper", "grashopper", "grass hopper"], 1, "🦗"),
    mc(2, "Part 2 · Which two words make the compound word?", "dragonfly", ["dragon + fly", "drag + onfly", "dra + gonfly", "dragonf + ly"], 0, "🐉🪰"),
    mc(2, "Part 2 · Which two words make the compound word?", "surfboard", ["sur + fboard", "surf + board", "surfb + oard", "surfbo + ard"], 1, "🏄"),
    mc(2, "Part 2 · Which two words make the compound word?", "newspaper", ["new + spaper", "newsp + aper", "news + paper", "ne + wspaper"], 2, "📰"),
    mc(2, "Part 2 · Which two words make the compound word?", "thunderstorm", ["thun + derstorm", "thunders + torm", "thunderst + orm", "thunder + storm"], 3, "⛈️"),
    mc(2, "Part 2 · Which two words make the compound word?", "sandcastle", ["sand + castle", "san + dcastle", "sandc + astle", "sandcas + tle"], 0, "🏖️🏰"),
    mc(2, "Part 3 · Which word joins on to make a compound word?", "tooth + ____", ["brush", "chair", "yard", "corn"], 0, "🪥"),
    mc(2, "Part 3 · Which word joins on to make a compound word?", "arm + ____", ["fly", "chair", "shine", "quake"], 1, "🛋️"),
    mc(2, "Part 3 · Which word joins on to make a compound word?", "____ + corn", ["rain", "tooth", "pop", "farm"], 2, "🍿"),
    mc(2, "Part 3 · Which word is NOT a compound word?", "Choose the odd one out.", ["keyboard", "goldfish", "bedroom", "rabbit"], 3, "🔎"),
    mc(3, "Part 4 · Choose the compound word to finish the sentence.", "The waves knocked down our ____.", ["sandcastle", "sunflower", "earthquake", "armchair"], 0, "🏖️🏰"),
    mc(3, "Part 4 · Choose the compound word to finish the sentence.", "We sat by the warm ____ on a cold night.", ["fireplace", "fire place", "firplace", "placefire"], 0, "🔥🧱"),
    mc(3, "Part 4 · Choose the compound word to finish the sentence.", "My ____ is orange and swims round and round its bowl.", ["jellyfish", "starfish", "goldfish", "gold fish"], 2, "🐠"),
    mc(3, "Part 4 · Choose the compound word to finish the sentence.", "Mum keeps her purse in her ____.", ["handbag", "hand bag", "handbagg", "bathtub"], 0, "👜"),
    mc(3, "Part 5 · Read the story and choose the best answer.", "1. Where did Ben and Maya go?", ["to the farmyard", "to the seaside", "to the playground", "to the library"], 1, "", { pass: passH("A Day by the Sea", "In the summer holidays, Ben and Maya went to the seaside with Grandpa. The sunshine was warm and there was not one cloud in the sky.\nFirst, they built a huge sandcastle with four towers. Then Maya found a starfish and a pink seashell in a rock pool.\nAfter lunch, a surfer rode the waves on his surfboard. “I want to try that one day!” said Ben.\nIn the evening, the sky turned grey and it started to rain. Everyone put on their raincoats. On the way home, they saw a beautiful rainbow over the old lighthouse.") }),
    mc(3, "Part 5 · Read the story and choose the best answer.", "2. What did Maya find in the rock pool?", ["a goldfish and a crab", "a starfish and a seashell", "a jellyfish", "a football"], 1, "", { pass: "same" }),
    mc(3, "Part 5 · Read the story and choose the best answer.", "3. Why did everyone put on their raincoats?", ["It was cold.", "It started to rain.", "They went surfing.", "Grandpa told a joke."], 1, "", { pass: "same" }),
    mc(3, "Part 5 · Read the story and choose the best answer.", "4. Which word from the story is NOT a compound word?", ["sandcastle", "lighthouse", "surfer", "sunshine"], 2, "", { pass: "same" }),
    mc(3, "Part 5 · Read the story and choose the best answer.", "5. What did they see over the lighthouse?", ["a rainbow", "a snowflake", "an earthquake", "a scarecrow"], 0, "", { pass: "same" }),
    tl(3, "cowboy", "🤠"),
    tl(3, "homework", "📝"),
    ty(4, "Part 6 · Listen and write the compound word. No finger space!", "foot + print", "footprint", "👣", "footprint"),
    ty(4, "Part 6 · Listen and write the compound word. No finger space!", "basket + ball", "basketball", "🏀", "basketball"),
    ty(4, "Part 6 · Listen and write the compound word. No finger space!", "snow + flake", "snowflake", "❄️", "snowflake"),
    ty(4, "Part 6 · Listen and write the missing compound word.", "We had a party for my ____.", "birthday", "🎂", "We had a party for my birthday.")
  ] },
{ n: 12, t: "Extra Writing", s: "SPaG check · Rights of the Child", rule: "Write in full sentences: capital letter, full stop, the right verb, and join ideas with conjunctions (and, but, so, because, if, when).", kind: "xw", nc: 1, two: 1, w: [],
  /* ngân hàng câu cho 3 game + Test 1 – theo phiếu Weekly SPaG Check Week 8 và tập “The importance of education and learning spaces” (UN Convention on the Rights of the Child) */
  xq: [
    /* cấp 1 */
    mc(1, "Grammar · Tick the sentence which is grammatically correct.", "Which sentence is correct?", ["He go to Cubs every Thursday night.", "He goes to Cubs every Thursday night.", "He going to Cubs every Thursday night."], 1, "⚜️"),
    mc(1, "Grammar · Choose the verb that fits.", "She ____ her teeth every morning.", ["brush", "brushes", "brushing"], 1, "🪥"),
    mc(1, "Grammar · Choose the verb that fits.", "They ____ football on Saturdays.", ["plays", "play", "playing"], 1, "⚽"),
    mc(1, "Grammar · Choose the verb that fits.", "My dog ____ round the garden.", ["runs", "run", "running"], 0, "🐕"),
    mc(1, "Punctuation · Choose the sentence that is written correctly.", "Which one is correct?", ["my name is mit.", "My name is Mit.", "my Name is mit", "My name is mit"], 1, "✏️"),
    mc(1, "Punctuation · Which word needs a capital letter?", "Last week we went to london.", ["week", "went", "london", "last"], 2, "🔠"),
    mc(1, "Conjunctions · Choose the conjunction.", "The bus was late, ____ Mehdi called for a taxi instead.", ["because", "if", "so", "or"], 2, "🚌"),
    mc(1, "Conjunctions · Choose the conjunction.", "I wore my coat ____ it was cold.", ["because", "so", "or", "but"], 0, "🧥"),
    mc(1, "Conjunctions · Choose the conjunction.", "You can play outside ____ you finish your homework.", ["if", "but", "so", "or"], 0, "📝"),
    mc(1, "Rights of the Child · Article 28.", "I have the right to an ____.", ["education", "ice cream", "holiday", "phone"], 0, "📚"),
    mc(1, "Rights of the Child · Article 31.", "I have a right to rest, relax and ____.", ["play", "shop", "drive", "work"], 0, "🎨"),
    mc(1, "Rights of the Child · Article 24.", "I have the right to be as ____ as possible.", ["healthy", "tall", "rich", "famous"], 0, "🍎"),
    mc(1, "Rights of the Child · Article 19.", "I have the right to be ____ from being hurt or badly treated.", ["protected", "taken", "sent", "pushed"], 0, "🛡️"),
    mc(1, "Rights of the Child.", "Rights belong to …", ["every child, without exception", "only some children", "only grown-ups", "only children who are good"], 0, "🧒"),
    mc(1, "Your School in a Box · Choose the best item.", "Which item helps children learn to read?", ["storybooks", "soap", "a torch", "a first-aid kit"], 0, "📦"),
    mc(1, "Your School in a Box · Choose the best item.", "Which item helps children stay clean and healthy?", ["soap", "crayons", "puzzles", "maps"], 0, "🧼"),
    mc(1, "Prefixes · Find the word with a prefix.", "Which word has a prefix?", ["disobey", "garden", "happy", "jumped"], 0, "🧩"),
    mc(1, "Prefixes · Underline the prefix.", "What is the prefix in “misbehave”?", ["mis", "be", "have", "ave"], 0, "🧩"),
    /* cấp 2 */
    mc(2, "Punctuation · Tick the sentence which uses speech punctuation correctly.", "Which one is correct?", ["“Gavin asked,” “Can you read me a book before bed, please?”", "“Gavin asked, Can you read me a book before bed, please?”", "Gavin asked, “Can you read me a book before bed, please?”"], 2, "💬"),
    mc(2, "Punctuation · Tick the sentence which uses speech punctuation correctly.", "Which one is correct?", ["Mum said, “Put your shoes on.”", "Mum said, Put your shoes on.”", "“Mum said, put your shoes on.”"], 0, "💬"),
    mc(2, "Prefixes · Underline the prefix.", "What is the prefix in “inactive”?", ["in", "act", "active", "ive"], 0, "🧩"),
    mc(2, "Prefixes · Add a prefix to make the opposite.", "____obey (to not do what you are told)", ["dis", "un", "mis", "in"], 0, "🙅"),
    mc(2, "Prefixes · Add a prefix to make the opposite.", "____behave (to behave badly)", ["mis", "dis", "un", "in"], 0, "😈"),
    mc(2, "Prefixes · Add a prefix to make the opposite.", "____correct (not correct)", ["in", "mis", "dis", "un"], 0, "❌"),
    mc(2, "Prefixes · Add a prefix to make the opposite.", "____appear (to vanish)", ["dis", "mis", "in", "un"], 0, "🪄"),
    mc(2, "Apostrophes · Which word uses an apostrophe for possession (belonging)?", "My parents couldn't believe that Jane's test scores were so good.", ["couldn't", "Jane's", "parents", "scores"], 1, "📄"),
    mc(2, "Apostrophes · Which word uses an apostrophe for a missing letter?", "Tom's cat isn't hungry.", ["Tom's", "cat", "isn't", "hungry"], 2, "🐈"),
    mc(2, "Apostrophes · Choose the correct word.", "The bone belongs to the dog. It is the ____ bone.", ["dog's", "dogs", "dog"], 0, "🦴"),
    mc(2, "Sentence types · Which one is a statement?", "Choose the statement.", ["Sam wants a burger for dinner.", "Does Sam want a burger for dinner?", "Eat your burger!", "What a big burger!"], 0, "🍔"),
    mc(2, "Sentence types · Which one is a question?", "Choose the question.", ["The library is open.", "Is the library open?", "Open the library!", "What a big library!"], 1, "🏛️"),
    mc(2, "Clauses · Find the subordinate clause.", "My mum gave us a torch because the power had gone out.", ["because the power had gone out", "My mum gave us", "a torch", "gave us a torch"], 0, "🔦"),
    mc(2, "Clauses · Find the subordinate clause.", "When it stopped raining, we went to the park.", ["When it stopped raining", "we went", "to the park", "we went to the park"], 0, "🌦️"),
    mc(2, "Barriers to learning · What is the barrier?", "Heavy rain covers the roads with water, so the children can't walk to school.", ["floods", "a language barrier", "uniforms", "disability"], 0, "🌊"),
    mc(2, "Barriers to learning · What is the barrier?", "Ana moves to a new country. She can't understand what the teacher says.", ["a language barrier", "a physical barrier", "floods", "distance"], 0, "🗣️"),
    mc(2, "Barriers to learning · What is the barrier?", "Leo uses a wheelchair, but his school only has stairs.", ["a physical barrier", "a language barrier", "floods", "uniforms"], 0, "♿"),
    mc(2, "Barriers to learning · What is the barrier?", "The nearest school is 10 km away and there is no bus.", ["distance", "uniforms", "language", "floods"], 0, "🛣️"),
    mc(2, "Build a bridge to education · Choose the best idea.", "A child lives very far from school. What could help?", ["a school bus", "a longer holiday", "a smaller pencil", "a new TV"], 0, "🌉"),
    /* cấp 3 */
    mc(3, "Conjunctions · Choose the best word to join the two sentences.", "I packed a torch. The power might go out. → I packed a torch ____ the power might go out.", ["because", "so", "but", "or"], 0, "🔦"),
    mc(3, "Conjunctions · Which sentence is joined correctly with “so”?", "It was raining. We stayed inside.", ["It was raining, so we stayed inside.", "It was raining so, we stayed inside.", "So it was raining we stayed inside.", "It was raining we so stayed inside."], 0, "🌧️"),
    mc(3, "Sentence types · Rewrite the question as a statement.", "Is the library open today?", ["The library is open today.", "Is the library open today.", "The library open today?", "Open the library today!"], 0, "🏛️"),
    mc(3, "Sentence types · Rewrite the statement as a question.", "You have a pencil.", ["Do you have a pencil?", "Do you has a pencil?", "Have you a pencil.", "You do have a pencil."], 0, "✏️"),
    mc(3, "Our eight resources · Finish the sentence: We chose …", "We chose soap because …", ["it keeps children clean and healthy.", "it is a toy.", "it is good for drawing.", "it helps us play football."], 0, "🧼"),
    mc(3, "Our eight resources · Finish the sentence: We chose …", "We chose storybooks because …", ["they help children learn to read.", "they keep us warm.", "they are good to eat.", "they make light."], 0, "📚"),
    mc(3, "Our eight resources · Finish the sentence: We chose …", "We chose a first-aid kit because …", ["it helps if someone gets hurt.", "it helps us count.", "it is fun to draw with.", "it plays music."], 0, "🩹"),
    mc(3, "Our eight resources · Finish the sentence: We chose …", "We chose a torch because …", ["children can see when it is dark.", "it cleans our hands.", "it is a musical instrument.", "it is a comfort toy."], 0, "🔦"),
    mc(3, "Writing check · Which sentence is written best?", "Choose the best sentence.", ["I have the right to play, so I go to Beavers every week.", "i have the right to play so i go to beavers every week", "I has the right to play, so I goes to Beavers every week.", "I have the right to play. so I go to beavers every week"], 0, "🏕️"),
    mc(3, "Writing check · Which sentence uses all the correct punctuation?", "Choose the best sentence.", ["The teacher said, “Line up at the door, please.”", "The teacher said “line up at the door, please”", "the teacher said, “Line up at the door, please.”", "The teacher said, Line up at the door, please."], 0, "👩‍🏫"),
    mc(3, "Spelling · Which word is spelt correctly?", "📚", ["education", "edukation", "educashun", "educatoin"], 0, ""),
    mc(3, "Spelling · Which word is spelt correctly?", "🛡️", ["protekted", "protected", "pertected", "protectid"], 1, ""),
    mc(3, "Spelling · Which word is spelt correctly?", "🗣️", ["langwidge", "languge", "language", "langauge"], 2, ""),
    mc(3, "Grammar · Choose the verb that fits.", "Every child ____ the right to learn.", ["has", "have", "having"], 0, "🧒"),
    mc(3, "Grammar · Choose the verb that fits.", "The children ____ to school by boat every day.", ["travel", "travels", "travelling"], 0, "🛶"),
    od(3, "I have the right to an education", ".", "📚"),
    od(3, "Children have the right to rest and play", ".", "🎨"),
    od(3, "We learn at school and at home", ".", "🏫"),
    /* cấp 4 – viết */
    ty(4, "Rewrite this question as a statement.", "Does Sam want a burger for dinner?", "Sam wants a burger for dinner", "🍔"),
    ty(4, "Rewrite this question as a statement.", "Is the classroom tidy?", "The classroom is tidy", "🧹"),
    ty(4, "Add a prefix to make the opposite. Write the new word.", "obey → ____", "disobey", "🙅"),
    ty(4, "Add a prefix to make the opposite. Write the new word.", "active → ____", "inactive", "🛋️"),
    ty(4, "Write the correct form of the verb.", "He (go) ____ to Cubs every Thursday night.", "goes", "⚜️"),
    ty(4, "Write the conjunction (and, because, if, so).", "The bus was late, ____ Mehdi called for a taxi instead.", "so", "🚌"),
    ty(4, "Listen and write the word.", "Listen and write the word.", "education", "📚", "education"),
    ty(4, "Listen and write the word.", "Listen and write the word.", "protected", "🛡️", "protected"),
    ty(4, "Listen and write the word.", "Listen and write the word.", "barrier", "🚧", "barrier"),
    ty(4, "Listen and write the word.", "Listen and write the word.", "healthy", "🍎", "healthy"),
    od(4, "My mum gave us a torch because the power had gone out", ".", "🔦"),
    od(4, "If it floods, children can learn on a boat", ".", "🛶"),
    od(4, "We chose soap because it keeps us healthy", ".", "🧼")
  ],
  t2: [
    mc(1, "Part A · Grammar. Choose the verb that fits.", "Mit ____ to Beavers on Mondays.", ["go", "goes", "going"], 1, "🏕️"),
    mc(1, "Part A · Grammar. Choose the verb that fits.", "The girls ____ their homework after dinner.", ["does", "do", "doing"], 1, "📝"),
    mc(1, "Part A · Grammar. Choose the conjunction.", "I was tired, ____ I went to bed early.", ["so", "because", "if", "or"], 0, "😴"),
    mc(1, "Part A · Grammar. Choose the conjunction.", "We can go to the park ____ it stops raining.", ["if", "so", "but", "and"], 0, "🌦️"),
    mc(2, "Part A · Grammar. Underline the prefix.", "What is the prefix in “disagree”?", ["dis", "agree", "gree", "di"], 0, "🧩"),
    mc(2, "Part A · Grammar. Add a prefix to make the opposite.", "____visible (cannot be seen)", ["in", "mis", "un", "dis"], 0, "👻"),
    mc(2, "Part A · Grammar. Find the subordinate clause.", "We stayed inside because there was a storm.", ["because there was a storm", "We stayed inside", "stayed inside", "there was"], 0, "⛈️"),
    mc(2, "Part B · Punctuation. Which sentence uses speech punctuation correctly?", "Choose the correct sentence.", ["Dad asked, “Where are my keys?”", "Dad asked, Where are my keys?”", "“Dad asked, where are my keys?”", "Dad asked “where are my keys”"], 0, "💬"),
    mc(2, "Part B · Punctuation. Which word uses an apostrophe for possession?", "We didn't find Ruby's hat.", ["didn't", "Ruby's", "find", "hat"], 1, "👒"),
    mc(2, "Part B · Punctuation. Which sentence is correct?", "Choose the correct sentence.", ["On friday, ali went to bristol.", "On Friday, Ali went to Bristol.", "on Friday, Ali went to bristol.", "On Friday, ali went to Bristol"], 1, "🔠"),
    mc(2, "Part B · Punctuation. Which one is a statement?", "Choose the statement.", ["Do you like school?", "I like school.", "Go to school!", "How big your school is!"], 1, "🏫"),
    mc(3, "Part C · Read the story and choose the best answer.", "1. Why can't Nila walk to school in the rainy season?", ["Her school is closed.", "Floods cover the paths.", "She has no shoes.", "She is ill."], 1, "", { pass: passH("The Boat School", "Nila lives in a small village next to a big river. Every year, in the rainy season, floods cover the paths. Nila cannot walk to her school because the water is too deep.\nBut Nila does not miss her lessons. Every morning, a boat comes to her village. It is not an ordinary boat – it is a school! Inside there are desks, a board, storybooks and solar lamps, so the children can learn even when the sky is dark.\nNila's favourite subject is maths. When she grows up, she wants to be a teacher, so that every child can learn, just like her.") }),
    mc(3, "Part C · Read the story and choose the best answer.", "2. What comes to Nila's village every morning?", ["a bus", "a boat school", "a teacher on a bike", "a helicopter"], 1, "", { pass: "same" }),
    mc(3, "Part C · Read the story and choose the best answer.", "3. Why are there solar lamps on the boat?", ["so the children can learn when the sky is dark", "so the boat can go faster", "to keep the children warm", "to cook lunch"], 0, "", { pass: "same" }),
    mc(3, "Part C · Read the story and choose the best answer.", "4. Which right does the boat school protect?", ["the right to an education (Article 28)", "the right to rest and play (Article 31)", "the right to a name", "the right to a holiday"], 0, "", { pass: "same" }),
    mc(3, "Part C · Read the story and choose the best answer.", "5. Find the conjunction in: “Nila cannot walk to her school because the water is too deep.”", ["because", "cannot", "school", "deep"], 0, "", { pass: "same" }),
    mc(3, "Part C · Read the story and choose the best answer.", "6. What does Nila want to be when she grows up?", ["a doctor", "a boat driver", "a teacher", "a farmer"], 2, "", { pass: "same" }),
    mc(2, "Part D · Rights and barriers. Match the right.", "I have the right to be as healthy as possible. This is Article …", ["24", "28", "31", "19"], 0, "🍎"),
    mc(2, "Part D · Rights and barriers. What is the barrier?", "Tom is blind, and his school has no books in Braille.", ["disability", "floods", "distance", "uniforms"], 0, "🦯"),
    mc(2, "Part D · Rights and barriers. What is the barrier?", "Omar's school asks for a uniform, but his family can't afford one.", ["uniforms", "floods", "language", "distance"], 0, "👕"),
    mc(3, "Part D · Rights and barriers. Choose the best idea to build a bridge to education.", "Ana does not speak English yet.", ["a friend or teacher who speaks her language", "more homework", "a longer school day", "a new uniform"], 0, "🌉"),
    mc(3, "Part D · Rights and barriers. Which item would you NOT pack in a “School in a Box”?", "Choose the odd one out.", ["exercise books", "pencils", "a TV", "maths resources"], 2, "📦"),
    od(3, "Every child has the right to learn", ".", "🧒"),
    od(4, "We chose pencils because children need to write", ".", "✏️"),
    od(4, "When the river floods, the boat school comes", ".", "🛶"),
    ty(4, "Part E · Writing. Rewrite this question as a statement.", "Is Nila happy at school?", "Nila is happy at school", "😊"),
    ty(4, "Part E · Writing. Write the correct form of the verb.", "My sister (play) ____ the recorder every day.", "plays", "🎶"),
    ty(4, "Part E · Writing. Listen and write the word.", "Listen and write the word.", "language", "🗣️", "language"),
    ty(4, "Part E · Writing. Listen and write the word.", "Listen and write the word.", "library", "🏛️", "library"),
    ty(4, "Part E · Writing. Add a prefix to make the opposite. Write the new word.", "behave → ____ (to behave badly)", "misbehave", "😈")
  ] },
{ n: 13, t: "Adding -ing", s: "just add · drop e · ie → y · y · double · ic → ick", rule: "Most verbs: just add -ing. Silent e: drop the e. ie: change to y. Short CVC words: double the last letter (not w, x, y). -ic: add k.", kind: "ing", suf: "ing", nc: 1, two: 1, ig: 1, w: [] }

];
/* ---------- thẻ từ ---------- */
var cards = [], books = [{ b: BOOK, u: [] }];
U.forEach(function (u) {
  var list;
  if (u.kind === "xw") list = [];
  else if (u.kind === "cw") list = u.w.map(function (w) { return [BOOK, String(u.n), w[1], w[0] + " + " + w[4] + "  ·  " + w[2], w[3]]; });
  else if (u.kind === "ph" || u.kind === "sw") list = u.w.map(function (w) { return [BOOK, String(u.n), w[0], w[1] + (u.kind === "ph" ? "  ·  " + w[3] : ""), w[2]]; });
  else if (u.kind === "un") list = u.w.map(function (w) { return [BOOK, String(u.n), w[1], "un + " + w[0] + "  ·  " + w[2], w[3]]; });
  else list = u.w.map(function (w) { return [BOOK, String(u.n), w[1], w[0] + " + " + (u.kind === "pl" ? "plural" : u.kind === "fl" ? (/ful$/.test(w[1]) ? "ful" : "less") : u.suf) + "  ·  " + w[2], w[3]]; });
  if (u.nc) list = [];
  cards = cards.concat(list);
  books[0].u.push({ n: String(u.n), t: u.t, s: u.s, c: list.length, nc: u.nc ? 1 : 0 });
});
/* ---------- tiện ích ---------- */
function rng(seed) { var a = 0; for (var i = 0; i < seed.length; i++) a = (Math.imul(a ^ seed.charCodeAt(i), 2654435761) >>> 0); a = a || 1;
  return function () { a |= 0; a = a + 0x6D2B79F5 | 0; var t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
function shuffle(a, R) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(R() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
function uniq(a) { var s = {}; return a.filter(function (x) { if (s[x]) return false; s[x] = 1; return true; }); }
function opts4(R, right, wrong) { wrong = uniq(wrong.filter(function (w) { return w && w !== right; })); var o = shuffle([right].concat(shuffle(wrong, R).slice(0, 3)), R); return { opts: o, ans: o.indexOf(right) }; }
var BAD = /(dick|fuck|shit|piss|cock|cunt|damn|ass|tit|sex|fag|crap|porn|nig|die|kill)/;
var VOW = "aeiou";
function last(w) { return w[w.length - 1]; }
/* cách viết sai hay gặp cho từng loại hậu tố (không trùng từ đúng) */
function wrongForms(u, w) {
  var r = w[0], nw = w[1], L = last(r), out = [];
  if (u.kind === "un") return (w[4] || []).filter(function (x) { return x !== nw && ALL[x] !== 1; });
  if (u.kind === "cw") { var b2 = w[4]; return uniq([r + " " + b2, r + "-" + b2, b2 + r, r + b2.slice(0, -1), r + last(r) + b2, r.slice(0, -1) + b2]).filter(function (x) { return x !== nw && !BAD.test(x) && ALLX[x] !== 1; }); }
  if (u.ig) return igWrong(w);
  if (u.kind === "ed") out = [r + L + "ed", r + "t", r + "d", r + "id", nw.replace(/ed$/, "ted")];
  else if (u.kind === "ing") out = [r + L + "ing", r + "in", r + "eing", r + "ign", r + "ng"];
  else if (u.kind === "er") out = [r + L + "er", r + "ar", r + "or", r + "ur", r + "re"];
  else if (u.kind === "est") out = [r + L + "est", r + "ist", r + "ast", r + "st", r + "esst"];
  else if (u.kind === "pl") {
    if (u.irr[r]) out = u.irr[r].slice();
    else out = [r + "s", r + "es", r.replace(/y$/, "ies"), r.replace(/fe?$/, "ves"), r + "ys", r + "ss", r + "ses", r + "ez"];
    if (u.cat && !u.irr[r]) { if (/fe?$/.test(r)) out.unshift(r.replace(/fe?$/, "vs"), r + "s"); if (/o$/.test(r)) out.unshift(r + "s", r + "ies"); if (/(s|x|z|sh|ch)$/.test(r)) out.unshift(r + "s", r + "ies"); }
  } else if (u.kind === "fl") {
    var suf = /ful$/.test(nw) ? "ful" : "less", base = nw.slice(0, -suf.length);
    out = suf === "ful" ? [base + "full", base.replace(/e$/, "") + "ful", base + "fol", base + "fulle"] : [base + "les", base.replace(/e$/, "") + "less", base + "lis", base + "lesse"];
  }
  if (u.suf) out.push(r + u.suf);
  if (u.kind === "fl") out.push(r + (/ful$/.test(nw) ? "ful" : "less"));
  if (/e$/.test(r) && u.suf) out.push(r + r.slice(-2, -1) + u.suf);
  var AL = u.two ? ALLX : ALL;
  return out.filter(function (x) { return x !== nw && !BAD.test(x) && AL[x] !== 1; });
}
/* ALL = từ của các unit cũ (giữ nguyên câu hỏi đã có); ALLX = thêm từ của các chủ đề mới */
var ALL = {}, ALLX = {}; U.forEach(function (u) { u.w.forEach(function (w) { if (u.kind !== "ph" && u.kind !== "sw") { ALLX[w[1]] = 1; if (!u.two) ALL[w[1]] = 1; } ALLX[w[0]] = 1; if (!u.two) ALL[w[0]] = 1; }); });
function edSound(r) { var OV = { surprise: "/d/", tie: "/d/" }; if (OV[r]) return OV[r]; r = r.replace(/e$/, ""); var L = last(r); if (/c$/.test(r)) return "/t/"; if (L === "t" || L === "d") return "/id/"; if (/(p|k|ss|s|x|sh|ch|f|ck)$/.test(r)) return "/t/"; return "/d/"; }
/* ---------- ngân hàng câu hỏi theo cấp độ 1–4 ---------- */
function pools(u) {
  var R = rng("ss|" + u.n), P = { 1: [], 2: [], 3: [], 4: [] };
  var add = function (lv, q) { q.lv = lv; q.young = false; q.ask = q.say || ""; P[lv].push(q); };
  var isWord = u.kind === "ph" || u.kind === "sw";
  u.w.forEach(function (w) {
    var word = isWord ? w[0] : w[1], pic = isWord ? w[2] : w[3], c;
    var wr = isWord ? w[4] : wrongForms(u, w);
    if (wr.length < 3) return;
    /* 1. nghe – chọn cách viết đúng */
    c = opts4(R, word, wr);
    add(1, { k: "l2w", p: "", q: "Listen and choose.", ins: "Listen and choose the correct spelling.", say: word, opts: c.opts, ans: c.ans, word: word, listen: true });
    /* 1. nhìn tranh – chọn từ */
    var others = u.w.filter(function (x) { return x !== w && !(u.kind === "pl" && (x[4] === "v" || x[4] === "np" || x[5] === "np")); }).map(function (x) { return isWord ? x[0] : x[1]; });
    c = opts4(R, word, others);
    if (/^(ed|ing|pl|ph|un|cw)$/.test(u.kind) && !(u.kind === "pl" && (w[4] === "v" || w[4] === "np" || w[5] === "np")) && !(u.ig && w[5] === "np")) add(1, { k: "p2w", p: pic, q: isWord ? "What is it?" : "Which word matches the picture?", ins: "Look at the picture and choose the word.", say: "", opts: c.opts, ans: c.ans, word: word });
    if (!isWord) {
      /* 1. gốc + hậu tố = ? */
      var sufTxt = u.kind === "pl" ? "" : (u.kind === "fl" ? (/ful$/.test(w[1]) ? "ful" : "less") : u.suf);
      c = opts4(R, w[1], wr);
      var verb = u.kind === "pl" && w[4] === "v";
      if (u.kind === "cw") add(1, { k: "sfill", p: pic, q: w[0] + " + " + w[4] + " = ____", ins: "Join the two words. Choose the compound word.", say: "", opts: c.opts, ans: c.ans, word: word });
      else if (verb) add(1, { k: "sfill", p: pic, q: "I " + w[0] + ". → She ____.", ins: "Change y to i and add -es. Choose the word.", say: "", opts: c.opts, ans: c.ans, word: word });
      else add(1, { k: "sfill", p: pic, q: u.kind === "pl" ? "one " + w[0] + ", two ____" : u.kind === "un" ? "un + " + w[0] + " = ____" : w[0] + " + " + sufTxt + " = ____", ins: u.kind === "pl" ? "Choose the plural." : u.kind === "un" ? "Add the prefix un-. Choose the new word." : "Add the suffix. Choose the new word.", say: "", opts: c.opts, ans: c.ans, word: word });
      /* 2. tìm từ gốc */
      var roots = u.w.filter(function (x) { return x[0] !== w[0]; }).map(function (x) { return x[0]; });
      var tricky = (u.kind === "un" ? [w[1].slice(1), "un", w[0] + last(w[0])] : [w[1].slice(0, -1), w[0] + last(w[0]), w[0].slice(0, -1)]).filter(function (x) { return x !== w[0] && x.length > 1; });
      c = opts4(R, w[0], tricky.concat(shuffle(roots, R).slice(0, 3)));
      if (u.kind === "cw") {
        var L0 = w[0].length, cut = [L0 - 2, L0 - 1, L0 + 1, L0 + 2].filter(function (i) { return i >= 2 && i <= w[1].length - 2; });
        c = opts4(R, w[0] + " + " + w[4], cut.map(function (i) { return w[1].slice(0, i) + " + " + w[1].slice(i); }).concat([w[4] + " + " + w[0]]));
        add(2, { k: "root", p: pic, q: "Which two words make “" + w[1] + "”?", ins: "Split the compound word into two words.", say: w[1], opts: c.opts, ans: c.ans, word: word });
      } else add(2, { k: "root", p: "", q: verb ? "What is the root word of “" + w[1] + "”?" : u.kind === "pl" ? "“" + w[1] + "” – what is the singular (one)?" : "What is the root word of “" + w[1] + "”?", ins: u.kind === "pl" && !verb ? "Choose the word for one." : "Find the root word.", say: w[1], opts: c.opts, ans: c.ans, word: word });
    } else {
      /* 2. chữ cái / âm còn thiếu */
      if (u.kind === "ph") {
        var g = w[3].replace("-e", ""), idx = w[0].indexOf(g);
        if (idx >= 0 && g.length < w[0].length) {
          var alts = { ai: ["ay", "a", "ea"], ay: ["ai", "a", "ey"], a: ["ai", "ay", "ea"], ee: ["ea", "ie", "e"], ea: ["ee", "e", "ie"], igh: ["ie", "i", "y"], ie: ["igh", "y", "i"], i: ["igh", "ie", "y"], oa: ["o", "ow", "oe"], ow: ["oa", "ou", "o"], o: ["oa", "ow", "oo"], oo: ["ew", "ue", "ou"], ew: ["oo", "ue", "u"], ue: ["oo", "ew", "u"], ar: ["or", "ur", "er"], or: ["ar", "ur", "aw"], ur: ["ir", "er", "or"], ir: ["ur", "er", "ar"], ou: ["ow", "oo", "u"], oi: ["oy", "o", "io"], oy: ["oi", "o", "ou"], air: ["are", "ear", "ar"], ear: ["eer", "air", "ere"], ure: ["ur", "oor", "ore"], sh: ["ch", "s", "th"], ch: ["sh", "c", "tch"], th: ["f", "t", "sh"], ng: ["nk", "n", "g"], au: ["or", "aw", "ow"], aw: ["or", "au", "ar"], u: ["oo", "ew", "o"] };
          var al = alts[g] || ["ee", "oa", "ar"];
          c = opts4(R, g, al);
          var gap = w[0].slice(0, idx) + "_".repeat(Math.min(2, g.length)) + w[0].slice(idx + g.length);
          add(2, { k: "miss", p: pic, q: gap, ins: "Which letters are missing?", say: w[0], opts: c.opts, ans: c.ans, word: word });
        }
      } else {
        var mw = u.kind === "un" || u.kind === "cw" ? w[1] : w[0], i2 = (u.kind === "un" ? 2 : 1) + Math.floor(R() * Math.max(1, mw.length - (u.kind === "un" ? 4 : 3))), part = mw.substr(i2, 2);
        c = opts4(R, part, ["ae", "ou", "ea", "ie", "oo", "ar", "er", "ur", "al", "ul"].filter(function (x) { return x !== part; }));
        add(2, { k: "miss", p: "", q: mw.slice(0, i2) + "__" + mw.slice(i2 + 2), ins: "Which letters are missing?", say: mw, opts: c.opts, ans: c.ans, word: word });
      }
    }
    /* 2. chọn từ viết đúng (không nghe) */
    c = opts4(R, word, wr);
    add(2, { k: "spell", p: pic, q: "Which word is spelt correctly?", ins: "Which word is spelt correctly?", say: "", opts: c.opts, ans: c.ans, word: word });
    /* 3. xếp chữ */
    if (word.length <= 11 && word.indexOf(" ") < 0) {
      var t, n = 0; do { t = shuffle(word.split(""), R); } while ((t.join("") === word || BAD.test(t.join(""))) && ++n < 30);
      add(3, { k: "tiles", p: pic, q: "Make the word.", ins: "Listen and put the letters in order.", listen: true, say: word, tiles: t, target: word, word: word });
    }
    /* 4. nghe – viết (chính tả) */
    add(4, { k: "type", p: pic, q: isWord ? "Listen and write the word." : "Write: " + (u.kind === "cw" ? w[0] + " + " + w[4] : u.kind === "pl" && w[4] === "v" ? "she … (" + w[0] + ")" : u.kind === "pl" ? "one " + w[0] + " → many …" : u.kind === "un" ? "un + " + w[0] : w[0] + " + " + (u.kind === "fl" ? (/ful$/.test(w[1]) ? "ful" : "less") : u.suf)), ins: "Listen and write the word.", listen: true, say: word, target: word, word: "type-" + word });
  });
  /* 3. điền từ vào câu */
  (u.sen || []).concat(u.kind === "sw" ? u.w.map(function (w) { return [w[3], w[2]]; }) : []).forEach(function (s) {
    var m = s[0].match(/\[([^\]]+)\]/), right = m[1], ex = s[0].replace(/\[([^\]]+)\]/g, "$1");
    var stem = s[0].replace(m[0], "____").replace(/\[([^\]]+)\]/g, "$1");
    var item = null; u.w.forEach(function (w) { if ((u.kind === "ph" || u.kind === "sw" ? w[0] : w[1]).toLowerCase() === right.toLowerCase()) item = w; });
    var wr = item ? (u.kind === "ph" || u.kind === "sw" ? item[4] : wrongForms(u, item).concat([item[0]])) : [];
    if (u.kind === "er" && item) wr = [item[0] + "est", item[0]].concat(wr);
    if (u.kind === "est" && item) wr = [item[0] + "er", item[0]].concat(wr);
    if (u.kind === "ing" && item) wr = [item[0] + "ed", item[0] + "s"].concat(wr);
    if (u.kind === "ed" && item) wr = [item[0] + "ing", item[0] + "s"].concat(wr);
    if (u.kind === "fl" && item) { var other = /ful$/.test(right) ? right.replace(/ful$/, "less") : right.replace(/less$/, "ful"); wr = [other].concat(wr); }
    if (wr.length < 3) return;
    if (right[0] !== right[0].toLowerCase()) wr = wr.map(function (x) { return x[0].toUpperCase() + x.slice(1); });
    var c = opts4(R, right, wr);
    P[3].push({ k: "sfill", lv: 3, young: false, p: s[1], q: stem, ins: "Choose the word to finish the sentence.", say: "", ask: "", opts: c.opts, ans: c.ans, word: "s-" + right });
    /* 4. viết từ còn thiếu trong câu */
    P[4].push({ k: "type", lv: 4, young: false, p: s[1], q: stem, ins: "Listen and write the missing word.", listen: true, say: ex, ask: ex, target: right, word: "t-" + right });
  });
  /* các dạng riêng */
  if (u.kind === "ed") u.w.forEach(function (w) {
    var sd = edSound(w[0]), o = ["/t/", "/d/", "/id/"];
    P[3].push({ k: "snd", lv: 3, young: false, p: w[3], q: w[1], ins: "Listen. What sound does -ed make?", listen: true, say: w[1], ask: w[1], opts: o, ans: o.indexOf(sd), word: "snd-" + w[1] });
  });
  if (u.kind === "fl") u.w.forEach(function (w) {
    var mm = u.mean[w[1]]; if (!mm) return;
    var o = Object.keys(u.mean).filter(function (k) { return k !== w[1]; }), c = opts4(R, w[1], [mm.indexOf("full") === 0 ? w[1].replace(/ful$/, "less") : w[1].replace(/less$/, "ful")].concat(shuffle(o, R)));
    P[2].push({ k: "fmean", lv: 2, young: false, p: "", q: "Which word means “" + mm + "”?", ins: "Choose the word that matches the meaning.", say: "", ask: "", opts: c.opts, ans: c.ans, word: "m-" + w[1] });
  });
  if (u.kind === "pl" && u.cat) u.w.forEach(function (w) {
    var right = PLRULE[w[4]], no = { s: ["ys", "e"], ys: ["s"], e: ["s", "es"] }[w[4]] || [];
    var o = Object.keys(PLRULE).filter(function (k) { return k !== w[4] && no.indexOf(k) < 0 && !(w[4] === "s" && k === "ys"); }).map(function (k) { return PLRULE[k]; });
    var c = opts4(R, right, o);
    P[3].push({ k: "rule", lv: 3, young: false, p: w[3], q: w[0] + " → " + w[1], ins: "Which rule makes this plural?", say: w[1], ask: w[1], opts: c.opts, ans: c.ans, word: "r-" + w[0] });
  });
  else if (u.kind === "pl") u.w.forEach(function (w) {
    var rule = u.irr[w[0]] ? "irregular" : (/ies$/.test(w[1]) && /y$/.test(w[0])) ? "+ ies" : (/ves$/.test(w[1]) && /fe?$/.test(w[0])) ? "+ ves" : (/(s|x|z|sh|ch)es$/.test(w[1]) && w[1] !== w[0] + "s") ? "+ es" : "+ s";
    var o = ["+ s", "+ es", "+ ies", "+ ves", "irregular"].filter(function (x) { return x !== rule; }); var c = opts4(R, rule, o);
    P[3].push({ k: "rule", lv: 3, young: false, p: w[3], q: w[0] + " → ?", ins: "How do we make the plural?", say: w[0], ask: w[0], opts: c.opts, ans: c.ans, word: "r-" + w[0] });
  });
  if (u.kind === "er" || u.kind === "est") u.w.forEach(function (w) {
    if (w[4] === "agent") return;
    var o = [w[0] + "er", w[0] + "est", w[0]], right = u.kind === "er" ? w[0] + "er" : w[0] + "est";
    var stem = u.kind === "er" ? "Which word compares TWO things?" : "Which word means THE MOST?";
    var c = { opts: shuffle(o, R) }; c.ans = c.opts.indexOf(right);
    P[2].push({ k: "cmp", lv: 2, young: false, p: w[3], q: stem, ins: stem, say: "", ask: "", opts: c.opts, ans: c.ans, word: "c-" + w[0] });
  });
  if (u.kind === "un") {
    var mn = u.w.map(function (w) { return w[5]; });
    u.w.forEach(function (w) {
      var c = opts4(R, w[5], mn);
      P[2].push({ k: "umean", lv: 2, young: false, p: w[3], q: "What does “" + w[1] + "” mean?", ins: "Choose the meaning.", say: w[1], ask: w[1], opts: c.opts, ans: c.ans, word: "m-" + w[1] });
      var ws = u.w.map(function (x) { return x[1]; }); c = opts4(R, w[1], ws);
      P[3].push({ k: "umean2", lv: 3, young: false, p: "", q: "Which word means “" + w[5] + "”?", ins: "Choose the word that matches the meaning.", say: "", ask: "", opts: c.opts, ans: c.ans, word: "m2-" + w[1] });
    });
  }
  if (u.kind === "cw") u.w.forEach(function (w) {
    var others = uniq(u.w.map(function (x) { return x[4]; })).filter(function (b) { return b !== w[4] && !REAL[w[0] + b]; });
    var c = opts4(R, w[4], others);
    P[3].push({ k: "join", lv: 3, young: false, p: w[3], q: w[0] + " + ____", ins: "Which word joins on to make the compound word in the picture?", say: "", ask: "", opts: c.opts, ans: c.ans, word: "j-" + w[1] });
  });
  {
    (u.pair || []).forEach(function (x, i) { P[3].push({ k: "upair", lv: 3, young: false, p: x[3], q: x[0].replace("___", "____"), ins: "Root word or un- word? Choose the word that makes sense.", say: "", ask: "", opts: x[1].slice(), ans: x[2], word: "p" + i }); });
    (u.ex || []).forEach(function (x, i) { P[x[0]].push({ k: "uex", lv: x[0], young: false, p: x[4], q: x[1], ins: x[1].indexOf("sentence") >= 0 ? "Choose the best sentence." : "Choose the best answer.", say: "", ask: "", opts: x[2].slice(), ans: x[3], word: "x" + i }); });
  }
  (u.xq || []).forEach(function (q0, i) {
    var c = JSON.parse(JSON.stringify(q0)); c.young = false; c.word = "xq" + i;
    if (c.opts && c.opts.length > 2 && !c.keep) { var right = c.opts[c.ans]; c.opts = shuffle(c.opts, R); c.ans = c.opts.indexOf(right); }
    mkTiles(c, R); P[c.lv].push(c);
  });
  return P;
}
/* các từ ghép thật thường gặp – để câu “rain + ____” không có 2 đáp án đúng */
var REAL = {}; ("raindrop rainfall raincoat rainbow rainforest snowball snowflake snowman snowstorm sunflower sunset sunrise sunglasses sunshine sunburn football footprint footpath playtime playground playhouse cupboard buttercup butterfly butterscotch lighthouse treehouse farmhouse farmyard houseboat boathouse armchair handbag handshake bedroom bedtime toothbrush toothpaste hairbrush starfish starlight pancake dragonfly popcorn eyeball eyebrow earthquake blackberry blackboard blackbird basketball fireplace firework firefly fireman seashell seahorse seaside bathtub bathroom sandcastle bookcase goldfish jellyfish moonlight homework artwork backyard schoolyard surfboard skateboard keyboard cowboy cowgirl scarecrow cupcake pineapple ladybird newspaper grasshopper birthday thunderstorm ballroom workroom handball eyelash horseshoe weekend classroom bookshop doorbell sunfish catfish swordfish shellfish lightbulb crowbar dayroom manhole housework seaboard seabird seaman seafish snowboard rainstorm sunday sunroom sunbird sunbow sandpaper sandstorm sandman sandboard sandfly sandbag newsroom newsman newsboy bedbug footboard footwork footman fireman firestorm fireball firehouse starboard starman handwork handprint homeroom homeboy homeplace cowbird cowman blackfly blackball birthplace earthwork panfish dragonfish basketwork bathhouse playroom playboy playwork keyhole").split(" ").forEach(function (w) { REAL[w] = 1; });
function mkTiles(c, R) {
  if (c.k === "tiles" && !c.tiles) { var t, n = 0; do { t = shuffle(c.target.split(""), R); } while (t.join("") === c.target && ++n < 30); c.tiles = t; }
  if (c.k === "order" && !c.tiles) { var w = c.target.split(" "), t2, m = 0; do { t2 = shuffle(w, R); } while (t2.join(" ") === c.target && ++m < 30); c.tiles = t2; }
}
function pickN(P, lv, n, seed) {
  var pool = P[lv], d = lv; while (!pool.length && --d >= 1) pool = P[d];
  var list = [], round = 0;
  while (list.length < n && pool.length) { var sh = shuffle(pool, rng(seed + "|" + lv + "|" + round++)); for (var i = 0; i < sh.length && list.length < n; i++) list.push(sh[i]); }
  for (var j = 1; j < list.length; j++) if (list[j].word === list[j - 1].word) for (var k = j + 1; k < list.length; k++) if (list[k].word !== list[j - 1].word) { var t = list[j]; list[j] = list[k]; list[k] = t; break; }
  return list;
}
var GAMES = [
  { n: 1, skin: "fish", name: "Game 1 · Câu cá chính tả (dễ)", plan: [[14, 1], [6, 2]], optsOnly: true },
  { n: 2, skin: "path", name: "Game 2 · Phiêu lưu đảo khủng long (vừa)", plan: [[6, 1], [10, 2], [9, 3]] },
  { n: 3, skin: "boss", name: "Game 3 · Đấu trùm Vương quốc kẹo (khó)", plan: [[8, 2], [12, 3], [10, 4]] },
  { n: 4, skin: "tug", name: "📝 Bài test cuối chủ đề (30 câu)", plan: [[6, 1], [8, 2], [8, 3], [8, 4]], test: true }
];
/* ---------- Unit 10 – phần “All the rules” (05/12 tối): Game 4–6 + Test 3–5, trộn mọi quy tắc số nhiều ----------
   Tham khảo nguồn mở: Oak National Academy Year 3/5/6 (plurals -s, -es, -ies, -ves; o → es; ngoại lệ chief, belief, cliff) và BBC Bitesize “How to spell plural nouns”.
   w = [số ít, số nhiều, nghĩa, hình, nhóm quy tắc, "np" = không dùng câu nhìn tranh]
   nhóm: s = just add -s · es = add -es (s, ss, sh, ch, x, z, o) · ies = consonant + y → ies · ys = vowel + y → add -s · ves = f / fe → ves · e = ends in e → add -s · irr = irregular */
var PLRULE = { s: "just add -s", es: "add -es", ies: "change y to i, add -es", ys: "vowel + y → just add -s", ves: "change f / fe to v, add -es", e: "ends in e → just add -s", irr: "irregular (changes or stays the same)" };
var U10MIX = { n: "10m", t: "Singular – Plural: all the rules", kind: "pl", two: 1, cat: 1,
  irr: { child: ["childs", "childrens", "childen"], man: ["mans", "mens", "manes"], woman: ["womans", "womens", "womanes"], mouse: ["mouses", "mices", "mousees"], foot: ["foots", "feets", "footes"], tooth: ["tooths", "teeths", "toothes"],
         goose: ["gooses", "geeses", "gooze"], person: ["peoples", "persones", "peeple"], sheep: ["sheeps", "sheepes", "sheepies"], fish: ["fishs", "fishies", "fishez"], deer: ["deers", "deeres", "deeries"], ox: ["oxes", "oxs", "oxens"] },
  w: [["dog","dogs","những con chó","🐕","s"],["book","books","những quyển sách","📘","s"],["frog","frogs","những con ếch","🐸","s"],["apple","apples","những quả táo","🍎","s"],["star","stars","những ngôi sao","⭐","s"],["pencil","pencils","những cái bút chì","✏️","s"],
      ["chef","chefs","những đầu bếp","👨‍🍳","s"],["cliff","cliffs","những vách đá","🏔️","s","np"],["chief","chiefs","những tù trưởng","🪶","s","np"],
      ["bus","buses","những xe buýt","🚌","es"],["dress","dresses","những chiếc váy","👗","es"],["glass","glasses","những cái cốc thủy tinh","🥛","es"],["brush","brushes","những bàn chải","🪥","es"],["fox","foxes","những con cáo","🦊","es"],["box","boxes","những cái hộp","📦","es"],
      ["watch","watches","những đồng hồ đeo tay","⌚","es"],["peach","peaches","những quả đào","🍑","es"],["sandwich","sandwiches","những cái bánh mì kẹp","🥪","es"],["witch","witches","những mụ phù thủy","🧙","es"],["church","churches","những nhà thờ","⛪","es"],["dish","dishes","những cái đĩa","🍽️","es"],
      ["tomato","tomatoes","những quả cà chua","🍅","es"],["potato","potatoes","những củ khoai tây","🥔","es"],["hero","heroes","những người hùng","🦸","es"],["volcano","volcanoes","những ngọn núi lửa","🌋","es"],
      ["party","parties","những bữa tiệc","🎉","ies"],["baby","babies","những em bé","👶","ies"],["butterfly","butterflies","những con bướm","🦋","ies"],["puppy","puppies","những chú chó con","🐶","ies"],["story","stories","những câu chuyện","📖","ies"],["city","cities","những thành phố","🏙️","ies"],
      ["strawberry","strawberries","những quả dâu tây","🍓","ies"],["bunny","bunnies","những chú thỏ con","🐰","ies"],["country","countries","những đất nước","🌍","ies"],["spy","spies","những điệp viên","🕵️","ies"],
      ["boy","boys","những cậu bé","👦","ys"],["toy","toys","những món đồ chơi","🧸","ys"],["key","keys","những chiếc chìa khóa","🔑","ys"],["monkey","monkeys","những con khỉ","🐒","ys"],["day","days","những ngày","📅","ys","np"],["donkey","donkeys","những con lừa","🫏","ys"],
      ["leaf","leaves","những chiếc lá","🍃","ves"],["knife","knives","những con dao","🔪","ves"],["wolf","wolves","những con sói","🐺","ves"],["half","halves","những nửa","🌗","ves","np"],["loaf","loaves","những ổ bánh mì","🍞","ves"],["calf","calves","những con bê","🐄","ves","np"],
      ["scarf","scarves","những chiếc khăn quàng","🧣","ves"],["elf","elves","những chú yêu tinh","🧝","ves"],["thief","thieves","những tên trộm","🦹","ves","np"],["shelf","shelves","những cái giá sách","🗄️","ves","np"],
      ["cake","cakes","những cái bánh ngọt","🍰","e"],["bike","bikes","những chiếc xe đạp","🚲","e"],["horse","horses","những con ngựa","🐴","e"],["house","houses","những ngôi nhà","🏠","e"],["rose","roses","những bông hồng","🌹","e"],["prize","prizes","những giải thưởng","🏆","e"],["giraffe","giraffes","những con hươu cao cổ","🦒","e"],["shoe","shoes","những chiếc giày","👟","e"],
      ["child","children","những đứa trẻ","🧒","irr","np"],["man","men","những người đàn ông","👨","irr","np"],["woman","women","những người phụ nữ","👩","irr","np"],["mouse","mice","những con chuột","🐭","irr"],["foot","feet","những bàn chân","🦶","irr"],["tooth","teeth","những cái răng","🦷","irr"],
      ["goose","geese","những con ngỗng","🪿","irr"],["person","people","mọi người","🧑","irr","np"],["sheep","sheep","những con cừu","🐑","irr"],["fish","fish","những con cá","🐟","irr"],["deer","deer","những con hươu","🦌","irr"],["ox","oxen","những con bò đực","🐂","irr"]],
  sen: [["The farmer has ten [sheep] in the field.","🐑"],["We bought three [loaves] of bread.","🍞"],["Autumn [leaves] are red and orange.","🍃"],["Mum packed two cheese [sandwiches].","🥪"],["I brush my [teeth] twice a day.","🦷"],["The [children] played in the snow.","🧒"],
        ["Grandad grows [tomatoes] in the garden.","🍅"],["Two red [buses] stopped at the station.","🚌"],["The [wolves] howled at the moon.","🐺"],["We put the toys in big [boxes].","📦"],["Two little [mice] ate the cheese.","🐭"],["Please wash the [dishes] after dinner.","🍽️"],
        ["The [horses] galloped across the field.","🐴"],["We had six [cakes] at the party.","🍰"],["In winter we wear hats and [scarves].","🧣"],["The [monkeys] swung from the trees.","🐒"],["The [heroes] saved the town!","🦸"],["My feet are cold – where are my [shoes]?","👟"],
        ["Cut the apple into two [halves].","🌗"],["The [geese] honked by the pond.","🪿"],["Two [chefs] cooked our dinner.","👨‍🍳"],["The [giraffes] ate leaves from the tall trees.","🦒"],["We picked lots of [strawberries].","🍓"],["The [thieves] ran away with the gold.","🦹"]],
  xq: [
    mc(1, "Plural rules · Which rule?", "Words ending in s, ss, sh, ch, x or z make the plural by …", ["adding -es", "adding -s", "changing y to ies", "changing f to v"], 0, "📦"),
    mc(1, "Plural rules · Which rule?", "Most words make the plural by …", ["just adding -s", "adding -es", "adding -ves", "changing the whole word"], 0, "🐕"),
    mc(1, "Plural rules · Which rule?", "Words ending in f or fe (leaf, knife) usually …", ["change f / fe to v and add -es", "just add -s", "add -ies", "stay the same"], 0, "🍃"),
    mc(2, "Plural rules · Which word follows the SAME rule as “fox → foxes”?", "Choose the word.", ["watch → watches", "dog → dogs", "baby → babies", "leaf → leaves"], 0, "🦊"),
    mc(2, "Plural rules · Which word follows the SAME rule as “wolf → wolves”?", "Choose the word.", ["shelf → shelves", "chef → chefs", "bus → buses", "toy → toys"], 0, "🐺"),
    mc(2, "Plural rules · Which word follows the SAME rule as “key → keys”?", "Choose the word.", ["donkey → donkeys", "city → cities", "box → boxes", "mouse → mice"], 0, "🔑"),
    mc(2, "Plural rules · Which plural is irregular?", "Choose the irregular plural.", ["feet", "cakes", "dresses", "puppies"], 0, "🦶"),
    mc(2, "Plural rules · Which word stays the SAME in the plural?", "one ____ → two ____", ["sheep", "goose", "mouse", "child"], 0, "🐑"),
    mc(2, "Tricky! These words end in f but just add -s.", "Which plural is spelt correctly?", ["chefs", "cheves", "chevs", "chefes"], 0, "👨‍🍳"),
    mc(2, "Tricky! Words ending in o – most add -es, but some just add -s.", "Which is correct?", ["pianos", "pianoes", "pianies", "pianoz"], 0, "🎹"),
    mc(2, "Tricky! Words ending in o – most add -es, but some just add -s.", "Which is correct?", ["potatoes", "potatos", "potatoies", "potatoz"], 0, "🥔"),
    mc(3, "Choose the sentence with the correct plurals.", "🍽️", ["I washed the dishes and the glasses.", "I washed the dishs and the glasss.", "I washed the dishes and the glassies.", "I washed the dishies and the glasses."], 0, ""),
    mc(3, "Choose the sentence with the correct plurals.", "🦷", ["The mouses have sharp tooths.", "The mice have sharp teeth.", "The mices have sharp teeths.", "The mice have sharp tooths."], 1, ""),
    mc(3, "Choose the sentence with the correct plurals.", "🍞", ["The elfs baked two loafs.", "The elves baked two loafs.", "The elves baked two loaves.", "The elfs baked two loaves."], 2, ""),
    mc(3, "Choose the sentence with the correct plurals.", "🐴", ["The horses ate the apples.", "The horsies ate the apples.", "The horsees ate the apples.", "The horse ate the appleses."], 0, ""),
    mc(3, "Find the mistake. Which plural is spelt WRONG?", "The boys put the toys, the boxs and the keys away.", ["boys", "toys", "boxs", "keys"], 2, "🔎"),
    mc(3, "Find the mistake. Which plural is spelt WRONG?", "The women and children picked peaches and strawberrys.", ["women", "children", "peaches", "strawberrys"], 3, "🔎"),
    mc(3, "Find the mistake. Which plural is spelt WRONG?", "Two wolfs chased the sheep and the geese.", ["wolfs", "sheep", "geese", "Two"], 0, "🔎"),
    od(4, "The children ate tomatoes and sandwiches", ".", "🥪"),
    od(4, "Two wolves chased the sheep", ".", "🐺"),
    od(4, "The mice hid in the boxes", ".", "🐭"),
    ty(4, "Listen and write the plural.", "one knife → two …", "knives", "🔪", "knives"),
    ty(4, "Listen and write the plural.", "one witch → three …", "witches", "🧙", "witches"),
    ty(4, "Listen and write the plural.", "one person → lots of …", "people", "🧑", "people")
  ] };
U10MIX.t3 = [
  mc(1, "Part 1 · Make it plural. Choose the correct word.", "one fox → two ____", ["foxs", "foxes", "foxies", "foxxes"], 1, "🦊"),
  mc(1, "Part 1 · Make it plural. Choose the correct word.", "one leaf → lots of ____", ["leafs", "leafes", "leaves", "leavs"], 2, "🍃"),
  mc(1, "Part 1 · Make it plural. Choose the correct word.", "one child → three ____", ["children", "childs", "childrens", "childes"], 0, "🧒"),
  mc(1, "Part 1 · Make it plural. Choose the correct word.", "one bike → two ____", ["bikies", "bikees", "bikeses", "bikes"], 3, "🚲"),
  mc(1, "Part 1 · Make it plural. Choose the correct word.", "one monkey → two ____", ["monkeys", "monkies", "monkeies", "monkeyes"], 0, "🐒"),
  mc(1, "Part 1 · Make it plural. Choose the correct word.", "one puppy → five ____", ["puppys", "puppies", "puppyes", "pupies"], 1, "🐶"),
  mc(1, "Part 1 · Make it plural. Choose the correct word.", "one tomato → four ____", ["tomatos", "tomatoies", "tomatoes", "tomatoss"], 2, "🍅"),
  mc(1, "Part 1 · Make it plural. Choose the correct word.", "one tooth → all my ____", ["tooths", "teeth", "teeths", "toothes"], 1, "🦷"),
  mc(2, "Part 2 · Which rule? Choose how we make the plural.", "brush → brushes", ["add -es (ends in sh)", "just add -s", "change y to i, add -es", "irregular"], 0, "🪥"),
  mc(2, "Part 2 · Which rule? Choose how we make the plural.", "knife → knives", ["just add -s", "change f / fe to v, add -es", "add -es", "irregular"], 1, "🔪"),
  mc(2, "Part 2 · Which rule? Choose how we make the plural.", "story → stories", ["vowel + y → just add -s", "add -es", "change y to i, add -es", "irregular"], 2, "📖"),
  mc(2, "Part 2 · Which rule? Choose how we make the plural.", "toy → toys", ["change y to i, add -es", "add -es", "irregular", "vowel + y → just add -s"], 3, "🧸"),
  mc(2, "Part 2 · Which rule? Choose how we make the plural.", "house → houses", ["ends in e → just add -s", "add -es", "change f / fe to v, add -es", "irregular"], 0, "🏠"),
  mc(2, "Part 2 · Which rule? Choose how we make the plural.", "goose → geese", ["just add -s", "add -es", "irregular", "ends in e → just add -s"], 2, "🪿"),
  mc(2, "Part 3 · Odd one out. Which word does NOT follow the same rule?", "Choose the odd one out.", ["boxes", "dishes", "buses", "chefs"], 3, "🔎"),
  mc(2, "Part 3 · Odd one out. Which word does NOT follow the same rule?", "Choose the odd one out.", ["wolves", "calves", "roses", "scarves"], 2, "🔎"),
  mc(2, "Part 3 · Odd one out. Which word does NOT follow the same rule?", "Choose the odd one out.", ["parties", "keys", "cities", "babies"], 1, "🔎"),
  mc(3, "Part 4 · Read the story and choose the best answer.", "1. What did Mum bake for the school fair?", ["two loaves and six cakes", "ten sandwiches", "three pies", "four pizzas"], 0, "", { pass: passH("The School Fair", "On Saturday, our school had a fair. Mum baked two loaves of bread and six cakes for the cake stall.\nMy little brother Sam wanted to win a prize. He threw three balls at the boxes and knocked them all down! He won two toy wolves.\nAt the next stall, a man with a big beard was selling scarves and gloves. Two women bought red scarves for their babies.\nIn the afternoon, the children watched a puppet show about three silly elves and some clever mice.\nWhen we got home, my feet hurt, but it was one of the best days of the year!") }),
  mc(3, "Part 4 · Read the story and choose the best answer.", "2. What did Sam win?", ["two toy wolves", "two toy foxes", "a box of mice", "a red scarf"], 0, "", { pass: "same" }),
  mc(3, "Part 4 · Read the story and choose the best answer.", "3. Who bought red scarves?", ["two men", "two women", "the elves", "Sam"], 1, "", { pass: "same" }),
  mc(3, "Part 4 · Read the story and choose the best answer.", "4. Find an irregular plural in the story.", ["mice", "cakes", "boxes", "scarves"], 0, "", { pass: "same" }),
  mc(3, "Part 4 · Read the story and choose the best answer.", "5. Which word from the story follows the rule “f → v, add -es”?", ["babies", "loaves", "balls", "toys"], 1, "", { pass: "same" }),
  mc(3, "Part 4 · Read the story and choose the best answer.", "6. Why did the writer's feet hurt?", ["They walked a lot at the fair.", "A box fell on them.", "Sam stood on them.", "Their shoes were too small."], 0, "", { pass: "same" }),
  tl(3, "wolves", "🐺"),
  tl(3, "potatoes", "🥔"),
  ty(4, "Part 6 · Listen and write the plural.", "one glass → two …", "glasses", "🥛", "glasses"),
  ty(4, "Part 6 · Listen and write the plural.", "one thief → two …", "thieves", "🦹", "thieves"),
  ty(4, "Part 6 · Listen and write the plural.", "one woman → three …", "women", "👩", "women"),
  ty(4, "Part 6 · Listen and write the plural.", "one city → two …", "cities", "🏙️", "cities"),
  ty(4, "Part 6 · Listen and write the plural.", "one prize → two …", "prizes", "🏆", "prizes")
];
U10MIX.t4 = [
  mc(1, "Part 1 · Find the singular (one).", "halves → one ____", ["halve", "half", "halv", "halfs"], 1, "🌗"),
  mc(1, "Part 1 · Find the singular (one).", "mice → one ____", ["mices", "mouses", "mouse", "mic"], 2, "🐭"),
  mc(1, "Part 1 · Find the singular (one).", "heroes → one ____", ["hero", "heroe", "her", "heros"], 0, "🦸"),
  mc(1, "Part 1 · Find the singular (one).", "geese → one ____", ["geese", "goose", "gees", "goos"], 1, "🪿"),
  mc(1, "Part 1 · Find the singular (one).", "butterflies → one ____", ["butterflie", "butterfl", "butterfly", "butterflys"], 2, "🦋"),
  mc(1, "Part 1 · Find the singular (one).", "sandwiches → one ____", ["sandwiche", "sandwich", "sandwic", "sandwichs"], 1, "🥪"),
  mc(2, "Part 2 · Choose the correct plural for the sentence.", "We saw two big ____ on our holiday.", ["volcanos", "volcanoes", "volcanoies", "volcanoss"], 1, "🌋"),
  mc(2, "Part 2 · Choose the correct plural for the sentence.", "The ____ cooked pancakes for us.", ["chefs", "cheves", "chefes", "chevs"], 0, "👨‍🍳"),
  mc(2, "Part 2 · Choose the correct plural for the sentence.", "Put the books on the ____.", ["shelfs", "shelfes", "shelves", "shelvs"], 2, "🗄️"),
  mc(2, "Part 2 · Choose the correct plural for the sentence.", "Lots of ____ came to watch the match.", ["peoples", "peopels", "people", "peeple"], 2, "🧑"),
  mc(2, "Part 2 · Choose the correct plural for the sentence.", "We heard the bells of three ____.", ["churchs", "churches", "churchies", "churchez"], 1, "⛪"),
  mc(2, "Part 2 · Choose the correct plural for the sentence.", "My grandma has five ____ in the garden.", ["rosies", "roseses", "roses", "rosees"], 2, "🌹"),
  mc(3, "Part 3 · Singular or plural? Choose the word that makes sense.", "A big ____ lives in the woods.", ["wolf", "wolves"], 0, "🐺"),
  mc(3, "Part 3 · Singular or plural? Choose the word that makes sense.", "Both my ____ are muddy.", ["foot", "feet"], 1, "🦶"),
  mc(3, "Part 3 · Singular or plural? Choose the word that makes sense.", "There were six ____ in the field.", ["deer", "deers"], 0, "🦌"),
  mc(3, "Part 3 · Singular or plural? Choose the word that makes sense.", "Each ____ has a red hat.", ["child", "children"], 0, "🧒"),
  mc(3, "Part 4 · Read the story and choose the best answer.", "1. Where did the class go?", ["to a farm", "to a zoo", "to the seaside", "to a castle"], 0, "", { pass: passH("A Trip to the Farm", "Last week, our class went on a trip to Oak Tree Farm. The farmer, Mr Brown, showed us his animals.\nFirst, we fed the sheep and the geese. The geese were very noisy! Then we saw two baby calves drinking milk.\nIn the barn, there were three little mice hiding in some boxes. Lucy screamed and jumped onto a bale of hay!\nAt lunchtime, we sat under the trees and ate our sandwiches and peaches. After lunch, we picked potatoes and tomatoes in the vegetable patch.\nOn the bus home, everyone was tired, but we all had muddy feet and happy faces.") }),
  mc(3, "Part 4 · Read the story and choose the best answer.", "2. Which animals were very noisy?", ["the sheep", "the geese", "the calves", "the mice"], 1, "", { pass: "same" }),
  mc(3, "Part 4 · Read the story and choose the best answer.", "3. Why did Lucy scream?", ["She saw some mice.", "A goose bit her.", "She fell in the mud.", "She lost her sandwiches."], 0, "", { pass: "same" }),
  mc(3, "Part 4 · Read the story and choose the best answer.", "4. What is the singular of “calves”?", ["calve", "calf", "calv", "calfs"], 1, "", { pass: "same" }),
  mc(3, "Part 4 · Read the story and choose the best answer.", "5. Which plural from the story is NOT irregular?", ["geese", "mice", "feet", "boxes"], 3, "", { pass: "same" }),
  mc(3, "Part 4 · Read the story and choose the best answer.", "6. What did they pick in the vegetable patch?", ["potatoes and tomatoes", "peaches and cherries", "strawberries", "leaves"], 0, "", { pass: "same" }),
  od(4, "The geese and the sheep are in the field", ".", "🪿"),
  od(4, "We picked potatoes and tomatoes", ".", "🥔"),
  mc(3, "Part 5 · Find the mistake. Which plural is spelt WRONG?", "The babys played with the toys and the boxes.", ["babys", "toys", "boxes", "played"], 0, "🔎"),
  mc(3, "Part 5 · Find the mistake. Which plural is spelt WRONG?", "The elves put the knifes on the shelves.", ["elves", "knifes", "shelves", "put"], 1, "🔎"),
  ty(4, "Part 6 · Listen and write the plural.", "one potato → lots of …", "potatoes", "🥔", "potatoes"),
  ty(4, "Part 6 · Listen and write the plural.", "one scarf → two …", "scarves", "🧣", "scarves"),
  ty(4, "Part 6 · Listen and write the plural.", "one foot → two …", "feet", "🦶", "feet"),
  ty(4, "Part 6 · Listen and write the plural.", "one donkey → two …", "donkeys", "🫏", "donkeys")
];
var GAMES5 = GAMES.slice(0, 3).concat([
  { n: 4, skin: "tug", name: "📝 Test 1 · Kiểm tra cuối chủ đề (30 câu)", plan: [[6, 1], [8, 2], [8, 3], [8, 4]], test: true },
  { n: 5, skin: "tug", name: "📝 Test 2 · Đề soạn sẵn có bài đọc (30 câu)", plan: [[30, 3]], test: true, fixed: true }
]);
var GAMES10 = GAMES.slice(0, 3).map(function (g) { var c = {}; for (var k in g) c[k] = g[k]; c.name = c.name + " · y → ies"; return c; }).concat([
  { n: 6, skin: GAMES[0].skin, name: GAMES[0].name + " · All the rules", plan: GAMES[0].plan, optsOnly: GAMES[0].optsOnly, src: "mix" },
  { n: 7, skin: GAMES[1].skin, name: GAMES[1].name + " · All the rules", plan: GAMES[1].plan, src: "mix" },
  { n: 8, skin: GAMES[2].skin, name: GAMES[2].name + " · All the rules", plan: GAMES[2].plan, src: "mix" },
  { n: 4, skin: "tug", name: "📝 Test 1 · y → ies (30 câu)", plan: [[6, 1], [8, 2], [8, 3], [8, 4]], test: true },
  { n: 5, skin: "tug", name: "📝 Test 2 · y → ies, có bài đọc (30 câu)", plan: [[30, 3]], test: true, fixed: "t2" },
  { n: 9, skin: "tug", name: "📝 Test 3 · All the rules (30 câu)", plan: [[6, 1], [8, 2], [8, 3], [8, 4]], test: true, src: "mix" },
  { n: 10, skin: "tug", name: "📝 Test 4 · All the rules, bài đọc “The School Fair” (30 câu)", plan: [[30, 3]], test: true, src: "mix", fixed: "t3" },
  { n: 11, skin: "tug", name: "📝 Test 5 · All the rules, bài đọc “A Trip to the Farm” (30 câu)", plan: [[30, 3]], test: true, src: "mix", fixed: "t4" }
]);
U.forEach(function (u) { if (u.two) u.games = GAMES5; if (u.t2) samePass(u.t2); if (u.n === 10) { u.games = GAMES10; u.mix = U10MIX; } });
samePass(U10MIX.t3); samePass(U10MIX.t4);
U10MIX.w.forEach(function (w) { ALLX[w[0]] = 1; ALLX[w[1]] = 1; });
/* ---------- Unit 13 · Adding -ing: all the rules (13/12/2026) ----------
   Cô yêu cầu: Game 1 = just add -ing + silent e · Game 2 = ie → y + words ending in y (dùng hết 18 từ phiếu “ending in y and add ing”) · Game 3 = double the last letter (trừ w, x, y) + -ic → ick.
   3 bài test trộn mọi quy tắc: Test 1 dễ, Test 2 vừa, Test 3 khó. Không thẻ từ.
   w = [gốc, -ing, nghĩa, hình, nhóm, "np" = không dùng câu nhìn tranh]
   nhóm: add = just add · e = drop the e · ee = ends in ee, just add · ie = ie → y · y = consonant + y, just add · vy = vowel + y · dbl = double · wxy = w/x/y, no double · ic = add k */
var IGRULE = { add: "just add -ing", ee: "just add -ing", y: "just add -ing", vy: "just add -ing", wxy: "just add -ing", e: "drop the e, add -ing", ie: "change ie to y, add -ing", dbl: "double the last letter, add -ing", ic: "add k, then add -ing" };
var IGLAB = ["just add -ing", "drop the e, add -ing", "change ie to y, add -ing", "double the last letter, add -ing", "add k, then add -ing"];
/* từ có thật – không được làm phương án sai (VD hop → “hoping” là từ đúng của hope) */
var REALW = {}; "hoping hopping ridding planing taping tapping filing filling dining dinning pining pinning robing robbing siting wining tiding marring parting fling coping caring starring staring bating batting biding bidding string sing ring bring king ping wing ding".split(" ").forEach(function (x) { REALW[x] = 1; });
var IGW = {};
function igWrong(w) {
  var r = w[0], nw = w[1], t = w[4], L = last(r), p = r.slice(0, -1), out;
  if (t === "e") out = [r + "ing", p + last(p) + "ing", p + "in", r + "ng"];
  else if (t === "ee") out = [p + "ing", r + "in", r + "eing", r + "ng"];
  else if (t === "ie") out = [r + "ing", p + "ing", r.slice(0, -2) + "yeing", r.slice(0, -2) + "ing"];
  else if (t === "y") out = [p + "iing", p + "ieing", p + "ing", r + "ying", r + "in"];
  else if (t === "vy") out = [p + "iing", p + "ing", r + "ying", r + "in", r + "eing"];
  else if (t === "dbl") out = [r + "ing", r + L + L + "ing", r + L + "in", r + "eing"];
  else if (t === "wxy") out = [r + L + "ing", r + "eing", r + "in", r + L + "in"];
  else if (t === "ic") out = [r + "ing", r + "cing", r + "keing", r + "kin"];
  else out = [r + L + "ing", r + "eing", r + "in", r + "ign"];
  return uniq(out).filter(function (x) { return x !== nw && !BAD.test(x) && ALLX[x] !== 1 && IGW[x] !== 1 && REALW[x] !== 1; });
}
/* câu hỏi “How do you add -ing to …?” cho từng từ */
function igRuleQs(list, lv) {
  return list.map(function (w, i) {
    var right = IGRULE[w[4]], others = IGLAB.filter(function (x) { return x !== right; });
    others.splice(i % others.length, 1);
    return mc(lv, "Spelling rule · How do you add -ing?", "“" + w[0] + "” → “" + w[1] + "”. Which rule?", [right].concat(others), 0, w[3]);
  });
}
var IG1 = { n: "13a", t: "Adding -ing · just add & drop the e", kind: "ing", suf: "ing", two: 1, ig: 1,
  w: [["walk","walking","đi bộ","🚶","add"],["sleep","sleeping","ngủ","😴","add"],["read","reading","đọc","📖","add"],["eat","eating","ăn","🍽️","add"],["sing","singing","hát","🎤","add"],["look","looking","nhìn","👀","add"],
      ["help","helping","giúp đỡ","🤝","add"],["paint","painting","vẽ, sơn","🎨","add"],["cook","cooking","nấu ăn","🍳","add","np"],["rain","raining","mưa","🌧️","add"],["shout","shouting","hét to","📢","add"],["climb","climbing","leo trèo","🧗","add"],
      ["wash","washing","rửa, giặt","🧼","add"],["teach","teaching","dạy học","🧑‍🏫","add"],["fish","fishing","câu cá","🎣","add"],["open","opening","mở","🔓","add","np"],["visit","visiting","thăm","🏡","add","np"],["listen","listening","nghe","👂","add"],
      ["answer","answering","trả lời","🙋","add","np"],["wonder","wondering","tự hỏi","🤔","add","np"],["explain","explaining","giải thích","🧑‍🏫","add","np"],["remember","remembering","nhớ","🧠","add","np"],
      ["make","making","làm","🛠️","e","np"],["write","writing","viết","✍️","e"],["bake","baking","nướng bánh","🧁","e"],["smile","smiling","mỉm cười","😊","e"],["dance","dancing","nhảy múa","💃","e"],["skate","skating","trượt băng","⛸️","e"],
      ["hide","hiding","trốn","🙈","e"],["shine","shining","chiếu sáng","☀️","e"],["drive","driving","lái xe","🚗","e"],["slide","sliding","trượt (cầu trượt)","🛝","e"],["share","sharing","chia sẻ","🍕","e","np"],["chase","chasing","đuổi theo","🐕","e","np"],
      ["come","coming","đến","👋","e","np"],["give","giving","cho, tặng","🎁","e"],["take","taking","lấy, cầm","✋","e","np"],["invite","inviting","mời","💌","e"],["decide","deciding","quyết định","🤷","e","np"],["believe","believing","tin","🙏","e","np"],
      ["prepare","preparing","chuẩn bị","🥗","e","np"],["surprise","surprising","làm ngạc nhiên","🎉","e","np"],["close","closing","đóng","🚪","e","np"],["breathe","breathing","thở","🌬️","e","np"],
      ["see","seeing","nhìn thấy","👁️","ee","np"],["agree","agreeing","đồng ý","👍","ee"]],
  sen: [["Dad is [walking] the dog in the park.","🐕"],["Shh! The baby is [sleeping].","😴"],["I am [reading] a book about dinosaurs.","📖"],["We are [painting] a big rainbow.","🎨"],["It is [raining], so take your umbrella.","🌧️"],
        ["Mum is [baking] a chocolate cake.","🧁"],["She is [writing] a letter to Grandma.","✍️"],["The children are [dancing] at the party.","💃"],["Look! The sun is [shining].","☀️"],["Ben is [hiding] behind the tree.","🙈"],
        ["We are [skating] on the ice.","⛸️"],["Dad is [driving] us to school.","🚗"],["Are you [coming] to my party?","🎈"],["Tom is [smiling] at the camera.","😊"],["We are [inviting] ten friends to the picnic.","💌"],
        ["I can't hear you – I'm [listening] to music.","🎧"],["Are you [seeing] Grandma this weekend?","👵"],["The teacher is [explaining] the spelling rule.","🧑‍🏫"],["Jack is [climbing] the tall tree.","🧗"],["Lily is [visiting] her cousins in London.","🏡"]],
  xq: [
    mc(1, "Spelling rule · Choose the right rule.", "Most verbs: walk → walking. What do you do?", ["just add -ing", "drop the last letter, add -ing", "double the last letter, add -ing"], 0, "🚶"),
    mc(1, "Spelling rule · Choose the right rule.", "Words ending in a silent e: make → making. What do you do?", ["drop the e, add -ing", "keep the e, add -ing", "double the e, add -ing"], 0, "🛠️"),
    mc(2, "Odd one out · Which -ing word still has its e?", "Choose the word that keeps the e.", ["seeing", "making", "smiling", "dancing"], 0, "👁️"),
    mc(2, "Odd one out · Which word does NOT drop the e?", "Choose the odd one out.", ["agreeing", "hiding", "sliding", "sharing"], 0, "👍"),
    mc(3, "Find the mistake · Which word is spelt WRONG?", "We were danceing and singing at the party.", ["danceing", "singing", "were", "party"], 0, "🔎"),
    mc(3, "Find the mistake · Which word is spelt WRONG?", "Mum is bakeing a cake and Dad is cooking.", ["bakeing", "cooking", "cake", "Mum"], 0, "🔎"),
    mc(3, "Find the mistake · Which word is spelt WRONG?", "I was writting a story while it was raining.", ["writting", "raining", "story", "while"], 0, "🔎"),
    mc(3, "Find the mistake · Which word is spelt WRONG?", "We are openning the presents and eating cake.", ["openning", "eating", "presents", "cake"], 0, "🔎"),
    od(3, "We are walking to school", ".", "🚶"),
    od(4, "Mum is baking a cake for my birthday", ".", "🎂"),
    ty(4, "Write the -ing form.", "come → ____", "coming", "👋"),
    ty(4, "Write the -ing form.", "believe → ____", "believing", "🙏"),
    ty(4, "Write the -ing form.", "agree → ____", "agreeing", "👍"),
    ty(4, "Write the -ing form.", "listen → ____", "listening", "👂"),
    ty(4, "Write the -ing form.", "open → ____", "opening", "🔓"),
    ty(4, "Write the -ing form.", "visit → ____", "visiting", "🏡")
  ] };
var IG2 = { n: "13b", t: "Adding -ing · ie → y & words ending in y", kind: "ing", suf: "ing", two: 1, ig: 1,
  w: [["lie","lying","nằm","🛌","ie","np"],["tie","tying","buộc","🎀","ie"],["untie","untying","cởi (nút buộc)","🎁","ie","np"],
      /* 18 từ của phiếu “ending in y and add ing” */
      ["cry","crying","khóc","😢","y"],["study","studying","học","🎓","y"],["dirty","dirtying","làm bẩn","👕","y","np"],["carry","carrying","mang, xách","🛍️","y","np"],["spy","spying","do thám","🕵️","y"],["marry","marrying","kết hôn","💍","y"],
      ["party","partying","tiệc tùng","🎉","y"],["reply","replying","trả lời (thư)","💌","y"],["worry","worrying","lo lắng","😟","y","np"],["dry","drying","phơi khô, làm khô","👚","y"],["bully","bullying","bắt nạt","😠","y","np"],["try","trying","cố gắng, thử","💪","y","np"],
      ["pray","praying","cầu nguyện","🙏","vy"],["hurry","hurrying","vội vàng","🏃","y","np"],["fly","flying","bay","✈️","y"],["fry","frying","chiên, rán","🍳","y"],["tidy","tidying","dọn dẹp","🧹","y"],["bury","burying","chôn","🦴","y"],
      /* từ bổ sung khó hơn */
      ["copy","copying","chép","📝","y","np"],["empty","emptying","đổ hết ra","🗑️","y","np"],["multiply","multiplying","nhân (toán)","✖️","y"],["stay","staying","ở lại","🏨","vy","np"],["enjoy","enjoying","thích thú","😄","vy","np"],["obey","obeying","vâng lời","🙇","vy","np"]],
  sen: [["I am [replying] to Grandma's letter.","💌"],["Mum is [drying] the clothes on the rack.","👚"],["Dad is [carrying] the heavy shopping bags.","🛍️"],["My sister is [studying] at university.","🎓"],["Why is the little girl [crying]?","😢"],
        ["The man in the mask is [spying] through the window.","🕵️"],["Look! A plane is [flying] over our house.","✈️"],["The vicar is [praying] in the church.","🙏"],["My aunt is [marrying] her best friend in June.","💍"],["We were [partying] until midnight on New Year's Eve.","🎉"],
        ["Stop [worrying] – everything will be fine.","😟"],["Dad is [frying] eggs for breakfast.","🍳"],["Please help me – I am [tidying] my bedroom.","🧹"],["The dog is [burying] a bone in the garden.","🦴"],["We are [hurrying] because we are late.","🏃"],
        ["I am [trying] to do my best.","💪"],["He is [dirtying] his new jumper in the mud.","👕"],["The cat is [lying] in the sun.","🐈"],["Mum is [tying] a ribbon on the present.","🎀"],["Grandma is [untying] the bow on her present.","🎁"],
        ["We are [staying] at a hotel by the sea.","🏨"],["I am [copying] the words into my book.","📝"],["Are you [enjoying] the film?","🍿"],["We are [multiplying] numbers by 10 in maths.","✖️"]],
  xq: [
    mc(1, "Spelling rule · Choose the right rule.", "Words ending in y: cry → crying. What do you do?", ["just add -ing", "change y to i, add -ing", "drop the y, add -ing"], 0, "😢"),
    mc(1, "Spelling rule · Choose the right rule.", "Words ending in ie: lie → lying. What do you do?", ["change ie to y, add -ing", "just add -ing", "drop the e, add -ing"], 0, "🛌"),
    mc(2, "Choose the correct word.", "The flowers are ____ because they have no water.", ["dying", "dieing", "diing", "dyying"], 0, "🥀"),
    mc(2, "Choose the correct word.", "Can you help me? I'm ____ my shoelaces.", ["tying", "tieing", "tiing", "tyeing"], 0, "👟"),
    mc(3, "Spelling rule · Think about it!", "Why don't we change y to i in “crying”?", ["Because we would get two i's: criing", "Because “cry” is a short word", "Because y is always a vowel"], 0, "🤔"),
    mc(3, "Find the mistake · Which word is spelt WRONG?", "The baby was criing and Dad was hurrying.", ["criing", "hurrying", "baby", "Dad"], 0, "🔎"),
    mc(3, "Find the mistake · Which word is spelt WRONG?", "Grandma is lieing on the sofa and reading.", ["lieing", "reading", "sofa", "Grandma"], 0, "🔎"),
    mc(3, "Find the mistake · Which word is spelt WRONG?", "I am tidying my room and carring my toys.", ["carring", "tidying", "room", "toys"], 0, "🔎"),
    mc(3, "Find the mistake · Which word is spelt WRONG?", "We are praing in church and then staying for lunch.", ["praing", "staying", "church", "lunch"], 0, "🔎"),
    od(4, "The plane is flying over the sea", ".", "✈️"),
    ty(4, "Write the -ing form.", "lie → ____", "lying", "🛌"),
    ty(4, "Write the -ing form.", "untie → ____", "untying", "🎁"),
    ty(4, "Write the -ing form.", "study → ____", "studying", "🎓"),
    ty(4, "Write the -ing form.", "multiply → ____", "multiplying", "✖️"),
    ty(4, "Write the -ing form.", "worry → ____", "worrying", "😟"),
    ty(4, "Write the -ing form.", "bury → ____", "burying", "🦴")
  ] };
var IG3 = { n: "13c", t: "Adding -ing · double the last letter & -ic → ick", kind: "ing", suf: "ing", two: 1, ig: 1,
  w: [["run","running","chạy","🏃","dbl"],["stop","stopping","dừng lại","🛑","dbl"],["swim","swimming","bơi","🏊","dbl"],["sit","sitting","ngồi","🪑","dbl"],["hop","hopping","nhảy lò cò","🐇","dbl","np"],["clap","clapping","vỗ tay","👏","dbl"],
      ["shop","shopping","mua sắm","🛒","dbl"],["skip","skipping","nhảy dây","🪢","dbl"],["drop","dropping","làm rơi","💧","dbl","np"],["get","getting","lấy, nhận","📬","dbl","np"],["put","putting","đặt, để","📥","dbl","np"],["cut","cutting","cắt","✂️","dbl"],
      ["dig","digging","đào","⛏️","dbl"],["chat","chatting","trò chuyện","💬","dbl","np"],["nod","nodding","gật đầu","🙂","dbl","np"],["trap","trapping","bẫy","🪤","dbl"],["grab","grabbing","chộp lấy","✊","dbl","np"],["win","winning","chiến thắng","🏆","dbl"],
      ["begin","beginning","bắt đầu","🏁","dbl","np"],["forget","forgetting","quên","🤦","dbl","np"],
      ["play","playing","chơi","⚽","wxy"],["snow","snowing","có tuyết rơi","🌨️","wxy"],["row","rowing","chèo thuyền","🚣","wxy"],["mix","mixing","trộn","🥣","wxy"],["fix","fixing","sửa chữa","🔧","wxy"],["box","boxing","đấm bốc","🥊","wxy"],
      ["relax","relaxing","thư giãn","🛋️","wxy"],["sew","sewing","may, khâu","🪡","wxy"],
      ["picnic","picnicking","đi dã ngoại","🧺","ic"],["panic","panicking","hoảng sợ","😱","ic"],["mimic","mimicking","bắt chước","🦜","ic"],["frolic","frolicking","nô đùa","🐑","ic","np"]],
  sen: [["The children are [running] in the playground.","🏃"],["The bus is [stopping] at the bus stop.","🚌"],["We are [swimming] in the sea.","🏊"],["The rabbit is [hopping] across the field.","🐇"],["Everyone is [clapping] at the end of the show.","👏"],
        ["Mum is [shopping] for new shoes.","🛒"],["The girls are [skipping] with a long rope.","🪢"],["Grandad is [digging] in the garden.","⛏️"],["Please stop [chatting] and listen.","💬"],["Our team is [winning] the match!","🏆"],
        ["Dad is [cutting] the birthday cake.","🎂"],["The cat is [sitting] on the mat.","🐈"],["The children are [playing] in the snow.","⛄"],["Look! It's [snowing]!","🌨️"],["Mum is [mixing] the flour and eggs.","🥣"],
        ["Dad is [fixing] my bike.","🔧"],["We are [rowing] a boat across the lake.","🚣"],["Grandma is [sewing] a button on my coat.","🪡"],["Dad is [relaxing] on the sofa.","🛋️"],["We are [picnicking] in the park today.","🧺"],
        ["Stop [panicking] – we have lots of time!","😱"],["The parrot is [mimicking] my voice.","🦜"],["The lambs are [frolicking] in the field.","🐑"],["The race is [beginning] now!","🏁"],["I keep [forgetting] my PE kit!","🤦"]],
  xq: [
    mc(1, "Spelling rule · Choose the right rule.", "Short words like run, stop, swim (consonant – vowel – consonant). What do you do?", ["double the last letter, add -ing", "just add -ing", "drop the last letter, add -ing"], 0, "🏃"),
    mc(1, "Spelling rule · Choose the right rule.", "Words ending in w, x or y (snow, mix, play). Do you double the last letter?", ["No – just add -ing", "Yes – double it", "Yes – but only for x"], 0, "⚽"),
    mc(1, "Spelling rule · Choose the right rule.", "Words ending in -ic: picnic → picnicking. What do you do?", ["add k, then add -ing", "just add -ing", "double the c, add -ing"], 0, "🧺"),
    mc(2, "Odd one out · Which word does NOT double the last letter?", "Choose the odd one out.", ["mixing", "running", "swimming", "sitting"], 0, "🥣"),
    mc(2, "Odd one out · Which word does NOT double the last letter?", "Choose the odd one out.", ["snowing", "stopping", "hopping", "clapping"], 0, "🌨️"),
    mc(2, "Odd one out · Which word does NOT double the last letter?", "Choose the odd one out.", ["jumping", "shopping", "digging", "winning"], 0, "🦘"),
    mc(3, "Spelling rule · Think about it!", "Why does “jump” NOT double? (jump → jumping)", ["It ends in two consonants (m + p)", "It ends in a vowel", "It is a long word"], 0, "🦘"),
    mc(3, "Spelling rule · Think about it!", "Why does “rain” NOT double? (rain → raining)", ["It has two vowels together (ai)", "It ends in n", "It is a short word"], 0, "🌧️"),
    mc(3, "Find the mistake · Which word is spelt WRONG?", "We were runing and jumping in the park.", ["runing", "jumping", "park", "were"], 0, "🔎"),
    mc(3, "Find the mistake · Which word is spelt WRONG?", "Dad is fixxing my bike while I am swimming.", ["fixxing", "swimming", "bike", "Dad"], 0, "🔎"),
    mc(3, "Find the mistake · Which word is spelt WRONG?", "We are picnicing by the river.", ["picnicing", "river", "We", "are"], 0, "🔎"),
    od(4, "The children are swimming in the pool", ".", "🏊"),
    ty(4, "Write the -ing form.", "begin → ____", "beginning", "🏁"),
    ty(4, "Write the -ing form.", "forget → ____", "forgetting", "🤦"),
    ty(4, "Write the -ing form.", "panic → ____", "panicking", "😱"),
    ty(4, "Write the -ing form.", "mimic → ____", "mimicking", "🦜"),
    ty(4, "Write the -ing form.", "relax → ____", "relaxing", "🛋️"),
    ty(4, "Write the -ing form.", "stop → ____", "stopping", "🛑")
  ] };
/* bộ trộn cho 3 bài test: đủ 3 nhóm, thêm câu hỏi quy tắc cho từng từ và câu khó */
var IGMIX = { n: "13m", t: "Adding -ing · all the rules", kind: "ing", suf: "ing", two: 1, ig: 1,
  w: IG1.w.concat(IG2.w, IG3.w), sen: IG1.sen.concat(IG2.sen, IG3.sen),
  xq: IG1.xq.concat(IG2.xq, IG3.xq,
    igRuleQs([IG1.w[0], IG1.w[17], IG1.w[23], IG1.w[25], IG1.w[44], IG2.w[0], IG2.w[1], IG2.w[3], IG2.w[9], IG2.w[15], IG3.w[0], IG3.w[2], IG3.w[5], IG3.w[20], IG3.w[23], IG3.w[28], IG3.w[29]], 2),
    igRuleQs([IG1.w[16], IG1.w[45], IG2.w[2], IG2.w[22], IG3.w[18], IG3.w[26], IG3.w[30], IG3.w[27]], 3),
    [
    mc(3, "Which sentence is spelt correctly?", "Choose the correct sentence.", ["She is writing and he is running.", "She is writeing and he is runing.", "She is writing and he is runing.", "She is writting and he is running."], 0, "📝"),
    mc(3, "Which sentence is spelt correctly?", "Choose the correct sentence.", ["The baby is crying and lying in bed.", "The baby is criing and lying in bed.", "The baby is crying and lieing in bed.", "The baby is cring and lying in bed."], 0, "👶"),
    mc(4, "Which list is ALL correct?", "Choose the list with no mistakes.", ["making, lying, stopping, playing", "makeing, lying, stoping, playing", "making, lieing, stopping, plaing", "making, lying, stopping, playying"], 0, "✅"),
    mc(4, "Which list is ALL correct?", "Choose the list with no mistakes.", ["picnicking, tying, swimming, mixing", "picnicing, tying, swimming, mixing", "picnicking, tieing, swiming, mixing", "picnicking, tying, swimming, mixxing"], 0, "✅"),
    mc(4, "Same rule · Which word follows the SAME rule as “run → running”?", "Choose the word.", ["shopping", "making", "mixing", "crying"], 0, "🏃"),
    mc(4, "Same rule · Which word follows the SAME rule as “lie → lying”?", "Choose the word.", ["tying", "trying", "flying", "playing"], 0, "🛌"),
    mc(4, "Same rule · Which word follows the SAME rule as “picnic → picnicking”?", "Choose the word.", ["panicking", "packing", "kicking", "picking"], 0, "🧺"),
    mc(4, "Same rule · Which word follows the SAME rule as “smile → smiling”?", "Choose the word.", ["sharing", "seeing", "sitting", "saying"], 0, "😊"),
    mc(4, "Find the mistake · Which word is spelt WRONG?", "We were swimming, then hurrying home and makeing tea.", ["makeing", "swimming", "hurrying", "home"], 0, "🔎"),
    mc(4, "Find the mistake · Which word is spelt WRONG?", "The lambs are frolicking while the dog is diging.", ["diging", "frolicking", "lambs", "while"], 0, "🔎"),
    ty(4, "Write the -ing form.", "hop → ____", "hopping", "🐇"),
    ty(4, "Write the -ing form.", "hope → ____", "hoping", "🤞"),
    ty(4, "Write the -ing form.", "tie → ____", "tying", "🎀"),
    ty(4, "Write the -ing form.", "dry → ____", "drying", "👚"),
    ty(4, "Write the -ing form.", "sew → ____", "sewing", "🪡"),
    ty(4, "Write the -ing form.", "picnic → ____", "picnicking", "🧺")
  ]) };
[IG1, IG2, IG3].forEach(function (u) { u.w.forEach(function (w) { IGW[w[0]] = 1; IGW[w[1]] = 1; }); });
IGW.hope = 1; IGW.hoping = 1; IGW.die = 1; IGW.dying = 1;
var GAMES13 = [
  { n: 1, skin: "fish", name: "Game 1 · Câu cá · just add -ing & drop the e (25 câu)", plan: [[10, 1], [8, 2], [5, 3], [2, 4]], cover: 1 },
  { n: 2, skin: "path", name: "Game 2 · Phiêu lưu · ie → y & words ending in y (30 câu)", plan: [[10, 1], [9, 2], [7, 3], [4, 4]], src: "g2", cover: 1 },
  { n: 3, skin: "boss", name: "Game 3 · Đấu trùm · double the last letter & -ic → ick (30 câu)", plan: [[8, 1], [8, 2], [8, 3], [6, 4]], src: "g3", cover: 1 },
  { n: 4, skin: "tug", name: "📝 Test 1 · Dễ – trộn mọi quy tắc (30 câu)", plan: [[14, 1], [10, 2], [6, 3]], test: true, src: "mix", cover: 1, xq: { 1: 2, 2: 3, 3: 1 } },
  { n: 5, skin: "tug", name: "📝 Test 2 · Vừa – trộn mọi quy tắc (30 câu)", plan: [[6, 1], [10, 2], [10, 3], [4, 4]], test: true, src: "mix", cover: 1, xq: { 2: 4, 3: 4, 4: 1 } },
  { n: 6, skin: "tug", name: "📝 Test 3 · Khó – trộn mọi quy tắc (30 câu)", plan: [[4, 2], [12, 3], [14, 4]], test: true, src: "mix", cover: 1, xq: { 2: 2, 3: 7, 4: 7 } }
];
U.forEach(function (u) { if (u.n === 13) { u.w = IG1.w; u.sen = IG1.sen; u.xq = IG1.xq; u.games = GAMES13; u.g2 = IG2; u.g3 = IG3; u.mix = IGMIX; } });
/* { pass: "same" } = dùng lại đoạn đọc của câu trước */
function samePass(list) { var lp = ""; list.forEach(function (q) { if (q.pass === "same") q.pass = lp; else if (q.pass) lp = q.pass; }); }
function esc(t) { return String(t).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
function readQs(u) {
  var r = u.read, pass = "<b>" + esc(r.title) + "</b>" + r.text.split("\n").map(function (x) { return "<p>" + esc(x) + "</p>"; }).join("");
  return r.q.map(function (x, i) { return { k: "read", lv: 3, young: false, p: "", pass: pass, q: (i + 1) + ". " + x[0], ins: "Read the story and choose the best answer.", say: "", ask: "", opts: x[1].slice(), ans: x[2], word: "rd" + i }; });
}
function build(u, g) {
  if (g.src && u[g.src]) u = u[g.src];
  if (g.fixed) { var fk = g.fixed === true ? "t2" : g.fixed; if (u[fk]) return buildX({ n: "u" + u.n + (fk === "t2" ? "" : fk), qs: u[fk] }); }
  var P = pools(u), out = [];
  if (g.optsOnly) [1, 2].forEach(function (lv) { P[lv] = P[lv].filter(function (q) { return q.opts; }); });
  /* bài test có bài đọc: bớt câu các cấp để vẫn đủ 30 câu, bài đọc đặt sau phần cấp 3 */
  if (g.test && u.read) {
    /* mỗi từ chỉ xuất hiện 1 lần trong bài test (nếu đủ câu), để học sinh không gặp lại cùng một từ */
    var used = {}, base = function (q) { return String(q.word).replace(/^(type-|s-|t-|m2?-)/, ""); };
    [[5, 1], [6, 2], [6, 3], ["read"], [6, 4]].forEach(function (pl) {
      if (pl[0] === "read") { out = out.concat(readQs(u)); return; }
      var pool = shuffle(P[pl[1]], rng("ss|" + u.n + "|test|" + pl[1])), got = [];
      pool.forEach(function (q) { if (got.length < pl[0] && !used[base(q)]) { got.push(q); used[base(q)] = 1; } });
      pool.forEach(function (q) { if (got.length < pl[0] && got.indexOf(q) < 0) got.push(q); });
      out = out.concat(got);
    });
  }
  else if (g.cover) {
    var used2 = {}, b2 = function (q) { return String(q.word).replace(/^(type-|s-|t-|m2?-)/, ""); };
    g.plan.forEach(function (pl) {
      var pool = P[pl[1]], d = pl[1]; while (!pool.length && --d >= 1) pool = P[d];
      pool = shuffle(pool, rng("ss|" + u.n + "|" + g.n + "|" + pl[1])); var got = [];
      /* g.xq = { cấp: số câu } – lấy trước bấy nhiêu câu soạn tay ở cấp đó */
      var nx = (g.xq && g.xq[pl[1]]) || 0;
      pool.forEach(function (q) { if (nx > 0 && /^xq/.test(q.word) && !used2[b2(q)]) { got.push(q); used2[b2(q)] = 1; nx--; } });
      pool.forEach(function (q) { if (got.length < pl[0] && !used2[b2(q)]) { got.push(q); used2[b2(q)] = 1; } });
      pool.forEach(function (q) { if (got.length < pl[0] && got.indexOf(q) < 0) got.push(q); });
      out = out.concat(got);
    });
  }
  else g.plan.forEach(function (pl) { out = out.concat(pickN(P, pl[1], pl[0], "ss|" + u.n + "|" + g.n)); });
  return out.map(function (q, i) { var c = JSON.parse(JSON.stringify(q)); c.i = i; delete c.answered; return c; });
}
function unitOfKey(key) { var m = /^ss\|[^|]+\|(\d+)$/.exec(key || ""); if (!m) return null; for (var i = 0; i < U.length; i++) if (String(U[i].n) === m[1]) return U[i]; return null; }
/* ---------- bài test soạn sẵn (24/11/2026) ----------
   R9 = phiếu ôn tập Prefix un- (từ 2 PowerPoint "Adding the prefix un" + "Using the prefix un"), ô ⭐ Review ngay sau Unit 9.
   T1 = bài test độc lập Year 3 Birch – Term 1 (English, Maths, Science: Light, Wider curriculum), khối riêng trong thư mục Supersonic.
   Câu: mc(cấp, lệnh, câu hỏi, [phương án], đáp án, hình) · ty(cấp, lệnh, câu hỏi, đáp án, hình, đọc) · tl(cấp, từ, hình) · od(cấp, "câu", dấu câu, hình) */
function mc(lv, ins, q, o, a, p, x) { var r = { k: "xmc", lv: lv, ins: ins, q: q, opts: o, ans: a, p: p || "", say: "", ask: "" }; for (var k in (x || {})) r[k] = x[k]; return r; }
function ty(lv, ins, q, t, p, s) { return { k: "type", lv: lv, ins: ins, q: q, target: t, p: p || "", say: s || "", ask: s || "", listen: !!s }; }
function tl(lv, w, p) { return { k: "tiles", lv: lv, ins: "Listen and put the letters in order.", q: "Make the word.", target: w, p: p || "", say: w, ask: w, listen: true }; }
function od(lv, s, end, p) { return { k: "order", lv: lv, ins: "Put the words in order to make a sentence.", q: "Put the words in order.", target: s, end: end, p: p || "", say: "", ask: "" }; }
function passH(title, text) { return "<b>" + esc(title) + "</b>" + text.split("\n").map(function (x) { return "<p>" + esc(x) + "</p>"; }).join(""); }
var UNSTORY = passH("The Muddled Wizard", "A naughty wizard has moved un- to the WRONG words in this story. Can you fix the words in CAPITALS?\nQueen Rosa was very UNKIND. She helped everybody, and all the people in her land loved her.\nOne day, a TRUTHFUL wizard came to the castle. He told lies all day long!\nHe put a spell on every door so that they were always UNLOCKED. Nobody could get in or out.\nThen he UNBLOCKED all the taps, so no water came out at all.\n\"Why are you being so HELPFUL?\" asked the queen. \"I am not afraid of you!\"");
var TROLL = passH("How to Trap a Troll", "You will need: a big net, a strong rope, three cheese sandwiches and a torch.\n1. First, find a bridge where a troll lives. Listen for loud snoring!\n2. Next, put the sandwiches in a line on the bridge.\n3. Then, hide behind a tree and stay very quiet.\n4. When the troll comes out to eat the sandwiches, quickly throw the net over it.\n5. Finally, tie the net with the rope and shine your torch to check your troll.");
var LETTER = passH("A letter to Mrs Green", "14 Oak Lane, Bristol, BS1 4AB\n15th September 2026\nDear Mrs Green,\nI am writing to say sorry that my homework is late. Last night, a giant snail slid across my book and left sticky slime on every page! I will write it again tonight.\nYours sincerely,\nLeo");
var XT = [
{ book: BOOK, n: "R9", after: 9, lab: "⭐ Review", t: "Prefix un- · Ôn tập", s: "un-", name: "⭐ Review test · Prefix un- (40 câu)", qs: [
  /* Part 1 – un- machine */
  mc(1, "Part 1 · The un- machine adds un- to a word. Choose the new word.", "un + true = ____", ["untrue", "untru", "unntrue", "ontrue"], 0, "⚙️"),
  mc(1, "Part 1 · The un- machine adds un- to a word. Choose the new word.", "un + usual = ____", ["unusal", "unusual", "unnusual", "unuseful"], 1, "⚙️"),
  mc(1, "Part 1 · The un- machine adds un- to a word. Choose the new word.", "un + healthy = ____", ["unhelthy", "unhealty", "unhealthy", "unnhealthy"], 2, "⚙️"),
  mc(1, "Part 1 · The un- machine adds un- to a word. Choose the new word.", "un + certain = ____", ["unsertain", "uncertin", "unncertain", "uncertain"], 3, "⚙️"),
  mc(1, "Part 1 · The un- machine adds un- to a word. Choose the new word.", "un + even = ____", ["uneven", "unevan", "unneven", "uneaven"], 0, "⚙️"),
  /* Part 2 – back to the root word */
  mc(1, "Part 2 · What went INTO the un- machine? Find the root word.", "unclean → ____", ["lean", "clean", "unclea", "cleen"], 1, "🧼"),
  mc(1, "Part 2 · What went INTO the un- machine? Find the root word.", "unplug → ____", ["plug", "lug", "unplu", "pluge"], 0, "🔌"),
  mc(1, "Part 2 · What went INTO the un- machine? Find the root word.", "unknot → ____", ["not", "nut", "knot", "unk"], 2, "🪢"),
  mc(1, "Part 2 · What went INTO the un- machine? Find the root word.", "unable → ____", ["table", "nable", "abel", "able"], 3, "💪"),
  /* Part 3 – meaning */
  mc(2, "Part 3 · Choose the meaning.", "The prefix un- means …", ["very", "more than one", "NOT, or the opposite of", "again"], 2, "💡"),
  mc(2, "Part 3 · Choose the meaning.", "What does “uncover” mean?", ["to take a cover off something", "to put a cover on something", "to cover it again", "to buy a new cover"], 0, "🍲"),
  mc(2, "Part 3 · Choose the meaning.", "What does “uncertain” mean?", ["very sure", "not sure", "late", "angry"], 1, "🤔"),
  mc(2, "Part 3 · Choose the meaning.", "Everyone got a sweet except Mia. “That's unfair!” This means …", ["it is very fair", "it is fun", "it is not fair", "it is easy"], 2, "🍬"),
  /* Part 4 – opposites */
  mc(2, "Part 4 · Find the opposite. One word in each pair starts with un-.", "This banana is green. It is not ripe. It is ____.", ["ripen", "unripe", "unripped", "ripe"], 1, "🍌"),
  mc(2, "Part 4 · Find the opposite. One word in each pair starts with un-.", "What is the opposite of “load”?", ["unload", "upload", "loaded", "unlode"], 0, "🚚"),
  mc(2, "Part 4 · Find the opposite. One word in each pair starts with un-.", "The road has lots of bumps and holes. It is ____.", ["even", "uneaven", "uneven", "evenly"], 2, "🛣️"),
  mc(2, "Part 4 · Find the opposite. One word in each pair starts with un-.", "Nobody knows the name of this singer. She is ____.", ["known", "unknow", "unkown", "unknown"], 3, "🎤"),
  /* Part 5 – real or fake */
  mc(2, "Part 5 · Real or fake? Some words make a REAL word with un-, some make a FAKE word.", "Which one is a REAL word?", ["unhat", "unzebra", "unscrew", "unleaf"], 2, "🪙"),
  mc(2, "Part 5 · Real or fake? Some words make a REAL word with un-, some make a FAKE word.", "Which one is a REAL word?", ["unloved", "unshout", "unhat", "unzebra"], 0, "🪙"),
  mc(2, "Part 5 · Real or fake? Some words make a REAL word with un-, some make a FAKE word.", "Which one is a FAKE word?", ["unwind", "unsurprising", "unscrew", "unshout"], 3, "🪙"),
  mc(2, "Part 5 · Real or fake? Some words make a REAL word with un-, some make a FAKE word.", "“unleaf” is …", ["a real word", "a fake word"], 1, "🍃"),
  /* Part 6 – un- trains */
  mc(3, "Part 6 · Join the word carriages to the un- train. Choose the word that fits.", "The knight will ____ the dragon so it can fly away.", ["unstick", "unchain", "unfit", "undo"], 1, "🐉"),
  mc(3, "Part 6 · Join the word carriages to the un- train. Choose the word that fits.", "Nobody played with the old teddy bear. It felt ____.", ["unwanted", "unchained", "unstuck", "unfit"], 0, "🧸"),
  mc(3, "Part 6 · Join the word carriages to the un- train. Choose the word that fits.", "The pages of my art book are glued together. I will carefully ____ them.", ["unchain", "undo", "unstick", "unwant"], 2, "📒"),
  mc(3, "Part 6 · Join the word carriages to the un- train. Choose the word that fits.", "The old bed was broken and lumpy. It was ____ for a queen!", ["unwanted", "unstuck", "unchained", "unfit"], 3, "🛏️"),
  /* Part 7 – sentences */
  mc(3, "Part 7 · Add un- and complete the sentence.", "It is ____ to eat too much chocolate.", ["healthy", "unhealthy", "unhappy", "unwell"], 1, "🍫"),
  mc(3, "Part 7 · Add un- and complete the sentence.", "It is ____ to call people names.", ["unkind", "kind", "unlucky", "untidy"], 0, "🗯️"),
  mc(3, "Part 7 · Add un- and complete the sentence.", "I was very ____ when my best friend moved schools.", ["happy", "unwrap", "unhappy", "unlucky"], 2, "😢"),
  mc(3, "Part 7 · Add un- and complete the sentence.", "How ____ that they got caught in the rain without an umbrella!", ["lucky", "unwell", "unkind", "unlucky"], 3, "🌧️"),
  /* Part 8 – muddled story */
  mc(3, "Part 8 · Read the story. Fix the word in CAPITALS.", "“Queen Rosa was very UNKIND. She helped everybody.” The correct word is …", ["unkind", "kind"], 1, "", { pass: UNSTORY }),
  mc(3, "Part 8 · Read the story. Fix the word in CAPITALS.", "“A TRUTHFUL wizard … told lies all day long!” The correct word is …", ["untruthful", "truthful"], 0, "", { pass: UNSTORY }),
  mc(3, "Part 8 · Read the story. Fix the word in CAPITALS.", "“The doors were always UNLOCKED. Nobody could get in or out.” The correct word is …", ["unlocked", "locked"], 1, "", { pass: UNSTORY }),
  mc(3, "Part 8 · Read the story. Fix the word in CAPITALS.", "“He UNBLOCKED all the taps, so no water came out.” The correct word is …", ["blocked", "unblocked"], 0, "", { pass: UNSTORY }),
  mc(3, "Part 8 · Read the story. Fix the word in CAPITALS.", "“Why are you being so HELPFUL?” The correct word is …", ["helpful", "unhelpful"], 1, "", { pass: UNSTORY }),
  mc(3, "Part 8 · Read the story. Choose the best answer.", "What should the queen do next to help her people get out of the castle?", ["lock the doors", "unlock the doors", "unblock the wizard", "untie the taps"], 1, "", { pass: UNSTORY }),
  /* Part 9 – spelling */
  tl(4, "unclear", "🌫️"),
  tl(4, "unusual", "🦄"),
  ty(4, "Part 9 · Listen and write the word.", "un + fair", "unfair", "⚖️", "unfair"),
  ty(4, "Part 9 · Listen and write the word.", "un + cover", "uncover", "🍲", "uncover"),
  ty(4, "Part 9 · Listen and write the word.", "un + pleasant", "unpleasant", "🦨", "unpleasant")
] },
{ book: "Year 3 Birch · Term 1", n: "T1", lab: "📝 Test", t: "Term 1 Test · English, Maths, Science, Wider curriculum", s: "Year 3", name: "📝 Year 3 Term 1 Test (50 câu)", qs: [
  /* Part A – English */
  mc(1, "Part A · English · Read the instructions and choose the best answer.", "What do you need to trap a troll?", ["a net, a rope, sandwiches and a torch", "a bike, a hat and a map", "a box, some glue and a pencil", "a goat and a bridge"], 0, "", { pass: TROLL }),
  mc(1, "Part A · English · Read the instructions and choose the best answer.", "What should you do FIRST?", ["Throw the net.", "Find a bridge where a troll lives.", "Tie the rope.", "Eat the sandwiches."], 1, "", { pass: TROLL }),
  mc(2, "Part A · English · Read the instructions and choose the best answer.", "“Hide behind a tree.” Which word is the bossy verb (imperative verb)?", ["behind", "tree", "Hide", "a"], 2, "", { pass: TROLL }),
  mc(2, "Part A · English · Read the instructions and choose the best answer.", "Why are the steps numbered?", ["to make them look pretty", "so you do them in the right order", "because trolls like numbers", "to make the text longer"], 1, "", { pass: TROLL }),
  mc(2, "Part A · English · Choose the best answer.", "Which time word comes LAST in instructions?", ["First", "Next", "Then", "Finally"], 3, "🔢"),
  mc(1, "Part A · English · Read the letter and choose the best answer.", "Why did Leo write the letter?", ["to invite Mrs Green to a party", "to say sorry that his homework is late", "to ask for a pet snail", "to tell a joke"], 1, "", { pass: LETTER }),
  mc(2, "Part A · English · Read the letter and choose the best answer.", "Where does the address go in a letter?", ["at the top", "in the middle", "after “Yours sincerely”", "on the back"], 0, "", { pass: LETTER }),
  mc(2, "Part A · English · Choose the best answer.", "Which is the best way to START a letter to your teacher?", ["Hi mate!", "Bye, Mrs Green.", "Dear Mrs Green,", "Yours sincerely,"], 2, "✉️"),
  mc(2, "Part A · English · Choose the best answer.", "Which is the best way to END a letter to your teacher?", ["See ya!", "Dear Leo,", "Once upon a time", "Yours sincerely,"], 3, "✍️"),
  mc(2, "Part A · English · Choose the correct sentence.", "Which sentence has the correct capital letters and full stop?", ["my teacher is called mrs green.", "My teacher is called Mrs Green.", "My teacher is called mrs green", "my Teacher is called Mrs Green"], 1, "✏️"),
  mc(2, "Part A · English · Which word is spelt correctly?", "Which word is spelt correctly?", ["adress", "addres", "address", "adresss"], 2, "🏠"),
  od(3, "I am writing to say thank you", ".", "💌"),
  /* Part B – Maths */
  mc(1, "Part B · Maths · Place value.", "What is the value of the 4 in 347?", ["4", "40", "400", "7"], 1, "🔢"),
  mc(1, "Part B · Maths · Place value.", "500 + 60 + 2 = ____", ["562", "526", "5602", "652"], 0, "🧮"),
  mc(1, "Part B · Maths · Place value.", "Which number has 3 hundreds, 0 tens and 8 ones?", ["380", "38", "803", "308"], 3, "💯"),
  mc(2, "Part B · Maths · Place value.", "What is 10 more than 495?", ["496", "595", "505", "405"], 2, "➕"),
  mc(2, "Part B · Maths · Place value.", "What is 100 less than 712?", ["612", "702", "711", "602"], 0, "➖"),
  mc(2, "Part B · Maths · Compare numbers.", "Which is correct?", ["456 > 465", "309 < 390", "721 < 712", "158 > 185"], 1, "⚖️"),
  mc(2, "Part B · Maths · Order numbers.", "Which list goes from SMALLEST to LARGEST?", ["921, 912, 291, 199", "291, 199, 912, 921", "199, 291, 912, 921", "199, 912, 291, 921"], 2, "📈", { keep: 1 }),
  ty(2, "Part B · Maths · Write the answer (numbers only).", "234 + 5 = ____", "239", "🧮"),
  ty(2, "Part B · Maths · Write the answer (numbers only).", "450 + 30 = ____", "480", "🧮"),
  ty(3, "Part B · Maths · Write the answer (numbers only).", "678 − 200 = ____", "478", "🧮"),
  mc(3, "Part B · Maths · Column addition.", "345 + 238 = ____", ["573", "583", "5713", "593"], 1, "📝"),
  mc(3, "Part B · Maths · Missing number.", "____ + 300 = 1000", ["700", "600", "1300", "800"], 0, "❓"),
  ty(4, "Part B · Maths · Word problem. Write the answer (numbers only).", "The school library has 265 books. 40 books are borrowed. How many books are left?", "225", "📚"),
  /* Part C – Science: Light */
  mc(1, "Part C · Science · Light.", "Which of these is a SOURCE of light?", ["the Moon", "a mirror", "the Sun", "a spoon"], 2, "💡"),
  mc(1, "Part C · Science · Light.", "What do we need to be able to see things?", ["light", "sound", "wind", "water"], 0, "👀"),
  mc(2, "Part C · Science · Light.", "Dark is …", ["a kind of light", "the absence (lack) of light", "a shadow from the Moon", "a colour of light"], 1, "🌑"),
  mc(2, "Part C · Science · Light.", "The Moon is NOT a light source. Why can we see it at night?", ["It makes its own light.", "It is on fire.", "It reflects light from the Sun.", "Stars shine on it from inside."], 2, "🌕"),
  mc(2, "Part C · Science · Light.", "Which surface reflects light the BEST?", ["a dark carpet", "black card", "a wooden table", "a shiny mirror"], 3, "🪞"),
  mc(2, "Part C · Science · Light.", "Why must you NEVER look straight at the Sun?", ["It can damage your eyes.", "It makes you sleepy.", "It makes the Sun go away.", "It is too far away."], 0, "🕶️"),
  mc(2, "Part C · Science · Light.", "A shadow is made when …", ["light goes through glass", "an object blocks the light", "a mirror reflects the light", "the light is very bright"], 1, "👤"),
  mc(3, "Part C · Science · Light.", "Clear window glass lets almost all the light through. It is …", ["opaque", "translucent", "transparent", "reflective"], 2, "🪟"),
  mc(3, "Part C · Science · Light.", "Which object makes the DARKEST shadow?", ["a glass jar", "a piece of tissue paper", "a clear plastic bag", "a wooden block"], 3, "🧱"),
  mc(3, "Part C · Science · Light.", "You move a torch CLOSER to a toy. What happens to the toy's shadow?", ["It gets bigger.", "It gets smaller.", "It disappears.", "It changes colour."], 0, "🔦"),
  /* Part D – Wider curriculum */
  mc(1, "Part D · RE · Christianity.", "What is the holy book of Christians called?", ["the Bible", "the dictionary", "the atlas", "the menu"], 0, "📖"),
  mc(1, "Part D · RE · Christianity.", "Where do many Christians go to pray and worship together?", ["a library", "a church", "a museum", "a stadium"], 1, "⛪"),
  mc(2, "Part D · Geography · Areas of different sizes.", "Which list goes from SMALLEST to LARGEST?", ["country, town, street, continent", "street, town, country, continent", "continent, country, town, street", "town, street, continent, country"], 1, "🗺️", { keep: 1 }),
  mc(2, "Part D · Geography · Areas of different sizes.", "Which one is a CONTINENT?", ["London", "England", "Europe", "Bristol"], 2, "🌍"),
  mc(1, "Part D · PE · Football.", "Moving the ball along with small kicks as you run is called …", ["dribbling", "catching", "throwing", "skipping"], 0, "⚽"),
  mc(2, "Part D · Art · Henri Matisse.", "Henri Matisse was a famous artist from …", ["Japan", "France", "Brazil", "Egypt"], 1, "🎨"),
  mc(2, "Part D · Art · Collage.", "In his later years, Matisse made bright pictures by …", ["taking photos", "building with clay", "cutting out shapes from painted paper", "drawing only in pencil"], 2, "✂️"),
  mc(2, "Part D · Music · Recorders.", "How should you blow into a recorder?", ["very hard", "gently", "with your nose", "while you sing"], 1, "🎵"),
  mc(3, "Part D · Music · Recorders.", "Which hand goes at the TOP of the recorder?", ["your left hand", "your right hand", "both hands at the bottom", "no hands"], 0, "🤚"),
  mc(1, "Part D · PSHE · Me and my relationships.", "A child in your class looks sad and alone. What is a kind thing to do?", ["laugh at them", "ignore them", "ask if they are OK and invite them to play", "tell everyone"], 2, "🤝"),
  mc(2, "Part D · PSHE · Me and my relationships.", "You and your friend fall out. What is a good way to fix it?", ["shout louder", "never talk again", "take their things", "talk calmly and listen to each other"], 3, "💬"),
  mc(2, "Part D · Computing · Systems and networks.", "Which of these is an INPUT device?", ["a keyboard", "a speaker", "a printer", "a screen"], 0, "⌨️"),
  mc(3, "Part D · Computing · Systems and networks.", "A computer network is …", ["one computer on its own", "computers connected together to share information", "a fishing net for computers", "a game on a tablet"], 1, "🌐"),
  mc(1, "Part D · French.", "“Bonjour” means …", ["goodbye", "thank you", "hello", "yes"], 2, "🇫🇷"),
  mc(2, "Part D · French.", "How do you say “thank you” in French?", ["merci", "oui", "au revoir", "non"], 0, "🇫🇷")
] }
];
function buildX(x) {
  var R = rng("ssx|" + x.n);
  return x.qs.map(function (q, i) {
    var c = JSON.parse(JSON.stringify(q)); c.i = i; c.young = false; c.word = "x" + x.n + "-" + i;
    if (c.opts && c.opts.length > 2 && !c.keep) { var right = c.opts[c.ans]; c.opts = shuffle(c.opts, R); c.ans = c.opts.indexOf(right); }
    mkTiles(c, R);
    return c;
  });
}
var XKEY = {};
XT.forEach(function (x) {
  var key = "ss|" + x.book + "|" + x.n, bk = books.filter(function (b) { return b.b === x.book; })[0];
  if (!bk) { bk = { b: x.book, u: [] }; books.push(bk); }
  var tile = { n: x.n, t: x.t, s: x.s, c: x.qs.length, lab: x.lab, go: 1 }, at = -1;
  if (x.after != null) bk.u.forEach(function (v, i) { if (String(v.n) === String(x.after)) at = i + 1; });
  if (at >= 0) bk.u.splice(at, 0, tile); else bk.u.push(tile);
  x.games = [{ n: 1, skin: "tug", name: x.name, plan: [[x.qs.length, 3]], test: true }];
  XKEY[key] = x;
});
/* ---------- gắn vào hệ thống game sẵn có ---------- */
var GS = window.HKGS;
if (GS) {
  U.forEach(function (u) { GS.SPEC["ss|" + BOOK + "|" + u.n] = { title: u.t, sound: u.s, games: u.games || GAMES, ss: true }; });
  Object.keys(XKEY).forEach(function (k) { GS.SPEC[k] = { title: XKEY[k].t, sound: XKEY[k].s, games: XKEY[k].games, ss: true, xt: true }; });
  var oBuild = GS.build;
  GS.build = function (key, game) { if (XKEY[key]) return buildX(XKEY[key]); var u = unitOfKey(key); return u ? build(u, game) : oBuild.apply(this, arguments); };
}
if (window.HKG && window.HKG.count) { var oc = window.HKG.count; window.HKG.count = function (x) { return x && x.k === "ss" ? 3 : oc(x); }; }
if (typeof document !== "undefined" && !document.getElementById("ss-pass-css")) { var st = document.createElement("style"); st.id = "ss-pass-css"; st.textContent = ".gpass{background:#fff8e1;color:#3b2a10;border-radius:14px;padding:12px 14px;margin:0 0 10px;text-align:left;font-size:1rem;line-height:1.6;max-height:42vh;overflow:auto}.gpass b{display:block;font-size:1.1rem;margin-bottom:4px;color:#b2342a}.gpass p{margin:0 0 6px}@media (max-width:520px){.gpass{font-size:.95rem;max-height:36vh}}"; document.head.appendChild(st); }
/* ---------- chủ đề không có thẻ từ (nc) và có 2 bài test: sửa ô trên trang mà không cần sửa index.html ---------- */
var NC = {}; books[0].u.forEach(function (x, i) { if (x.nc) { var u = U.filter(function (v) { return String(v.n) === String(x.n); })[0]; NC[i] = { s: x.s, g: (u.games || GAMES).filter(function (g) { return !g.test; }).length, t: (u.games || GAMES).filter(function (g) { return g.test; }) }; } });
function ssPatch() {
  var fb = document.getElementById("fBooks");
  if (fb) Object.keys(NC).forEach(function (i) {
    var a = fb.querySelector('a.unit[data-arg="ss~0~' + i + '"]'), uc = a && a.querySelector(".uc");
    if (uc && !uc.getAttribute("data-ss")) { uc.setAttribute("data-ss", "1"); uc.textContent = "🎮 " + NC[i].g + " game · 📝 " + NC[i].t.length + " test · " + NC[i].s; }
  });
  var ua = document.getElementById("uActs"), t1 = ua && ua.querySelector('a[data-go="play"][data-arg^="ss~0~"][data-arg$="~4"]');
  if (!t1 || ua.querySelector(".ss-tx")) return;
  var arg = t1.getAttribute("data-arg").replace(/~4$/, ""), m = /^ss~0~(\d+)$/.exec(arg), x = m && NC[m[1]]; if (!x) return;
  var cc = ua.querySelector('a[data-go="cards"]'); if (cc) cc.parentNode.removeChild(cc);
  var prev = t1;
  x.t.forEach(function (g, k) {
    var c = k === 0 ? t1 : t1.cloneNode(true); c.className += " ss-tx"; c.setAttribute("data-arg", arg + "~" + g.n);
    var nm = g.name.replace(/^📝\s*/, ""), b = nm.split(" · ")[0], rest = nm.slice(b.length + 3);
    c.querySelector("b").textContent = b; var sp = c.querySelectorAll("span"); if (sp[1]) sp[1].textContent = rest || "30 câu";
    if (k > 0) { prev.parentNode.insertBefore(c, prev.nextSibling); prev = c; }
  });
  Array.prototype.forEach.call(ua.querySelectorAll('a[data-go="games"]'), function (a) { var sp = a.querySelectorAll("span"); if (sp[1]) sp[1].textContent = x.g + " game luyện tập, từ dễ đến khó"; });
}
if (typeof document !== "undefined" && window.MutationObserver) {
  var ssBusy = false;
  new MutationObserver(function () { if (ssBusy) return; ssBusy = true; setTimeout(function () { ssBusy = false; try { ssPatch(); } catch (e) {} }, 0); }).observe(document.documentElement, { childList: true, subtree: true });
}
window.HKSS = { folder: { k: "ss", n: "Supersonic", e: "UK Phonics · Spelling Friends", c: 6 }, books: books, cards: cards, units: U, build: build, games: GAMES, pools: pools };
})();
