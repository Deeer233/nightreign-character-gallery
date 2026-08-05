const characters = [
  {
    id: "wylder",
    nameZh: "追踪者",
    nameEn: "Wylder",
    role: "近战 / 均衡",
    tags: ["近战", "均衡"],
    portrait: "assets/images/wylder.png",
    shortBio: "能力全面、上手稳定的渡夜者，以钩爪拉开战斗节奏，也能在绝境中多撑一次。",
    story: "追踪者像是被风暴和家族记忆推着向前的流浪战士。他身上保留着部族战士的直觉，也背负着守护亲族的遗憾；进入利姆维尔德后，他把这种执念转化成最朴素的战斗方式：贴近、救援、再用铁桩打穿夜的核心。",
    abilities: [
      { name: "被动：第六感", text: "可在一次致命伤中幸存，适合承担开路与救场职责。" },
      { name: "战技：钩爪射击", text: "射出钩爪牵引敌人，或快速把自己拉向大型目标与地形。" },
      { name: "大招：猛攻铁桩", text: "蓄力发射爆裂铁桩，对单体和大型敌人都有很高压制力。" }
    ],
    sources: [
      { label: "Bandai Namco - Wylder", url: "https://en.bandainamcoent.eu/elden-ring/elden-ring-nightreign/characters/wylder" },
      { label: "Game8 - Journal Entries", url: "https://game8.co/games/Elden-Ring-Nightreign/archives/528119" }
    ]
  },
  {
    id: "guardian",
    nameZh: "守护者",
    nameEn: "Guardian",
    role: "防御 / 支援",
    tags: ["近战", "支援"],
    portrait: "assets/images/guardian.png",
    shortBio: "以巨盾与羽翼守住队伍阵线，是最擅长硬接危险攻势的前排角色。",
    story: "守护者的存在感不像猎手，而像一面有生命的墙。他的背景围绕誓约、庇护与牺牲展开，战斗方式也继承了这种信念：稳住脚步、替同伴承受压力，再用羽翼掀起能改变战场的风。",
    abilities: [
      { name: "被动：钢铁守卫", text: "举盾扎稳后获得更强防御，适合面对高压连段。" },
      { name: "战技：旋风", text: "拍动羽翼制造旋风，可扰乱近身敌人与小型飞行物。" },
      { name: "大招：救赎之翼", text: "跃起后俯冲，在落点附近展开保护区域，兼具救援与控场价值。" }
    ],
    sources: [
      { label: "Bandai Namco - Guardian", url: "https://en.bandainamcoent.eu/elden-ring/elden-ring-nightreign/characters/guardian" },
      { label: "Game8 - Journal Entries", url: "https://game8.co/games/Elden-Ring-Nightreign/archives/528119" }
    ]
  },
  {
    id: "ironeye",
    nameZh: "铁眼",
    nameEn: "Ironeye",
    role: "远程 / 标记",
    tags: ["远程", "支援"],
    portrait: "assets/images/ironeye.png",
    shortBio: "冷静的弓手与刺客，靠观察、标记和破防箭完成精确处决。",
    story: "铁眼的故事更接近暗处的职业杀手：沉默、克制、习惯把情绪压进瞄准线。他以观察来定义世界，也以标记来决定敌人的死法；在夜幕笼罩的战场里，他往往不是最显眼的人，却能让队伍抓住最短的一瞬破绽。",
    abilities: [
      { name: "被动：鹰眼", text: "更容易从敌人身上发现可取得物品，提升探索收益。" },
      { name: "战技：标记", text: "用匕首制造临时弱点，让队伍集中火力。" },
      { name: "大招：一箭", text: "射出高速强箭，无视防御并对关键目标造成爆发伤害。" }
    ],
    sources: [
      { label: "Bandai Namco - Ironeye", url: "https://en.bandainamcoent.eu/elden-ring/elden-ring-nightreign/characters/ironeye" },
      { label: "Game8 - Journal Entries", url: "https://game8.co/games/Elden-Ring-Nightreign/archives/528119" }
    ]
  },
  {
    id: "duchess",
    nameZh: "女爵",
    nameEn: "Duchess",
    role: "近战 / 回避",
    tags: ["近战", "支援"],
    portrait: "assets/images/duchess.png",
    shortBio: "以连续闪避和时间回响作战的敏捷角色，能让刚发生的伤害再次上演。",
    story: "女爵带着贵族、盗影与祭司般的多重影子。她不像重甲战士那样正面承压，而是把危险切成一段段短暂的瞬间：躲过刀锋，重演刚刚发生的伤害，再让自己和同伴从敌人的视线中消失。",
    abilities: [
      { name: "被动：华丽身段", text: "在攻击与闪避节奏合适时，可以连续回避并保持机动。" },
      { name: "战技：重演", text: "将近期发生的战斗结果重演，对附近敌人追加伤害。" },
      { name: "大招：终幕", text: "遮蔽自身与周围同伴，使敌人难以锁定队伍。" }
    ],
    sources: [
      { label: "Bandai Namco - Duchess", url: "https://en.bandainamcoent.eu/elden-ring/elden-ring-nightreign/characters/duchess" },
      { label: "Game8 - Journal Entries", url: "https://game8.co/games/Elden-Ring-Nightreign/archives/528119" }
    ]
  },
  {
    id: "raider",
    nameZh: "无赖",
    nameEn: "Raider",
    role: "近战 / 重武器",
    tags: ["近战"],
    portrait: "assets/images/raider.png",
    shortBio: "海上豪杰型前排，擅长巨大武器、反击架势与墓碑地形。",
    story: "无赖的背景带着海风、荣誉和失去同伴后的重量。他习惯用最直接的方式回应威胁：迎着攻击站住、把痛楚转化成反击，再把墓碑钉入地面，像把旧日船队的纪念碑立在战场中央。",
    abilities: [
      { name: "被动：斗士决意", text: "承受伤害会强化反击表现，使用反击时不易被击倒。" },
      { name: "战技：反击", text: "进入架势降低伤害，并以重击让敌人后退。" },
      { name: "大招：墓碑楔柱", text: "召唤巨大墓碑，可制造落脚点、阻挡路线并干扰大型敌人。" }
    ],
    sources: [
      { label: "Bandai Namco - Raider", url: "https://en.bandainamcoent.eu/elden-ring/elden-ring-nightreign/characters/raider" },
      { label: "Game8 - Journal Entries", url: "https://game8.co/games/Elden-Ring-Nightreign/archives/528119" }
    ]
  },
  {
    id: "recluse",
    nameZh: "隐士",
    nameEn: "Recluse",
    role: "魔法 / 诅咒",
    tags: ["魔法"],
    portrait: "assets/images/recluse.png",
    shortBio: "以元素残渣与禁忌血歌作战的高技巧法术角色，爆发依赖观察与收集。",
    story: "隐士像是把孤独炼成了咒术的人。她在边缘处学习被主流拒绝的知识，战斗时收集敌人的属性残留，再将其调成能刺穿弱点的魔法。她的大招带有禁忌意味，也暗示她与血、灵魂和诅咒之间的牵连。",
    abilities: [
      { name: "被动：元素防护", text: "发现并收集属性残渣，用来回复专注值。" },
      { name: "战技：魔法调酒", text: "组合目标留下的属性残渣，释放针对弱点的魔法弹。" },
      { name: "大招：魂血之歌", text: "吟唱禁忌血歌，为附近敌人烙下血印并扩大团队输出窗口。" }
    ],
    sources: [
      { label: "Bandai Namco - Recluse", url: "https://en.bandainamcoent.eu/elden-ring/elden-ring-nightreign/characters/recluse" },
      { label: "Game8 - Journal Entries", url: "https://game8.co/games/Elden-Ring-Nightreign/archives/528119" }
    ]
  },
  {
    id: "executor",
    nameZh: "执行者",
    nameEn: "Executor",
    role: "近战 / 反制",
    tags: ["近战"],
    portrait: "assets/images/executor.png",
    shortBio: "持咒刀的受刑战士，靠精准招架唤醒活刃，并能化为熔炉野兽。",
    story: "执行者背负的是判决、咒刃与无法摆脱的兽性。他的刀不是单纯武器，更像一项刑罚；不断格挡、不断接近临界点后，活着的刀刃才真正显形。他的终极姿态则把这种压抑彻底释放成原初野兽。",
    abilities: [
      { name: "被动：坚韧", text: "从异常状态中恢复后，获得攻击与精力回复强化。" },
      { name: "战技：咒剑", text: "拔出咒刀进行弹反，连续成功后可发动更强活刃攻击。" },
      { name: "大招：熔炉百相：兽", text: "化身原初野兽，用特殊攻击消耗大招槽并持续压制敌人。" }
    ],
    sources: [
      { label: "Bandai Namco - Executor", url: "https://en.bandainamcoent.eu/elden-ring/elden-ring-nightreign/characters/executor" },
      { label: "Game8 - Journal Entries", url: "https://game8.co/games/Elden-Ring-Nightreign/archives/528119" }
    ]
  },
  {
    id: "revenant",
    nameZh: "复仇者",
    nameEn: "Revenant",
    role: "召唤 / 支援",
    tags: ["魔法", "支援"],
    portrait: "assets/images/revenant.png",
    shortBio: "复仇女士的灵魂，能召唤家族亡灵并让队伍短暂跨过死亡边界。",
    story: "复仇者的故事核心是复仇，以及无法真正离开的家。她以竖琴唤回海伦、弗雷德里克与塞巴斯蒂安这些家族灵体，让他们以不同方式协助作战。她看似脆弱，却能在最危险的瞬间让自己、同伴与家族幽影一同拒绝死亡。",
    abilities: [
      { name: "被动：死灵术", text: "可唤起敌人的短暂幽魂协助作战，并引爆尸体造成伤害。" },
      { name: "战技：召唤灵体", text: "演奏竖琴召唤家族成员，分别承担敏捷、强壮或保护方向的职责。" },
      { name: "大招：不朽行军", text: "释放复仇怒意，使自身和附近同伴短暂不死，并强化家族灵体。" }
    ],
    sources: [
      { label: "Bandai Namco - Revenant", url: "https://en.bandainamcoent.eu/elden-ring/elden-ring-nightreign/characters/revenant" },
      { label: "Game8 - Journal Entries", url: "https://game8.co/games/Elden-Ring-Nightreign/archives/528119" }
    ]
  },
  {
    id: "scholar",
    nameZh: "学者",
    nameEn: "Scholar",
    role: "DLC / 支援 / 奥术",
    tags: ["支援", "DLC"],
    portrait: "assets/images/scholar.png",
    shortBio: "The Forsaken Hollows DLC 角色；以观察、道具升级和禁忌知识为队伍创造优势。",
    story: "学者是行走在交界地之间的求知者，与海罗达斯学派相连，身上还带着异常老化的病症。他并非靠纯粹体魄取胜，而是把战场当成研究对象：观察敌人、记录样本、升级道具，再用禁忌书页把伤害和治疗编织到同一张网里。",
    abilities: [
      { name: "被动：袋中工艺", text: "能携带更多道具，并通过使用同类道具提升其效果等级。" },
      { name: "战技：解析", text: "用单片眼镜观察目标，累积分析进度并留下能产生不同效果的灵性符号。" },
      { name: "大招：共融", text: "散开禁忌书页串联目标，使敌人共享伤害，也能治疗被串联的盟友。" }
    ],
    sources: [
      { label: "Bandai Namco - Scholar", url: "https://en.bandainamcoent.eu/elden-ring/elden-ring-nightreign/characters/scholar" },
      { label: "Bandai Namco - Scholar / Undertaker DLC", url: "https://en.bandainamcoent.eu/elden-ring/news/elden-ring-nightreign-meet-the-new-nightfarers-scholar-and-undertaker" },
      { label: "Eldenpedia - Scholar", url: "https://eldenring.wiki.gg/wiki/Nightreign%3AScholar" }
    ]
  },
  {
    id: "undertaker",
    nameZh: "送葬者",
    nameEn: "Undertaker",
    role: "DLC / 近战 / 信仰",
    tags: ["近战", "DLC"],
    portrait: "assets/images/undertaker.png",
    shortBio: "The Forsaken Hollows DLC 角色；被命令讨伐夜王的女修院长，以信仰和黑暗力量高速处刑。",
    story: "送葬者是一名被赋予斩杀夜王使命的女修院长。她的外表带着仪式感，战斗却凶狠而迅捷：以力量和信仰压上前线，借黑暗攻击激活处刑时机，再从体内抽出诡异骨刺，像审判一样贯向目标。",
    abilities: [
      { name: "被动：汇流", text: "同伴发动大招或部分敌人释放黑暗攻击时，可获得额外大招发动机会。" },
      { name: "战技：入神", text: "进入黑暗驱动的强化状态，提升机动、韧性与连续攻击威力。" },
      { name: "大招：可憎咒骨", text: "抽出体内骨刺高速冲向目标，可追击空中敌人并造成强力一击。" }
    ],
    sources: [
      { label: "Bandai Namco - Undertaker", url: "https://en.bandainamcoent.eu/elden-ring/elden-ring-nightreign/characters/undertaker" },
      { label: "Bandai Namco - Scholar / Undertaker DLC", url: "https://en.bandainamcoent.eu/elden-ring/news/elden-ring-nightreign-meet-the-new-nightfarers-scholar-and-undertaker" },
      { label: "Eldenpedia - Undertaker", url: "https://eldenring.wiki.gg/wiki/Nightreign%3AUndertaker" }
    ]
  }
];

