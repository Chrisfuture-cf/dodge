const models = [
  {
    name: "Charger",
    category: "performance",
    label: "PERFORMANCE",
    period: "1966–1978 · 1982–1987 · 2006–2023 · 2024–현재",
    bodyType: "쿠페 · 해치백 · 세단 · 패스트백",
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
    specification: {
      year: "2020",
      trim: "Charger Scat Pack 392",
      engine: "392 HEMI V8 · 6.4 L",
      output: "485 hp",
      drivetrain: "자료에 명시되지 않음",
      body: "4도어 세단",
      note: "제원은 2020년 공식 자료 기준이며, 대표 이미지는 2021년 R/T Scat Pack입니다. 연식과 트림이 다른 자료를 구분해 표시합니다.",
      sourceLabel: "2020 Dodge Charger / Charger SRT Fact Sheet",
      sourceUrl: "https://media.stellantisnorthamerica.com/newsrelease.do?id=21026&mid=1"
    },
    number: "01"
  },
  {
    name: "Challenger",
    category: "muscle",
    label: "MUSCLE",
    period: "1970–1974 · 1978–1983 · 2008–2023",
    bodyType: "쿠페 · 컨버터블",
    description: "긴 보닛과 넓은 차체, 고전적인 머슬카 비율로 잘 알려진 쿠페. 미국 퍼포먼스카의 향수를 상징하는 이름입니다.",
    short: "클래식한 비율과 존재감으로 사랑받은 머슬 쿠페.",
    photo: "assets/challenger-cutout.webp",
    photoPage: "https://commons.wikimedia.org/wiki/File:Dodge_Challenger_SRT8_(2015)_Hirschaid-20220709-RM-120221.jpg",
    creator: "Ermell",
    license: "CC BY-SA 4.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
    specification: {
      year: "2015",
      trim: "Challenger SRT 392",
      engine: "392 HEMI V8 · 6.4 L",
      output: "485 hp",
      drivetrain: "자료에 명시되지 않음",
      body: "2도어 쿠페",
      note: "공식 자료는 2015 Challenger SRT 392 기준입니다. 이미지 파일명에는 SRT8로 표기되어 있어 트림 명칭을 구분했습니다.",
      sourceLabel: "2015 Dodge Challenger SRT 공식 발표",
      sourceUrl: "https://media.stellantisnorthamerica.com/newsrelease.do?id=15670&mid=1"
    },
    number: "02"
  },
  {
    name: "Durango",
    category: "suv",
    label: "SUV",
    period: "1998–2003 · 2004–2009 · 2011–현재",
    bodyType: "3열 SUV",
    description: "넉넉한 공간과 힘 있는 인상을 함께 담아낸 SUV. 일상과 장거리 이동을 아우르는 실용성을 지향합니다.",
    short: "공간 활용과 퍼포먼스를 함께 추구한 SUV.",
    photo: "assets/durango-cutout.webp",
    photoPage: "https://commons.wikimedia.org/wiki/File:Dodge_Durango_SRT_Hellcat_MYLE_Festival_2025_DSC_9644.jpg",
    creator: "Alexander Migl",
    license: "CC BY-SA 4.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
    specification: {
      year: "2025",
      trim: "Durango SRT Hellcat",
      engine: "슈퍼차저 6.2 L HEMI V8",
      output: "710 hp",
      drivetrain: "AWD",
      body: "3열 SUV",
      note: "연식·트림이 확인되는 2025년 공식 팩트 시트 기준입니다.",
      sourceLabel: "2025 Dodge Durango / Durango SRT Fact Sheet",
      sourceUrl: "https://media.stellantisnorthamerica.com/newsrelease.do?id=26396&mid=1"
    },
    number: "03"
  },
  {
    name: "Hornet",
    category: "crossover",
    label: "CROSSOVER",
    period: "2023–2025",
    bodyType: "컴팩트 크로스오버 SUV",
    description: "도심형 감각과 스포티한 디자인을 앞세운 컴팩트 크로스오버. 닷지 라인업의 새로운 세대를 보여주는 모델입니다.",
    short: "스포티한 감각을 더한 컴팩트 크로스오버.",
    photo: "assets/hornet-cutout.webp",
    photoPage: "https://commons.wikimedia.org/wiki/File:2023_Dodge_Hornet_GT_in_Blu_Bayou,_Front_Left,_05-14-2023.jpg",
    creator: "Elise240SX",
    license: "CC BY-SA 4.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
    specification: {
      year: "2023",
      trim: "Hornet GT",
      engine: "2.0 L 터보차저 직렬 4기통",
      output: "268 hp",
      drivetrain: "AWD",
      body: "컴팩트 크로스오버",
      note: "2023년 GT의 엔진과 출력, 기본 AWD는 Dodge 공식 발표 자료 기준입니다.",
      sourceLabel: "2023 Dodge Hornet 파워트레인 발표",
      sourceUrl: "https://media.stellantisnorthamerica.com/newsrelease.do?id=24065&mid=1"
    },
    number: "04"
  },
  {
    name: "Viper",
    category: "sports-car",
    label: "SPORTS CAR",
    period: "1992–1995 · 1996–2002 · 2003–2006 · 2008–2010 · 2013–2017",
    bodyType: "로드스터 · 쿠페",
    description: "낮고 넓은 차체와 독특한 실루엣으로 기억되는 미국 스포츠카. 순수한 주행 감각을 내세운 상징적인 모델입니다.",
    short: "독보적인 실루엣으로 기억되는 미국 스포츠카.",
    photo: "assets/viper-cutout.webp",
    photoPage: "https://commons.wikimedia.org/wiki/File:1994_Dodge_Viper.jpg",
    creator: "ArildV",
    license: "CC BY-SA 4.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
    specification: {
      year: "1994",
      trim: "세부 트림 미확인",
      engine: "확인 가능한 연식별 자료 없음",
      output: "확인 가능한 연식별 자료 없음",
      drivetrain: "확인 가능한 연식별 자료 없음",
      body: "로드스터 (대표 이미지 기준)",
      note: "1994년 사진은 확인했지만 해당 연식·트림의 신뢰할 수 있는 사양표를 확인하지 못해 수치를 기재하지 않았습니다.",
      sourceLabel: "1994 Dodge Viper 이미지 출처",
      sourceUrl: "https://commons.wikimedia.org/wiki/File:1994_Dodge_Viper.jpg"
    },
    number: "05"
  },
  {
    name: "Dart",
    category: "heritage",
    label: "HERITAGE",
    period: "1960–1976 · 2013–2016",
    bodyType: "세단 · 쿠페 · 왜건",
    description: "여러 세대에 걸쳐 소형차부터 컴팩트 세단까지 다양한 모습으로 선보인 이름. 실용적인 닷지를 떠올리게 합니다.",
    short: "시대에 따라 다양한 모습으로 이어진 컴팩트 모델.",
    photo: "assets/dart-cutout.webp",
    photoPage: "https://commons.wikimedia.org/wiki/File:Dodge_Dart_1972_in_Margarita_Island.jpg",
    creator: "Wilfredor",
    license: "CC0 1.0",
    licenseUrl: "https://creativecommons.org/publicdomain/zero/1.0/",
    specification: {
      year: "1972",
      trim: "사진의 세부 트림 미확인",
      engine: "트림 확인 불가",
      output: "트림 확인 불가",
      drivetrain: "자료 미확인",
      body: "4도어 세단 (대표 이미지 기준)",
      note: "1972년식이라는 사진 설명만 확인되어 세부 트림과 사양은 추정하지 않았습니다.",
      sourceLabel: "1972 Dodge Dart 이미지 출처",
      sourceUrl: "https://commons.wikimedia.org/wiki/File:Dodge_Dart_1972_in_Margarita_Island.jpg"
    },
    number: "06"
  },
  {
    name: "Caravan",
    category: "heritage",
    label: "HERITAGE",
    period: "1984–2020",
    bodyType: "미니밴",
    description: "미니밴 대중화의 흐름을 이끈 이름 중 하나. 넓은 실내와 가족 중심의 실용성을 상징하는 모델입니다.",
    short: "가족을 위한 실용적인 미니밴의 대표 이름.",
    photo: "assets/caravan-cutout.webp",
    photoPage: "https://commons.wikimedia.org/wiki/File:2011_Dodge_Grand_Caravan_Mainstreet_--_02-17-2011.jpg",
    creator: "IFCAR",
    license: "Public domain",
    licenseUrl: "https://commons.wikimedia.org/wiki/Commons:Public_domain",
    specification: {
      year: "2011",
      trim: "Grand Caravan Mainstreet",
      engine: "3.6 L Pentastar V6",
      output: "283 hp",
      drivetrain: "공식 발표 자료에 명시되지 않음",
      body: "미니밴",
      note: "2011년 공식 발표 자료는 3.6 L V6, 283 hp, 260 lb-ft를 기재합니다. 구동 방식은 해당 자료에서 확인되지 않았습니다.",
      sourceLabel: "The 2011 Dodge Grand Caravan 공식 발표",
      sourceUrl: "https://media.stellantisnorthamerica.com/newsrelease.do?id=10224&mid=1"
    },
    number: "07"
  },
  {
    name: "Magnum",
    category: "muscle",
    label: "MUSCLE",
    period: "1978–1979 · 1983–1988 · 2005–2008",
    bodyType: "쿠페 · 스테이션 왜건",
    description: "북미의 대형 쿠페부터 멕시코의 스포츠 쿠페, 2000년대의 후륜구동 왜건까지. 같은 이름 아래 시장마다 다른 차체와 기반을 가졌습니다.",
    short: "서로 다른 시대와 시장에서 쿠페와 왜건으로 이어진 이름.",
    photo: "assets/magnum.jpg",
    photoPage: "https://commons.wikimedia.org/wiki/File:2008_Dodge_Magnum_SE.jpg",
    creator: "IFCAR",
    license: "Public domain",
    licenseUrl: "https://commons.wikimedia.org/wiki/Commons:Public_domain",
    specification: {
      year: "1978–1979 · 2005–2008 (북미)",
      trim: "세대별 차체 및 트림 상이",
      engine: "세대·시장별 상이",
      output: "확인 필요",
      drivetrain: "세대·시장별 상이",
      body: "쿠페 · 스테이션 왜건",
      note: "Magnum 이름은 시장마다 서로 다른 차종에 사용됐습니다. 단일 제원은 합산하지 않고, 세부 연식·트림이 확인되지 않은 수치는 표시하지 않았습니다.",
      sourceLabel: "Dodge Magnum 연혁",
      sourceUrl: "https://en.wikipedia.org/wiki/Dodge_Magnum"
    },
    number: "08"
  },
  {
    name: "Neon / SRT-4",
    category: "performance",
    label: "PERFORMANCE",
    period: "1995–2005 · 2016–2020 (지역 한정)",
    bodyType: "컴팩트 세단 · SRT-4",
    description: "컴팩트 세단 Neon의 2세대 시기에는 터보 퍼포먼스 파생형 SRT-4가 등장했습니다. 2016년 이후에는 멕시코·중동 시장에서 별도 기반의 Neon 이름이 다시 쓰였습니다.",
    short: "일상형 컴팩트 세단과 SRT-4 퍼포먼스 파생형.",
    photo: "https://commons.wikimedia.org/wiki/Special:FilePath/Electric_Blue_SRT4_01.png?width=1280",
    photoPage: "https://commons.wikimedia.org/wiki/File:Electric_Blue_SRT4_01.png",
    creator: "RTShadow",
    license: "CC BY-SA 4.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
    specification: {
      year: "2003–2005 (SRT-4)",
      trim: "Neon SRT-4",
      engine: "연식·트림별 상이",
      output: "확인 필요",
      drivetrain: "확인 필요",
      body: "4도어 컴팩트 세단",
      note: "Neon과 SRT-4, 지역 한정으로 재등장한 2016–2020년형은 세대와 기반이 다릅니다. 단일 제원을 만들지 않았습니다.",
      sourceLabel: "Dodge Neon / SRT-4 연혁",
      sourceUrl: "https://en.wikipedia.org/wiki/Dodge_Neon"
    },
    number: "09"
  },
  {
    name: "Caliber",
    category: "crossover",
    label: "CROSSOVER",
    period: "2007–2012",
    bodyType: "컴팩트 해치백 · 크로스오버",
    description: "한 세대만 생산된 5도어 컴팩트 모델. 해치백의 실용성과 SUV에서 영감을 얻은 높은 차체를 결합했습니다.",
    short: "해치백의 실용성을 갖춘 단일 세대 컴팩트 모델.",
    photo: "https://commons.wikimedia.org/wiki/Special:FilePath/Dodge_Caliber_--_09-07-2009.jpg?width=1280",
    photoPage: "https://commons.wikimedia.org/wiki/File:Dodge_Caliber_--_09-07-2009.jpg",
    creator: "IFCAR",
    license: "Public domain",
    licenseUrl: "https://commons.wikimedia.org/wiki/Commons:Public_domain",
    specification: {
      year: "2007–2012",
      trim: "세부 트림 미지정",
      engine: "연식·시장별 상이",
      output: "확인 필요",
      drivetrain: "트림별 상이",
      body: "5도어 해치백",
      note: "북미 모델 연식 기준으로 표기했습니다. 엔진과 구동 방식은 연식·시장·트림에 따라 달라 단일 수치를 기재하지 않았습니다.",
      sourceLabel: "Dodge Caliber 연혁",
      sourceUrl: "https://en.wikipedia.org/wiki/Dodge_Caliber"
    },
    number: "10"
  },
  {
    name: "Journey",
    category: "suv",
    label: "SUV",
    period: "2009–2020 · 2021–현재 (멕시코)",
    bodyType: "중형 크로스오버 SUV",
    description: "북미 원형 Journey는 2009–2020년형으로 이어진 중형 크로스오버입니다. 2021년부터 멕시코에서 판매된 동명 모델은 다른 제조사 기반의 별도 지역형입니다.",
    short: "3열 구성도 제공한 중형 크로스오버 SUV.",
    photo: "https://commons.wikimedia.org/wiki/Special:FilePath/2012_Dodge_Journey_--_NHTSA_3.jpg?width=1280",
    photoPage: "https://commons.wikimedia.org/wiki/File:2012_Dodge_Journey_--_NHTSA_3.jpg",
    creator: "U.S. National Highway Traffic Safety Administration",
    license: "Public domain",
    licenseUrl: "https://commons.wikimedia.org/wiki/Commons:Public_domain",
    specification: {
      year: "2009–2020 (북미 원형)",
      trim: "세부 트림 미지정",
      engine: "연식·시장별 상이",
      output: "확인 필요",
      drivetrain: "트림별 상이",
      body: "중형 크로스오버 SUV",
      note: "2021년 이후 멕시코 판매 모델은 원형 북미 Journey와 기반이 다릅니다. 제원은 시장과 연식별 자료를 확인하지 못해 미기재했습니다.",
      sourceLabel: "Dodge Journey 연혁",
      sourceUrl: "https://en.wikipedia.org/wiki/Dodge_Journey"
    },
    number: "11"
  },
  {
    name: "Avenger",
    category: "heritage",
    label: "HERITAGE",
    period: "1995–2000 · 2008–2014",
    bodyType: "쿠페 · 중형 세단",
    description: "첫 시기에는 스포티한 쿠페, 재등장한 세대에는 중형 세단으로 판매됐습니다. 두 세대는 차체와 시장 포지션이 서로 달랐습니다.",
    short: "쿠페와 세단, 두 차체로 전개된 모델 이름.",
    photo: "https://commons.wikimedia.org/wiki/Special:FilePath/2012_Dodge_Avenger_--_NHTSA.jpg?width=1280",
    photoPage: "https://commons.wikimedia.org/wiki/File:2012_Dodge_Avenger_--_NHTSA.jpg",
    creator: "U.S. National Highway Traffic Safety Administration",
    license: "Public domain",
    licenseUrl: "https://commons.wikimedia.org/wiki/Commons:Public_domain",
    specification: {
      year: "1995–2000 · 2008–2014",
      trim: "쿠페 / 세단 세대 구분",
      engine: "세대·트림별 상이",
      output: "확인 필요",
      drivetrain: "세대·트림별 상이",
      body: "쿠페 · 중형 세단",
      note: "첫 세대 쿠페와 두 번째 세단의 생산 시기를 구분했습니다. 연식별 제원 자료가 특정되지 않은 수치는 표시하지 않았습니다.",
      sourceLabel: "Dodge Avenger 연혁",
      sourceUrl: "https://en.wikipedia.org/wiki/Dodge_Avenger"
    },
    number: "12"
  },
  {
    name: "Nitro",
    category: "suv",
    label: "SUV",
    period: "2007–2011 · 2012 (fleet)",
    bodyType: "중형 SUV",
    description: "각진 차체와 높은 벨트라인이 특징인 중형 SUV. 일반 판매 모델은 2011년형까지, 2012년에는 일부 플릿 판매가 이어졌습니다.",
    short: "각진 디자인을 앞세운 닷지의 중형 SUV.",
    photo: "https://commons.wikimedia.org/wiki/Special:FilePath/Dodge_Nitro_.jpg?width=1280",
    photoPage: "https://commons.wikimedia.org/wiki/File:Dodge_Nitro_.jpg",
    creator: "IFCAR",
    license: "Public domain",
    licenseUrl: "https://commons.wikimedia.org/wiki/Commons:Public_domain",
    specification: {
      year: "2007–2011 (2012 플릿 판매)",
      trim: "세부 트림 미지정",
      engine: "연식·시장별 상이",
      output: "확인 필요",
      drivetrain: "트림별 상이",
      body: "중형 SUV",
      note: "일반 모델 연식과 2012년 플릿 판매를 구분했습니다. 엔진·출력은 특정 연식과 트림이 확인되지 않아 기재하지 않았습니다.",
      sourceLabel: "Dodge Nitro 연혁",
      sourceUrl: "https://en.wikipedia.org/wiki/Dodge_Nitro"
    },
    number: "13"
  }
];

