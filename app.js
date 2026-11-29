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
    showcaseSpecs: [
      { label: "엔진", value: "6.4 L HEMI V8" },
      { label: "최고출력", value: "485 hp" },
      { label: "구동 방식", value: "전륜 · 후륜 (세대별 상이)" },
      { label: "차체 유형", value: "패스트백 · 해치백 · 세단" }
    ],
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

function photoCredit(model) {
  return `사진: <a href="${model.photoPage}" target="_blank" rel="noopener noreferrer">${model.creator}</a> · <a href="${model.licenseUrl}" target="_blank" rel="noopener noreferrer">${model.license}</a>`;
}

const grid = document.querySelector("#model-grid");
const visibleCount = document.querySelector("#visible-count");
const filters = document.querySelectorAll(".filter-button");
const dialog = document.querySelector("#model-dialog");
const deckStage = document.querySelector("#deck-stage");
const deckSlideContent = document.querySelector("#deck-slide-content");
const deckDots = document.querySelector("#deck-dots");
const deckSlideCount = document.querySelector("#deck-slide-count");
const deckProgressBar = document.querySelector("#deck-progress-bar");
const deckFooterCount = document.querySelector("#deck-footer-count");
const deckFooterProgressBar = document.querySelector("#deck-footer-progress-bar");
const deckPrevious = document.querySelector(".deck-prev");
const deckNext = document.querySelector(".deck-next");
const scrollRevealObserver = "IntersectionObserver" in window
  ? new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add("is-revealed");
      observer.unobserve(entry.target);
    });
  }, { rootMargin: "0px 0px -7% 0px", threshold: 0.08 })
  : null;
let activeModel = null;
let activeSlide = 0;
let isTransitioning = false;
let transitionToken = 0;
let swipeOrigin = null;

function observeScrollReveal(elements) {
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  [...elements].forEach((element, index) => {
    element.classList.add("scroll-reveal");
    element.style.setProperty("--reveal-delay", `${(index % 3) * 65}ms`);
    if (!scrollRevealObserver || reduceMotion) {
      element.classList.add("is-revealed");
      return;
    }
    scrollRevealObserver.observe(element);
  });
}

const heroScrollIndicator = document.querySelector("#hero-scroll-indicator");
let heroScrollIndicatorTimer;

function dismissHeroScrollIndicator() {
  if (!heroScrollIndicator || heroScrollIndicator.classList.contains("is-hidden")) return;
  heroScrollIndicator.classList.add("is-hidden");
  window.removeEventListener("scroll", dismissHeroScrollIndicator);
  window.clearTimeout(heroScrollIndicatorTimer);
}

if (heroScrollIndicator) {
  if (window.scrollY > 0) {
    dismissHeroScrollIndicator();
  } else {
    window.addEventListener("scroll", dismissHeroScrollIndicator, { passive: true });
    heroScrollIndicatorTimer = window.setTimeout(dismissHeroScrollIndicator, 6500);
  }
}

function renderHeroDetails(model) {  const total = String(models.length).padStart(2, "0");
  document.querySelector("#hero-watermark").textContent = model.name.toUpperCase();
  document.querySelector("#hero-current-index").textContent = model.number;
  document.querySelector("#hero-total-count").textContent = total;
  document.querySelector("#hero-caption-model").textContent = model.name.toUpperCase();
  document.querySelector("#hero-caption-index").textContent = `MODEL ${model.number}`;
  document.querySelector("#hero-specs").innerHTML = model.showcaseSpecs
    .map(({ label, value }) => `<div class="hero-spec"><dt>${label}</dt><dd>${value}</dd></div>`)
    .join("");

  const currentLink = document.querySelector(`.hero-feature-link[data-model="${model.number}"]`);
  currentLink?.classList.add("is-current");
  currentLink?.setAttribute("aria-current", "true");
}

