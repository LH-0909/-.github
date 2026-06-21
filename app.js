const screens = document.querySelectorAll(".screen");
const navItems = document.querySelectorAll(".nav-item");
const screenSubtitle = document.querySelector("#screenSubtitle");
const coinCount = document.querySelector("#coinCount");
const toast = document.querySelector("#toast");

const subtitles = {
  home: "儿童非遗创作与成长陪伴系统",
  story: "辽韵故事屋",
  ask: "AI小师傅问答",
  workshop: "小匠创作工坊",
  growth: "成长小屋",
  family: "家长陪伴与教师活动包"
};

const recommendations = {
  剪纸: ["剪纸小兔子窗花", "7岁 · 15分钟 · 认识对称纹样，完成一张红色窗花。"],
  节日: ["端午龙舟队旗", "8岁 · 20分钟 · 认识龙舟、浪花和队旗纹样。"],
  皮影: ["光影小剧场", "9岁 · 20分钟 · 用影子讲一个辽宁皮影小故事。"],
  纹样: ["祥云与团花", "7岁 · 12分钟 · 找出纹样里的重复和祝福寓意。"],
  亲子: ["家庭窗花观察", "亲子 · 10分钟 · 一起找家里的对称图案。"]
};

const stories = {
  papercut: {
    title: "辽宁剪纸 · 窗花的故事",
    kicker: "故事学习页",
    name: "小兔子的窗花新衣",
    text:
      "过年前，小兔子想给奶奶的窗户做一件红红的新衣。AI小师傅告诉它：窗花常常用对称的花朵、蝴蝶和祥云表达祝福。小兔子先把纸对折，再剪出半朵花，展开后就变成了一朵完整的团圆花。",
    image: "assets/story-papercut.png"
  },
  festival: {
    title: "传统节日 · 龙舟的故事",
    kicker: "端午主题",
    name: "小小龙舟队旗",
    text:
      "端午节到了，小匠们要设计一面龙舟队旗。浪花代表勇敢前进，鼓点代表团结协作，香囊代表平安祝福。孩子可以把这些元素画在旗子上，做出自己的节日记忆。",
    image: "assets/hero-liaoyun.png"
  },
  shadow: {
    title: "皮影艺术 · 光影的故事",
    kicker: "光影探索",
    name: "会跳舞的小影子",
    text:
      "皮影把人物和动物做成薄薄的影偶，再用灯光照在幕布上。孩子看到的不是普通影子，而是会讲故事的光影朋友。它让传统故事变得像舞台一样生动。",
    image: "assets/workshop-craft.png"
  },
  pattern: {
    title: "吉祥纹样 · 团圆的故事",
    kicker: "纹样观察",
    name: "花纹里的小祝福",
    text:
      "传统纹样常常把花朵、云、水波和小动物组合在一起。重复的线条让画面整齐，对称的图案让人想到团圆。孩子可以从一个小图形开始，拼出自己的祝福纹样。",
    image: "assets/story-papercut.png"
  },
  music: {
    title: "锦州鼓乐 · 节奏的故事",
    kicker: "音乐体验",
    name: "跟着鼓点去赶集",
    text:
      "鼓乐像热闹的脚步声，能把节日气氛一下子唤醒。小匠可以听一段鼓点，画出自己想象中的节奏线条，再把它变成作品里的水波、云纹和花边。",
    image: "assets/hero-liaoyun.png"
  }
};