const galleryLicenseUrls = {
  "CC BY 2.0": "https://creativecommons.org/licenses/by/2.0/",
  "CC BY 3.0": "https://creativecommons.org/licenses/by/3.0/",
  "CC BY 4.0": "https://creativecommons.org/licenses/by/4.0/",
  "CC BY-SA 2.0": "https://creativecommons.org/licenses/by-sa/2.0/",
  "CC BY-SA 3.0": "https://creativecommons.org/licenses/by-sa/3.0/",
  "CC BY-SA 4.0": "https://creativecommons.org/licenses/by-sa/4.0/",
  "Public domain": "https://commons.wikimedia.org/wiki/Commons:Public_domain",
  "CC0 1.0": "https://creativecommons.org/publicdomain/zero/1.0/"
};

function commonsGalleryImage(file, localName, label, caption, creator, license, alt) {
  const pageFile = encodeURIComponent(file.replace(/ /g, "_"));
  return {
    label,
    src: `assets/gallery/${localName}`,
    thumbnail: `assets/gallery/thumbs/${localName}`,
    alt,
    caption,
    page: `https://commons.wikimedia.org/wiki/File:${pageFile}`,
    creator,
    license,
    licenseUrl: galleryLicenseUrls[license]
  };
}

function modelGalleryImage(model, caption) {
  return {
    label: "전면",
    src: model.photo,
    thumbnail: model.photo,
    alt: `${model.name} ${caption} 전면 사진`,
    caption,
    page: model.photoPage,
    creator: model.creator,
    license: model.license,
    licenseUrl: model.licenseUrl
  };
}

