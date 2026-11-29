const content = {
  "zh-Hans": {
    name: "莊迺彙", alternateName: "庄乃汇", biography: "来自台湾，目前在厦门大学法学院读本科。",
    focus: "关注环境法与国际法，也参与生命关怀教育。", backTop: "回到顶部",
    labels: ["关于我", "学术研究", "法律实践", "课堂之外"],
    controls: ["页面导航", "语言", "切换至浅色模式", "切换至深色模式"],
    images: ["庄乃汇的个人照片", "动感单车课堂", "车轮上的节拍微信小程序码"],
    scan: "微信扫码查看「车轮上的节拍」",
    research: [
      ["生成式人工智能能耗信息披露的规范构造——以价值链上的信息控制为中心", "2026 · 工作论文"],
      ["气候变化语境下的环境人权", "2025 · 学年论文"],
      ["企业监管义务刑事化的中国路径", "大学生创新训练项目"],
    ],
    practice: [
      ["厦门市思明区人民检察院", "2026 年 6–8 月 · 检察实习生"],
      ["北京德恒（珠海）律师事务所", "2026 年 1–2 月 · 法律实习生"],
    ],
    cv: "简历", lifeLabels: ["公益与倡导", "校园参与", "个人兴趣"],
    life: [
      ["生命关怀教育与志愿服务", "宁夏海原夏令营 · 行动亚洲二十周年活动"],
      ["动物福利与国际兽医交流", "西安 · 苏州"],
      ["厦门大学法学院学生会文娱部副部长", "演出筹备与现场协调"],
      ["班级心理委员", "同伴支持与班级活动"],
      ["可持续生活倡导", "「植物先行」青年讨论会 · 校园主题分享"],
      ["音乐与运动", "钢琴 · 二胡 · 截拳道 · 网球"],
      ["厦门大学健身社社长", "动感单车与「车轮上的节拍」"],
    ],
  },
  "zh-Hant": {
    name: "莊迺彙", alternateName: "庄乃汇", biography: "來自台灣，目前在廈門大學法學院讀大學部。",
    focus: "關注環境法與國際法，也參與生命關懷教育。", backTop: "回到頂部",
    labels: ["關於我", "學術研究", "法律實務", "課堂之外"],
    controls: ["頁面導覽", "語言", "切換至淺色模式", "切換至深色模式"],
    images: ["莊迺彙的個人照片", "飛輪課程", "車輪上的節拍微信小程式碼"],
    scan: "用微信掃描「車輪上的節拍」",
    research: [
      ["生成式人工智慧能耗資訊揭露的規範構造——以價值鏈上的資訊控制為中心", "2026 · 工作論文"],
      ["氣候變遷脈絡下的環境人權", "2025 · 學年論文"],
      ["企業監管義務刑事化的中國路徑", "大學生創新訓練計畫"],
    ],
    practice: [
      ["廈門市思明區人民檢察院", "2026 年 6–8 月 · 檢察實習生"],
      ["北京德恆（珠海）律師事務所", "2026 年 1–2 月 · 法律實習生"],
    ],
    cv: "履歷", lifeLabels: ["公益與倡議", "校園參與", "個人興趣"],
    life: [
      ["生命關懷教育與志工服務", "寧夏海原夏令營 · 行動亞洲二十週年活動"],
      ["動物福利與國際獸醫交流", "西安 · 蘇州"],
      ["廈門大學法學院學生會文娛部副部長", "演出籌備與現場協調"],
      ["班級心理委員", "同儕支持與班級活動"],
      ["永續生活倡議", "「植物先行」青年討論會 · 校園主題分享"],
      ["音樂與運動", "鋼琴 · 二胡 · 截拳道 · 網球"],
      ["廈門大學健身社社長", "飛輪課程與「車輪上的節拍」"],
    ],
  },
  en: {
    name: "Naihui Chuang", alternateName: "莊迺彙", biography: "I am from Taiwan and currently study law as an undergraduate at Xiamen University.",
    focus: "I am interested in environmental and international law and also take part in life education programs.", backTop: "Back to top",
    labels: ["About me", "Academic research", "Legal practice", "Beyond class"],
    controls: ["Page navigation", "Language", "Switch to light mode", "Switch to dark mode"],
    images: ["Portrait of Naihui Chuang", "Indoor cycling class", "WeChat mini program code for Rhythm on Wheels"],
    scan: "Scan in WeChat to open Rhythm on Wheels",
    research: [
      ["Energy Disclosure for Generative AI: Information Control Across the Value Chain", "2026 · Working paper"],
      ["Environmental Human Rights in the Context of Climate Change", "2025 · Undergraduate research paper"],
      ["Approaches to Criminalizing Corporate Oversight Duties in China", "Undergraduate innovation project"],
    ],
    practice: [
      ["Siming District People's Procuratorate, Xiamen", "Jun–Aug 2026 · Prosecution intern"],
      ["DeHeng Law Offices, Zhuhai", "Jan–Feb 2026 · Legal intern"],
    ],
    cv: "CV", lifeLabels: ["Volunteering and advocacy", "Campus involvement", "Interests"],
    life: [
      ["Life education and volunteering", "Haiyuan summer camp · ACTAsia's twentieth anniversary"],
      ["Animal welfare and veterinary exchange", "Xi'an · Suzhou"],
      ["Deputy Head of Arts and Entertainment, Law Student Union", "Event planning and coordination"],
      ["Class Wellbeing Representative", "Peer support and class activities"],
      ["Sustainable Living", "Plant Forward youth discussion · Campus talk"],
      ["Music and Sport", "Piano · Erhu · Jeet Kune Do · Tennis"],
      ["President, Xiamen University Fitness Association", "Indoor cycling and Rhythm on Wheels"],
    ],
  },
};

