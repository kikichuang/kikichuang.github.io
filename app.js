function retryImage(img) {
  if (img.dataset.retried) return;
  img.dataset.retried = "true";
  const retry = () => {
    const url = new URL(img.src);
    url.searchParams.set("retry", "1");
    img.src = url.href;
  };
  if (navigator.onLine) setTimeout(retry, 1000);
  else window.addEventListener("online", retry, { once: true });
}

document.querySelectorAll("img").forEach(img => {
  img.addEventListener("error", () => retryImage(img));
  if (img.complete && !img.naturalWidth) retryImage(img);
});

const content = {
  "zh-Hans": {
    name: "莊迺彙", alternateName: "庄乃汇", biography: "来自台湾，目前就读于厦门大学法学院。",
    focus: "关注环境法与国际法，也参与生命关怀教育。", backTop: "回到顶部",
    labels: ["关于我", "学术研究", "法律与涉外实践", "课堂之外"],
    controls: ["页面导航", "语言", "切换至浅色模式", "切换至深色模式"],
    images: ["庄乃汇的个人照片", "动感单车课堂", "车轮上的节拍微信小程序码"],
    scan: "微信扫码查看「车轮上的节拍」",
    research: [
      ["生成式人工智能能耗信息披露的规范构造——以价值链上的信息控制为中心", "2026 · 工作论文"],
      ["气候变化语境下的环境人权", "2025 · 学年论文"],
      ["企业监管义务刑事化的中国路径", "2024 · 大学生创新训练项目"],
    ],
    practice: [
      ["厦门市思明区人民检察院", "2026 年 6–8 月 · 检察实习生"],
      ["北京德恒（珠海）律师事务所", "2026 年 1–2 月 · 法律实习生"],
    ],
    cv: "简历",
    lifeLabels: ["生命关怀与公益", "校园活动", "音乐与运动"],
    lifeNotes: ["在宁夏海原夏令营参与生命关怀教育，也曾在校园与同学分享可持续生活议题。", "2025年7月至2026年7月担任厦门大学健身社社长，组织动感单车朋辈课堂及跨年、毕业专场。线上社群扩展至6个，累计覆盖近1470名学员，团队发展至22人。带领团队开发「车轮上的节拍」小程序。", "喜欢弹钢琴、拉二胡，也练截拳道、打网球。"],
    photoCaptions: ["在宁夏海原夏令营讲授生命关怀教育", "向参营学员讲授同理心专题课程", "在西安动物福利兽医工作坊，会后与世界小动物兽医师协会（WASAVA）主席合影", "在行动亚洲二十周年活动上分享生命关怀教育经历", "与国际志愿者共同主持活动", "获颁「生命关怀下一代行动奖」"],
    cyclingCaption: "在台上进行动感单车教学",
    teamCaption: "与单车队老师、同学合影（二排左二）",
    fair: ["第25届中国国际投资贸易洽谈会·海联会客厅", "2025 年 9 月 · 翻译志愿者", "为「英国专业服务赋能中企出海」主题活动提供现场口译，协助中英嘉宾交流与商务对接。", "投洽会海联会客厅活动合影（左三）"],
    book: ["参与团结出版社教学指导手册《学会共处：同理心与慎辨性思维的养成》的翻译，负责主题二「有感知能力的生命体」及相关资料的整理与编译。", "《学会共处：同理心与慎辨性思维的养成》封面", "节选自《学会共处：同理心与慎辨性思维的养成》"],
  },
  "zh-Hant": {
    name: "莊迺彙", alternateName: "庄乃汇", biography: "來自台灣，目前就讀於廈門大學法學院。",
    focus: "關注環境法與國際法，也參與生命關懷教育。", backTop: "回到頂部",
    labels: ["關於我", "學術研究", "法律與涉外實務", "課堂之外"],
    controls: ["頁面導覽", "語言", "切換至淺色模式", "切換至深色模式"],
    images: ["莊迺彙的個人照片", "飛輪課程", "車輪上的節拍微信小程式碼"],
    scan: "用微信掃描「車輪上的節拍」",
    research: [
      ["生成式人工智慧能耗資訊揭露的規範構造——以價值鏈上的資訊控制為中心", "2026 · 工作論文"],
      ["氣候變遷脈絡下的環境人權", "2025 · 學年論文"],
      ["企業監管義務刑事化的中國路徑", "2024 · 大學生創新訓練計畫"],
    ],
    practice: [
      ["廈門市思明區人民檢察院", "2026 年 6–8 月 · 檢察實習生"],
      ["北京德恆（珠海）律師事務所", "2026 年 1–2 月 · 法律實習生"],
    ],
    cv: "履歷",
    lifeLabels: ["生命關懷與公益", "校園活動", "音樂與運動"],
    lifeNotes: ["在寧夏海原夏令營參與生命關懷教育，也曾在校園與同學分享永續生活議題。", "2025年7月至2026年7月擔任廈門大學健身社社長，組織飛輪同儕課程及跨年、畢業專場。線上社群擴展至6個，累計涵蓋近1470名學員，團隊發展至22人。帶領團隊開發「車輪上的節拍」小程式。", "喜歡彈鋼琴、拉二胡，也練截拳道、打網球。"],
    photoCaptions: ["在寧夏海原夏令營講授生命關懷教育", "向參營學員講授同理心專題課程", "在西安動物福利獸醫工作坊，會後與世界小動物獸醫師協會（WASAVA）主席合影", "在行動亞洲二十週年活動上分享生命關懷教育經歷", "與國際志工共同主持活動", "獲頒「生命關懷下一代行動獎」"],
    cyclingCaption: "在台上進行飛輪教學",
    teamCaption: "與單車隊老師、同學合影（第二排左二）",
    fair: ["第25屆中國國際投資貿易洽談會・海聯會客廳", "2025 年 9 月 · 翻譯志工", "為「英國專業服務賦能中企出海」主題活動提供現場口譯，協助中英來賓交流與商務對接。", "投洽會海聯會客廳活動合影（左三）"],
    book: ["參與團結出版社教學指導手冊《學會共處：同理心與慎辨性思維的養成》的翻譯，負責主題二「有感知能力的生命體」及相關資料的整理與編譯。", "《学会共处：同理心与慎辨性思维的养成》封面", "節選自《学会共处：同理心与慎辨性思维的养成》"],
  },
  en: {
    name: "Naihui Chuang", alternateName: "莊迺彙", biography: "I am from Taiwan and currently study at Xiamen University School of Law.",
    focus: "I am interested in environmental and international law and also take part in life education programs.", backTop: "Back to top",
    labels: ["About me", "Academic research", "Legal and international experience", "Beyond class"],
    controls: ["Page navigation", "Language", "Switch to light mode", "Switch to dark mode"],
    images: ["Portrait of Naihui Chuang", "Indoor cycling class", "WeChat mini program code for Rhythm on Wheels"],
    scan: "Scan in WeChat to open Rhythm on Wheels",
    research: [
      ["Energy Disclosure for Generative AI: Information Control Across the Value Chain", "2026 · Working paper"],
      ["Environmental Human Rights in the Context of Climate Change", "2025 · Undergraduate research paper"],
      ["Approaches to Criminalizing Corporate Oversight Duties in China", "2024 · Undergraduate innovation project"],
    ],
    practice: [
      ["Siming District People's Procuratorate, Xiamen", "Jun–Aug 2026 · Prosecution intern"],
      ["DeHeng Law Offices, Zhuhai", "Jan–Feb 2026 · Legal intern"],
    ],
    cv: "CV",
    lifeLabels: ["Life education and volunteering", "Campus activities", "Music and sports"],
    lifeNotes: ["Activities include teaching at the Haiyuan summer camp in Ningxia and discussing sustainable living with fellow students on campus.", "From July 2025 to July 2026, Naihui served as president of the Xiamen University Fitness Association and organized peer-led indoor cycling classes and special events for New Year and graduation. The online community expanded to six groups and reached nearly 1,470 participants in total, while the team grew to 22 members. Naihui led the team in developing the Rhythm on Wheels mini program.", "Naihui enjoys playing the piano and erhu, practicing Jeet Kune Do, and playing tennis."],
    photoCaptions: ["Teaching life education at the Haiyuan summer camp in Ningxia", "Teaching an empathy lesson to camp participants", "With the president of the World Small Animal Veterinary Association (WASAVA) after the veterinary animal welfare workshop in Xi'an", "Sharing experiences in life education at ACTAsia's 20th anniversary event", "Co-hosting the event with international volunteers", "Receiving the Caring for Life Next Generation Action Award"],
    cyclingCaption: "Teaching an indoor cycling class on stage",
    teamCaption: "With the cycling team’s instructors and students (second row, second from left)",
    fair: ["25th China International Fair for Investment and Trade · Hailian Global Lounge", "Sep 2025 · Volunteer interpreter", "Provided on-site interpreting for a session on UK professional services for Chinese companies expanding overseas, supporting exchanges and business introductions between Chinese and UK guests.", "Group photo at the Hailian Global Lounge event (third from left)"],
    book: ["Volunteered as a translator for Learning to Live Together: Developing Empathy and Critical Thinking, a teaching guide published by Tuanjie Press. Translated Theme 2, “Sentient Beings,” and helped organise and compile supporting materials.", "Cover of 《学会共处：同理心与慎辨性思维的养成》", "Excerpt from 《学会共处：同理心与慎辨性思维的养成》"],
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
  const schoolName = locale === "zh-Hans" ? "厦门大学法学院" : "廈門大學法學院";
  const schoolStart = copy.biography.indexOf(schoolName);
  if (schoolStart >= 0) {
    const school = element("span", schoolName, "biography-school");
    byId("biography").replaceChildren(
      copy.biography.slice(0, schoolStart),
      school,
      copy.biography.slice(schoolStart + schoolName.length)
    );
  }
  byId("cv-label").textContent = copy.cv;
  byId("cycling-caption").textContent = copy.cyclingCaption;
  byId("team-caption").textContent = copy.teamCaption;
  const [fairTitle, fairMeta, fairDescription, fairCaption] = copy.fair;
  byId("fair-title").textContent = fairTitle;
  byId("fair-meta").textContent = fairMeta;
  byId("fair-description").textContent = fairDescription;
  byId("fair-caption").textContent = fairCaption;
  byId("book-description").textContent = copy.book[0];
  byId("book-caption").textContent = copy.book[1];
  byId("book-acknowledgements-caption").textContent = copy.book[2];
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
    const heading = section.querySelector("h2");
    const label = copy.labels[index + 1];
    if (id === "practice" && locale.startsWith("zh")) {
      const split = label.indexOf("涉外");
      heading.replaceChildren(label.slice(0, split), document.createElement("wbr"),
        element("span", label.slice(split), "heading-phrase"));
    } else {
      heading.textContent = label;
    }
    if (id !== "life") renderEntries(section, copy[id], "h3");
  });
  const groups = ["volunteering", "campus", "interests"];
  groups.forEach((id, index) => {
    const group = byId(id);
    group.querySelector("h3").textContent = copy.lifeLabels[index];
    group.querySelector("p").textContent = copy.lifeNotes[index];
  });
  document.querySelectorAll("#volunteering > .life-photos figcaption").forEach((caption, index) => {
    caption.textContent = copy.photoCaptions[index];
  });
  document.querySelectorAll(".portrait, #cycling-photo, #cycling-code").forEach((img, index) => {
    img.alt = copy.images[index];
  });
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