const modelGalleries = {
  Charger: [
    modelGalleryImage(models[0], "2021 R/T Scat Pack"),
    commonsGalleryImage(
      "2021 Dodge Charger Scat Pack, rear right (Cruisin' the River Lowellville Car Show, June 19th, 2023).jpg",
      "charger-rear.jpg", "후면", "2021 Scat Pack · 후면 우측",
      "MercurySable99", "CC BY-SA 4.0", "2021 Dodge Charger Scat Pack rear right"
    ),
    commonsGalleryImage(
      "2021 Dodge Charger in Triple Nickel 1of2.jpg",
      "charger-side.jpg", "측면", "2021 Charger · 전면 좌측 측면",
      "CZmarlin", "CC BY 4.0", "2021 Dodge Charger in side view"
    ),
    commonsGalleryImage(
      "2021 Dodge Charger in Triple Nickel 2of2.jpg",
      "charger-interior.jpg", "실내", "2021 Charger · 운전석",
      "CZmarlin", "CC BY 4.0", "2021 Dodge Charger driver interior"
    )
  ],
  Challenger: [
    modelGalleryImage(models[1], "2015 SRT8"),
    commonsGalleryImage(
      "Dodge Challenger RT rear (20398118213).jpg",
      "challenger-rear.jpg", "후면", "2014 Challenger R/T · 후면",
      "Zytonits", "CC BY-SA 2.0", "Dodge Challenger R/T rear view"
    ),
    commonsGalleryImage(
      "Dodge Challenger RT side (21019182815).jpg",
      "challenger-side.jpg", "측면", "2014 Challenger R/T · 측면",
      "Zytonits", "CC BY-SA 2.0", "Dodge Challenger R/T side view"
    ),
    commonsGalleryImage(
      "2015 Dodge Challenger SRT 392 interior-drivers position.jpg",
      "challenger-interior.jpg", "실내", "2015 SRT 392 · 운전석",
      "McChizzle", "Public domain", "2015 Dodge Challenger SRT 392 driver interior"
    )
  ],
  Durango: [
    modelGalleryImage(models[2], "2025 SRT Hellcat"),
    commonsGalleryImage(
      "2021 Dodge Durango R-T finished in white 2of2.jpg",
      "durango-rear.jpg", "후면", "2021 R/T · 후면 우측",
      "CZmarlin", "CC BY-SA 4.0", "2021 Dodge Durango R/T rear right"
    ),
    commonsGalleryImage(
      "2021 Dodge Durango R-T finished in white 1of2.jpg",
      "durango-side.jpg", "측면", "2021 R/T · 전면 좌측 측면",
      "CZmarlin", "CC BY-SA 4.0", "2021 Dodge Durango R/T side view"
    ),
    commonsGalleryImage(
      "2021 Dodge Durango interior.jpg",
      "durango-interior.jpg", "실내", "2021 GT · 대시보드",
      "Deathpallie325", "CC BY-SA 4.0", "2021 Dodge Durango GT dashboard"
    )
  ],
  Hornet: [
    modelGalleryImage(models[3], "2023 GT"),
    commonsGalleryImage(
      "2023 Dodge Hornet GT, rear right, 08-05-2023.jpg",
      "hornet-rear.jpg", "후면", "2023 GT · 후면 우측",
      "MercurySable99", "CC BY-SA 4.0", "2023 Dodge Hornet GT rear right"
    ),
    commonsGalleryImage(
      "Dodge hornet glh 23.png",
      "hornet-side.png", "측후면", "2023 GLH 쇼카 · 측후면",
      "Big Guy Car Reviews & More!", "CC BY 3.0", "2023 Dodge Hornet GLH concept side and rear"
    ),
    commonsGalleryImage(
      "2024 Dodge Hornet interior.jpg",
      "hornet-interior.jpg", "실내", "2024 GT · 대시보드",
      "Deathpallie325", "CC BY-SA 4.0", "2024 Dodge Hornet GT dashboard"
    )
  ],
  Viper: [
    modelGalleryImage(models[4], "1994 RT/10"),
    commonsGalleryImage(
      "1994 Dodge Viper RT10 Roadster in Viper Red, Rear Right (St. Ignace 2023).jpg",
      "viper-rear.jpg", "후면", "1994 RT/10 · 후면 우측",
      "Elise240SX", "CC BY-SA 4.0", "1994 Dodge Viper RT/10 rear right"
    ),
    commonsGalleryImage(
      "1994 Dodge Viper RT 10 SR I (40444453353).jpg",
      "viper-side.jpg", "측면", "1994 RT/10 · 측면",
      "Sicnag", "CC BY 2.0", "1994 Dodge Viper RT/10 side view"
    ),
    commonsGalleryImage(
      "Viper RT-10 interior1.jpg",
      "viper-interior.jpg", "실내", "Viper RT/10 · 실내",
      "Cjp24", "CC BY-SA 3.0", "Dodge Viper RT/10 interior"
    )
  ],
  Dart: [
    modelGalleryImage(models[5], "1972 4도어 세단"),
    commonsGalleryImage(
      "1972 Dodge Dart Swinger 5.2 Rear.jpg",
      "dart-rear.jpg", "후면", "1972 Swinger 5.2 · 후면",
      "Vauxford", "CC BY-SA 4.0", "1972 Dodge Dart Swinger rear"
    ),
    commonsGalleryImage(
      "1972 Dodge Dart Swinger, 440 Magnum, blue, front left side, Golden Super Cruise 2026-07-04.jpg",
      "dart-side.jpg", "측면", "1972 Swinger 440 Magnum · 전면 좌측 측면",
      "Xnatedawgx", "CC BY-SA 4.0", "1972 Dodge Dart Swinger 440 Magnum side"
    ),
    commonsGalleryImage(
      "1974 Dodge Dart Sport Hang 10 Interior.jpg",
      "dart-interior.jpg", "실내", "1974 Dart Sport Hang 10 · 실내",
      "Pokemonprime", "CC BY 4.0", "1974 Dodge Dart Sport Hang 10 interior"
    )
  ],
  Caravan: [
    modelGalleryImage(models[6], "2011 Grand Caravan Mainstreet"),
    commonsGalleryImage(
      "2017 Dodge Grand Caravan GT in White Knuckle Clearcoat 2of2.jpg",
      "caravan-rear.jpg", "후면", "2017 Grand Caravan GT · 후면 우측",
      "CZmarlin", "CC BY-SA 4.0", "2017 Dodge Grand Caravan GT rear"
    ),
    commonsGalleryImage(
      "2017 Dodge Grand Caravan GT in White Knuckle Clearcoat 1of2.jpg",
      "caravan-side.jpg", "측면", "2017 Grand Caravan GT · 전면 좌측 측면",
      "CZmarlin", "CC BY-SA 4.0", "2017 Dodge Grand Caravan GT side"
    ),
    commonsGalleryImage(
      "2014 Dodge Grand Caravan SE models in white 4of4.jpg",
      "caravan-interior.jpg", "실내", "2014 Grand Caravan SE · 앞좌석",
      "CZmarlin", "CC BY 4.0", "2014 Dodge Grand Caravan SE interior"
    )
  ]
};