const storyDetails = {
  papercut: [
    ["传统来源", "辽宁剪纸来自民间生活，常用于春节、婚庆、节日装饰和家庭祝福。它不是只挂在墙上的图案，而是人们把愿望、审美和生活经验剪进纸里。"],
    ["纹样寓意", "花朵象征美好，鱼常与“有余”相连，蝴蝶有灵动与喜悦的意味，祥云和水波纹常表达平安、顺遂与流动的生命力。"],
    ["制作步骤", "先选红纸，再对折或多次折叠；轻轻画出半个图案；沿线剪开；最后展开整理。儿童体验时要使用圆角剪刀，并由家长或老师陪同。"],
    ["儿童体验", "系统把传统知识拆成“看照片、听故事、问AI、做作品、得反馈”的步骤，让孩子从观看者变成小小创作者。"]
  ],
  festival: [
    ["节日来源", "端午、中秋、春节等传统节日来自长期生活习俗，包含团圆、平安、纪念、丰收和亲情等文化主题。"],
    ["常见元素", "龙舟代表团结前进，灯笼代表热闹团圆，香囊寄托平安祝福，月亮和圆形纹样常与家人团聚相连。"],
    ["活动方式", "孩子可以设计龙舟队旗、节日灯笼、香囊纹样或团圆图案，把节日故事变成可展示的手工作品。"],
    ["生活连接", "节日不是遥远知识，而是餐桌、窗户、街巷和家庭活动里的文化记忆。系统会把这些经验变成孩子能理解的任务。"]
  ],
  shadow: [
    ["艺术来源", "皮影戏是一种用影偶、灯光和幕布讲故事的民间艺术。人物在幕后被操纵，影子在幕布上形成表演。"],
    ["光影特点", "皮影重视轮廓、动作和节奏。孩子能直观看到光源、距离和角度怎样改变影子的大小和清晰度。"],
    ["体验步骤", "先观察影偶造型，再尝试移动角色，最后用一句简单故事让角色“动起来”。灯光体验需要老师或家长陪同。"],
    ["教育价值", "皮影把传统故事、视觉艺术和动手操作结合起来，适合训练孩子的观察力、表达力和合作意识。"]
  ],
  pattern: [
    ["纹样来源", "传统纹样来自自然观察和生活愿望，人们把花、云、水、动物和几何形状组合成有节奏的装饰。"],
    ["设计规律", "重复、对称、连续和边框是常见规律。孩子可以从一个小图形开始，复制、旋转、镜像，形成完整图案。"],
    ["寓意表达", "纹样不只是好看，也常表达团圆、平安、丰收和祝福。不同图案组合会形成不同情感。"],
    ["创作任务", "系统会引导孩子选择主题、颜色和排列方式，让他们理解“文化元素怎样变成自己的作品”。"]
  ],
  music: [
    ["文化来源", "地方鼓乐常出现在节庆、民俗活动和集体表演中，用节奏烘托热闹气氛。"],
    ["节奏感知", "孩子可以把鼓点听成短线、长线、波浪线或重复图案，用视觉方式理解音乐节奏。"],
    ["互动方式", "听一段节奏后，孩子可以画出自己的节奏纹样，再把它放进窗花边框、龙舟水波或节日图案里。"],
    ["成长价值", "鼓乐主题能把听觉、动作和图形创作连起来，让非遗学习不只停留在看图和读文字。"]
  ]
};

const qa = [
  {
    keys: ["红色", "窗花"],
    answer:
      "红色在传统节日里常常代表热闹、喜庆和祝福。窗花贴在窗户上，就像给家里送来一份红红的新年问候。"
  },
  {
    keys: ["对称", "图案"],
    answer:
      "对称就是左右或上下看起来很像。剪纸常常先把纸折起来，只剪一半，展开后就会出现完整又整齐的图案。"
  },
  {
    keys: ["题材", "剪纸"],
    answer:
      "剪纸题材很多，有花朵、蝴蝶、鱼、兔子、龙舟、灯笼和祥云。它们常常表达团圆、平安、丰收和祝福。"
  },
  {
    keys: ["装饰", "什么"],
    answer:
      "剪纸可以装饰窗户、门、灯笼、贺卡和节日墙面。在线下创作时，记得让家长或老师帮忙使用剪刀。"
  },
  {
    keys: ["试试", "剪纸"],
    answer:
      "可以从简单窗花开始：选一张红纸，对折，再剪出半朵花或半片叶子。展开时，你会看到一个完整的对称图案。"
  }
];