const grid = document.querySelector("#character-grid");
const count = document.querySelector("#character-count");
const filterButtons = document.querySelectorAll(".filter-button");
const panel = document.querySelector("#detail-panel");
const panelTitle = document.querySelector("#panel-title");
const panelSubtitle = document.querySelector("#panel-subtitle");
const panelRole = document.querySelector("#panel-role");
const panelStory = document.querySelector("#panel-story");
const panelImage = document.querySelector("#panel-image");
const panelAbilities = document.querySelector("#panel-abilities");
const panelSources = document.querySelector("#panel-sources");

let activeFilter = "all";
let lastFocusedCard = null;

function renderCards() {
  const visible = characters.filter((character) => {
    return activeFilter === "all" || character.tags.includes(activeFilter);
  });

  count.textContent = `${visible.length} / ${characters.length}`;
  grid.innerHTML = visible.map(createCardMarkup).join("");

  grid.querySelectorAll(".character-card").forEach((card) => {
    card.addEventListener("click", () => openPanel(card.dataset.id));
  });
}

function createCardMarkup(character) {
  const tags = character.tags.map((tag) => `<span class="tag">${tag}</span>`).join("");

  return `
    <button class="character-card" type="button" data-id="${character.id}">
      <div class="card-image">
        <img src="${character.portrait}" alt="${character.nameZh} ${character.nameEn} 官方角色图">
        <div class="tag-row">${tags}</div>
      </div>
      <div class="card-body">
        <div>
          <h3>${character.nameZh}</h3>
          <span class="english-name">${character.nameEn}</span>
        </div>
        <p class="ability-pill">${character.role}</p>
        <p class="short-bio">${character.shortBio}</p>
      </div>
    </button>
  `;
}