models.forEach((model) => {
  model.gallery = modelGalleries[model.name];
});

function photoCredit(model) {
  return `사진: <a href="${model.photoPage}" target="_blank" rel="noopener noreferrer">${model.creator}</a> · <a href="${model.licenseUrl}" target="_blank" rel="noopener noreferrer">${model.license}</a>`;
}

function galleryPhotoCredit(image) {
  const caption = image.caption ? `<span class="gallery-photo-caption">${image.caption}</span> · ` : "";
  return `${caption}사진: <a href="${image.page}" target="_blank" rel="noopener noreferrer">${image.creator}</a> · <a href="${image.licenseUrl}" target="_blank" rel="noopener noreferrer">${image.license}</a>`;
}

const grid = document.querySelector("#model-grid");
const visibleCount = document.querySelector("#visible-count");
const filters = document.querySelectorAll(".filter-button");
const totalModelCount = String(models.length).padStart(2, "0");
document.querySelector("#header-index").textContent = `01 — ${totalModelCount}`;
filters.forEach((button) => {
  const count = button.dataset.filter === "all"
    ? models.length
    : models.filter((model) => model.category === button.dataset.filter).length;
  button.querySelector("span").textContent = String(count).padStart(2, "0");
});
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
const galleryLightbox = document.querySelector("#gallery-lightbox");
const galleryLightboxImage = document.querySelector("#gallery-lightbox-image");
const galleryLightboxCaption = document.querySelector("#gallery-lightbox-caption");
const galleryLightboxCount = document.querySelector("#gallery-lightbox-count");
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
let activeGalleryIndex = 0;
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