function renderModels(filter = "all") {
  grid.querySelectorAll(".scroll-reveal").forEach((element) => scrollRevealObserver?.unobserve(element));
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
  observeScrollReveal(grid.querySelectorAll(".model-card"));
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
  activeModel = models.find((item) => item.number === link.dataset.model);
  if (!activeModel) return;
  activeSlide = 0;
  isTransitioning = true;
  renderPresentationSlide();
  if (!dialog.open) dialog.showModal();
  completeSlideEntrance();
});

function updatePresentationControls() {
  const story = modelStories[activeModel.name];
  deckStage.setAttribute("aria-busy", String(isTransitioning));
  deckPrevious.disabled = isTransitioning || activeSlide === 0;
  deckNext.disabled = isTransitioning || activeSlide === story.slides.length - 1;
  deckDots.querySelectorAll("button").forEach((button) => {
    button.disabled = isTransitioning;
  });
}

function renderPresentationSlide(direction = 1) {
  const story = modelStories[activeModel.name];
  if (!story) throw new Error(`Missing presentation content for ${activeModel.name}`);
  const slide = story.slides[activeSlide];
  const slideNumber = String(activeSlide + 1).padStart(2, "0");

  if (slide.type === "cover") {
    deckSlideContent.innerHTML = `
      <section class="deck-slide deck-cover" aria-roledescription="slide">
        <div class="deck-cover-copy">
          <p class="deck-eyebrow">${slide.kicker}</p>
          <h2 class="deck-cover-title">${slide.title}</h2>
          <p class="deck-cover-strap">${slide.strap}</p>
          <p class="deck-lead">${slide.lead}</p>
          <div class="deck-tags">${slide.tags.map((tag) => `<span>${tag}</span>`).join("")}</div>
          <p class="deck-period">${activeModel.period} <span>/</span> ${activeModel.label}</p>
        </div>
        <figure class="deck-cover-art">
          <img src="${activeModel.photo}" alt="${activeModel.name} 실제 차량 사진">
          <figcaption class="photo-credit">${photoCredit(activeModel)}</figcaption>
          <span class="deck-cover-index">${activeModel.number} / 07</span>
        </figure>
      </section>
    `;
  } else if (slide.type === "timeline") {
    deckSlideContent.innerHTML = `
      <section class="deck-slide deck-content-slide deck-timeline-slide" aria-roledescription="slide">
        <header class="deck-slide-heading">
          <p class="deck-eyebrow">${slide.kicker}</p>
          <h2>${slide.title}</h2>
          <p class="deck-lead">${slide.lead}</p>
        </header>
        <ol class="deck-timeline">
          ${slide.events.map((event) => `
            <li>
              <span class="timeline-year">${event.year}</span>
              <div><h3>${event.title}</h3><p>${event.body}</p></div>
            </li>
          `).join("")}
        </ol>
      </section>
    `;
  } else if (slide.type === "closing") {
    deckSlideContent.innerHTML = `
      <section class="deck-slide deck-content-slide deck-closing-slide" aria-roledescription="slide">
        <div class="deck-closing-copy">
          <p class="deck-eyebrow">${slide.kicker}</p>
          <h2>${slide.title}</h2>
          <p class="deck-lead">${slide.lead}</p>
        </div>
        <ol class="deck-summary-list">
          ${slide.points.map((point, index) => `<li><span>0${index + 1}</span><p>${point}</p></li>`).join("")}
        </ol>
        <div class="deck-source-row">
          <p>대표 모델 아카이브 · 연식과 시장에 따라 세부 사양은 달라질 수 있습니다.</p>
          <a href="${story.source}" target="_blank" rel="noopener noreferrer">모델 연혁 참고 <span aria-hidden="true">↗</span></a>
        </div>
      </section>
    `;
  } else {
    deckSlideContent.innerHTML = `
      <section class="deck-slide deck-content-slide deck-chapter-slide" aria-roledescription="slide">
        <header class="deck-slide-heading">
          <p class="deck-eyebrow">${slide.kicker}</p>
          <h2>${slide.title}</h2>
          <p class="deck-lead">${slide.lead}</p>
        </header>
        <div class="deck-card-grid">
          ${slide.cards.map((card, index) => `
            <article class="deck-info-card">
              <span class="deck-card-index">0${index + 1}</span>
              <p class="deck-card-label">${card.label}</p>
              <h3>${card.title}</h3>
              <p>${card.body}</p>
            </article>
          `).join("")}
        </div>
        <div class="deck-slide-watermark" aria-hidden="true">${activeModel.name.toUpperCase()}</div>
      </section>
    `;
  }

  document.querySelector("#dialog-title").textContent = activeModel.name;
  const slideCount = String(story.slides.length).padStart(2, "0");
  const progress = `${slideNumber} / ${slideCount}`;
  const progressWidth = `${((activeSlide + 1) / story.slides.length) * 100}%`;
  deckSlideCount.textContent = `${progress} · ${activeModel.name.toUpperCase()}`;
  deckFooterCount.textContent = progress;
  deckProgressBar.style.width = progressWidth;
  deckFooterProgressBar.style.width = progressWidth;
  deckDots.innerHTML = story.slides.map((_, index) => `
    <button class="deck-dot${index === activeSlide ? " is-active" : ""}" type="button"
      data-slide-index="${index}" aria-label="슬라이드 ${index + 1} 보기"${index === activeSlide ? ' aria-current="step"' : ""}>
      <span>${String(index + 1).padStart(2, "0")}</span>
    </button>
  `).join("");
  const currentSlide = deckSlideContent.firstElementChild;
  currentSlide.classList.add("is-entering");
  currentSlide.style.setProperty("--slide-direction", String(direction));
  const revealSelectors = [
    ".deck-eyebrow",
    ".deck-cover-title",
    ".deck-cover-strap",
    ".deck-slide-heading h2",
    ".deck-closing-copy h2",
    ".deck-lead",
    ".deck-tags",
    ".deck-period",
    ".deck-info-card",
    ".deck-timeline li",
    ".deck-summary-list li",
    ".deck-source-row",
    ".deck-cover-art .photo-credit"
  ].join(", ");
  currentSlide.querySelectorAll(revealSelectors).forEach((element, index) => {
    element.classList.add("deck-reveal");
    element.style.setProperty("--reveal-index", String(index));
  });
  updatePresentationControls();
  deckStage.scrollTop = 0;
}

