const models = [
  {
    name: "Charger",
    category: "performance",
    label: "PERFORMANCE",
    period: "1960s — 2020s",
    description: "닷지의 이름을 대표해 온 퍼포먼스 모델. 시대에 따라 세단과 쿠페 등 다양한 형태로 진화하며 강렬한 존재감을 이어왔습니다.",
    short: "시대를 넘나들며 진화해 온 닷지의 대표 퍼포먼스 모델.",
    photo: "assets/charger-cutout.webp",
    photoPage: "https://commons.wikimedia.org/wiki/File:Dodge_Charger_Hirschaid-20220709-RM-113717.jpg",
    creator: "Ermell",
    license: "CC BY-SA 4.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
    number: "01"
  },
  {
    name: "Challenger",
    category: "performance",
    label: "MUSCLE",
    period: "1970s — 2020s",
    description: "긴 보닛과 넓은 차체, 고전적인 머슬카 비율로 잘 알려진 쿠페. 미국 퍼포먼스카의 향수를 상징하는 이름입니다.",
    short: "클래식한 비율과 존재감으로 사랑받은 머슬 쿠페.",
    photo: "assets/challenger-cutout.webp",
    photoPage: "https://commons.wikimedia.org/wiki/File:Dodge_Challenger_SRT8_(2015)_Hirschaid-20220709-RM-120221.jpg",
    creator: "Ermell",
    license: "CC BY-SA 4.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
    number: "02"
  },
  {
    name: "Durango",
    category: "suv",
    label: "SUV",
    period: "1990s — 2020s",
    description: "넉넉한 공간과 힘 있는 인상을 함께 담아낸 SUV. 일상과 장거리 이동을 아우르는 실용성을 지향합니다.",
    short: "공간 활용과 퍼포먼스를 함께 추구한 SUV.",
    photo: "assets/durango-cutout.webp",
    photoPage: "https://commons.wikimedia.org/wiki/File:Dodge_Durango_SRT_Hellcat_MYLE_Festival_2025_DSC_9644.jpg",
    creator: "Alexander Migl",
    license: "CC BY-SA 4.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
    number: "03"
  },
  {
    name: "Hornet",
    category: "suv",
    label: "CROSSOVER",
    period: "2020s",
    description: "도심형 감각과 스포티한 디자인을 앞세운 컴팩트 크로스오버. 닷지 라인업의 새로운 세대를 보여주는 모델입니다.",
    short: "스포티한 감각을 더한 컴팩트 크로스오버.",
    photo: "assets/hornet-cutout.webp",
    photoPage: "https://commons.wikimedia.org/wiki/File:2023_Dodge_Hornet_GT_in_Blu_Bayou,_Front_Left,_05-14-2023.jpg",
    creator: "Elise240SX",
    license: "CC BY-SA 4.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
    number: "04"
  },
  {
    name: "Viper",
    category: "performance",
    label: "SPORTS CAR",
    period: "1990s — 2010s",
    description: "낮고 넓은 차체와 독특한 실루엣으로 기억되는 미국 스포츠카. 순수한 주행 감각을 내세운 상징적인 모델입니다.",
    short: "독보적인 실루엣으로 기억되는 미국 스포츠카.",
    photo: "assets/viper-cutout.webp",
    photoPage: "https://commons.wikimedia.org/wiki/File:1994_Dodge_Viper.jpg",
    creator: "ArildV",
    license: "CC BY-SA 4.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
    number: "05"
  },
  {
    name: "Dart",
    category: "heritage",
    label: "HERITAGE",
    period: "1960s — 2010s",
    description: "여러 세대에 걸쳐 소형차부터 컴팩트 세단까지 다양한 모습으로 선보인 이름. 실용적인 닷지를 떠올리게 합니다.",
    short: "시대에 따라 다양한 모습으로 이어진 컴팩트 모델.",
    photo: "assets/dart-cutout.webp",
    photoPage: "https://commons.wikimedia.org/wiki/File:Dodge_Dart_1972_in_Margarita_Island.jpg",
    creator: "Wilfredor",
    license: "CC0 1.0",
    licenseUrl: "https://creativecommons.org/publicdomain/zero/1.0/",
    number: "06"
  },
  {
    name: "Caravan",
    category: "heritage",
    label: "FAMILY",
    period: "1980s — 2020s",
    description: "미니밴 대중화의 흐름을 이끈 이름 중 하나. 넓은 실내와 가족 중심의 실용성을 상징하는 모델입니다.",
    short: "가족을 위한 실용적인 미니밴의 대표 이름.",
    photo: "assets/caravan-cutout.webp",
    photoPage: "https://commons.wikimedia.org/wiki/File:2011_Dodge_Grand_Caravan_Mainstreet_--_02-17-2011.jpg",
    creator: "IFCAR",
    license: "Public domain",
    licenseUrl: "https://commons.wikimedia.org/wiki/Commons:Public_domain",
    number: "07"
  }
];

