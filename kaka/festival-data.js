// 节日/节气彩蛋数据（从 kaka-v2-dream.html 提取，供 gallery 使用）
const FESTIVALS = [
    {
        id: 'newyear', name: '元旦', icon: '🎆', theme: 'newyear', item: '新年钟声',
        dateType: 'fixed', md: '01-01', span: 2,
        subtitle: '🎆 新年第一天，雪原尽头传来钟声，旅行者抬头看见了新的光。',
        banner: '🎆 元旦快乐！新年的钟声穿过雪原，完成一次专注即可收集限定「新年钟声」',
        desc: '限时掉落：新年钟声 · 主题：新春雪原'
    },
    {
        id: 'lantern', name: '春节', icon: '🧧', theme: 'lantern', item: '年夜饭团圆贴',
        dateType: 'lunar', lunar: '01-01', span: 6,
        subtitle: '🧧 红灯笼挂满了雪原的小屋，旅人围坐在一起，把一年的风雪都煮进了年夜饭。',
        banner: '🧧 春节快乐！灯笼照亮了雪原，完成一次专注即可收集限定「年夜饭团圆贴」',
        desc: '限时掉落：年夜饭团圆贴 · 主题：灯火团圆'
    },
    {
        id: 'lantern2', name: '元宵', icon: '🏮', theme: 'lantern', item: '冰灯灯谜',
        dateType: 'lunar', lunar: '01-15', span: 1,
        subtitle: '🏮 元宵的灯笼在雪地上投下一圈暖光，旅行者写下灯谜，等一个来猜的人。',
        banner: '🏮 元宵节快乐！冰灯里藏着一道灯谜，完成一次专注即可收集限定「冰灯灯谜」',
        desc: '限时掉落：冰灯灯谜 · 主题：灯火团圆'
    },
    {
        id: 'qingming', name: '清明', icon: '🌱', theme: 'dreamecho', item: '青团',
        dateType: 'solar', term: '清明', span: 0,
        subtitle: '🌱 清明时节，雪化了一角，苔原上冒出第一片嫩绿，风里有艾草的清香。',
        banner: '🌱 清明 · 雪下新绿，完成一次专注即可收集限定「青团」',
        desc: '限时掉落：青团 · 主题：梦境回响'
    },
    {
        id: 'dragon', name: '端午', icon: '🐉', theme: 'dreamecho', item: '冰粽',
        dateType: 'lunar', lunar: '05-05', span: 1,
        subtitle: '🐉 端午的雪原刮起一阵暖风，旅行者用苔原的芦苇叶包起了冰粽。',
        banner: '🐉 端午安康！完成一次专注即可收集限定「冰粽」',
        desc: '限时掉落：冰粽 · 主题：梦境回响'
    },
    {
        id: 'qixi', name: '七夕', icon: '🌌', theme: 'twilight', item: '鹊桥星语',
        dateType: 'lunar', lunar: '07-07', span: 1,
        subtitle: '🌌 七夕的银河垂在极光之下，旅行者数了数，今年的鹊桥好像多了一只。',
        banner: '🌌 七夕 · 银河落在雪原上，完成一次专注即可收集限定「鹊桥星语」',
        desc: '限时掉落：鹊桥星语 · 主题：暮紫极光'
    },
    {
        id: 'midautumn', name: '中秋', icon: '🌕', theme: 'moon', item: '月光月饼',
        dateType: 'lunar', lunar: '08-15', span: 1,
        subtitle: '🌕 中秋的月亮悬在雪原上空，旅行者把雪压进模子里，做出了会反光的月饼。',
        banner: '🌕 中秋快乐！月光落满雪原，完成一次专注即可收集限定「月光月饼」',
        desc: '限时掉落：月光月饼 · 主题：中秋望月'
    },
    {
        id: 'national', name: '国庆', icon: '🎉', theme: 'ember', item: '远行者纪念章',
        dateType: 'fixed', md: '10-01', span: 6,
        subtitle: '🎉 国庆长假，雪原上多了许多远行者的脚印，旅行者给每个脚印都留了句话。',
        banner: '🎉 国庆 · 远行者集结，完成一次专注即可收集限定「远行者纪念章」',
        desc: '限时掉落：远行者纪念章 · 主题：余烬暖橙'
    },
    {
        id: 'lixia', name: '立夏', icon: '🌿', theme: 'dreamecho', item: '立夏蛋',
        dateType: 'solar', term: '立夏', span: 0,
        subtitle: '🌿 立夏，雪原第一次听见蛙鸣，旅行者把蛋挂在胸前，说这样夏天就不会犯困。',
        banner: '🌿 立夏 · 万物并秀，完成一次专注即可收集限定「立夏蛋」',
        desc: '限时掉落：立夏蛋 · 主题：梦境回响'
    },
    {
        id: 'lichun', name: '立春', icon: '🍃', theme: 'dreamecho', item: '立春迎春花',
        dateType: 'solar', term: '立春', span: 0,
        subtitle: '🍃 立春，风第一次不刺骨了，旅行者在冰缝里看见一点嫩黄。',
        banner: '🍃 立春 · 东风解冻，完成一次专注即可收集限定「立春迎春花」',
        desc: '限时掉落：立春迎春花 · 主题：梦境回响'
    },
    {
        id: 'xiazhi', name: '夏至', icon: '☀️', theme: 'ember', item: '夏至冰沙',
        dateType: 'solar', term: '夏至', span: 0,
        subtitle: '☀️ 夏至，雪原也难得晒到太阳，旅行者铲了一碗雪，拌着浆果吃。',
        banner: '☀️ 夏至 · 日长之至，完成一次专注即可收集限定「夏至冰沙」',
        desc: '限时掉落：夏至冰沙 · 主题：余烬暖橙'
    },
    {
        id: 'dongzhi', name: '冬至', icon: '🥟', theme: 'classic', item: '冬至饺子',
        dateType: 'solar', term: '冬至', span: 0,
        subtitle: '🥟 冬至，白天最短，旅行者却把这一天的火生得最旺。',
        banner: '🥟 冬至 · 阴极阳生，完成一次专注即可收集限定「冬至饺子」',
        desc: '限时掉落：冬至饺子 · 主题：经典极光蓝'
    },
    {
        id: 'daxue', name: '大雪', icon: '🌨️', theme: 'classic', item: '大雪雪球',
        dateType: 'solar', term: '大雪', span: 0,
        subtitle: '🌨️ 大雪节气，天地间只剩一种颜色，旅行者却觉得这白最安静。',
        banner: '🌨️ 大雪 · 仲冬雪盛，完成一次专注即可收集限定「大雪雪球」',
        desc: '限时掉落：大雪雪球 · 主题：经典极光蓝'
    },
    {
        id: 'xue', name: '小雪', icon: '❄️', theme: 'classic', item: '小雪初雪罐',
        dateType: 'solar', term: '小雪', span: 0,
        subtitle: '❄️ 小雪节气，今年的第一场薄雪落在屋顶上，旅行者伸手接了一罐。',
        banner: '❄️ 小雪 · 虹藏不见，完成一次专注即可收集限定「小雪初雪罐」',
        desc: '限时掉落：小雪初雪罐 · 主题：经典极光蓝'
    },
    {
        id: 'chuxi', name: '除夕', icon: '🎆', theme: 'lantern', item: '守岁灯芯',
        dateType: 'lunar', lunar: '12-29', span: 0, leapSafe: false,
        subtitle: '🎆 除夕夜，雪原上的灯火一整夜都不肯灭，旅行者说要守着它直到新年。',
        banner: '🎆 除夕守岁 · 完成一次专注即可收集限定「守岁灯芯」',
        desc: '限时掉落：守岁灯芯 · 主题：灯火团圆'
    },
];