const templates = {
  window: {
    title: "AI创作提示",
    text: "团花窗花适合用中心对称的花朵和祥云。可以先选主色，再添加小花纹。",
    prompt: "选择图案模板，试试自己的非遗创作。",
    svg: () => `
      <svg viewBox="0 0 500 500" role="img" aria-label="团花窗花图案">
        <g fill="currentColor">
          <circle cx="250" cy="250" r="42"/>
          ${Array.from({ length: 12 }, (_, i) => {
            const angle = i * 30;
            return `<g transform="rotate(${angle} 250 250)">
              <ellipse cx="250" cy="142" rx="28" ry="72"/>
              <circle cx="250" cy="88" r="18"/>
              <path d="M250 178c22 22 44 34 72 39-20 16-44 25-72 25s-52-9-72-25c28-5 50-17 72-39z"/>
            </g>`;
          }).join("")}
          ${Array.from({ length: 8 }, (_, i) => {
            const angle = i * 45 + 22.5;
            return `<g transform="rotate(${angle} 250 250)">
              <path d="M250 84c28 34 42 65 42 94-27-9-55-9-84 0 0-29 14-60 42-94z"/>
              <circle cx="250" cy="70" r="10"/>
            </g>`;
          }).join("")}
          <circle cx="250" cy="250" r="178" fill="none" stroke="currentColor" stroke-width="18"/>
          <circle cx="250" cy="250" r="214" fill="none" stroke="currentColor" stroke-width="10" stroke-dasharray="18 18"/>
        </g>
      </svg>`
  },
  fish: {
    title: "AI创作提示",
    text: "锦鲤纹样可以表达年年有余。试着给鱼尾加上水波纹，让它像在辽河里游动。",
    prompt: "锦鲤纹样已选中，可以换一种颜色看看。",
    svg: () => `
      <svg viewBox="0 0 500 500" role="img" aria-label="锦鲤纹样">
        <g fill="currentColor">
          <path d="M98 256c42-78 137-120 236-86 46 16 74 48 95 84-29 45-70 75-124 87-90 21-170-9-207-85z"/>
          <path d="M342 162c55-58 107-74 132-47-8 44-43 73-96 93z"/>
          <path d="M342 350c55 58 107 74 132 47-8-44-43-73-96-93z"/>
          <circle cx="172" cy="236" r="16" fill="#fff"/>
          <circle cx="176" cy="236" r="7"/>
          <path d="M232 195c26 30 34 70 24 118-25-20-47-24-77-14 25-39 35-72 53-104z" fill="#fff" opacity=".75"/>
          <path d="M282 185c35 46 42 89 18 131 44-14 76-37 103-70-27-30-66-51-121-61z" fill="#fff" opacity=".28"/>
          <path d="M90 256c-30-20-51-45-64-76 46 4 79 23 100 57z"/>
          <path d="M90 256c-30 20-51 45-64 76 46-4 79-23 100-57z"/>
        </g>
      </svg>`
  },
  butterfly: {
    title: "AI创作提示",
    text: "蝴蝶剪影适合左右对称。你可以让两边翅膀一样，也可以加入自己的小圆点。",
    prompt: "蝴蝶模板已选中，试试对称与点状装饰。",
    svg: () => `
      <svg viewBox="0 0 500 500" role="img" aria-label="蝴蝶剪影">
        <g fill="currentColor">
          <ellipse cx="250" cy="250" rx="22" ry="116"/>
          <circle cx="250" cy="126" r="24"/>
          <path d="M236 226C123 92 34 118 54 219c11 59 76 87 166 53 7-3 13-18 16-46z"/>
          <path d="M264 226C377 92 466 118 446 219c-11 59-76 87-166 53-7-3-13-18-16-46z"/>
          <path d="M226 288c-89 3-143 36-146 87-2 44 57 66 112 34 34-20 48-61 34-121z"/>
          <path d="M274 288c89 3 143 36 146 87 2 44-57 66-112 34-34-20-48-61-34-121z"/>
          <circle cx="151" cy="204" r="18" fill="#fff" opacity=".8"/>
          <circle cx="349" cy="204" r="18" fill="#fff" opacity=".8"/>
          <circle cx="160" cy="358" r="14" fill="#fff" opacity=".7"/>
          <circle cx="340" cy="358" r="14" fill="#fff" opacity=".7"/>
        </g>
      </svg>`
  },
  lantern: {
    title: "AI创作提示",
    text: "灯笼可以和祥云、流苏组合。把圆圆的灯身画得饱满，会更有节日气氛。",
    prompt: "节日灯笼模板已选中，适合春节和元宵主题。",
    svg: () => `
      <svg viewBox="0 0 500 500" role="img" aria-label="节日灯笼">
        <g fill="currentColor">
          <rect x="188" y="74" width="124" height="36" rx="12"/>
          <rect x="172" y="390" width="156" height="34" rx="12"/>
          <path d="M250 96c96 0 150 68 150 156s-54 156-150 156-150-68-150-156S154 96 250 96z"/>
          <path d="M250 122c-34 38-52 82-52 130s18 92 52 130c34-38 52-82 52-130s-18-92-52-130z" fill="#fff" opacity=".28"/>
          <path d="M133 183h234v22H133zM119 298h262v22H119z" fill="#fff" opacity=".42"/>
          <path d="M250 424l-22 54h44z"/>
          <path d="M200 444l-18 38h36zM300 444l-18 38h36z"/>
          <circle cx="250" cy="252" r="52" fill="#fff" opacity=".16"/>
        </g>
      </svg>`
  }
};

