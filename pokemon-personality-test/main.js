// 宝可梦人格测试 - 主逻辑

// 问题数据 - 30道题，5个维度各6题
const questions = [
  // E/I 能量值维度 (外向 vs 内向)
  { id: 'q1', dim: 'E', text: '周末朋友约你出去聚会，你的第一反应是？', options: [{ label: '好耶！终于有人找我玩了！', value: 3 }, { label: '看情况吧，有空就去', value: 2 }, { label: '救命，能不能让我在家躺着', value: 1 }] },
  { id: 'q2', dim: 'E', text: '在一个全是陌生人的派对上，你会？', options: [{ label: '主动搭讪，成为全场焦点', value: 3 }, { label: '跟旁边的人随便聊聊', value: 2 }, { label: '找个角落玩手机等结束', value: 1 }] },
  { id: 'q3', dim: 'E', text: '你更喜欢哪种工作方式？', options: [{ label: '团队协作，热热闹闹', value: 3 }, { label: '无所谓，都能适应', value: 2 }, { label: '一个人安安静静搞完', value: 1 }] },
  { id: 'q4', dim: 'E', text: '手机没电了，你的感受是？', options: [{ label: '焦虑！怎么联系别人！', value: 3 }, { label: '有点不方便', value: 2 }, { label: '太好了，终于没人打扰我了', value: 1 }] },
  { id: 'q5', dim: 'E', text: '被要求当众发言时，你？', options: [{ label: '兴奋！展示自我的机会来了', value: 3 }, { label: '紧张但能完成', value: 2 }, { label: '内心已经开始写遗书了', value: 1 }] },
  { id: 'q6', dim: 'E', text: '社交活动后，你通常需要？', options: [{ label: '继续下一场！我还能嗨！', value: 3 }, { label: '休息一下', value: 2 }, { label: '独处充电，谁也别理我', value: 1 }] },

  // S/N 智商税维度 (现实 vs 幻想)
  { id: 'q7', dim: 'S', text: '看到"扫码领取免费皮肤"的广告，你会？', options: [{ label: '直接划走，一看就是骗人的', value: 1 }, { label: '犹豫一下，万一是真的呢', value: 2 }, { label: '扫了！白嫖使我快乐！', value: 3 }] },
  { id: 'q8', dim: 'S', text: '买盲盒时，你相信？', options: [{ label: '这就是随机概率游戏', value: 1 }, { label: '也许今天运气好呢', value: 2 }, { label: '我一定能抽到隐藏款！', value: 3 }] },
  { id: 'q9', dim: 'S', text: '有人说"转发这条锦鲤会有好运"，你？', options: [{ label: '幼稚，直接忽略', value: 1 }, { label: '随手转了，又不亏', value: 2 }, { label: '认真转发并许愿！', value: 3 }] },
  { id: 'q10', dim: 'S', text: '看到星座运势说"今日不宜出门"，你会？', options: [{ label: '该出门还是出门', value: 1 }, { label: '稍微注意一下', value: 2 }, { label: '那我今天就宅家了', value: 3 }] },
  { id: 'q11', dim: 'S', text: '对于"水逆"这个说法，你的态度是？', options: [{ label: '伪科学，别信', value: 1 }, { label: '有时候感觉挺准的', value: 2 }, { label: '水逆期我都不敢出门', value: 3 }] },
  { id: 'q12', dim: 'S', text: '抽奖活动时，你一般？', options: [{ label: '从不参与，都是套路', value: 1 }, { label: '偶尔试试手气', value: 2 }, { label: '每抽必中（在心里）', value: 3 }] },

  // T/F 决策力维度 (理性 vs 感性)
  { id: 'q13', dim: 'T', text: '买东西时，你更看重？', options: [{ label: '性价比、参数、实用性', value: 1 }, { label: '两者兼顾', value: 2 }, { label: '颜值、眼缘、喜欢最重要', value: 3 }] },
  { id: 'q14', dim: 'T', text: '朋友向你倾诉烦恼，你首先会？', options: [{ label: '分析问题，给出解决方案', value: 1 }, { label: '先安慰再分析', value: 2 }, { label: '陪着一起哭/骂', value: 3 }] },
  { id: 'q15', dim: 'T', text: '做决定时，你主要依靠？', options: [{ label: '逻辑分析和数据', value: 1 }, { label: '直觉+分析', value: 2 }, { label: '当下的心情和感受', value: 3 }] },
  { id: 'q16', dim: 'T', text: '看到感人的电影情节，你会？', options: [{ label: '分析剧情合理性', value: 1 }, { label: '有点触动', value: 2 }, { label: '哭成狗，纸巾用半包', value: 3 }] },
  { id: 'q17', dim: 'T', text: '和人争论时，你最在意？', options: [{ label: '事实和逻辑正确', value: 1 }, { label: '道理要说清，但别伤感情', value: 2 }, { label: '氛围不能搞僵', value: 3 }] },
  { id: 'q18', dim: 'T', text: '选择工作时，优先考虑？', options: [{ label: '发展前景和薪资', value: 1 }, { label: '综合考量', value: 2 }, { label: '工作内容和兴趣匹配', value: 3 }] },

  // J/P 行动派维度 (计划 vs 随性)
  { id: 'q19', dim: 'J', text: '旅行前，你会？', options: [{ label: '做好详细攻略，精确到小时', value: 1 }, { label: '大概规划一下', value: 2 }, { label: '到了再说，随缘', value: 3 }] },
  { id: 'q20', dim: 'J', text: '面对截止日期，你通常？', options: [{ label: '提前完成，心里踏实', value: 1 }, { label: '卡着时间完成', value: 2 }, { label: '死线才是第一生产力', value: 3 }] },
  { id: 'q21', dim: 'J', text: '你的房间/桌面状态通常是？', options: [{ label: '整洁有序，东西有固定位置', value: 1 }, { label: '有点乱但能找到东西', value: 2 }, { label: '乱中有序（只有我能懂）', value: 3 }] },
  { id: 'q22', dim: 'J', text: '突然的计划变更，让你感到？', options: [{ label: '烦躁，打乱了我的安排', value: 1 }, { label: '有点意外，但可以接受', value: 2 }, { label: '惊喜！就喜欢这种刺激', value: 3 }] },
  { id: 'q23', dim: 'J', text: '购物时，你倾向于？', options: [{ label: '列好清单，按单购买', value: 1 }, { label: '有目标但也看看别的', value: 2 }, { label: '逛到哪算哪，看到喜欢的就买', value: 3 }] },
  { id: 'q24', dim: 'J', text: '对于规则制度，你的态度是？', options: [{ label: '应该遵守，维持秩序', value: 1 }, { label: '合理的遵守，不合理的...再说', value: 2 }, { label: '规则不就是用来打破的吗', value: 3 }] },

  // A/T 混乱度维度 (稳定 vs 抓马)
  { id: 'q25', dim: 'A', text: '遇到突发状况，你的反应是？', options: [{ label: '冷静分析，寻找解决办法', value: 1 }, { label: '有点慌但能稳住', value: 2 }, { label: '内心已经上演完一部灾难片', value: 3 }] },
  { id: 'q26', dim: 'A', text: '被别人批评后，你会？', options: [{ label: '客观分析，有则改之', value: 1 }, { label: '心情不好一阵子', value: 2 }, { label: '反复回想，怀疑人生', value: 3 }] },
  { id: 'q27', dim: 'A', text: '对于未来的不确定性，你感到？', options: [{ label: '正常，生活就是这样', value: 1 }, { label: '有时会焦虑', value: 2 }, { label: '非常焦虑，经常失眠', value: 3 }] },
  { id: 'q28', dim: 'A', text: '做错事后，你通常会？', options: [{ label: '承认错误，及时改正', value: 1 }, { label: '自责一段时间', value: 2 }, { label: '陷入深深的内疚无法自拔', value: 3 }] },
  { id: 'q29', dim: 'A', text: '面对压力，你的表现是？', options: [{ label: '化压力为动力', value: 1 }, { label: '需要调整一下', value: 2 }, { label: '直接崩溃，摆烂', value: 3 }] },
  { id: 'q30', dim: 'A', text: '总体来说，你觉得自己是？', options: [{ label: '情绪稳定的人', value: 1 }, { label: '普通人，有起有落', value: 2 }, { label: '情绪过山车选手', value: 3 }] },
];