// 彩蛋限定物品：格式与普通物品一致 [名称, 描述, 查看文本, 使用文本, 分类, 效果]
const FESTIVAL_ITEMS = {
    '新年钟声': ['一块凝着新岁钟声的透明冰铃，摇响时会响起只有你能听见的第一声钟。', '你摇了摇冰铃，钟声像水波一样荡开，雪原上所有的冰晶都轻轻颤了一下。', '旅行者把冰铃挂在帐顶，每当风雪太大，他就摇一下，听那声“新年”。', 'support', { mood: 18, health: 8 }],
    '年夜饭团圆贴': ['一张红纸剪成的团圆贴，贴在任何地方，周围都会飘起饺子的香气。', '你把团圆贴按在墙上，屋里立刻多了一股热腾腾的饭菜味，你笑了。', '旅行者把团圆贴贴在冰屋里，那一晚，他梦见了很多人围坐在一张桌子旁。', 'food', { hunger: 25, mood: 20, temp: 5 }],
    '冰灯灯谜': ['一盏冰雕的灯笼，里面冻着一道谜语，据说猜出来的人会得到雪原的祝福。', '你凑近冰灯，看见里面冻着一行字：「白得像雪，软得像云，是什么？」你想了很久。', '旅行者盯着冰灯想了半个晚上，忽然笑出声来：“是帐篷啊。”冰灯随即化成一圈暖光。', 'support', { mood: 20, health: 5 }],
    '青团': ['用苔原嫩艾草揉进糯米里的青团，咬下去是春天和清明的味道。', '你咬了一口，艾草的清苦先上来，接着是豆沙的甜，像一场下了很久的雨终于停了。', '旅行者坐在化开的雪地上吃青团，吃完把手指上沾的草屑仔细拍干净，像在告别什么。', 'food', { hunger: 16, mood: 8, health: 4 }],
    '冰粽': ['用冰湖芦苇叶裹住的粽子，剥开时叶脉上还结着薄霜。', '你剥开一片叶子，粽子里竟冻着一颗小星星，还没等你看清它就化成了甜味。', '旅行者把粽子掰成两半，一半塞进嘴里，一半放在雪地上，说给远方的朋友留一口。', 'food', { hunger: 18, mood: 10 }],
    '鹊桥星语': ['一小段由星光编成的桥索，握在手里会听见极远处传来的低语。', '你把桥索贴在耳边，听见一个声音说：「今年的雪下得很大吧。」你说：「嗯，但我还在走。」', '旅行者把桥索系在手腕上，每走一步都像有人牵着他，他走路的姿势都轻快了些。', 'support', { mood: 25, health: 10 }],
    '月光月饼': ['一块用月光压模的月饼，切开时断面会流淌银色的光。', '你切开月饼，银色的光淌在雪地上，竟像一条小小的银河。', '旅行者就着月光吃掉月饼，抬头看了很久的月亮，忽然说：“他们在那边也看得见吧。”', 'food', { hunger: 20, mood: 22, temp: 3 }],
    '远行者纪念章': ['一枚铜制的纪念章，正面刻着雪原，背面刻着“我来过，也还在走”。', '你翻到背面，摸了摸那行小字，忽然觉得这枚章比任何宝藏都沉。', '旅行者把纪念章别在胸前，走起路来挺直了背，像领了什么了不起的任务。', 'support', { mood: 22, health: 8 }],
    '立夏蛋': ['用苔原草汁染成青色的彩蛋，握在手里会微微发烫。', '你握紧彩蛋，掌心传来一阵暖意，像有人拍了拍你的肩膀说“夏天来了”。', '旅行者把彩蛋在额头上滚了一圈，笑着说这是老家的规矩，然后小心地收进衣袋。', 'food', { hunger: 12, health: 8, mood: 8 }],
    '立春迎春花': ['雪缝里开出的第一朵嫩黄小花，摘下后依然保持着春天的温度。', '你把花别在耳后，风一吹，竟然带上了泥土和新叶的味道。', '旅行者把迎春花插在背包的绑带里，一路走一路低头看它，像怕它冷。', 'support', { mood: 15, health: 5 }],
    '夏至冰沙': ['雪原深处挖出的千年冰晶，拌着浆果就是一碗最奢侈的冰沙。', '你挖了一勺冰沙，凉意直冲脑门，整个世界都清楚了一瞬。', '旅行者坐在向阳的冰坡上吃冰沙，被冻得直跺脚，却笑得像个孩子。', 'food', { hunger: 10, mood: 15, temp: -2 }],
    '冬至饺子': ['一只在冰屋外冻了一夜的饺子，热气却始终不散。', '你咬开饺子，滚烫的汤汁差点烫到舌头，可那股暖意让人想哭。', '旅行者捧着饺子吃了很久，最后把汤也喝干净，说了句：“冬至了，吃了不冻耳朵。”', 'food', { hunger: 22, temp: 6, mood: 10 }],
    '大雪雪球': ['一个冻得结结实实的雪球，扔出去会炸开一整片会发光的雪。', '你把雪球抛向空中，它在半空炸开，散落的雪粒像星星一样亮了很久。', '旅行者团了个雪球丢向远处的冰壁，轰的一声，冰壁上开出一片会闪的花。', 'warm', { temp: 5, mood: 12 }],
    '小雪初雪罐': ['一只封存着今年第一场雪的玻璃罐，摇晃时会下起一场小小的雪。', '你晃了晃罐子，细雪落下，落在罐底的小木屋屋顶上，像一个微缩的世界。', '旅行者把初雪罐放在膝上摇着看，风雪再大，罐子里永远是安静的。', 'support', { mood: 15, temp: 3 }],
    '守岁灯芯': ['一小截用雪原油脂浸透的灯芯，点燃后能亮整整一夜，风也吹不灭。', '你点亮灯芯，那点光在风里稳稳地晃着，像有人替你守着这一夜。', '旅行者把灯芯插进冰灯里，围着它坐到天亮，说这是今年过得最暖的一夜。', 'warm', { temp: 12, mood: 15, health: 8 }],
};
const FESTIVAL_ITEM_LIST = Object.entries(FESTIVAL_ITEMS).map(([name, v]) => [name, v[0], v[1], v[2], v[3], v[4]]);
const FESTIVAL_ITEM_NAMES = new Set(Object.keys(FESTIVAL_ITEMS));
// 节气只做"氛围展示"（横幅/副标题/特效），不发限定物品；节日才掉落彩蛋物品
const TERM_ITEM_IDS = new Set(['qingming', 'lixia', 'lichun', 'xiazhi', 'dongzhi', 'daxue', 'xue']);
function hasFestivalItem(fest) { return !!fest && !TERM_ITEM_IDS.has(fest.id); }