function renderHeroDetails(model) {
  const total = String(models.length).padStart(2, "0");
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
        <span class="card-number">${model.number} / ${totalModelCount}</span>
        <span class="card-category">${model.label}</span>
        <img class="model-photo" src="${model.photo}" alt="${model.name} 실제 차량 사진" loading="lazy">
        <span class="photo-credit">${photoCredit(model)}</span>
      </div>
      <div class="card-body">
        <div class="card-title-row"><h3 class="card-title">${model.name}</h3></div>
        <div class="card-meta"><span class="card-period">${model.period}</span><span class="card-type">${model.bodyType}</span></div>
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

function getGalleryImages(model = activeModel) {
  return model?.gallery?.length
    ? model.gallery
    : [{
      label: "대표 이미지",
      src: model.photo,
      thumbnail: model.photo,
      alt: `${model.name} 대표 차량 사진`,
      page: model.photoPage,
      creator: model.creator,
      license: model.license,
      licenseUrl: model.licenseUrl
    }];
}

function renderGallery(model) {
  const images = getGalleryImages(model);
  activeGalleryIndex = 0;
  const activeImage = images[activeGalleryIndex];
  return `
    <figure class="deck-gallery">
      <div class="gallery-stage" id="deck-gallery-stage">
        <button class="gallery-main-button" id="deck-gallery-zoom" type="button" aria-label="대표 이미지 확대">
          <img class="gallery-main-image" id="deck-gallery-image" src="${activeImage.src}" alt="${activeImage.alt}" decoding="async">
          <span class="gallery-zoom-icon" aria-hidden="true">⌕</span>
        </button>
        <figcaption class="gallery-credit" id="deck-gallery-credit">${galleryPhotoCredit(activeImage)}</figcaption>
        <span class="deck-cover-index">${model.number} / ${totalModelCount}</span>
      </div>
      <nav class="gallery-thumbnails" id="deck-gallery-thumbnails" aria-label="${model.name} 차량 사진">
        ${images.map((image, index) => `
          <button class="gallery-thumbnail" type="button" data-gallery-index="${index}"
            aria-label="${image.label} 이미지 보기" aria-pressed="${index === activeGalleryIndex}">
            <img src="${image.thumbnail || image.src}" alt="" loading="lazy" decoding="async">
            <span>${image.label}</span>
          </button>
        `).join("")}
      </nav>
    </figure>
  `;
}

function setActiveGalleryImage(index) {
  if (!activeModel) return;
  const images = getGalleryImages();
  activeGalleryIndex = (index + images.length) % images.length;
  const image = images[activeGalleryIndex];
  const galleryImage = document.querySelector("#deck-gallery-image");
  const galleryStage = document.querySelector("#deck-gallery-stage");
  const galleryCredit = document.querySelector("#deck-gallery-credit");
  const zoomButton = document.querySelector("#deck-gallery-zoom");
  if (!galleryImage || !galleryStage || !galleryCredit || !zoomButton) return;

  galleryStage.classList.remove("is-changing");
  if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    void galleryStage.offsetWidth;
    galleryStage.classList.add("is-changing");
  }
  galleryImage.src = image.src;
  galleryImage.alt = image.alt;
  galleryCredit.innerHTML = galleryPhotoCredit(image);
  zoomButton.setAttribute("aria-label", `${image.label} 이미지 확대`);
  document.querySelectorAll(".gallery-thumbnail").forEach((button, buttonIndex) => {
    button.setAttribute("aria-pressed", String(buttonIndex === activeGalleryIndex));
  });
  if (galleryLightbox.open) renderGalleryLightboxImage();
}