// 24种宝可梦人格类型 - 搞怪搞笑版
const TYPE_LIBRARY = {
  "PIKA-LOL": { code: "PIKA-LOL", cn: "皮卡丘", intro: "十万伏特，电到你笑出猪叫！", desc: "你是那只永远精力充沛、见到谁都'皮卡皮卡'的放电狂魔。别人生气时你在卖萌，别人严肃时你在搞怪。你的存在就是为了证明：可爱即正义，沙雕即真理。虽然经常被说是'长不大的孩子'，但你心里清楚——保持童心才是最高级的智慧。毕竟，谁能拒绝一只会放电的黄色小老鼠呢？" },
  "MEOWTH": { code: "MEOWTH", cn: "喵喵", intro: "喵～有钱能使鬼推磨！", desc: "作为唯一会说人话的宝可梦，你深谙社会生存法则。金钱至上？不，你是'金币至上'。为了赚钱你可以放下尊严，但绝不会放弃底线（除非钱给够）。别人眼里你是拜金主义者，实际上你只是比谁都清楚：没有经济基础的梦想都是空中楼阁。话说回来，你什么时候才能加入火箭队正式编制？" },
  "PSYDUCK": { code: "PSYDUCK", cn: "可达鸭", intro: "头好痛...但我不知道我在想什么", desc: "你的人生状态就是：头痛欲裂但不知道为啥痛。明明有强大的超能力，却总是在关键时刻掉链子。别人都在认真思考人生，你的大脑却在播放'嘎嘎嘎'的背景音乐。但神奇的是，当你完全放空时，反而能爆发出惊人的潜力。所以别纠结了，头痛的时候就头痛吧，反正你也搞不懂。" },
  "MAGIKARP": { code: "MAGIKARP", cn: "鲤鱼王", intro: "我现在很弱，但我以后会进化！", desc: "现在的你确实没什么用，只会'水溅跃'。但没关系，每个人都是从鲤鱼王开始的！你最大的优点就是有耐心——毕竟要熬到20级才能进化。别人嘲笑你现在没用，你笑笑不说话，因为你知道自己终将变成暴鲤龙。在那之前，就先在水池里扑腾扑腾吧，万一哪天就突然进化了呢？" },
  "DITTO": { code: "DITTO", cn: "百变怪", intro: "我是谁？我在哪？我像谁？", desc: "你没有固定的形态，也没有固定的性格。见人说人话，见鬼说鬼话，见老板说'好的收到'。这不是虚伪，这是生存智慧。你能快速适应任何环境，融入任何群体。唯一的缺点是：有时候变着变着，忘记了自己原本是什么样子。不过没关系，反正'做自己'这件事，本来就没有标准答案。" },
  "SNORLAX": { code: "SNORLAX", cn: "卡比兽", intro: "吃饱了睡，睡饱了吃，人生圆满", desc: "你的熊生理想很简单：吃、睡、挡住路。别人在卷生卷死，你在躺平摆烂；别人在追求梦想，你在追求下一顿饭。不要觉得这样不好——卡比兽的存在证明了：有时候，什么都不做也是一种成就。毕竟，不是谁都能靠睡觉就挡住整条路的。你的座右铭：能躺着绝不坐着，能坐着绝不站着。" },
  "SLOWPOKE": { code: "SLOWPOKE", cn: "呆呆兽", intro: "你说什么？我五分钟后回答你", desc: "你的反应速度仿佛来自另一个时空。别人说完笑话你已经笑了——在十分钟后。这个世界太快了，而你选择用自己的节奏生活。别人觉得你呆，其实你只是在深度思考（或者根本没在听）。呆呆兽的智慧在于：慢一点没关系，反正终点又不会跑。再说了，着急有什么用呢？" },
  "WOBBUFFET": { code: "WOBBUFFET", cn: "果然翁", intro: "果然如此！索南斯！", desc: "你的人生策略就是：以不变应万变。别人进攻，你反击；别人挑衅，你还击。看似被动，实则掌握主动权。你的口头禅是'果然如此'，因为一切都在预料之中（其实并没有）。虽然只会几个招式，但用得精啊！做人嘛，不需要样样精通，把一招练到极致就够了。索南斯！" },
  "GEODUDE": { code: "GEODUDE", cn: "小拳石", intro: "我就是块石头，别跟我讲道理", desc: "你坚硬、固执、一动不动。别人跟你讲道理，你当耳旁风；别人劝你改变，你纹丝不动。这不是顽固，这是坚定！小拳石的世界里没有'妥协'二字，只有'硬刚'。虽然看起来不起眼，但谁知道你不会进化成庞然大物呢？记住：今天的石头，明天的靠山！" },
  "GASTLY": { code: "GASTLY", cn: "鬼斯", intro: "你看不到我，但我一直在", desc: "你是那个神出鬼没的存在，群里潜水第一名，朋友圈点赞倒数第一。别人以为你消失了，其实你只是换了个地方继续观察。鬼斯的哲学是：与其参与，不如旁观；与其表达，不如隐身。你不是社恐，你只是选择了另一种存在方式——做个安静的幽灵，多酷啊！" },
  "JIGGLYPUFF": { code: "JIGGLYPUFF", cn: "胖丁", intro: "我要唱歌了！你们准备好了吗？（并没有人准备好）", desc: "你满怀热情地想要分享自己的才华，但总是一不小心就把大家催眠了。这不是你的错，只是你的'才华'过于强大。胖丁的悲剧在于：明明是个歌手，却总是被当成安眠药。但没关系，即使所有人都睡着了，你还是会认真画完那张脸。这份执着，值得尊敬！（下次记得先问大家要不要听歌）" },
  "CLEFAIRY": { code: "CLEFAIRY", cn: "皮皮", intro: "月亮代表我的心，魔法闪耀我的命", desc: "你是那个永远相信童话和奇迹的人。别人都长大了，只有你还保持着童心。月圆之夜你会变身，听到音乐会跳舞，看到星星会许愿。有人说你幼稚，但你知道：保持纯真比变得世故难得多。皮皮的存在提醒我们：就算世界再复杂，也要记得抬头看月亮。" },
  "ABRA": { code: "ABRA", cn: "凯西", intro: "我不想动，所以我瞬移", desc: "你是终极懒人代表。能瞬移绝不多走一步，能躺着绝不坐着。凯西的智慧在于：既然有超能力，为什么要用普通人的方式生活？别人挤地铁，你直接 teleport；别人加班，你已经在家睡觉。这不是偷懒，这是效率最大化！记住：聪明人总是选择最省力的方式完成任务。" },
  "MACHOP": { code: "MACHOP", cn: "腕力", intro: "没有什么是一拳解决不了的！", desc: "你的世界观很简单：力量就是一切。遇到问题？一拳！解决不了？再来一拳！别人说你头脑简单，你说他们想太多。腕力的哲学是：行动胜过空谈，拳头硬过道理。虽然有时候会用力过猛，但至少你永远不会优柔寡断。记住：真正的强者，敢于直面惨淡的人生，并用四连摔把它解决掉！" },
  "ONIX": { code: "ONIX", cn: "大岩蛇", intro: "我很长，很强，很直", desc: "你是一条直线型生物，不会拐弯，不会绕路。别人说话含蓄，你直接摊牌；别人做事委婉，你单刀直入。大岩蛇的世界里没有'潜规则'，只有'明规则'。虽然有时候显得不够圆滑，但至少真诚。而且，谁说长得长就不能当领袖？小刚的小拳石都得叫我大哥！" },
  "CUBONE": { code: "CUBONE", cn: "卡拉卡拉", intro: "我戴着妈妈的骨头，但我很坚强", desc: "你的外表看起来很悲伤，内心却无比坚韧。经历过失去，所以更懂得珍惜；承受过痛苦，所以更加坚强。卡拉卡拉的故事告诉我们：即使带着伤痛前行，也能成为优秀的训练家。你不需要假装快乐，也不需要隐藏悲伤。真实的你，就已经足够强大了。（不过建议找个心理咨询师聊聊）" },
  "KOFFING": { code: "KOFFING", cn: "瓦斯弹", intro: "我有毒，但我是好毒", desc: "你浑身散发着'生人勿近'的气息，但这正是你的保护色。别人嫌弃你有毒，你说'对啊我有毒，怎么了'。瓦斯弹的生存哲学是：与其讨好所有人，不如做真实的自己。况且，你的毒气在关键时刻还能派上用场——比如对付讨厌的人。记住：有毒不可怕，可怕的是假装无毒。" },
  "ZUBAT": { code: "ZUBAT", cn: "超音蝠", intro: "我看不见，但我能听见你", desc: "你习惯用其他方式感知世界。眼睛看不见的东西，用心听；表面看不出的真相，用耳朵辨。超音蝠的优势在于：当别人被表象迷惑时，你能听到真实的声音。虽然经常撞到东西，但那又如何？至少你不会被骗。记住：有时候，闭上眼睛反而看得更清楚。" },
  "MAGNEMITE": { code: "MAGNEMITE", cn: "小磁怪", intro: "我被吸引了，但我也不知道为什么", desc: "你总是莫名其妙地被某些事物吸引，就像磁铁一样身不由己。喜欢一个人？吸过去！讨厌一件事？推开！小磁怪的人生就是被'磁场'支配的人生。别人说你随波逐流，你说这是顺应天性。况且，能被吸引说明有缘分，能被排斥说明不合适。跟随你的磁场，总会找到属于你的那片铁屑海。" },
  "GRIMER": { code: "GRIMER", cn: "臭泥", intro: "我很臭，但我很温柔", desc: "你的外表让人退避三舍，内心却柔软得像一滩...泥。别人看到你躲得远远的，但真正了解你的人知道：臭泥是最忠诚的朋友。Grimer 的存在证明了一件事：不要以貌取人（或以味取宝）。况且，环保角度想，你还是在帮忙清理污染呢！臭得有贡献，臭得有担当！" },
  "DROWZEE": { code: "DROWZEE", cn: "催眠貘", intro: "你困了吗？我来帮你", desc: "你是行走的安眠药，聊天终结者。别人兴致勃勃地跟你说话，说着说着就...睡着了。这不是你的错，这是天赋！催眠貘的特殊技能在于：能让躁动的世界安静下来。失眠的人需要你，焦虑的人需要你。所以别自卑，你不是无聊，你是治愈系！(就是别在重要会议时使用这个能力)" },
  "KRABBY": { code: "KRABBY", cn: "大钳蟹", intro: "我的钳子很大，但我的心很小", desc: "你挥舞着巨大的钳子，看起来威风凛凛，其实内心慌得一比。大钳蟹的困境在于：武器太显眼，反而成了负担。别人以为你很强势，其实你只是想保护自己。有时候放下钳子，用真心交流，会发现世界没那么可怕。再说了，进化成巨钳蟹之后，钳子更大，岂不是更累？" },
  "VOLTORB": { code: "VOLTORB", cn: "雷电球", intro: "我是球还是精灵？这是个问题", desc: "你的一生都在被误认为是个普通的球。捡起来？爆炸！踢一脚？爆炸！Voltorb 的悲哀在于：长得太像道具，导致没人把你当精灵看。但这何尝不是一种伪装？在最不起眼的形态下，藏着最强大的力量。记住：不要小看任何一个球，因为它可能会在你手里炸开。" },
  "EXEGGCUTE": { code: "EXEGGCUTE", cn: "蛋蛋", intro: "我们是六个，但我们是一个", desc: "你是终极的多重人格患者——字面意义上的。六个脑袋，六种想法，但必须统一行动。这导致你经常陷入内部辩论：中午吃什么？一个说拉面，一个说米饭，最后吵成一团。但这也让你拥有了独特的优势：集思广益，自我讨论，无需外援。记住：团结就是力量，哪怕这个'团结'是指六个鸡蛋抱成一团。" }
};