const parentSuggestions = [
  {
    intro: "孩子最近喜欢剪纸和红色图案，本周可以一起观察窗花里的对称形状。",
    items: ["10分钟亲子小游戏：找一找家里的对称图案", "材料准备：红纸、安全剪刀、胶棒、白纸", "鼓励话术：你发现了花纹的方向，很会观察"]
  },
  {
    intro: "孩子对龙舟和节日故事有兴趣，可以一起做一面小小龙舟队旗。",
    items: ["15分钟亲子任务：画出龙舟、浪花和队旗", "材料准备：彩纸、彩笔、胶棒、圆角剪刀", "鼓励话术：你的队旗有自己的节奏和力量"]
  },
  {
    intro: "孩子愿意问问题，可以把家里的节日物件变成一次小调查。",
    items: ["10分钟亲子观察：找灯笼、窗花、香囊或月饼盒", "材料准备：拍照设备或记录卡", "鼓励话术：你会从生活里发现文化，特别棒"]
  }
];

const toolModes = {
  cut: ["剪纸创作", "剪纸创作模式：选择模板、换颜色、旋转或镜像，完成自己的非遗图案。"],
  color: ["染色体验", "染色体验模式：先选一个图案，再用色盘尝试节日配色。红、金、蓝可以组合出热闹又清爽的感觉。"],
  pattern: ["纹样设计", "纹样设计模式：用重复、对称和边框装饰，让一个小图案长成完整纹样。"],
  gallery: ["我的作品", "作品小舞台：保存后的作品会进入成长记录，也会得到AI鼓励反馈。"]
};

const badgeDetails = {
  初识非遗: "完成第一次故事学习，认识了非遗不只是展品，也可以变成自己的创作任务。",
  剪纸小能手: "完成剪纸主题作品，学会观察对称、花朵和祥云这些常见纹样。",
  创意小达人: "尝试了自己的配色和图案组合，作品里出现了清晰的个人表达。",
  非遗探索家: "已经探索多个主题，能从故事、问答和创作里发现文化线索。",
  染艺新秀: "再完成一次染色体验任务即可解锁。",
  纹样设计师: "再完成两次纹样组合任务即可解锁。",
  传承小使者: "完成一次亲子或课堂展示即可解锁。",
  非遗大师: "持续完成故事、创作、展示和反馈任务后解锁。"
};

let coins = 1200;
let savedWorks = 28;
let rotation = 0;
let mirrored = false;
let parentIndex = 0;
let audioTimer = null;
let deepseekMode = false;
let currentPhotoIndex = 0;
let photoAutoTimer = null;

function showScreen(id) {
  screens.forEach((screen) => {
    screen.classList.toggle("active", screen.id === id);
  });
  navItems.forEach((item) => {
    item.classList.toggle("active", item.dataset.screen === id);
  });
  screenSubtitle.textContent = subtitles[id] || subtitles.home;
}

function showToast(text) {
  toast.textContent = text;
  toast.classList.add("show");
  window.clearTimeout(showToast.timer);
  showToast.timer = window.setTimeout(() => toast.classList.remove("show"), 2200);
}

function showDialog(title, text) {
  document.querySelector("#dialogTitle").textContent = title;
  document.querySelector("#dialogText").textContent = text;
  document.querySelector("#detailDialog").hidden = false;
}

function closeDialog() {
  document.querySelector("#detailDialog").hidden = true;
}

function goFlow(target, action) {
  showScreen(target);
  if (target === "ask") {
    askQuestion("今天推荐的任务可以怎么做？");
  }
  if (action === "feedback") {
    document.querySelector("#feedbackTitle").textContent = "AI作品反馈";
    document.querySelector("#feedbackText").textContent =
      "你的作品里已经有清楚的主题元素。再试着加入一个祥云、水波或小花边，画面会更有非遗味道。";
  }
}

function copyText(text) {
  if (navigator.clipboard && window.isSecureContext) {
    navigator.clipboard.writeText(text).catch(() => {});
  }
}

document.addEventListener("click", (event) => {
  const flowButton = event.target.closest("[data-flow]");
  if (flowButton) {
    goFlow(flowButton.dataset.flow, flowButton.dataset.flowAction);
    return;
  }

  const badgeCard = event.target.closest("[data-badge]");
  if (badgeCard) {
    const name = badgeCard.dataset.badge;
    showDialog(name, badgeDetails[name] || "继续完成任务，就能点亮更多成长记录。");
    return;
  }

  if (event.target.closest("#copyPlan")) {
    const text = document.querySelector("#planCard").innerText;
    copyText(text);
    showToast("活动方案已复制");
    return;
  }

  if (event.target.closest("#summarizePlan")) {
    const title = document.querySelector("#planCard h3")?.textContent || "课堂活动包";
    showDialog("展示摘要", `${title}：以故事导入、文化观察、动手创作和作品展示构成完整课堂闭环，可用于答辩展示或课堂组织。`);
    return;
  }

  const screenButton = event.target.closest("[data-screen]");
  if (screenButton) {
    showScreen(screenButton.dataset.screen);
    return;
  }

  const goButton = event.target.closest("[data-go]");
  if (goButton) {
    showScreen(goButton.dataset.go);
    return;
  }

  const questionCard = event.target.closest("[data-question]");
  if (questionCard) {
    showScreen("ask");
    askQuestion(questionCard.dataset.question);
    return;
  }
});

