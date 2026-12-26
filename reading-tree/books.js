// 每本书依次为双语标题、四页双语正文、读后问题与选项（首项为答案，显示时打乱）、重点词。
const levels = ['看图认词','重复句型','简单对话','事件顺序','原因和结果','寻找线索','提取信息','推测心情','独立推理']
const library = `The Red Ball|红色的球
Run, Max!|跑呀，麦克斯！
Sit, Max.|麦克斯，坐下。
A red ball!|一个红色的球！
Get the ball!|接住球！
球是什么颜色的？|Red|Blue|Green
run 跑|sit 坐|red 红色的|ball 球|get 拿到

In the Box|盒子里有什么
A cat!|一只小猫！
A box.|一个盒子。
Two ears!|两只耳朵！
Out pops the cat!|小猫蹦出来啦！
谁躲在盒子里？|A cat|A dog|A duck
cat 猫|box 盒子|two 二|ears 耳朵|out 出来|pops 突然出现

Little Duck|小黄鸭
A little duck.|一只小鸭子。
A pink flower.|一朵粉色的花。
Swim, little duck!|游吧，小鸭子！
Sleep, little duck.|睡吧，小鸭子。
小鸭子最后在做什么？|Sleep|Swim|Run
little 小的|duck 鸭子|pink 粉色的|flower 花|swim 游泳|sleep 睡觉

Up, Up, Up!|飞呀，飞呀！
A balloon!|一个热气球！
Hello, Bunny!|小兔，你好！
Up, up, up!|飞呀，往上飞！
Down, down, down!|降呀，往下降！
哪个词表示「往上」？|Up|Down|Out
balloon 气球|hello 你好|bunny 小兔|up 向上|down 向下

My Red Hat|我的红帽子
Look at my red hat.|看我的红帽子。
Oh no! Up it goes!|哎呀！帽子飞起来了！
My hat is in the tree.|我的帽子挂在树上。
Thank you, tall friend!|谢谢你，高个子朋友！
谁帮小熊拿回了帽子？|长颈鹿|小猫|小鸟
hat 帽子|tree 树|tall 高的|friend 朋友

Pink Milk|粉红牛奶
I like strawberries.|我喜欢草莓。
I like milk.|我喜欢牛奶。
I like pink milk!|我喜欢粉红牛奶！
Look at my pink nose!|瞧我的粉鼻子！
什么让牛奶变成了粉红色？|Strawberries|Apples|Bananas
like 喜欢|strawberries 草莓|milk 牛奶|nose 鼻子

Hop, Frog!|跳吧，小青蛙！
Hop on a rock.|跳到石头上。
Hop on a log.|跳到木头上。
Hop in the pond.|跳进池塘里。
Hop on a… turtle?|跳到……乌龟背上？
小青蛙最后跳到了哪里？|A turtle|A log|A rock
hop 跳|rock 石头|log 原木|pond 池塘|turtle 乌龟

Good Night, Moon|晚安，月亮
I can see the moon.|我看得到月亮。
I can see a cloud.|我看得到一片云。
I can see the moon again!|我又看到月亮了！
Good night, Moon.|晚安，月亮。
什么遮住了月亮？|A cloud|A kite|A tree
see 看见|moon 月亮|cloud 云|again 再一次|night 夜晚

Splash!|扑通！
“Can I go out in the rain?”|“我能出去淋雨吗？”
“Yes! Put on your red boots.” Splash!|“好呀！穿上红靴子。”扑通！
“Are you wet too, pup?”|“小狗，你也淋湿了吗？”
“Come under my umbrella!”|“到我的伞下来吧！”
孩子怎么帮小狗挡雨？|和它一起撑伞|送给它靴子|带它去游泳
rain 雨|boots 靴子|wet 湿的|pup 小狗|under 在……下面|umbrella 雨伞

The Big Cheese|大奶酪
“What a big cheese!” said Pip.|“好大一块奶酪！”皮普说。
“I can push it. Oh, I can't!”|“我推得动。哎呀，推不动！”
“Can we help?” Push, push, push!|“我们来帮忙吧？”推，推，推！
“Now we can all have lunch!”|“现在我们能一起吃午餐啦！”
皮普是怎样移动奶酪的？|和朋友一起推|独自举起来|用车拉走
big 大的|cheese 奶酪|push 推|help 帮助|lunch 午餐

The Sandcastle|沙堡保卫战
“Look at my sandcastle!” said Fox.|“看我的沙堡！”小狐狸说。
“Oh no! Here comes a wave!”|“糟了！浪打过来了！”
“I can dig a moat,” said Fox.|“我可以挖条护城河。”小狐狸说。
“Now the water can go round it!”|“现在水能绕着沙堡走了！”
小狐狸为什么挖沟？|让水绕着沙堡流|种花|找贝壳
sandcastle 沙堡|wave 海浪|dig 挖|moat 护城河|water 水|round 围绕

Who Is There?|是谁呀？
“Who is there?” called Little Owl.|“谁在那里？”小猫头鹰喊道。
“Long ears! Are you a rabbit?”|“长耳朵！你是兔子吗？”
“A red tail! Are you a fox?”|“红尾巴！你是狐狸吗？”
“Hoot, hoot! I'm an owl like you!”|“咕咕！我和你一样是猫头鹰！”
最后是谁回答了小猫头鹰？|An owl|A fox|A rabbit
owl 猫头鹰|long 长的|rabbit 兔子|tail 尾巴|fox 狐狸|called 喊道

A Tiny Seed|小小的种子
First, Lily put a tiny seed in the soil.|莉莉先把一颗小小的种子种进土里。
Every day she gave it a little water.|她每天都浇一点水。
Soon a green stem grew up past her knees.|很快，绿色的茎就长过了她的膝盖。
At last, a sunflower smiled down at Lily!|终于，一朵向日葵低头对莉莉微笑！
种子发芽以后，先长高的是什么？|The stem|The flower|The pot
tiny 微小的|seed 种子|soil 土壤|stem 茎|knees 膝盖|sunflower 向日葵

The Rolling Apple|滚呀滚的苹果
Holly found a red apple at the top of a hill.|霍莉在山顶发现了一个红苹果。
She gave it a tap. Down it rolled!|她轻轻一碰，苹果就滚了下去！
It landed in a pile of leaves by Rabbit's door.|它掉进了兔子门前的一堆树叶里。
“Lunch is here!” said Rabbit. They shared the apple.|“午餐送到了！”兔子说。它们分着吃了苹果。
苹果最后落在了哪里？|树叶堆里|山顶上|水池里
hill 小山|tap 轻推|rolled 滚动|pile 一堆|leaves 树叶|shared 分享了

Through the Mountain|穿过大山
A little red train set off from a sunny station.|一辆小红火车从阳光明媚的车站出发了。
Ahead was a dark hole in the mountain.|前方的山上有一个黑漆漆的洞口。
The train lit up the tunnel with its bright lamp.|火车用明亮的车灯照亮了隧道。
Out it came into a world of white snow!|它一出来，就进入了白雪皑皑的世界！
火车开出隧道时看到了什么？|Snow|The sea|A city
train 火车|station 车站|mountain 山|tunnel 隧道|lamp 灯|snow 雪

A Boat for One|一位乘客的小船
Ben folded a sheet of paper into a boat.|本把一张纸折成了一只船。
He set it on the stream and ran beside it.|他把船放进小溪，沿着溪边跟着跑。
The boat stopped when it hit a rock.|小船撞上石头，停了下来。
A frog jumped in. Now the boat had a captain!|一只青蛙跳了进去。小船有船长啦！
小船为什么停下了？|撞到了石头|青蛙跳下了船|水干了
folded 折叠|paper 纸|boat 船|stream 小溪|beside 在……旁边|captain 船长

A Roof of Wings|翅膀搭的屋顶
Pip chose thin twigs that she could carry in her beak.|皮普挑了些细树枝，刚好能用嘴叼起来。
She wove them together so the eggs would not roll out.|她把树枝编在一起，蛋就不会滚出去了。
When it rained, Pip spread her wings over the nest like a roof.|下雨时，皮普张开翅膀，像屋顶一样盖住鸟窝。
One sunny morning, three little beaks opened wide for breakfast.|一个晴朗的早晨，三张小嘴张得大大的，等着吃早饭。
皮普张开翅膀是为了什么？|给鸟窝挡雨|学习飞行|寻找树枝
twigs 细树枝|beak 鸟嘴|wove 编织|wings 翅膀|nest 鸟窝|roof 屋顶

A Kite in Trouble|挂在树上的风筝
Rose made a bright kite so she could spot it high in the sky.|萝丝做了一只鲜艳的风筝，这样飞得再高也能看见。
The wind was weak, so she ran across the park as fast as she could.|风很小，她便飞快地跑过公园。
A sudden gust lifted the kite straight into a tree. Rose couldn't reach it.|忽然一阵大风把风筝吹到了树上。萝丝够不到它。
Her brother sat on Dad's shoulders. At last, the kite came free!|弟弟坐在爸爸肩上。风筝终于取下来了！
萝丝一开始为什么跑得那么快？|风太小了|在追弟弟|马上要下雨了
kite 风筝|spot 发现|weak 微弱的|gust 一阵风|reach 够到|shoulders 肩膀

Muddy Paws|泥脚印的主人
Someone had left muddy prints in the garden. Dot put her nose to the ground.|有人在花园里留下了泥脚印。小斑把鼻子贴近地面。
The trail went through the flowers, so Dot followed it to the house.|脚印穿过花丛，小斑就一路跟到了屋前。
There were muddy boots by the door, but the prints were too small for boots.|门边有沾泥的靴子，可那些脚印太小了，不可能是靴印。
Then Dot saw four muddy paws. The cat was still washing them!|接着，小斑看到了四只泥爪子。小猫还在舔呢！
小斑为什么觉得脚印不是靴子留下的？|脚印太小|靴子很干净|脚印太深
muddy 沾泥的|prints 脚印|trail 踪迹|followed 跟着|small 小的|paws 爪子

The Pumpkin House|南瓜小屋
Mouse needed a warm home before winter. He found a pumpkin as big as a hill.|冬天快到了，小老鼠需要一个暖和的家。它发现了一个小山那么大的南瓜。
It was dark inside, so he cut a round window in the side.|里面黑漆漆的，他就在侧面开了扇圆窗。
Then he fitted a wooden door to keep out the cold wind.|他又装了一扇木门，把冷风挡在外面。
By nightfall the house was ready. Can you guess what Mouse had for supper?|天黑时房子就造好了。你猜小老鼠晚饭吃什么？
开圆窗解决了什么问题？|屋里太暗|门太高|南瓜太重
winter 冬天|pumpkin 南瓜|inside 里面|window 窗户|wooden 木制的|supper 晚饭

A Message in a Bottle|瓶子里的秘密
Sam was looking for shells when he spotted a bottle. A roll of paper was tucked inside it.|萨姆找贝壳时发现了一个瓶子，里面塞着一个纸卷。
He smoothed out the paper. Someone had drawn a map of the beach and marked a cross beside two rocks.|他展开纸卷。有人画了张海滩地图，在两块岩石旁画了个叉。
Sam recognised the rocks at once. He dug until his fingers touched the corner of a wooden box.|萨姆一眼就认出了岩石。他挖呀挖，直到手指碰到木盒的一角。
Inside lay the very things he had come to find. There were shells in every colour of the rainbow!|盒子里正是他来找的东西。彩虹的每一种颜色，这里的贝壳都有！
哪条线索帮萨姆找到了埋盒子的地方？|地图上岩石旁的叉|瓶子的大小|贝壳的颜色
shells 贝壳|bottle 瓶子|map 地图|cross 叉号|rocks 岩石|dug 挖了

The Forgotten Acorn|被遗忘的橡子
All through autumn, Rusty collected acorns. He carried them away one at a time in his mouth.|整个秋天，拉斯蒂都在收集橡子，一次叼走一颗。
He buried one beside a bright red leaf. “I'll remember that spot,” he thought.|他把一颗埋在鲜红的叶子旁。“这个地方我记得住。”他想。
But the wind blew the leaf away. When snow covered the ground, Rusty couldn't find his secret store.|可风把叶子吹跑了。白雪盖住大地时，拉斯蒂找不到自己的秘密粮仓了。
In spring, a tiny oak grew there instead. One day it might give him hundreds of acorns.|到了春天，那里却长出一棵小橡树。总有一天，它或许能送他上百颗橡子。
什么让拉斯蒂失去了记号？|风吹走了红叶|树长得太高|另一只松鼠取走了橡子
autumn 秋天|acorns 橡子|buried 埋了|leaf 叶子|store 储藏处|oak 橡树

A Different Breakfast|特别的早餐
Panda was making a loaf for breakfast. While the bread was baking, he sat down to rest his eyes.|熊猫在烤早餐面包。趁面包还在烤，他坐下来闭目养神。
A smell of smoke woke him up. The outside of the loaf was as black as his ears!|一股烟味把他惊醒了。面包外面烤得和他的耳朵一样黑！
He saved the soft middle for his toast. A few crumbs fell onto the ledge below the open window.|他留下柔软的内芯做吐司。几粒面包屑落到了敞开的窗台上。
Soon the ledge was crowded with visitors. Panda ate his toast to the sound of cheerful birdsong.|不久，窗台上就挤满了客人。熊猫听着欢快的鸟鸣吃起了吐司。
是什么把小鸟吸引到了窗台上？|The crumbs|The smoke|The oven
loaf 一条面包|smoke 烟|middle 中间|crumbs 碎屑|ledge 窗台|birdsong 鸟鸣

A Light in the Trees|树间的小灯
Maya loved watching the stars from her tree house. One evening she noticed a light much lower than the rest.|玛雅喜欢在树屋里看星星。一天傍晚，她注意到一束光比其他星星低得多。
It shone between the branches, blinked twice and disappeared. A moment later it blinked twice again.|它在树枝间亮起，闪了两下就消失了。一会儿又闪了两下。
Maya picked up her torch. She flashed it three times and waited. Three flashes came back!|玛雅拿起手电筒，闪了三下，静静等着。对面也闪了三下！
A girl waved from a tree house across the garden. Maya had found a neighbour among the stars.|一个女孩在花园另一头的树屋里挥手。玛雅在星星之间找到了邻居。
什么最能说明对方在回应玛雅？|跟着她改成了闪三下|灯在树枝间|天色变暗了
stars 星星|branches 树枝|twice 两次|torch 手电筒|flashes 闪光|neighbour 邻居

The Mountain Calls|山谷里的呼唤
A lamb had wandered away from the flock. Finn climbed high above the valley, took a deep breath and called, “Where are you?”|一只羊羔离群了。芬恩爬到山谷高处，深吸一口气喊：“你在哪里？”
“Where are you?” came the reply. Finn recognised his own voice bouncing back from the cliffs. Then he heard a much softer cry.|“你在哪里？”传来了回应。芬恩听出那是自己从峭壁反弹回来的声音。接着他听到一声更轻的叫声。
Beside the narrow path, two little marks made the shape of a heart. A whole trail of them led around a boulder.|窄窄的小路旁，两个小印子拼成了一颗心。长长一串这样的印子绕过了一块巨石。
There was the lamb, calling for its mother. This time, when Finn shouted “Found you!”, the whole mountain seemed to celebrate.|羊羔就在那儿呼唤妈妈。这次芬恩喊“找到你啦”时，整座山仿佛都在庆祝。
芬恩为什么没有把第一声回应当成羊羔的叫声？|他听出了自己的回声|他已经看到了羊羔|那声音太轻了
lamb 羊羔|flock 羊群|valley 山谷|cliffs 峭壁|path 小路|boulder 巨石

Flying Underwater|在水下飞翔
Pip watched the gulls gliding over the ice. How wonderful it must feel to stretch out your wings and leave the ground behind!|皮普望着海鸥滑翔过冰面。伸展翅膀、离开地面的感觉一定很棒！
He flapped until his shoulders ached. Although he could feel the wind against his face, both feet were still firmly on the ice.|他拍打翅膀，直到肩膀发酸。虽然能感到风吹过脸庞，两脚却还牢牢地站在冰面上。
A silver fish flashed below him. Without stopping to think, Pip dived in and swept his strong wings through the water.|下方闪过一道银色的鱼影。皮普想也没想就一头扎进海里，挥动有力的翅膀划水。
He turned, twisted and soared past a shoal of fish. Perhaps the sea was simply a different sort of sky.|他转身、翻腾，从一群鱼身旁飞掠而过。也许大海只是另一种天空。
为什么作者把大海比作天空？|皮普游水时像在飞|海面上有冰|海鸥在水里睡觉
gulls 海鸥|gliding 滑翔|flapped 拍打翅膀|dived 潜入|soared 飞掠|shoal 鱼群

The Silent Hose|没水的水管
The leaves of Mina's favourite plant were drooping. She turned on the garden tap, but not a single drop came out of the hose.|米娜最喜欢的植物叶子耷拉着。她打开花园水龙头，水管里却连一滴水都没有流出来。
Near the tap, the hose felt round and firm. Further along, it was flat. Mina followed the winding green line across the lawn.|靠近水龙头的水管又圆又硬，远处的却扁扁的。米娜沿着弯弯曲曲的绿色水管穿过草坪。
Under the apple tree, a very heavy dog was enjoying a very long nap. His tummy lay right across the hose.|苹果树下，一只沉甸甸的狗正美美地睡着大觉。它的肚子恰好压在水管上。
“Walkies?” whispered Mina. The dog leapt up, the water rushed out and the thirsty plant finally got its drink.|“去散步吗？”米娜轻声说。小狗一跃而起，水喷涌而出，口渴的植物终于喝到了水。
水龙头附近的水管又圆又硬，说明什么？|水已经进了水管|水龙头没打开|叶子不缺水
drooping 下垂|tap 水龙头|hose 水管|firm 硬实的|lawn 草坪|nap 小睡

The Paper Trail|纸屑的秘密
Every evening, Moss checked the books in the library. Tonight a corner was missing from the cover of his favourite adventure story.|每天傍晚，莫斯都会检查图书馆的书。今晚，他最爱的冒险故事封面少了一角。
A trail of tiny scraps led under a shelf. Moss squeezed through the gap, ready to tell the paper thief exactly what he thought.|一串小纸屑通向书架底下。莫斯挤过缝隙，准备好好教训一下偷纸的小贼。
Inside a nest of shredded paper, three newborn mice lay fast asleep. Moss shut his mouth and tiptoed back to his desk.|在碎纸搭成的窝里，三只刚出生的小老鼠睡得正香。莫斯闭上嘴，踮着脚回到了桌边。
He returned with a pile of old envelopes for the nest and a bedtime story. This time, only the pages turned.|他带回一摞旧信封给它们做窝，还带来一个睡前故事。这一次，只有翻动书页的声音。
莫斯带来旧信封的用意是什么？|让老鼠有纸做窝，也能保护书本|寄信订书|堵住书架的缝隙
library 图书馆|cover 封面|scraps 碎片|gap 缝隙|tiptoed 踮着脚走|envelopes 信封

The Bell in the Fog|雾中的钟声
Every afternoon Leo watched his grandfather's fishing boat return. From the lighthouse path he could recognise its red stripe long before he could see anyone on deck.|每天下午，利奥都等着爷爷的渔船回来。在灯塔旁的小路上，远远看不清甲板上的人时，他就能认出船身的红条纹。
That evening, fog swallowed the headland. Even the lighthouse beam was just a pale circle. From somewhere out at sea came three short blasts of a horn.|那天傍晚，浓雾吞没了岬角。灯塔的光也只剩一个苍白的圆圈。远方海上传来三声短促的汽笛。
Leo remembered the game they played on foggy mornings. With the keeper beside him, he swung the brass bell three times. The horn answered, closer now.|利奥想起了他们在雾天早晨玩的游戏。在守塔人的陪伴下，他敲了三下铜钟。汽笛回应了，这次更近了。
When the little boat finally slipped into the harbour, Grandad was smiling. “I couldn't see you,” he said, “but I knew exactly who was waiting for me.”|小船终于滑进港湾，爷爷笑着说：“虽然看不见你，可我知道是谁在等我。”
爷爷凭什么猜出敲钟的人是利奥？|钟声回应了两人熟悉的信号|他看清了利奥的衣服|他认出了红条纹
stripe 条纹|deck 甲板|fog 雾|beam 光束|horn 汽笛|harbour 港湾

An Unexpected Star|意外登台的明星
Ginger lived behind the velvet curtains of the theatre. She knew every creak of the floorboards, yet she had never once stepped into the dazzling circle of light on stage.|姜黄猫住在剧院的天鹅绒幕布后。地板上每一声吱呀她都熟悉，却从没走进过舞台上那片耀眼的灯光。
One evening a dancer spun so quickly that a white feather came loose from her costume. It floated towards Ginger, paused in the air, then danced away again.|一天晚上，舞者旋转得太快，一根白羽毛从舞衣上松脱了。它飘向姜黄猫，在空中一停，又跳着舞飘远了。
Ginger sprang after it. For a moment the music stopped. Then the dancer copied the cat's leap, landing softly beside her with both hands held like paws.|姜黄猫扑了过去。音乐停了一瞬。接着舞者模仿猫咪跳了一下，轻轻落在她身边，两手蜷得像猫爪。
The audience clapped louder than ever. Only the dancer and the little orange cat knew that the best part of the show had never been rehearsed.|观众的掌声比以往更响。只有舞者和橘猫知道，演出中最精彩的部分从来没有排练过。
舞者为什么模仿小猫？|让意外看起来像演出的一部分|她忘记了怎么跳舞|她想把观众赶走
velvet 天鹅绒|stage 舞台|feather 羽毛|costume 演出服|audience 观众|rehearsed 排练过

A Line of Blue|地图上的蓝线
Robin drew maps for everyone in the wood. He was particularly proud of the path to the orchard, which he had measured himself, counting every hop along the way.|罗宾给林子里的居民画地图。他尤其得意的是通往果园的小路，那是他一跳一跳亲自量出来的。
After a week of heavy rain, a postcard arrived from Badger. “Your map is lovely,” it said. “Next time, please remind me to bring a towel.”|一周大雨过后，獾寄来一张明信片。上面写着：“你的地图真漂亮。下次请提醒我带条毛巾。”
Puzzled, Robin followed his own directions. Halfway to the orchard he found a stream rushing across the path, where there had once been nothing but dry stones.|罗宾感到困惑，便按自己的路线走了一遍。去果园的半路上，一道溪流冲过了原本满是干石头的小径。
He added a blue line and marked a safer crossing upstream. At the bottom he wrote the date. Even a perfectly measured map could grow old.|他添了一条蓝线，标出上游更安全的过河处，还在底部写上日期。再精确的地图也会过时。
獾提到毛巾，是在委婉地说什么？|他沿着地图走却弄湿了自己|他想去果园野餐|地图上的距离太长
orchard 果园|measured 测量|postcard 明信片|towel 毛巾|upstream 上游|directions 路线指引

The Picnic Bridge|通向野餐的桥
The spring flood had carried away the footbridge. On the far bank lay the perfect picnic spot. On this bank stood Bear, holding a basket that was getting heavier by the minute.|春汛冲走了小桥。对岸是最适合野餐的地方。这一岸站着小熊，手里拎着的篮子仿佛越来越重。
“I can lift a log,” Bear announced. He could, too, but every time he raised one end, the other dug deeper into the soft mud.|“我能抬起一根木头！”小熊宣布。他确实能，可每当他抬起一端，另一端就会更深地陷入软泥。
His friends spread out along the trunk. At Rabbit's signal they lifted together and eased it into place. One by one they crossed the broad, steady log.|朋友们沿着树干排开。兔子一发信号，大家就一起用力，把木头慢慢架好。它们一个接一个走过宽阔平稳的木桥。
Bear unpacked the picnic. He had brought one enormous sandwich, and this time he knew exactly how to deal with something too big for one bear.|小熊打开野餐篮。他带了个巨大的三明治，这回他知道怎么处理一只熊应付不了的东西了。
小熊最可能怎么处理三明治？|分给朋友们|独自藏起来|把它扔进河里
flood 洪水|bank 河岸|basket 篮子|trunk 树干|signal 信号|steady 平稳的

The Oak in the Photograph|老照片里的橡树
The village was preparing to celebrate its hundredth summer. Everyone had a different idea about where the first village picnic had taken place. Nora was determined to settle the argument before Saturday.|村子要庆祝第一百个夏天了。第一次全村野餐到底在哪儿举行，大家各有说法。诺拉决心在星期六前解开这个谜。
Among the photographs in an old biscuit tin she discovered a picture of families sitting beneath a young oak. In the distance stood a church tower, perfectly framed by two hills.|她在旧饼干盒里翻出一张照片，几户人家正坐在小橡树下。远处有座教堂塔楼，正好夹在两座山之间。
Nora tried standing beneath several trees. Only beside the enormous oak near the well did the tower appear exactly between the hills. Even the unusual fork in the trunk matched the photograph.|诺拉试着站在好几棵树下。只有走到井边那棵大橡树旁，塔楼才刚好位于两山之间。连树干那独特的分叉也和照片里一样。
On Saturday the villagers gathered in the shade of the old oak. Before anyone opened a basket, Nora took another photograph. On the back she carefully recorded the date and the exact location.|星期六，村民聚在老橡树的树荫下。趁大家还没打开篮子，诺拉又拍了张照片。她在背面仔细写下日期和准确地点。
为什么不能只凭树的大小判断地点？|树会长大，还要比较背景和树干特征|照片中的树已经倒了|村里只有一棵树
village 村庄|argument 争论|distance 远处|fork 分叉|matched 相符|location 地点

Which Way Did It Go?|它往哪儿去了？
Fresh snow had turned the hillside into a blank page. Across it ran a single line of footprints. Kit crouched down to examine the strange pattern before another shower of snow could cover it.|新雪把山坡变成一页白纸，上面只有一行脚印。基特蹲下来，在下一场雪盖住它们之前仔细观察那奇怪的图案。
Each group contained two long marks and two smaller ones. Kit imagined a little animal standing still, with its front paws ahead of its back feet. Surely it had travelled towards the village?|每组都有两个长印和两个小印。基特想象一只小动物站着，前爪在后脚前面。那它应该是往村子里去了吧？
A branch rustled uphill. Something white shot out from beneath a bush. As the hare landed, its powerful back feet swung forward and touched the snow beyond its front paws.|山坡上传来树枝的沙沙声。一团白影从灌木下蹿了出来。野兔落地时，强壮的后脚向前摆，落在了前爪前面。
Kit looked again at the original tracks. The longer prints pointed uphill, away from the village. To read the trail correctly, she had needed to picture an animal in motion, not one standing still.|基特重新看了看先前的足迹。长脚印朝着山上，远离村庄。要读懂足迹，她得想象动物跑起来的样子，而不是它站着的时候。
什么观察让基特改变了判断？|野兔跳跃时后脚落在前爪前方|雪越下越大|树枝挡住了村子
footprints 脚印|examine 仔细观察|pattern 图案|hare 野兔|tracks 足迹|motion 运动

A House to Grow Into|会换房子的房客
Toby was sketching a rock pool when one of the shells in his drawing began to walk away. A pair of feelers appeared, followed by several jointed legs. A hermit crab was carrying the shell across the sand.|托比正在给潮池画速写，画中的一只贝壳忽然走了。先伸出一对触角，接着是几条带关节的腿。一只寄居蟹正背着壳穿过沙地。
Near a clump of seaweed lay a much larger shell. The crab reached inside with a claw, turned the shell slightly and tested the opening again. Toby wondered what made this particular shell worth investigating.|一团海藻旁有个大得多的贝壳。寄居蟹伸出一只螯探了探，把壳转了一点，又试了试开口。托比好奇它为什么这么仔细检查这个壳。
In a sudden movement the crab slipped out of its old shelter and backed into the empty one. For an instant Toby could see the soft, curved part of its body that the shell normally protected.|忽然，寄居蟹钻出旧居，倒退着住进空壳。有那么一瞬，托比看见了它平常靠贝壳保护的柔软弯曲的腹部。
Toby added a second sketch beside the first. Underneath he wrote a question for his next visit. Would a smaller crab move into the house that had just become available?|托比在第一幅画旁又画了一幅，在下面写了一个留待下次观察的问题。会不会有只更小的寄居蟹住进这间刚空出来的房子呢？
寄居蟹为什么先检查新壳才离开旧壳？|要确认新壳能保护柔软的身体|要把海藻种进壳里|要把新壳送给托比
sketching 画速写|feelers 触角|seaweed 海藻|claw 螯|shelter 庇护所|protected 保护了

Two Ways for Water|一条河的两条路
The fountain in Fern Village had fallen silent. With the summer festival only a week away, the villagers sent Fern, their youngest mapmaker, to discover why the stream that supplied it had slowed to a trickle.|蕨叶村的喷泉悄无声息。距离夏日庆典只剩一周，村民派最年轻的制图师小蕨去查明，为什么给喷泉供水的溪流只剩涓涓细流。
Following the stony riverbed uphill, Fern noticed something curious. The ground beneath her boots was almost dry, yet dragonflies were gathering above the trees ahead. Somewhere nearby there must be plenty of water.|沿着多石的河床往上走，小蕨发现了一件怪事。脚下的地几乎干透了，前方树上却聚着许多蜻蜓。附近一定有不少水。
Beyond the bend, a family of beavers had built a dam. Behind it stretched a pond crowded with frogs and nesting birds. Removing the dam would restore the fountain, but what would become of all those homes?|转弯后，一家河狸筑起的水坝出现在眼前。坝后的池塘里满是青蛙和筑巢的鸟。拆掉水坝可以让喷泉恢复，可这些家怎么办呢？
Fern unfolded her map. An old channel curved around the hill. Together the animals cleared just enough of it to carry some water downhill. At the festival, birdsong mingled with the splash of the fountain.|小蕨展开地图。一条旧水道绕过山丘。动物们一起疏通了水道，刚好能把一部分水引下山。节日那天，鸟鸣与喷泉的水声交织在一起。
与拆掉水坝相比，疏通旧水道有什么好处？|既给村子供水，又保住了池塘|能让河水全部流下山|能让庆典提前
fountain 喷泉|trickle 细流|dam 水坝|restore 恢复|channel 水道|mingled 交融`.split('\n\n').map((block,i)=>{
 const [head,...rows]=block.trim().split('\n').map(row=>row.split('|'))
 const [title,zh]=head,l=1+Math.floor(i/4)
 return {id:'s'+i,title,zh,l,art:l+'-'+i%4+'-',pages:rows.slice(0,4),quiz:rows[4],words:Object.fromEntries(rows[5].map(x=>x.split(' ')))}
})