const categoryNames = {
  performance: "퍼포먼스",
  suv: "SUV",
  heritage: "헤리티지"
};

function photoCredit(model) {
  return `사진: <a href="${model.photoPage}" target="_blank" rel="noopener noreferrer">${model.creator}</a> · <a href="${model.licenseUrl}" target="_blank" rel="noopener noreferrer">${model.license}</a>`;
}

const grid = document.querySelector("#model-grid");
const visibleCount = document.querySelector("#visible-count");
const filters = document.querySelectorAll(".filter-button");
const dialog = document.querySelector("#model-dialog");

function renderModels(filter = "all") {
  const shownModels = models.filter((model) => filter === "all" || model.category === filter);
  grid.innerHTML = shownModels.map((model) => `
    <article class="model-card">
      <div class="card-art">
        <span class="card-number">${model.number} / 07</span>
        <span class="card-category">${model.label}</span>
        <img class="model-photo" src="${model.photo}" alt="${model.name} 실제 차량 사진" loading="lazy">
        <span class="photo-credit">${photoCredit(model)}</span>
      </div>
      <div class="card-body">
        <div class="card-title-row"><h3 class="card-title">${model.name}</h3><span class="card-period">${model.period}</span></div>
        <p class="card-description">${model.short}</p>
        <a class="card-link" href="#model-${model.number}" data-model="${model.number}" aria-label="${model.name} 상세 정보 보기">모델 자세히 보기 <span aria-hidden="true">↗</span></a>
      </div>
    </article>
  `).join("");
  visibleCount.textContent = String(shownModels.length).padStart(2, "0");
}

filters.forEach((button) => {
  button.addEventListener("click", () => {
    filters.forEach((filterButton) => {
      const active = filterButton === button;
      filterButton.classList.toggle("is-active", active);
      filterButton.setAttribute("aria-pressed", String(active));
    });
    renderModels(button.dataset.filter);
  });
});

document.addEventListener("click", (event) => {
  const link = event.target.closest("[data-model]");
  if (!link) return;
  event.preventDefault();
  const model = models.find((item) => item.number === link.dataset.model);
  if (!model) return;
  const dialogImage = document.querySelector("#dialog-art img");
  dialogImage.src = model.photo;
  dialogImage.alt = `${model.name} 실제 차량 사진`;
  document.querySelector("#dialog-credit").innerHTML = photoCredit(model);
  document.querySelector("#dialog-category").textContent = `${categoryNames[model.category]} / ${model.label}`;
  document.querySelector("#dialog-title").textContent = model.name;
  document.querySelector("#dialog-period").textContent = model.period;
  document.querySelector("#dialog-description").textContent = model.description;
  dialog.showModal();
});

document.querySelector(".dialog-close").addEventListener("click", () => dialog.close());
dialog.addEventListener("click", (event) => {
  if (event.target === dialog) dialog.close();
});

function staggerHeroTitle() {
  const title = document.querySelector("#hero-title");
  const lines = [...title.querySelectorAll(".hero-title-line")];
  title.setAttribute("aria-label", lines.map((line) => line.textContent).join(" "));

  lines.forEach((line, lineIndex) => {
    const characters = Array.from(line.textContent);
    const fragment = document.createDocumentFragment();
    line.setAttribute("aria-hidden", "true");

    characters.forEach((character, characterIndex) => {
      const span = document.createElement("span");
      span.className = "stagger-char";
      span.textContent = character === " " ? "\u00a0" : character;
      span.style.setProperty("--stagger-delay", `${(0.1 + lineIndex * 0.2 + characterIndex * 0.035).toFixed(3)}s`);
      fragment.append(span);
    });

    line.replaceChildren(fragment);
  });
}

staggerHeroTitle();
renderModels();