document.querySelectorAll(".chip").forEach((chip) => {
  chip.addEventListener("click", () => {
    document.querySelectorAll(".chip").forEach((item) => item.classList.remove("active"));
    chip.classList.add("active");
    const [title, copy] = recommendations[chip.dataset.interest];
    document.querySelector("#recommendTitle").textContent = title;
    document.querySelector("#recommendCopy").textContent = copy;
  });
});

document.querySelectorAll(".story-tab").forEach((tab) => {
  tab.addEventListener("click", () => {
    document.querySelectorAll(".story-tab").forEach((item) => item.classList.remove("active"));
    tab.classList.add("active");
    const story = stories[tab.dataset.story];
    document.querySelector("#storyTitle").textContent = story.title;
    document.querySelector("#storyKicker").textContent = story.kicker;
    document.querySelector("#storyName").textContent = story.name;
    document.querySelector("#storyText").textContent = story.text;
    document.querySelector("#storyImage").src = story.image;
    renderStoryDetails(tab.dataset.story);
  });
});

function renderStoryDetails(storyKey) {
  const details = storyDetails[storyKey] || storyDetails.papercut;
  const grid = document.querySelector(".heritage-detail-grid");
  if (!grid) return;
  grid.innerHTML = details
    .map(
      ([title, text], index) => `
        <article>
          <span>${String(index + 1).padStart(2, "0")}</span>
          <h3>${title}</h3>
          <p>${text}</p>
        </article>
      `
    )
    .join("");
}

function setPhotoIndex(index) {
  const slides = Array.from(document.querySelectorAll(".photo-slide"));
  const dots = Array.from(document.querySelectorAll("[data-photo-dot]"));
  const track = document.querySelector("#photoTrack");
  if (!slides.length || !track) return;
  currentPhotoIndex = (index + slides.length) % slides.length;
  slides.forEach((slide, itemIndex) => slide.classList.toggle("active", itemIndex === currentPhotoIndex));
  dots.forEach((dot, itemIndex) => dot.classList.toggle("active", itemIndex === currentPhotoIndex));
  track.scrollTo({ left: slides[currentPhotoIndex].offsetLeft - track.offsetLeft, behavior: "smooth" });
}

function startPhotoAutoPlay() {
  window.clearInterval(photoAutoTimer);
  photoAutoTimer = window.setInterval(() => setPhotoIndex(currentPhotoIndex + 1), 4200);
}

function getAnswer(question) {
  const normalized = question.replace(/\s/g, "");
  const found = qa.find((item) => item.keys.every((key) => normalized.includes(key)));
  const prefix = deepseekMode ? "DeepSeek智能体（知识库安全模式）： " : "";
  if (found) return prefix + found.answer;
  if (normalized.includes("皮影")) {
    return prefix + "皮影是用灯光和影偶讲故事的艺术。小朋友可以把人物放在光前面，让影子在幕布上动起来。";
  }
  if (normalized.includes("龙舟")) {
    return prefix + "龙舟常和端午节有关。它像一条会在水面前进的龙，队员一起划桨，表现团结和勇敢。";
  }
  return prefix + "这个问题很有意思。AI小师傅会先从非遗知识库里找答案，再用小朋友听得懂的话讲出来。你也可以和老师、家长一起继续查找。";
}

function askQuestion(question) {
  const history = document.querySelector("#chatHistory");
  const user = document.createElement("div");
  user.className = "message user";
  user.textContent = question;
  const ai = document.createElement("div");
  ai.className = "message ai";
  ai.textContent = getAnswer(question);
  history.append(user, ai);
  history.scrollTop = history.scrollHeight;
}

document.querySelectorAll("[data-ask]").forEach((button) => {
  button.addEventListener("click", () => {
    document.querySelector("#chatInput").value = button.dataset.ask;
    askQuestion(button.dataset.ask);
  });
});