function openPanel(id) {
  const character = characters.find((item) => item.id === id);
  if (!character) return;

  lastFocusedCard = document.activeElement;
  panelTitle.textContent = `${character.nameZh} / ${character.nameEn}`;
  panelSubtitle.textContent = character.tags.includes("DLC") ? "The Forsaken Hollows" : "Nightfarer";
  panelRole.textContent = character.role;
  panelStory.textContent = character.story;
  panelImage.src = character.portrait;
  panelImage.alt = `${character.nameZh} ${character.nameEn} 官方角色图`;
  panelAbilities.innerHTML = character.abilities.map((ability) => `
    <section class="ability">
      <h3>${ability.name}</h3>
      <p>${ability.text}</p>
    </section>
  `).join("");
  panelSources.innerHTML = character.sources.map((source) => `
    <li><a href="${source.url}" target="_blank" rel="noreferrer">${source.label}</a></li>
  `).join("");

  panel.classList.add("open");
  panel.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
  document.querySelector(".panel-close").focus();
}

function closePanel() {
  panel.classList.remove("open");
  panel.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";

  if (lastFocusedCard && typeof lastFocusedCard.focus === "function") {
    lastFocusedCard.focus();
  }
}

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    activeFilter = button.dataset.filter;
    filterButtons.forEach((item) => item.classList.toggle("active", item === button));
    renderCards();
  });
});

document.querySelectorAll("[data-close-panel]").forEach((element) => {
  element.addEventListener("click", closePanel);
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && panel.classList.contains("open")) {
    closePanel();
  }
});

renderCards();