function removeSlideEntrance(element) {
  if (!element) return;
  element.classList.remove("is-entering");
  element.style.removeProperty("--slide-direction");
  element.querySelectorAll(".deck-reveal").forEach((reveal) => {
    reveal.classList.remove("deck-reveal");
    reveal.style.removeProperty("--reveal-index");
  });
}

function cancelSlideTransition() {
  transitionToken += 1;
  isTransitioning = false;
  deckStage.querySelectorAll(".deck-slide-leaving").forEach((slide) => {
    slide.getAnimations({ subtree: true }).forEach((animation) => animation.cancel());
    slide.remove();
  });
  const enteringSlide = deckSlideContent.firstElementChild;
  if (enteringSlide) {
    enteringSlide.getAnimations({ subtree: true }).forEach((animation) => animation.cancel());
    removeSlideEntrance(enteringSlide);
  }
  deckStage.setAttribute("aria-busy", "false");
}

function completeSlideEntrance(leavingSlide = null) {
  const enteringSlide = deckSlideContent.firstElementChild;
  const token = ++transitionToken;
  const animations = [
    ...enteringSlide.getAnimations({ subtree: true }),
    ...(leavingSlide ? leavingSlide.getAnimations({ subtree: true }) : [])
  ];

  const finish = () => {
    if (token !== transitionToken) return;
    leavingSlide?.remove();
    removeSlideEntrance(enteringSlide);
    isTransitioning = false;
    updatePresentationControls();
  };

  if (animations.length === 0) {
    finish();
    return;
  }
  Promise.all(animations.map((animation) => animation.finished.catch(() => {}))).then(finish);
}