document.querySelectorAll(".play-button").forEach((button) => {
  button.addEventListener("click", () => {
    const card = button.closest(".audio-card");
    const line = card.querySelector(".audio-line span");
    const time = card.querySelector("small");
    document.querySelectorAll(".audio-card.playing").forEach((item) => {
      if (item !== card) item.classList.remove("playing");
    });
    card.classList.toggle("playing");
    window.clearInterval(audioTimer);
    if (!card.classList.contains("playing")) {
      time.textContent = "已暂停";
      showToast("已暂停播放");
      return;
    }
    let progress = 12;
    line.style.width = `${progress}%`;
    time.textContent = "播放中";
    showToast("正在播放儿童语音讲解");
    audioTimer = window.setInterval(() => {
      progress += 14;
      line.style.width = `${Math.min(progress, 100)}%`;
      if (progress >= 100) {
        window.clearInterval(audioTimer);
        card.classList.remove("playing");
        time.textContent = "播放完成";
      }
    }, 520);
  });
});

document.querySelector(".mic-button").addEventListener("click", () => {
  const input = document.querySelector("#chatInput");
  input.value = "窗花为什么要做成对称的？";
  input.focus();
  showToast("已模拟语音输入");
});

document.querySelector("#toggleAgent").addEventListener("click", () => {
  deepseekMode = !deepseekMode;
  document.querySelector("#agentStatus").textContent = deepseekMode ? "DeepSeek智能体" : "内置AI小师傅";
  document.querySelector("#agentStatus").classList.toggle("active", deepseekMode);
  document.querySelector("#agentOutput").textContent = deepseekMode
    ? "DeepSeek演示模式已开启：回答会标注知识库安全模式。真实上线时请通过后端代理调用，不在前端暴露密钥。"
    : "已切回内置演示问答，适合离线展示。";
  showToast(deepseekMode ? "DeepSeek智能体已开启" : "已切回内置AI小师傅");
});

document.querySelector("#agentTest").addEventListener("click", () => {
  const task = deepseekMode
    ? "DeepSeek任务卡：为8岁儿童生成“端午龙舟队旗”任务，目标是认识龙舟、浪花、队旗和团队合作；时长20分钟；建议先看故事，再画出3个文化元素。"
    : "内置任务卡：选择一个剪纸模板，换一种颜色，保存后获得成长徽章。";
  document.querySelector("#agentOutput").textContent = task;
  askQuestion("请给我生成一个适合今天的非遗创作任务。");
});

document.querySelector("#chatForm").addEventListener("submit", (event) => {
  event.preventDefault();
  const input = document.querySelector("#chatInput");
  const value = input.value.trim();
  if (!value) return;
  askQuestion(value);
  input.value = "";
});

function renderTemplate(name) {
  const template = templates[name];
  document.querySelector("#craftCanvas").innerHTML = template.svg();
  document.querySelector("#feedbackTitle").textContent = template.title;
  document.querySelector("#feedbackText").textContent = template.text;
  document.querySelector("#workshopPrompt").textContent = template.prompt;
  rotation = 0;
  mirrored = false;
  updateCanvasTransform();
}

function updateCanvasTransform() {
  const mirror = mirrored ? -1 : 1;
  document.querySelector("#craftCanvas").style.transform = `scaleX(${mirror}) rotate(${rotation}deg)`;
}

document.querySelectorAll(".template-card").forEach((card) => {
  card.addEventListener("click", () => {
    document.querySelectorAll(".template-card").forEach((item) => item.classList.remove("active"));
    card.classList.add("active");
    renderTemplate(card.dataset.template);
  });
});

document.querySelectorAll(".tool-item").forEach((item) => {
  item.addEventListener("click", () => {
    document.querySelectorAll(".tool-item").forEach((button) => button.classList.remove("active"));
    item.classList.add("active");
    const [title, prompt] = toolModes[item.dataset.tool];
    document.querySelector("#workshopTitle").textContent = title;
    document.querySelector("#workshopPrompt").textContent = prompt;
    document.querySelector("#workStatus").textContent = title;
    if (item.dataset.tool === "color") {
      renderTemplate("lantern");
      document.documentElement.style.setProperty("--craft", "#f47c20");
      document.querySelector("#feedbackText").textContent = "染色体验已开启。试试暖红、金黄和蓝色搭配，观察节日气氛的变化。";
    }
    if (item.dataset.tool === "pattern") {
      renderTemplate("butterfly");
      document.querySelector("#feedbackText").textContent = "纹样设计已开启。左右对称、重复排列和边框装饰会让图案更完整。";
    }
    if (item.dataset.tool === "gallery") {
      document.querySelector("#feedbackTitle").textContent = "作品小舞台";
      document.querySelector("#feedbackText").textContent = `已经保存 ${savedWorks} 个作品。点击保存按钮可以继续加入成长记录。`;
      showDialog("作品小舞台", `当前作品数：${savedWorks}个。最新作品会同步到成长小屋，并获得AI鼓励反馈。`);
    }
  });
});