// 类型图片映射（使用SVG生成）
const TYPE_SVG_GENERATORS = {
  "PIKA-LOL": () => `<svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
    <circle cx="100" cy="100" r="90" fill="#FFE66D"/>
    <ellipse cx="70" cy="85" rx="12" ry="15" fill="#2d1f1a"/>
    <ellipse cx="130" cy="85" rx="12" ry="15" fill="#2d1f1a"/>
    <circle cx="75" cy="80" r="5" fill="#fff"/>
    <circle cx="135" cy="80" r="5" fill="#fff"/>
    <ellipse cx="100" cy="105" rx="8" ry="6" fill="#2d1f1a"/>
    <path d="M85 120 Q100 135 115 120" stroke="#2d1f1a" stroke-width="3" fill="none"/>
    <circle cx="45" cy="110" r="15" fill="#FF6B6B"/>
    <circle cx="155" cy="110" r="15" fill="#FF6B6B"/>
    <path d="M60 30 L75 60 L50 55 Z" fill="#2d1f1a"/>
    <path d="M140 30 L125 60 L150 55 Z" fill="#2d1f1a"/>
    <path d="M75 60 L65 40 M125 60 L135 40" stroke="#2d1f1a" stroke-width="8"/>
    <text x="100" y="175" text-anchor="middle" font-size="14" fill="#c92a2a" font-weight="bold">⚡ PIKA-LOL ⚡</text>
  </svg>`,
  "MEOWTH": () => `<svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
    <circle cx="100" cy="100" r="85" fill="#E8D5B5"/>
    <polygon points="55,50 65,80 45,75" fill="#E8D5B5" stroke="#2d1f1a" stroke-width="2"/>
    <polygon points="145,50 135,80 155,75" fill="#E8D5B5" stroke="#2d1f1a" stroke-width="2"/>
    <ellipse cx="75" cy="90" rx="10" ry="12" fill="#2d1f1a"/>
    <ellipse cx="125" cy="90" rx="10" ry="12" fill="#2d1f1a"/>
    <circle cx="80" cy="85" r="4" fill="#fff"/>
    <circle cx="130" cy="85" r="4" fill="#fff"/>
    <ellipse cx="100" cy="110" rx="6" ry="4" fill="#ff6b6b"/>
    <path d="M95 120 Q100 125 105 120" stroke="#2d1f1a" stroke-width="2" fill="none"/>
    <line x1="40" y1="100" x2="65" y2="105" stroke="#2d1f1a" stroke-width="1.5"/>
    <line x1="40" y1="110" x2="65" y2="112" stroke="#2d1f1a" stroke-width="1.5"/>
    <line x1="160" y1="100" x2="135" y2="105" stroke="#2d1f1a" stroke-width="1.5"/>
    <line x1="160" y1="110" x2="135" y2="112" stroke="#2d1f1a" stroke-width="1.5"/>
    <ellipse cx="100" cy="65" rx="12" ry="8" fill="#FFD700"/>
    <text x="100" y="68" text-anchor="middle" font-size="10" fill="#2d1f1a" font-weight="bold">$</text>
    <text x="100" y="175" text-anchor="middle" font-size="14" fill="#c92a2a" font-weight="bold">🐱 MEOWTH 🐱</text>
  </svg>`,
  "PSYDUCK": () => `<svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
    <circle cx="100" cy="100" r="85" fill="#FFE66D"/>
    <ellipse cx="70" cy="85" rx="14" ry="18" fill="#2d1f1a"/>
    <ellipse cx="130" cy="85" rx="14" ry="18" fill="#2d1f1a"/>
    <circle cx="75" cy="80" r="6" fill="#fff"/>
    <circle cx="135" cy="80" r="6" fill="#fff"/>
    <path d="M85 105 L115 105 L110 120 L90 120 Z" fill="#ff9966"/>
    <ellipse cx="100" cy="55" rx="25" ry="15" fill="#fff" opacity="0.7"/>
    <text x="100" y="60" text-anchor="middle" font-size="12" fill="#c92a2a" font-weight="bold">💭 痛...</text>
    <path d="M80 135 Q100 145 120 135" stroke="#2d1f1a" stroke-width="3" fill="none"/>
    <text x="100" y="175" text-anchor="middle" font-size="14" fill="#c92a2a" font-weight="bold">🦆 PSYDUCK 🦆</text>
  </svg>`,
  "MAGIKARP": () => `<svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
    <ellipse cx="100" cy="100" rx="70" ry="45" fill="#FF6B6B"/>
    <ellipse cx="100" cy="100" rx="70" ry="30" fill="#FF8787"/>
    <circle cx="60" cy="90" r="12" fill="#fff"/>
    <circle cx="65" cy="90" r="6" fill="#2d1f1a"/>
    <path d="M160 100 L180 85 L180 115 Z" fill="#FF6B6B"/>
    <path d="M100 55 L85 35 L115 35 Z" fill="#FF6B6B"/>
    <path d="M100 145 L85 165 L115 165 Z" fill="#FF6B6B"/>
    <path d="M70 105 Q85 110 100 105" stroke="#2d1f1a" stroke-width="2" fill="none"/>
    <text x="100" y="80" text-anchor="middle" font-size="10" fill="#fff" font-weight="bold">水溅跃!</text>
    <text x="100" y="175" text-anchor="middle" font-size="14" fill="#c92a2a" font-weight="bold">🐟 MAGIKARP 🐟</text>
  </svg>`,
  "DITTO": () => `<svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
    <ellipse cx="100" cy="100" rx="75" ry="65" fill="#DDAACC"/>
    <ellipse cx="75" cy="85" rx="10" ry="12" fill="#2d1f1a"/>
    <ellipse cx="125" cy="85" rx="10" ry="12" fill="#2d1f1a"/>
    <circle cx="80" cy="80" r="4" fill="#fff"/>
    <circle cx="130" cy="80" r="4" fill="#fff"/>
    <path d="M85 115 Q100 125 115 115" stroke="#2d1f1a" stroke-width="3" fill="none"/>
    <path d="M60 60 Q50 40 60 20" stroke="#DDAACC" stroke-width="8" fill="none" stroke-linecap="round"/>
    <path d="M140 60 Q150 40 140 20" stroke="#DDAACC" stroke-width="8" fill="none" stroke-linecap="round"/>
    <text x="100" y="175" text-anchor="middle" font-size="14" fill="#c92a2a" font-weight="bold">💜 DITTO 💜</text>
  </svg>`,
  "SNORLAX": () => `<svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
    <ellipse cx="100" cy="110" rx="80" ry="70" fill="#2d5a3f"/>
    <ellipse cx="100" cy="120" rx="50" ry="40" fill="#8fbc8f"/>
    <ellipse cx="70" cy="85" rx="10" ry="12" fill="#2d1f1a"/>
    <ellipse cx="130" cy="85" rx="10" ry="12" fill="#2d1f1a"/>
    <path d="M90 105 Q100 115 110 105" stroke="#2d1f1a" stroke-width="3" fill="none"/>
    <path d="M60 75 L70 80 M140 75 L130 80" stroke="#2d1f1a" stroke-width="4" stroke-linecap="round"/>
    <text x="100" y="150" text-anchor="middle" font-size="16" fill="#fff" font-weight="bold">💤</text>
    <text x="100" y="175" text-anchor="middle" font-size="14" fill="#c92a2a" font-weight="bold">😴 SNORLAX 😴</text>
  </svg>`,
  "SLOWPOKE": () => `<svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
    <circle cx="100" cy="100" r="80" fill="#FFB6C1"/>
    <ellipse cx="75" cy="85" rx="10" ry="14" fill="#2d1f1a"/>
    <ellipse cx="125" cy="85" rx="10" ry="14" fill="#2d1f1a"/>
    <circle cx="80" cy="80" r="4" fill="#fff"/>
    <circle cx="130" cy="80" r="4" fill="#fff"/>
    <ellipse cx="100" cy="110" rx="15" ry="10" fill="#ff9999"/>
    <path d="M90 125 Q100 130 110 125" stroke="#2d1f1a" stroke-width="2" fill="none"/>
    <path d="M150 100 Q170 80 180 60" stroke="#FFB6C1" stroke-width="12" fill="none" stroke-linecap="round"/>
    <text x="100" y="70" text-anchor="middle" font-size="10" fill="#c92a2a">...?</text>
    <text x="100" y="175" text-anchor="middle" font-size="14" fill="#c92a2a" font-weight="bold">🐌 SLOWPOKE 🐌</text>
  </svg>`,
  "WOBBUFFET": () => `<svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
    <ellipse cx="100" cy="110" rx="60" ry="75" fill="#4A90A4"/>
    <ellipse cx="100" cy="120" rx="40" ry="50" fill="#87CEEB"/>
    <ellipse cx="75" cy="90" rx="12" ry="15" fill="#2d1f1a"/>
    <ellipse cx="125" cy="90" rx="12" ry="15" fill="#2d1f1a"/>
    <circle cx="80" cy="85" r="5" fill="#fff"/>
    <circle cx="130" cy="85" r="5" fill="#fff"/>
    <path d="M95 115 Q100 120 105 115" stroke="#2d1f1a" stroke-width="2" fill="none"/>
    <ellipse cx="100" cy="50" rx="20" ry="30" fill="#FF69B4"/>
    <text x="100" y="160" text-anchor="middle" font-size="12" fill="#fff" font-weight="bold">ソーンンス!</text>
    <text x="100" y="175" text-anchor="middle" font-size="14" fill="#c92a2a" font-weight="bold">🥊 WOBBUFFET 🥊</text>
  </svg>`,
  "GEODUDE": () => `<svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
    <circle cx="100" cy="100" r="75" fill="#8B7355"/>
    <circle cx="75" cy="85" r="10" fill="#2d1f1a"/>
    <circle cx="125" cy="85" r="10" fill="#2d1f1a"/>
    <path d="M85 110 L95 120 L105 120 L115 110" stroke="#2d1f1a" stroke-width="3" fill="none"/>
    <circle cx="60" cy="100" r="25" fill="#A0826D"/>
    <circle cx="140" cy="100" r="25" fill="#A0826D"/>
    <path d="M50 90 L70 110 M60 80 L60 120" stroke="#8B7355" stroke-width="3"/>
    <path d="M130 90 L150 110 M140 80 L140 120" stroke="#8B7355" stroke-width="3"/>
    <text x="100" y="175" text-anchor="middle" font-size="14" fill="#c92a2a" font-weight="bold">🪨 GEODUDE 🪨</text>
  </svg>`,
  "GASTLY": () => `<svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
    <circle cx="100" cy="100" r="70" fill="#6A4C9C" opacity="0.8"/>
    <ellipse cx="75" cy="85" rx="15" ry="20" fill="#fff"/>
    <ellipse cx="125" cy="85" rx="15" ry="20" fill="#fff"/>
    <circle cx="80" cy="80" r="8" fill="#2d1f1a"/>
    <circle cx="130" cy="80" r="8" fill="#2d1f1a"/>
    <path d="M80 120 Q100 140 120 120" stroke="#fff" stroke-width="3" fill="none"/>
    <path d="M60 130 Q40 150 50 170 M140 130 Q160 150 150 170" stroke="#6A4C9C" stroke-width="15" fill="none" opacity="0.6"/>
    <text x="100" y="175" text-anchor="middle" font-size="14" fill="#c92a2a" font-weight="bold">👻 GASTLY 👻</text>
  </svg>`,
  "JIGGLYPUFF": () => `<svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
    <circle cx="100" cy="100" r="75" fill="#FFB6C1"/>
    <ellipse cx="70" cy="80" rx="12" ry="15" fill="#4A90A4"/>
    <ellipse cx="130" cy="80" rx="12" ry="15" fill="#4A90A4"/>
    <circle cx="75" cy="75" r="5" fill="#fff"/>
    <circle cx="135" cy="75" r="5" fill="#fff"/>
    <path d="M95 105 Q100 110 105 105" stroke="#2d1f1a" stroke-width="2" fill="none"/>
    <path d="M60 50 L70 65 M140 50 L130 65" stroke="#FF69B4" stroke-width="6" stroke-linecap="round"/>
    <path d="M85 130 Q100 145 115 130" stroke="#FF69B4" stroke-width="2" fill="none"/>
    <text x="100" y="175" text-anchor="middle" font-size="14" fill="#c92a2a" font-weight="bold">🎤 JIGGLYPUFF 🎤</text>
  </svg>`,
  "CLEFAIRY": () => `<svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
    <circle cx="100" cy="100" r="70" fill="#FFB6C1"/>
    <ellipse cx="75" cy="85" rx="10" ry="13" fill="#2d1f1a"/>
    <ellipse cx="125" cy="85" rx="10" ry="13" fill="#2d1f1a"/>
    <circle cx="80" cy="80" r="5" fill="#fff"/>
    <circle cx="130" cy="80" r="5" fill="#fff"/>
    <path d="M95 105 Q100 110 105 105" stroke="#2d1f1a" stroke-width="2" fill="none"/>
    <path d="M60 55 L70 70 M140 55 L130 70" stroke="#FF69B4" stroke-width="8" stroke-linecap="round"/>
    <circle cx="50" cy="70" r="8" fill="#FF69B4"/>
    <circle cx="150" cy="70" r="8" fill="#FF69B4"/>
    <path d="M85 125 Q100 135 115 125" stroke="#FF69B4" stroke-width="2" fill="none"/>
    <text x="100" y="175" text-anchor="middle" font-size="14" fill="#c92a2a" font-weight="bold">🌙 CLEFAIRY 🌙</text>
  </svg>`,
  "ABRA": () => `<svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
    <circle cx="100" cy="100" r="65" fill="#F4D03F"/>
    <ellipse cx="70" cy="85" rx="8" ry="12" fill="#2d1f1a"/>
    <ellipse cx="130" cy="85" rx="8" ry="12" fill="#2d1f1a"/>
    <path d="M95 105 Q100 110 105 105" stroke="#2d1f1a" stroke-width="2" fill="none"/>
    <path d="M60 60 L40 40 M140 60 L160 40" stroke="#F4D03F" stroke-width="10" stroke-linecap="round"/>
    <ellipse cx="100" cy="50" rx="15" ry="10" fill="#8B4513"/>
    <text x="100" y="140" text-anchor="middle" font-size="20" fill="#9B59B6">✨</text>
    <text x="100" y="165" text-anchor="middle" font-size="10" fill="#c92a2a">*瞬移中*</text>
    <text x="100" y="175" text-anchor="middle" font-size="14" fill="#c92a2a" font-weight="bold">🔮 ABRA 🔮</text>
  </svg>`,
  "MACHOP": () => `<svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
    <circle cx="100" cy="90" r="55" fill="#7FB069"/>
    <ellipse cx="75" cy="80" rx="8" ry="10" fill="#2d1f1a"/>
    <ellipse cx="125" cy="80" rx="8" ry="10" fill="#2d1f1a"/>
    <path d="M95 100 Q100 105 105 100" stroke="#2d1f1a" stroke-width="2" fill="none"/>
    <ellipse cx="50" cy="130" rx="25" ry="35" fill="#7FB069"/>
    <ellipse cx="150" cy="130" rx="25" ry="35" fill="#7FB069"/>
    <path d="M40 120 L60 140 M140 120 L160 140" stroke="#7FB069" stroke-width="12" stroke-linecap="round"/>
    <path d="M85 55 L95 65 M105 65 L115 55" stroke="#2d1f1a" stroke-width="3"/>
    <text x="100" y="175" text-anchor="middle" font-size="14" fill="#c92a2a" font-weight="bold">💪 MACHOP 💪</text>
  </svg>`,
  "ONIX": () => `<svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
    <ellipse cx="100" cy="100" rx="40" ry="80" fill="#5a5a5a"/>
    <ellipse cx="100" cy="100" rx="30" ry="70" fill="#7a7a7a"/>
    <circle cx="85" cy="70" r="8" fill="#fff"/>
    <circle cx="115" cy="70" r="8" fill="#fff"/>
    <circle cx="87" cy="70" r="4" fill="#2d1f1a"/>
    <circle cx="117" cy="70" r="4" fill="#2d1f1a"/>
    <path d="M90 90 Q100 100 110 90" stroke="#2d1f1a" stroke-width="3" fill="none"/>
    <path d="M70 50 L60 30 M130 50 L140 30" stroke="#5a5a5a" stroke-width="8" stroke-linecap="round"/>
    <ellipse cx="60" cy="130" rx="15" ry="20" fill="#5a5a5a"/>
    <ellipse cx="140" cy="130" rx="15" ry="20" fill="#5a5a5a"/>
    <text x="100" y="175" text-anchor="middle" font-size="14" fill="#c92a2a" font-weight="bold">🐍 ONIX 🐍</text>
  </svg>`,
  "CUBONE": () => `<svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
    <circle cx="100" cy="110" r="60" fill="#D2A679"/>
    <ellipse cx="75" cy="95" rx="8" ry="10" fill="#2d1f1a"/>
    <ellipse cx="125" cy="95" rx="8" ry="10" fill="#2d1f1a"/>
    <path d="M95 120 Q100 125 105 120" stroke="#2d1f1a" stroke-width="2" fill="none"/>
    <ellipse cx="100" cy="65" rx="35" ry="30" fill="#F5DEB3"/>
    <ellipse cx="85" cy="60" rx="10" ry="12" fill="#2d1f1a"/>
    <ellipse cx="115" cy="60" rx="10" ry="12" fill="#2d1f1a"/>
    <path d="M95 75 L100 80 L105 75" stroke="#2d1f1a" stroke-width="2" fill="none"/>
    <path d="M70 140 L80 160 M130 140 L120 160" stroke="#D2A679" stroke-width="10" stroke-linecap="round"/>
    <text x="100" y="175" text-anchor="middle" font-size="14" fill="#c92a2a" font-weight="bold">🦴 CUBONE 🦴</text>
  </svg>`,
  "KOFFING": () => `<svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
    <circle cx="100" cy="100" r="70" fill="#5a4a6a"/>
    <circle cx="70" cy="85" r="12" fill="#fff"/>
    <circle cx="130" cy="85" r="12" fill="#fff"/>
    <circle cx="75" cy="80" r="5" fill="#2d1f1a"/>
    <circle cx="135" cy="80" r="5" fill="#2d1f1a"/>
    <path d="M85 115 Q100 125 115 115" stroke="#2d1f1a" stroke-width="3" fill="none"/>
    <circle cx="50" cy="60" r="8" fill="#8B7355"/>
    <circle cx="150" cy="60" r="8" fill="#8B7355"/>
    <circle cx="100" cy="40" r="6" fill="#8B7355"/>
    <path d="M40 50 Q30 30 40 10 M160 50 Q170 30 160 10 M100 30 Q100 10 100 0" stroke="#9CA3AF" stroke-width="4" fill="none" opacity="0.6"/>
    <text x="100" y="175" text-anchor="middle" font-size="14" fill="#c92a2a" font-weight="bold">☠️ KOFFING ☠️</text>
  </svg>`,
  "ZUBAT": () => `<svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
    <ellipse cx="100" cy="100" rx="50" ry="40" fill="#9B59B6"/>
    <path d="M50 90 L20 60 L20 140 L50 110" fill="#9B59B6"/>
    <path d="M150 90 L180 60 L180 140 L150 110" fill="#9B59B6"/>
    <circle cx="85" cy="90" r="6" fill="#fff"/>
    <circle cx="115" cy="90" r="6" fill="#fff"/>
    <path d="M90 110 Q100 120 110 110" stroke="#2d1f1a" stroke-width="2" fill="none"/>
    <path d="M80 100 L70 95 M120 100 L130 95" stroke="#9B59B6" stroke-width="3"/>
    <text x="100" y="150" text-anchor="middle" font-size="10" fill="#fff">🦇</text>
    <text x="100" y="175" text-anchor="middle" font-size="14" fill="#c92a2a" font-weight="bold">🦇 ZUBAT 🦇</text>
  </svg>`,
  "MAGNEMITE": () => `<svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
    <circle cx="100" cy="100" r="60" fill="#BDC3C7"/>
    <circle cx="75" cy="85" r="15" fill="#2d1f1a"/>
    <circle cx="125" cy="85" r="15" fill="#2d1f1a"/>
    <circle cx="80" cy="80" r="6" fill="#fff"/>
    <circle cx="130" cy="80" r="6" fill="#fff"/>
    <path d="M90 115 L100 125 L110 115" stroke="#2d1f1a" stroke-width="3" fill="none"/>
    <ellipse cx="35" cy="100" rx="15" ry="40" fill="#95A5A6"/>
    <ellipse cx="165" cy="100" rx="15" ry="40" fill="#95A5A6"/>
    <path d="M50 70 L60 80 M50 130 L60 120 M150 70 L140 80 M150 130 L140 120" stroke="#BDC3C7" stroke-width="4"/>
    <text x="100" y="175" text-anchor="middle" font-size="14" fill="#c92a2a" font-weight="bold">🧲 MAGNEMITE 🧲</text>
  </svg>`,
  "GRIMER": () => `<svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
    <ellipse cx="100" cy="110" rx="70" ry="60" fill="#7B6A58"/>
    <ellipse cx="75" cy="90" rx="10" ry="12" fill="#2d1f1a"/>
    <ellipse cx="125" cy="90" rx="10" ry="12" fill="#2d1f1a"/>
    <path d="M85 120 Q100 130 115 120" stroke="#2d1f1a" stroke-width="3" fill="none"/>
    <path d="M60 130 Q40 150 50 170 M140 130 Q160 150 150 170" stroke="#7B6A58" stroke-width="12" fill="none" stroke-linecap="round"/>
    <circle cx="50" cy="80" r="6" fill="#5a8a5a"/>
    <circle cx="150" cy="80" r="6" fill="#5a8a5a"/>
    <path d="M45 75 L55 85 M145 75 L155 85" stroke="#5a8a5a" stroke-width="2"/>
    <text x="100" y="175" text-anchor="middle" font-size="14" fill="#c92a2a" font-weight="bold">💩 GRIMER 💩</text>
  </svg>`,
  "DROWZEE": () => `<svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
    <ellipse cx="100" cy="105" rx="65" ry="75" fill="#E8C4A0"/>
    <ellipse cx="100" cy="110" rx="45" ry="50" fill="#F5DEB3"/>
    <ellipse cx="75" cy="85" rx="10" ry="13" fill="#2d1f1a"/>
    <ellipse cx="125" cy="85" rx="10" ry="13" fill="#2d1f1a"/>
    <path d="M95 105 Q100 110 105 105" stroke="#2d1f1a" stroke-width="2" fill="none"/>
    <path d="M60 60 L70 75 M140 60 L130 75" stroke="#E8C4A0" stroke-width="10" stroke-linecap="round"/>
    <text x="100" y="145" text-anchor="middle" font-size="24" fill="#9B59B6">💤</text>
    <text x="100" y="175" text-anchor="middle" font-size="14" fill="#c92a2a" font-weight="bold">😴 DROWZEE 😴</text>
  </svg>`,
  "KRABBY": () => `<svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
    <ellipse cx="100" cy="110" rx="60" ry="50" fill="#FF7F50"/>
    <ellipse cx="75" cy="90" rx="8" ry="10" fill="#2d1f1a"/>
    <ellipse cx="125" cy="90" rx="8" ry="10" fill="#2d1f1a"/>
    <path d="M95 120 Q100 125 105 120" stroke="#2d1f1a" stroke-width="2" fill="none"/>
    <ellipse cx="40" cy="100" rx="25" ry="35" fill="#FF7F50"/>
    <ellipse cx="160" cy="100" rx="25" ry="35" fill="#FF7F50"/>
    <path d="M30 90 L50 110 M150 90 L170 110" stroke="#FF7F50" stroke-width="8" stroke-linecap="round"/>
    <path d="M85 75 L95 85 M105 85 L115 75" stroke="#2d1f1a" stroke-width="2"/>
    <text x="100" y="175" text-anchor="middle" font-size="14" fill="#c92a2a" font-weight="bold">🦀 KRABBY 🦀</text>
  </svg>`,
  "VOLTORB": () => `<svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
    <circle cx="100" cy="100" r="75" fill="#fff"/>
    <circle cx="100" cy="100" r="70" fill="#FF0000"/>
    <circle cx="100" cy="100" r="65" fill="#fff"/>
    <circle cx="75" cy="85" r="15" fill="#2d1f1a"/>
    <circle cx="125" cy="85" r="15" fill="#2d1f1a"/>
    <circle cx="80" cy="80" r="6" fill="#fff"/>
    <circle cx="130" cy="80" r="6" fill="#fff"/>
    <path d="M85 115 Q100 125 115 115" stroke="#2d1f1a" stroke-width="3" fill="none"/>
    <path d="M100 25 L100 10" stroke="#2d1f1a" stroke-width="4"/>
    <text x="100" y="150" text-anchor="middle" font-size="20" fill="#FF0000" font-weight="bold">!</text>
    <text x="100" y="175" text-anchor="middle" font-size="14" fill="#c92a2a" font-weight="bold">💥 VOLTORB 💥</text>
  </svg>`,
  "EXEGGCUTE": () => `<svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
    <ellipse cx="70" cy="80" rx="20" ry="25" fill="#FFB6C1"/>
    <ellipse cx="100" cy="70" rx="20" ry="25" fill="#FFB6C1"/>
    <ellipse cx="130" cy="80" rx="20" ry="25" fill="#FFB6C1"/>
    <ellipse cx="85" cy="110" rx="20" ry="25" fill="#FFB6C1"/>
    <ellipse cx="115" cy="110" rx="20" ry="25" fill="#FFB6C1"/>
    <ellipse cx="100" cy="130" rx="20" ry="25" fill="#FFB6C1"/>
    <circle cx="65" cy="75" r="5" fill="#2d1f1a"/>
    <circle cx="95" cy="65" r="5" fill="#2d1f1a"/>
    <circle cx="125" cy="75" r="5" fill="#2d1f1a"/>
    <circle cx="80" cy="105" r="5" fill="#2d1f1a"/>
    <circle cx="110" cy="105" r="5" fill="#2d1f1a"/>
    <circle cx="95" cy="125" r="5" fill="#2d1f1a"/>
    <path d="M60 85 Q70 90 75 85 M90 75 Q100 80 105 75 M120 85 Q130 90 135 85" stroke="#2d1f1a" stroke-width="2" fill="none"/>
    <text x="100" y="175" text-anchor="middle" font-size="14" fill="#c92a2a" font-weight="bold">🥚 EXEGGCUTE 🥚</text>
  </svg>`
};