// 节日飘落特效（覆盖/扩展 WEATHER_EFFECTS）
const FESTIVAL_EFFECTS = {
    newyear: { count: 30, minSize: 1.0, maxSize: 2.2, minDur: 6, maxDur: 12, opacity: 0.85, glyphs: ['🎆', '✨', '🎇', '❄'], colors: ['#ffd27a', '#8fd3ff', '#ffb0c8'] },
    lantern: { count: 28, minSize: 1.0, maxSize: 2.0, minDur: 7, maxDur: 14, opacity: 0.9, glyphs: ['🏮', '🧧', '✨'], colors: ['#ff6b5a', '#ffd27a', '#ffb0a0'] },
    lantern2: { count: 26, minSize: 1.0, maxSize: 2.0, minDur: 7, maxDur: 14, opacity: 0.9, glyphs: ['🏮', '🎐', '✨'], colors: ['#ff8a6a', '#ffd27a'] },
    qingming: { count: 30, minSize: 0.8, maxSize: 1.6, minDur: 8, maxDur: 16, opacity: 0.7, glyphs: ['🌿', '🍃', '❄'], colors: ['#9be0a0', '#d8f0c0'] },
    dragon: { count: 26, minSize: 0.9, maxSize: 1.8, minDur: 7, maxDur: 14, opacity: 0.8, glyphs: ['🍃', '🌾', '❄'], colors: ['#9be0a0', '#e0f0c0'] },
    qixi: { count: 34, minSize: 0.8, maxSize: 1.6, minDur: 8, maxDur: 16, opacity: 0.8, glyphs: ['✦', '✧', '💫', '❄'], colors: ['#ffd1ea', '#c9b0ff', '#a0e8ff'] },
    midautumn: { count: 24, minSize: 1.0, maxSize: 2.0, minDur: 9, maxDur: 18, opacity: 0.8, glyphs: ['🌕', '✦', '❄'], colors: ['#ffe9a8', '#fff4d0', '#d8e8ff'] },
    national: { count: 34, minSize: 0.8, maxSize: 1.8, minDur: 6, maxDur: 12, opacity: 0.85, glyphs: ['🎉', '✨', '🎊', '❄'], colors: ['#ffd27a', '#ff9a6a', '#8fd3ff'] },
    lixia: { count: 30, minSize: 0.8, maxSize: 1.6, minDur: 8, maxDur: 15, opacity: 0.7, glyphs: ['🌿', '☘️', '❄'], colors: ['#9be0a0', '#c8f0b0'] },
    lichun: { count: 30, minSize: 0.8, maxSize: 1.6, minDur: 8, maxDur: 15, opacity: 0.7, glyphs: ['🌱', '🍃', '❄'], colors: ['#b8f0a0', '#e8f8c8'] },
    xiazhi: { count: 26, minSize: 1.0, maxSize: 2.0, minDur: 8, maxDur: 16, opacity: 0.8, glyphs: ['☀️', '✨', '❄'], colors: ['#ffd27a', '#ffe8b0'] },
    dongzhi: { count: 30, minSize: 1.0, maxSize: 2.0, minDur: 7, maxDur: 14, opacity: 0.85, glyphs: ['🥟', '❄', '✦'], colors: ['#ffe0c0', '#d8e8ff'] },
    daxue: { count: 60, minSize: 1.2, maxSize: 2.6, minDur: 5, maxDur: 11, opacity: 0.85, glyphs: ['❄', '❅', '❆'] },
    xue: { count: 34, minSize: 0.9, maxSize: 1.8, minDur: 7, maxDur: 14, opacity: 0.8, glyphs: ['❄', '❅', '✦'] },
    daxue: { count: 55, minSize: 1.2, maxSize: 2.6, minDur: 5, maxDur: 11, opacity: 0.85, glyphs: ['❄', '❅', '❆', '🌨️'] },
    qingfeng: { count: 40, minSize: 1.0, maxSize: 2.2, minDur: 5, maxDur: 10, opacity: 0.8, wind: true, glyphs: ['❄', '❅', '🌬️'] },
};