function goToPresentationSlide(index) {
  if (!activeModel || isTransitioning) return;
  const story = modelStories[activeModel.name];
  const nextSlide = Math.max(0, Math.min(index, story.slides.length - 1));
  if (nextSlide === activeSlide) return;
  const direction = Math.sign(nextSlide - activeSlide);
  const currentSlide = deckSlideContent.firstElementChild;
  const leavingSlide = currentSlide.cloneNode(true);
  leavingSlide.classList.remove("is-entering");
  leavingSlide.classList.add("deck-slide-leaving");
  leavingSlide.setAttribute("aria-hidden", "true");
  leavingSlide.inert = true;
  leavingSlide.style.setProperty("--slide-direction", String(direction));
  deckStage.append(leavingSlide);

  isTransitioning = true;
  activeSlide = nextSlide;
  renderPresentationSlide(direction);
  completeSlideEntrance(leavingSlide);
}

deckPrevious.addEventListener("click", () => goToPresentationSlide(activeSlide - 1));
deckNext.addEventListener("click", () => goToPresentationSlide(activeSlide + 1));
deckDots.addEventListener("click", (event) => {
  const button = event.target.closest("[data-slide-index]");
  if (button) goToPresentationSlide(Number(button.dataset.slideIndex));
});
deckStage.addEventListener("pointerdown", (event) => {
  if (event.pointerType !== "touch" && event.pointerType !== "pen") return;
  if (event.target.closest("a, button")) return;
  swipeOrigin = { x: event.clientX, y: event.clientY };
});
deckStage.addEventListener("pointerup", (event) => {
  if (!swipeOrigin) return;
  const deltaX = event.clientX - swipeOrigin.x;
  const deltaY = event.clientY - swipeOrigin.y;
  swipeOrigin = null;
  if (Math.abs(deltaX) < 48 || Math.abs(deltaX) < Math.abs(deltaY) * 1.25) return;
  goToPresentationSlide(activeSlide + (deltaX < 0 ? 1 : -1));
});
deckStage.addEventListener("pointercancel", () => {
  swipeOrigin = null;
});
dialog.addEventListener("keydown", (event) => {
  if (!activeModel || event.altKey || event.ctrlKey || event.metaKey) return;
  if (event.key === "ArrowRight" || event.key === "PageDown") {
    event.preventDefault();
    goToPresentationSlide(activeSlide + 1);
  } else if (event.key === "ArrowLeft" || event.key === "PageUp") {
    event.preventDefault();
    goToPresentationSlide(activeSlide - 1);
  } else if (event.key === "Home") {
    event.preventDefault();
    goToPresentationSlide(0);
  } else if (event.key === "End") {
    event.preventDefault();
    goToPresentationSlide(modelStories[activeModel.name].slides.length - 1);
  }
});

document.querySelector(".deck-close").addEventListener("click", () => dialog.close());
dialog.addEventListener("close", cancelSlideTransition);
dialog.addEventListener("click", (event) => {
  if (event.target === dialog) dialog.close();
});

function staggerHeroTitle() {
  const title = document.querySelector("#hero-title");
  const lines = [...title.querySelectorAll(".hero-title-line")];
  title.setAttribute("aria-label", lines.map((line) => line.textContent).join(" "));

  lines.forEach((line, lineIndex) => {
    line.style.setProperty("--line-delay", `${lineIndex * 110}ms`);
  });
}

staggerHeroTitle();
renderHeroDetails(models[0]);
renderModels();
observeScrollReveal(document.querySelectorAll(".section-heading, .catalog-toolbar, .catalog-note, .archive-banner"));