// 应用状态
const app = {
  answers: {},
  shuffledQuestions: [],
  
  startTest() {
    document.getElementById('heroSection').classList.add('hidden');
    document.getElementById('questionSection').classList.remove('hidden');
    this.shuffledQuestions = [...questions].sort(() => Math.random() - 0.5);
    this.renderQuestions();
  },

  renderQuestions() {
    const questionList = document.getElementById('questionList');
    questionList.innerHTML = '';
    
    this.shuffledQuestions.forEach((q, index) => {
      const card = document.createElement('div');
      card.className = 'question';
      
      const meta = document.createElement('div');
      meta.className = 'question-meta';
      meta.textContent = `第 ${index + 1} 题 / 共 ${this.shuffledQuestions.length} 题 · 维度：${this.getDimLabel(q.dim)}`;
      
      const title = document.createElement('div');
      title.className = 'question-title';
      title.textContent = q.text;
      
      const options = document.createElement('div');
      options.className = 'options';
      
      q.options.forEach(opt => {
        const btn = document.createElement('button');
        btn.className = 'option-btn';
        btn.textContent = opt.label;
        btn.onclick = () => this.selectOption(q.id, opt.value, btn);
        options.appendChild(btn);
      });
      
      card.appendChild(meta);
      card.appendChild(title);
      card.appendChild(options);
      questionList.appendChild(card);
    });
  },

  getDimLabel(dim) {
    const labels = { E: '能量值', S: '智商税', T: '决策力', J: '行动派', A: '混乱度' };
    return labels[dim] || dim;
  },

  selectOption(questionId, value, btnElement) {
    this.answers[questionId] = value;
    
    // 更新 UI
    const parent = btnElement.parentElement;
    parent.querySelectorAll('.option-btn').forEach(b => b.classList.remove('selected'));
    btnElement.classList.add('selected');
  },

  submitAnswers() {
    // 检查是否全部作答
    if (Object.keys(this.answers).length < this.shuffledQuestions.length) {
      alert(`你还有 ${this.shuffledQuestions.length - Object.keys(this.answers).length} 道题没答哦～`);
      return;
    }

    // 计算各维度得分
    const dimScores = { E: 0, S: 0, T: 0, J: 0, A: 0 };
    const dimCounts = { E: 0, S: 0, T: 0, J: 0, A: 0 };

    this.shuffledQuestions.forEach(q => {
      const answer = this.answers[q.id];
      dimScores[q.dim] += answer;
      dimCounts[q.dim]++;
    });

    // 计算每个维度的平均值并转换为 H/M/L
    const pattern = ['E', 'S', 'T', 'J', 'A'].map(dim => {
      const avg = dimScores[dim] / dimCounts[dim];
      if (avg >= 2.3) return 'H';
      if (avg >= 1.7) return 'M';
      return 'L';
    }).join('-');

    // 根据模式匹配类型
    const resultType = this.matchType(pattern);
    
    // 显示结果
    this.showResult(resultType);
  },

  matchType(pattern) {
    // 简化的匹配逻辑：根据模式哈希到 24 种类型之一
    const typeCodes = Object.keys(TYPE_LIBRARY);
    
    // 将模式转换为数字索引
    let hash = 0;
    pattern.split('-').forEach((char, i) => {
      const val = char === 'H' ? 0 : (char === 'M' ? 1 : 2);
      hash = hash * 3 + val;
    });
    
    // 映射到类型
    const index = hash % typeCodes.length;
    return typeCodes[index];
  },

  showResult(typeCode) {
    const type = TYPE_LIBRARY[typeCode];
    const svgGenerator = TYPE_SVG_GENERATORS[typeCode];
    
    document.getElementById('questionSection').classList.add('hidden');
    document.getElementById('resultSection').classList.remove('hidden');
    
    document.getElementById('resultCode').textContent = type.code;
    document.getElementById('resultCn').textContent = type.cn;
    document.getElementById('resultIntro').textContent = type.intro;
    document.getElementById('resultDesc').textContent = type.desc;
    document.getElementById('resultImage').innerHTML = svgGenerator ? svgGenerator() : '';
    
    window.scrollTo({ top: 0, behavior: 'smooth' });
  },

  restart() {
    this.answers = {};
    this.shuffledQuestions = [];
    document.getElementById('resultSection').classList.add('hidden');
    document.getElementById('heroSection').classList.remove('hidden');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
};

// 暴露给全局
window.app = app;