function renderGalleryLightboxImage() {
  const images = getGalleryImages();
  const image = images[activeGalleryIndex];
  galleryLightboxImage.src = image.src;
  galleryLightboxImage.alt = image.alt;
  galleryLightboxCaption.innerHTML = `${image.label} · ${galleryPhotoCredit(image)}`;
  galleryLightboxCount.textContent = `${String(activeGalleryIndex + 1).padStart(2, "0")} / ${String(images.length).padStart(2, "0")}`;
  document.querySelector(".gallery-lightbox-prev").disabled = images.length < 2;
  document.querySelector(".gallery-lightbox-next").disabled = images.length < 2;
}

document.addEventListener("click", (event) => {
  const thumbnail = event.target.closest("[data-gallery-index]");
  if (thumbnail) {
    setActiveGalleryImage(Number(thumbnail.dataset.galleryIndex));
    return;
  }
  if (event.target.closest("#deck-gallery-zoom")) {
    renderGalleryLightboxImage();
    galleryLightbox.showModal();
  }
});

document.querySelector(".gallery-lightbox-close").addEventListener("click", () => galleryLightbox.close());
document.querySelector(".gallery-lightbox-prev").addEventListener("click", () => {
  setActiveGalleryImage(activeGalleryIndex - 1);
});
document.querySelector(".gallery-lightbox-next").addEventListener("click", () => {
  setActiveGalleryImage(activeGalleryIndex + 1);
});
galleryLightbox.addEventListener("keydown", (event) => {
  if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
    event.preventDefault();
    setActiveGalleryImage(activeGalleryIndex + (event.key === "ArrowRight" ? 1 : -1));
  }
});
galleryLightbox.addEventListener("click", (event) => {
  if (event.target === galleryLightbox) galleryLightbox.close();
});