document.querySelectorAll(".color-dot").forEach((dot) => {
  dot.addEventListener("click", () => {
    document.querySelectorAll(".color-dot").forEach((item) => item.classList.remove("active"));
    dot.classList.add("active");
    document.documentElement.style.setProperty("--craft", dot.dataset.color);
    document.querySelector("#workStatus").textContent = "已换颜色";
    showToast("颜色已更换");
  });
});

document.querySelectorAll(".vertical-actions button").forEach((button) => {
  button.addEventListener("click", () => {
    if (button.dataset.action === "rotate") rotation = (rotation + 30) % 360;
    if (button.dataset.action === "mirror") mirrored = !mirrored;
    if (button.dataset.action === "spark") {
      document.querySelector("#feedbackText").textContent =
        "你添加了新的装饰灵感。试着让小花纹沿着边缘重复出现，作品会更有节奏感。";
    }
    updateCanvasTransform();
    showToast("图案已调整");
  });
});

document.querySelectorAll(".toolbar-button").forEach((button) => {
  button.addEventListener("click", () => {
    const command = button.dataset.command;
    if (command === "save") return;
    document.querySelectorAll(".toolbar-button").forEach((item) => item.classList.remove("active"));
    button.classList.add("active");
    if (command === "undo") {
      rotation = 0;
      mirrored = false;
      updateCanvasTransform();
      document.querySelector("#workStatus").textContent = "已撤销调整";
      showToast("已撤销上一步变化");
    }
    if (command === "pencil") {
      document.querySelector("#workStatus").textContent = "画笔模式";
      showToast("已切换到画笔模式");
    }
    if (command === "eraser") {
      document.querySelector("#workStatus").textContent = "橡皮模式";
      document.querySelector("#feedbackText").textContent = "橡皮模式适合清理多余花纹。原型中会保留作品主体，避免误删。";
      showToast("已切换到橡皮模式");
    }
    if (command === "share") {
      showDialog("分享作品", "作品已生成分享摘要：我完成了一件辽韵非遗纹样作品，里面有对称、配色和自己的创意。");
    }
  });
});

document.querySelector("#saveWork").addEventListener("click", () => {
  coins += 20;
  savedWorks += 1;
  coinCount.textContent = coins;
  document.querySelector("#workCount").textContent = `${savedWorks}个`;
  const levelBar = document.querySelector("#levelBar");
  levelBar.style.width = `${Math.min(100, 72 + (savedWorks - 28) * 3)}%`;
  document.querySelector("#levelText").textContent = `${860 + (savedWorks - 28) * 20} / 1200`;
  document.querySelector("#feedbackTitle").textContent = "作品反馈";
  document.querySelector("#feedbackText").textContent =
    "你完成了一个清晰的非遗纹样作品。图案里有对称、重复和自己的配色，已经可以放进作品小舞台啦。";
  showToast("作品已保存，获得20星币！");
});

document.querySelectorAll("[data-growth-tab]").forEach((button) => {
  button.addEventListener("click", () => {
    document.querySelectorAll("[data-growth-tab]").forEach((item) => item.classList.remove("active"));
    button.classList.add("active");
    const nextPath = document.querySelector(".next-path");
    if (button.dataset.growthTab === "record") {
      nextPath.innerHTML = '<strong>下一步推荐</strong><p>完成“端午龙舟队旗”任务，可获得“节日故事家”徽章。</p><button class="primary-action" type="button" data-screen="workshop">去完成</button>';
    }
    if (button.dataset.growthTab === "badge") {
      nextPath.innerHTML = '<strong>勋章说明</strong><p>点亮的勋章可以查看获得原因，灰色勋章会提示解锁条件。</p><button class="primary-action" type="button" data-screen="story">继续探索</button>';
    }
    if (button.dataset.growthTab === "stage") {
      nextPath.innerHTML = `<strong>作品小舞台</strong><p>当前已保存 ${savedWorks} 个作品。最新作品：团花窗花练习。</p><button class="primary-action" type="button" data-screen="workshop">再做一个</button>`;
    }
    showToast("成长视图已切换");
  });
});