const ids = ["about", "research", "practice", "life"];
const byId = (id) => document.getElementById(id);
const language = byId("language");
const theme = byId("theme");

function loadPreference(key, fallback) {
  try {
    return localStorage.getItem(key) || fallback;
  } catch {
    return fallback;
  }
}

function savePreference(key, value) {
  try {
    localStorage.setItem(key, value);
  } catch {
    // Some browsers restrict storage for locally opened files.
  }
}

function element(tag, value, className) {
  const node = document.createElement(tag);
  node.textContent = value;
  if (className) node.className = className;
  return node;
}

function setThemeLabel(light, dark) {
  const label = document.documentElement.dataset.theme === "dark" ? light : dark;
  theme.setAttribute("aria-label", label);
  theme.title = label;
}

function renderEntries(section, entries, headingTag) {
  section.querySelector(".entries").replaceChildren(...entries.map(([title, metadata]) => {
    const article = element("article", "");
    article.append(element(headingTag, title), element("p", metadata, "meta"));
    return article;
  }));
}

function render(locale) {
  const copy = content[locale];
  document.documentElement.lang = locale;
  document.title = copy.name;
  byId("brand").textContent = copy.name;
  for (const id of ["name", "biography", "focus", "scan"]) {
    byId(id).textContent = copy[id];
  }
  byId("cv-label").textContent = copy.cv;
  byId("back-top-label").textContent = copy.backTop;
  language.querySelectorAll("button").forEach(button => {
    button.setAttribute("aria-pressed", String(button.dataset.language === locale));
  });
  byId("alternate-name").textContent = locale === "en" ? copy.alternateName : `（${copy.alternateName}）`;
  const [navLabel, languageLabel, light, dark] = copy.controls;
  byId("nav").setAttribute("aria-label", navLabel);
  language.setAttribute("aria-label", languageLabel);
  setThemeLabel(light, dark);
  byId("nav").replaceChildren(...ids.map((id, index) => {
    const link = element("a", copy.labels[index]);
    link.href = "#" + id;
    return link;
  }));
  ids.slice(1).forEach((id, index) => {
    const section = byId(id);
    section.querySelector("h2").textContent = copy.labels[index + 1];
    if (id !== "life") renderEntries(section, copy[id], "h3");
  });
  const [education, animals, arts, wellbeing, sustainability, interests, cycling] = copy.life;
  const volunteering = byId("volunteering");
  const campus = byId("campus");
  const hobbies = byId("interests");
  [volunteering, campus, hobbies].forEach((group, index) => {
    group.querySelector("h3").textContent = copy.lifeLabels[index];
  });
  renderEntries(volunteering, [education, animals, sustainability], "h4");
  renderEntries(campus, [cycling, arts, wellbeing], "h4");
  hobbies.querySelector(".interest-list").textContent = interests[1];
  document.querySelectorAll("main img").forEach((img, index) => { img.alt = copy.images[index]; });
}

const savedLanguage = loadPreference("naihui-preview-language", "zh-Hans");
let currentLanguage = Object.hasOwn(content, savedLanguage) ? savedLanguage : "zh-Hans";
document.documentElement.dataset.theme = loadPreference("naihui-preview-theme", "light") === "dark" ? "dark" : "light";
render(currentLanguage);

language.addEventListener("click", event => {
  const button = event.target.closest("button[data-language]");
  if (!button) return;
  currentLanguage = button.dataset.language;
  savePreference("naihui-preview-language", currentLanguage);
  render(currentLanguage);
});
const header = document.querySelector(".bar");
new ResizeObserver(() => {
  document.documentElement.style.setProperty("--header-height", header.offsetHeight + "px");
}).observe(header);
theme.addEventListener("click", () => {
  const next = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
  document.documentElement.dataset.theme = next;
  savePreference("naihui-preview-theme", next);
  setThemeLabel(...content[currentLanguage].controls.slice(2, 4));
});