function updatePresentationControls() {
  const story = modelStories[activeModel.name];
  const slides = presentationSlides(story);
  deckStage.setAttribute("aria-busy", String(isTransitioning));
  deckPrevious.disabled = isTransitioning || activeSlide === 0;
  deckNext.disabled = isTransitioning || activeSlide === slides.length - 1;
  deckDots.querySelectorAll("button").forEach((button) => {
    button.disabled = isTransitioning;
  });
}

function presentationSlides(story) {
  return [
    story.slides[0],
    { type: "specifications" },
    ...story.slides.slice(1)
  ];
}

function renderPresentationSlide(direction = 1) {
  const story = modelStories[activeModel.name];
  if (!story) throw new Error(`Missing presentation content for ${activeModel.name}`);
  const slides = presentationSlides(story);
  const slide = slides[activeSlide];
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
        ${renderGallery(activeModel)}
      </section>
    `;
  } else if (slide.type === "specifications") {
    const specification = activeModel.specification;
    const specificationFields = [
      { label: "엔진", value: specification.engine },
      { label: "최고출력", value: specification.output },
      { label: "구동 방식", value: specification.drivetrain },
      { label: "차체 유형", value: specification.body }
    ];
    deckSlideContent.innerHTML = `
      <section class="deck-slide deck-content-slide deck-specification-slide" aria-roledescription="slide">
        <header class="deck-slide-heading">
          <p class="deck-eyebrow">SPECIFICATION / ${activeModel.number}</p>
          <h2>연식과 트림을 구분한 제원</h2>
          <p class="deck-lead">세대와 트림에 따라 달라지는 사양을 확인 가능한 자료 기준으로 정리했습니다.</p>
        </header>
        <div class="specification-summary">
          <span>${specification.year} MODEL YEAR</span>
          <h3>${specification.trim}</h3>
        </div>
        <dl class="specification-grid">
          ${specificationFields.map(({ label, value }) => `
            <div class="specification-item"><dt>${label}</dt><dd>${value}</dd></div>
          `).join("")}
        </dl>
        <div class="deck-source-row">
          <p>${specification.note}</p>
          ${specification.sourceUrl
            ? `<a href="${specification.sourceUrl}" target="_blank" rel="noopener noreferrer">${specification.sourceLabel} <span aria-hidden="true">↗</span></a>`
            : `<span class="source-unverified">${specification.sourceLabel}</span>`}
        </div>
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
  const slideCount = String(slides.length).padStart(2, "0");
  const progress = `${slideNumber} / ${slideCount}`;
  const progressWidth = `${((activeSlide + 1) / slides.length) * 100}%`;
  deckSlideCount.textContent = `${progress} · ${activeModel.name.toUpperCase()}`;
  deckFooterCount.textContent = progress;
  deckProgressBar.style.width = progressWidth;
  deckFooterProgressBar.style.width = progressWidth;
  deckDots.innerHTML = slides.map((_, index) => `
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
    ".gallery-credit",
    ".specification-summary",
    ".specification-item"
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
  const slides = presentationSlides(story);
  const nextSlide = Math.max(0, Math.min(index, slides.length - 1));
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
    goToPresentationSlide(presentationSlides(modelStories[activeModel.name]).length - 1);
  }
});

document.querySelector(".deck-close").addEventListener("click", () => dialog.close());
dialog.addEventListener("close", cancelSlideTransition);
dialog.addEventListener("click", (event) => {
  if (event.target === dialog) dialog.close();
});

renderHeroDetails(models[0]);
renderModels();
observeScrollReveal(document.querySelectorAll(".section-heading, .catalog-toolbar, .catalog-note, .archive-banner"));
