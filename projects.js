// 新增项目时复制一个对象，填写独立的 id。没有外链的项目会在本页展示案例。
window.works = [
  {
    id: "ninth-beat", title: "第九拍", group: "游戏", cover: "duo.webp", film: "ninth-film.mp4", clip: "ninth-beat.mp4",
    intro: "录下八拍，和刚才的自己合奏过桥。",
    lead: "桥分两路，三对鼓。一个人怎么合奏？",
    meta: "音乐解谜 · WebGL", role: "队长 / 玩法设计、游戏开发、UI 与角色动效",
    award: "抖音 AI 创变者计划 · 头号玩家 AI 游戏创作挑战赛「最佳创意与灵感奖」",
    action: ["在线试玩", "play/ninth-beat.html", "play"],
    story: [
      "在回声桥的左路踩过三面鼓，把动作录进八拍。回溯后，刚才的你会沿左路重跑。这次换走右路，听着自己的鼓点起跳，让每一对鼓同时响起。",
      "双人可以一人走一边，错拍了再配合补上。单人通关后，能回听、下载这一路的曲子，也能和自己最快一次的残影赛跑。"
    ],
    note: "推荐电脑试玩。选「单人模式」，用 WASD 移动、空格跳跃、F 演奏或重砸、R 录制。",
    gallery: [["duo.webp","尾声 · 两位调律师"],["rhythm.webp","鼓点与琴键"],["ninth.webp","第九拍开场"],["goldfish.jpg","橙绡的角色选择界面"],["raven.jpg","青翎的角色选择界面"],["bridge.jpg","回声桥 · 左右分路与三对鼓"],["slam.jpg","青翎重砸鼓面"],["records.jpg","游玩记录里的唱片封面"],["orange.webp","橙绡 · 金鱼与水纹"],["blue.webp","青翎 · 夜鸦与月轮"]]
  },
  {
    id: "tone", title: "映调", group: "应用工具", cover: "tone.webp", clip:"tone.mp4", film:"tone-film.mp4",
    intro: "手机选片，电脑精修，省去来回传图。",
    lead: "想把海水调得更蓝，又怕人脸也跟着发青。",
    site: { url: "https://yingdiaolab.cn/", status: "备案审核中" },
    meta: "Tone Lab · 摄影后期", role: "移动端交互与调色工作流",
    story: [
      "在手机上挑一张原片，试试 25 款预设，或用喜欢的照片作参考。打开肤色保护，边拖动分界线对比人脸和海水，边调整色彩强度。",
      "选好风格，电脑上的 Photoshop 就能接手精修。处理完直接在手机上下载原尺寸成片，省去在两台设备间手动传图的步骤。"
    ],
    gallery: [["tone.webp","从手机选片到电脑调色"],["tone-color.webp","同一张底片的不同色调"]]
  },
  {
    id: "reed", title: "Reed", group: "应用工具", cover:"reed.webp", clip:"reed.mp4", film:"reed-film.mp4",
    intro: "群聊刷屏后，还能找回报名期限和活动时间。",
    lead: "拍摄约在周六，报名却在今天傍晚六点截止。",
    meta: "本地 AI · 消息与日程", role: "信息整理与产品交互",
    story: [
      "群里聊了几百条，最容易漏掉的是那句「今天截止」。Reed 把报名和拍摄的时间分开列出，点回原文核对后，就能设为待办或导出到日历。",
      "存参考图时，也可以把取舍一起存下来。比如在海边人像旁写下「只借鉴光线」。下次为同一个项目找图，Reed 会优先参考你亲手改过的批注。"
    ],
    gallery: [["reed.webp","消息、约定与灵感"],["reed-time.webp","从约定到日程"]]
  },
  {
    id: "stay", title: "请勿滞留", group: "游戏", cover: "stay-cover.webp", film: "stay-film.mp4",
    intro: "边跑边捧腹大笑，身后的感染者就会减速。",
    lead: "被追到只差一步时，你敢回头跳舞吗？",
    meta: "感染追逐 · Three.js", role: "玩法与关卡设计",
    action: ["单人试玩", "play/stay.html", "play"],
    story: [
      "黄蛙边跑边跳舞，10 米内的粉色感染者会减速 10%。趁它扑空，蹬墙翻到它身后。想躲在原地喘口气？静止 5 秒就会暴露位置。",
      "在水世界钻海底隧道，在家具城穿衣柜暗道，在歌剧院启动升降台。被感染后，轮到你去刚才那条捷径的出口堵人。"
    ],
    note: "选择幸存者或「自由探索」。WASD 移动，空格跳跃，Q 攀爬。按住 Y 向左选「捧腹大笑」，松开开始，点左键停止。手机横屏时按住「动作」滑动选择。",
    gallery: [["stay-cover.webp","永不闭园的水世界 · 海底隧道里的捧腹大笑"],["stay-pool.webp","幸存者视角 · 边跑边回头看追兵"],["stay-airport.webp","永不登机的机场 · 登机口前的舞步"],["stay-home.webp","永远搬不完的家 · 绕过立柱"],["stay-pov.webp","歌剧院 · 感染者视角"],["stay-theater.webp","歌剧院 · 主舞台与布景"],["stay-opera.webp","落幕之前，再笑一次"]]
  },
  {
    id: "mistwood", title: "雾林夜渡", group: "游戏", cover: "twilight.jpg", clip: "mistwood-ending.mp4",
    intro: "再砍一棵树修船，还是趁天亮往回走？",
    lead: "最后一枚灯芯，现在驱雾，还是留给修船？",
    meta: "暮夜生存 · JavaScript / WebGL", role: "玩法设计与开发",
    action: ["在线试玩", "https://mistwood-night-f-lin.chipayuka.workers.dev/", "play"],
    story: [
      "渡船要分五次修好。木头用来补船，树脂可以和金币一起换灯芯。趁天亮多砍几棵能少跑一趟，代价是得摸黑穿过林子。",
      "最后两次修船前必须点灯。巡夜者听得见脚步和锤声，放轻脚步能绕回渡口，动锤时却躲不过它的耳朵。你得先听准它走远的时机。"
    ],
    note: "电脑端试玩。WASD 移动，长按 E 伐木，F 闪避，空格驱雾，B 兑换灯芯，G 查看地图。",
    gallery: [["twilight.jpg","黄昏的小屋和菜地"],["night.jpg","深夜的灯光范围"]]
  },
  {
    id: "makima", title: "MAKIMA", group: "网页", cover: "makima.jpg",
    intro: "滚动十个章节，控制镜头穿过回廊。",
    meta: "滚动叙事 · WebGL", role: "网页交互与视觉设计",
    action: ["在线体验", "https://sfgdfgd.github.io/makima-chapters/", "globe"],
    source: "https://github.com/sfgdfgd/makima-chapters",
    story: ["我把翻页变成了一次运镜。在回廊章节，鼠标左右移动时，人物和背景以不同的幅度错开。滚动页面，镜头就沿走廊进入下一幕。","一共十个章节，可以用鼠标滚轮控制节奏，在手机上也能向上轻扫浏览。"],
    gallery: [["makima.jpg","MAKIMA 交互网站开场画面"]]
  },
  {
    id: "hunan", title: "湘遇", group: "网页", cover: "hunan.jpg",
    intro: "深夜抵达长沙，先确认能否入住，再规划行程。",
    lead: "第一次来长沙，游客往往不知道哪些问题要提前问。",
    meta: "入境游助手 · 网页与移动端概念设计", role: "产品策划与交互设计",
    story: [
      "假如航班晚上十一点落地，助手会先问「这么晚还能办理入住吗？」把影响行程的问题提前问清楚，再安排第二天去哪里。",
      "我和团队整理了 15 项行程判断依据，以长沙一日游为例，设计了行前提醒、雨天备选路线和向导交接流程，完成了网页和移动端概念设计。"
    ],
    note: "概念设计，展示界面与行程规划思路。",
    gallery: [["hunan.jpg","湘遇网页端概念设计"],["hunan-mobile.jpg","偏好设置、路线规划与茶馆翻译"]]
  },
  {
    id: "shiftdesk", title: "特勤计时台", group: "应用工具", cover: "timer.png",
    intro: "不用反复上线，也知道哪个工位先完工。",
    lead: "只想收一批子弹，登录后才发现还要等半小时。",
    meta: "Android 应用 · Java", role: "交互设计与应用开发",
    story: [
      "《三角洲行动》里，四个工位的生产时长各不相同。我把倒计时排在同一页，让最先完工的那一批始终排在顶部。",
      "同步一次，手机就能记住各工位的预计完工时间。退出游戏也能判断是现在上线收取，还是等下一批一起收。"
    ],
    note: "非官方工具。界面使用示例数据，生产状态以游戏内为准。收取和续产流程仅完成离线测试。",
    gallery: [["timer.png","特勤计时台首页示意图，使用示例数据"]]
  },
  {
    id: "cooky", title: "COOKY", group: "桌宠", cover: "cooky.jpg",
    intro: "一只会跟着鼠标转头、还能自由搭配表情的桌宠。",
    meta: "Windows 桌宠 · C# / Windows Forms", role: "桌面交互与程序动画",
    action: ["查看源码","https://github.com/sfgdfgd/cooky-desktop-pet","github"],
    story: ["鼠标靠近时，角色的头和五官跟着移动。单击会冒出气泡，空闲时它会画眉、打盹。","从右键菜单组合眉眼和嘴形，就能给这只兔子换一副神态。仓库中可以查看表情预览和完整源码。"],
    gallery: [["cooky.jpg","COOKY 的多组表情"]]
  },
  {
    id: "ling", title: "小小公孙灵", group: "桌宠", cover: "ling.jpg",
    intro: "左手跟着键盘敲击，右手随着鼠标移动。",
    meta: "Windows 桌宠 · Python / Tkinter", role: "桌面交互与动作设计",
    action: ["查看源码","https://github.com/sfgdfgd/xiaoxiaogongsunling","github"],
    story: ["按下 A 键时，角色的左手落下，键盘上对应的键位亮起。右手则根据鼠标位置，从 7 × 7 组姿态中选出一帧。","两只手分别响应输入，所以你可以一边打字，一边移动鼠标，桌宠也会同时做出这两个动作。"],
    gallery: [["ling.jpg","按下 A 键时的桌宠"],["hands.jpg","右手随鼠标位置变化的动作"]]
  }
];