document.querySelector("#refreshParent").addEventListener("click", () => {
  parentIndex = (parentIndex + 1) % parentSuggestions.length;
  const suggestion = parentSuggestions[parentIndex];
  document.querySelector("#parentAdvice").textContent = suggestion.intro;
  document.querySelector("#parentList").innerHTML = suggestion.items.map((item) => `<li>${item}</li>`).join("");
  showToast("亲子建议已更新");
});

document.querySelector("#startParent").addEventListener("click", () => {
  showScreen("workshop");
  document.querySelector("#feedbackTitle").textContent = "亲子共创任务";
  document.querySelector("#feedbackText").textContent = "请和家长一起选择一个图案，先观察对称和颜色，再完成自己的窗花或队旗。";
});

document.querySelector("#generatePlan").addEventListener("click", () => {
  const age = document.querySelector("#ageSelect").value;
  const theme = document.querySelector("#themeSelect").value;
  const time = document.querySelector("#timeSelect").value;
  const mode = document.querySelector("#modeSelect").value;
  const planCard = document.querySelector("#planCard");
  const title = theme === "端午龙舟" ? "小小龙舟设计师" : theme === "皮影故事" ? "光影故事小剧场" : "小小窗花设计师";
  const focus = theme === "皮影故事" ? "认识光影叙事和角色动作" : theme === "端午龙舟" ? "认识节日习俗、龙舟纹样与团队合作" : "认识剪纸对称与吉祥寓意";
  planCard.innerHTML = `
    <h3>${title}</h3>
    <p>对象：${age}儿童 · 时长：${time} · 形式：${mode}</p>
    <p>活动目标：${focus}，完成一件可以展示的儿童非遗作品。</p>
    <ol>
      <li>故事导入：用3分钟讲一个主题小故事。</li>
      <li>观察任务：找出作品中的颜色、形状和文化元素。</li>
      <li>创作任务：分步骤完成${theme}主题作品。</li>
      <li>展示反馈：每个孩子说出一个自己最喜欢的设计。</li>
    </ol>
    <strong>安全提醒：涉及剪刀、胶水或灯光设备时，请在家长或老师陪伴下完成。</strong>
    <div class="plan-actions">
      <button class="soft-action compact-action" id="copyPlan" type="button">复制方案</button>
      <button class="primary-action compact-action" id="summarizePlan" type="button">生成展示摘要</button>
    </div>
  `;
  showToast("教师活动包已生成");
});

document.querySelector("#dialogClose").addEventListener("click", closeDialog);
document.querySelector("#dialogConfirm").addEventListener("click", closeDialog);
document.querySelector("#detailDialog").addEventListener("click", (event) => {
  if (event.target.id === "detailDialog") closeDialog();
});

document.querySelector("#photoPrev")?.addEventListener("click", () => {
  setPhotoIndex(currentPhotoIndex - 1);
  startPhotoAutoPlay();
});

document.querySelector("#photoNext")?.addEventListener("click", () => {
  setPhotoIndex(currentPhotoIndex + 1);
  startPhotoAutoPlay();
});

document.querySelectorAll("[data-photo-dot]").forEach((dot) => {
  dot.addEventListener("click", () => {
    setPhotoIndex(Number(dot.dataset.photoDot));
    startPhotoAutoPlay();
  });
});

const photoTrack = document.querySelector("#photoTrack");
if (photoTrack) {
  photoTrack.addEventListener(
    "wheel",
    (event) => {
      if (Math.abs(event.deltaY) <= Math.abs(event.deltaX)) return;
      event.preventDefault();
      photoTrack.scrollLeft += event.deltaY;
      const slides = Array.from(document.querySelectorAll(".photo-slide"));
      const closest = slides.reduce(
        (best, slide, index) => {
          const distance = Math.abs(slide.offsetLeft - photoTrack.scrollLeft - photoTrack.offsetLeft);
          return distance < best.distance ? { index, distance } : best;
        },
        { index: currentPhotoIndex, distance: Infinity }
      );
      currentPhotoIndex = closest.index;
      slides.forEach((slide, itemIndex) => slide.classList.toggle("active", itemIndex === currentPhotoIndex));
      document.querySelectorAll("[data-photo-dot]").forEach((dot, itemIndex) => dot.classList.toggle("active", itemIndex === currentPhotoIndex));
      startPhotoAutoPlay();
    },
    { passive: false }
  );
  photoTrack.addEventListener("mouseenter", () => window.clearInterval(photoAutoTimer));
  photoTrack.addEventListener("mouseleave", startPhotoAutoPlay);
}

renderTemplate("window");
renderStoryDetails("papercut");
setPhotoIndex(0);
startPhotoAutoPlay();
