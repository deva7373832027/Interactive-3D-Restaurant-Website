/**
 * THE WOK — CHINESE KITCHEN BY THE SEA
 * Single Source of Truth for all site content, dishes, prices, hours,
 * cocktails, bar nights, offers, menu book chapters, and 3D seat zones.
 * Edit values here without touching layout or application scripts.
 */

window.WOK_DATA = {
  brand: {
    name: "THE WOK",
    tagline: "CHINESE KITCHEN BY THE SEA",
    chineseStamp: "镬气",
    location: "14 Sunset Cove Road, Coastal Promenade",
    phone: "+91 98204 77120",
    email: "reservations@thewok.sea",
    currency: "₹",
  },

  hours: {
    // 0 = Sunday, 1 = Monday, ..., 6 = Saturday
    closedDays: [1], // Closed Mondays for broth & stock prep
    closedLabel: "Closed Mondays",
    openHour: 12,
    openMinute: 0,
    closeHour: 23,
    closeMinute: 30,
    closeFormatted: "23:30",
    openFormatted: "12:00",
    timeSlots: [
      "12:30", "13:30", "17:45", "18:30",
      "19:15", "20:00", "20:45", "21:30", "22:15"
    ]
  },

  tickerItems: [
    "SUNSET TABLES OPEN FROM 5:45 PM",
    "PRIVATE BEACH CABANAS FOR CELEBRATIONS",
    "TEA PAIRING MENU NOW POURING",
    "LIVE WOK STATION EVERY EVENING",
    "DIM SUM BRUNCH · SATURDAY & SUNDAY"
  ],

  ribbonItems: [
    "JASMINE NEGRONI",
    "LYCHEE SPRITZ",
    "CHAMPAGNE NIGHTS",
    "SUNSET SESSIONS",
    "NEON FRIDAYS",
    "OOLONG FASHIONED",
    "YUZU SUNSET"
  ],

  // 8 Hero Rotating Table Signature Dishes
  signatureDishes: [
    {
      id: "xlb",
      index: "01",
      category: "TO START · STEAMED",
      tab: "To start",
      name: "TRUFFLE XIAO LONG BAO",
      nameTop: "TRUFFLE XIAO",
      nameBottom: "LONG BAO",
      chinese: "黑松露小笼包",
      price: 595,
      veg: false,
      spice: 0,
      description: "Six hand-pleated soup dumplings, eighteen folds each, rich pork broth & black truffle shaving.",
      imageSmall: "assets/dishes/dish-xlb-sm.png",
      imageLarge: "assets/dishes/dish-xlb-lg.png",
      ingredients: [
        { label: "Black Truffle", prop: "garlic" },
        { label: "Ginger Thread", prop: "ginger" },
        { label: "Spring Onion", prop: "scallion" },
        { label: "Coriander", prop: "coriander" },
        { label: "Star Anise", prop: "anise" }
      ]
    },
    {
      id: "wontons",
      index: "02",
      category: "TO START · SICHUAN",
      tab: "To start",
      name: "RED OIL WONTONS",
      nameTop: "RED OIL",
      nameBottom: "WONTONS",
      chinese: "红油抄手",
      price: 475,
      veg: false,
      spice: 2,
      description: "Eight silky dumplings bathed in aged black vinegar, house Sichuan chilli oil, roasted peanuts & sesame.",
      imageSmall: "assets/dishes/dish-wontons-sm.png",
      imageLarge: "assets/dishes/dish-wontons-lg.png",
      ingredients: [
        { label: "Dried Chilli", prop: "dried_chilli" },
        { label: "Sichuan Pepper", prop: "peppercorn" },
        { label: "Garlic Clove", prop: "garlic" },
        { label: "Spring Onion", prop: "scallion" },
        { label: "Roasted Cashew", prop: "cashew" }
      ]
    },
    {
      id: "kungpao",
      index: "03",
      category: "FROM THE WOK",
      tab: "From the wok",
      name: "KUNG PAO PRAWNS",
      nameTop: "KUNG PAO",
      nameBottom: "PRAWNS",
      chinese: "宫保大虾",
      price: 895,
      veg: false,
      spice: 2,
      description: "Tiger prawns tossed at full flame with dried chillies, roasted cashews and numbing Sichuan pepper.",
      imageSmall: "assets/dishes/dish-kungpao-sm.png",
      imageLarge: "assets/dishes/dish-kungpao-lg.png",
      ingredients: [
        { label: "Red Chilli", prop: "fresh_chilli" },
        { label: "Roasted Cashews", prop: "cashew" },
        { label: "Sichuan Pepper", prop: "peppercorn" },
        { label: "Halved Lime", prop: "lime" },
        { label: "Spring Onion", prop: "scallion" }
      ]
    },
    {
      id: "greens",
      index: "04",
      category: "FROM THE WOK · VEG",
      tab: "From the wok",
      name: "WOK-CHARRED PAK CHOI",
      nameTop: "WOK-CHARRED",
      nameBottom: "PAK CHOI",
      chinese: "蒜蓉青江菜",
      price: 425,
      veg: true,
      spice: 1,
      description: "Crisp baby bok choy blistered over 400°C fire with golden fried garlic chips and smoky chilli.",
      imageSmall: "assets/dishes/dish-greens-sm.png",
      imageLarge: "assets/dishes/dish-greens-lg.png",
      ingredients: [
        { label: "Crispy Garlic", prop: "garlic" },
        { label: "Dried Chilli", prop: "dried_chilli" },
        { label: "Ginger Slice", prop: "ginger" },
        { label: "Coriander", prop: "coriander" },
        { label: "Fresh Chilli", prop: "fresh_chilli" }
      ]
    },
    {
      id: "duck",
      index: "05",
      category: "FROM THE ROAST",
      tab: "From the roast",
      name: "CANTONESE ROAST DUCK",
      nameTop: "CANTONESE",
      nameBottom: "ROAST DUCK",
      chinese: "广式烧鸭",
      price: 1295,
      veg: false,
      spice: 0,
      description: "48-hour air-dried duck lacquered in maltose & five-spice, carved tableside with plum glaze.",
      imageSmall: "assets/dishes/dish-duck-sm.png",
      imageLarge: "assets/dishes/dish-duck-lg.png",
      ingredients: [
        { label: "Star Anise", prop: "anise" },
        { label: "Spring Onion", prop: "scallion" },
        { label: "Ginger Slice", prop: "ginger" },
        { label: "Sichuan Pepper", prop: "peppercorn" },
        { label: "Coriander", prop: "coriander" }
      ]
    },
    {
      id: "dandan",
      index: "06",
      category: "NOODLES & RICE",
      tab: "Noodles & rice",
      name: "DAN DAN NOODLES",
      nameTop: "DAN DAN",
      nameBottom: "NOODLES",
      chinese: "成都担担面",
      price: 545,
      veg: false,
      spice: 2,
      description: "Hand-pulled wheat noodles over toasted sesame-chilli broth, crisp spiced mince, peanuts & greens.",
      imageSmall: "assets/dishes/dish-dandan-sm.png",
      imageLarge: "assets/dishes/dish-dandan-lg.png",
      ingredients: [
        { label: "Dried Chilli", prop: "dried_chilli" },
        { label: "Sichuan Pepper", prop: "peppercorn" },
        { label: "Roasted Peanuts", prop: "cashew" },
        { label: "Spring Onion", prop: "scallion" },
        { label: "Garlic Clove", prop: "garlic" }
      ]
    },
    {
      id: "friedrice",
      index: "07",
      category: "NOODLES & RICE",
      tab: "Noodles & rice",
      name: "XO PRAWN FRIED RICE",
      nameTop: "XO PRAWN",
      nameBottom: "FRIED RICE",
      chinese: "海鲜XO炒饭",
      price: 625,
      veg: false,
      spice: 1,
      description: "Wok-tossed jasmine rice with golden egg ribbons, wild sea prawns and house-cured dried scallop XO.",
      imageSmall: "assets/dishes/dish-friedrice-sm.png",
      imageLarge: "assets/dishes/dish-friedrice-lg.png",
      ingredients: [
        { label: "Fresh Chilli", prop: "fresh_chilli" },
        { label: "Spring Onion", prop: "scallion" },
        { label: "Garlic Clove", prop: "garlic" },
        { label: "Halved Lime", prop: "lime" },
        { label: "Ginger Slice", prop: "ginger" }
      ]
    },
    {
      id: "mango",
      index: "08",
      category: "SOMETHING SWEET",
      tab: "Something sweet",
      name: "MANGO POMELO SAGO",
      nameTop: "MANGO POMELO",
      nameBottom: "SAGO",
      chinese: "杨枝甘露",
      price: 395,
      veg: true,
      spice: 0,
      description: "Chilled Alphonso mango cream layered with ruby pomelo bursts, pearl sago and sweet garden mint.",
      imageSmall: "assets/dishes/dish-mango-sm.png",
      imageLarge: "assets/dishes/dish-mango-lg.png",
      ingredients: [
        { label: "Mango Cube", prop: "mango" },
        { label: "Fresh Mint", prop: "mint" },
        { label: "Halved Lime", prop: "lime" },
        { label: "Ginger Zest", prop: "ginger" },
        { label: "Star Anise", prop: "anise" }
      ]
    }
  ],

  // Full menu for "Set your own table"
  tableTabs: ["To start", "From the wok", "From the roast", "Noodles & rice", "Something sweet"],
  tableDishes: [
    {
      id: "xlb",
      tab: "To start",
      name: "Truffle Xiao Long Bao",
      desc: "Six soup dumplings, eighteen pleats each, a shaving of black truffle.",
      price: 595,
      veg: false,
      image: "assets/dishes/dish-xlb-sm.png"
    },
    {
      id: "wontons",
      tab: "To start",
      name: "Red Oil Wontons",
      desc: "Silky pork wontons in Sichuan chilli oil and black vinegar, crushed peanuts.",
      price: 475,
      veg: false,
      image: "assets/dishes/dish-wontons-sm.png"
    },
    {
      id: "springrolls",
      tab: "To start",
      name: "Crispy Spring Rolls",
      desc: "Golden rolls of cabbage, carrot and glass noodles with sweet chilli dip.",
      price: 345,
      veg: true,
      image: "assets/dishes/dish-wontons-sm.png"
    },
    {
      id: "hargow",
      tab: "To start",
      name: "Prawn Har Gow",
      desc: "Translucent crystal-skin dumplings filled with whole prawn and bamboo shoot.",
      price: 495,
      veg: false,
      image: "assets/dishes/dish-xlb-sm.png"
    },
    {
      id: "kungpao",
      tab: "From the wok",
      name: "Kung Pao Prawns",
      desc: "Tiger prawns tossed at full flame with dried chillies, cashews & Sichuan pepper.",
      price: 895,
      veg: false,
      image: "assets/dishes/dish-kungpao-sm.png"
    },
    {
      id: "greens",
      tab: "From the wok",
      name: "Wok-Charred Pak Choi",
      desc: "Baby bok choy blistered over 400°C flame with golden fried garlic chips.",
      price: 425,
      veg: true,
      image: "assets/dishes/dish-greens-sm.png"
    },
    {
      id: "blackpeppercrab",
      tab: "From the wok",
      name: "Black Pepper Mud Crab",
      desc: "Cracked coastal crab wok-seared with Sarawak peppercorn, butter & curry leaf.",
      price: 1450,
      veg: false,
      image: "assets/dishes/dish-kungpao-sm.png"
    },
    {
      id: "duck",
      tab: "From the roast",
      name: "Cantonese Roast Duck",
      desc: "Half duck with mahogany lacquered skin, plum glaze, cucumber & scallions.",
      price: 1295,
      veg: false,
      image: "assets/dishes/dish-duck-sm.png"
    },
    {
      id: "charsiu",
      tab: "From the roast",
      name: "Honey Char Siu Pork",
      desc: "Flame-blistered Iberico collar glazed in mountain blossom honey & fermented bean.",
      price: 845,
      veg: false,
      image: "assets/dishes/dish-duck-sm.png"
    },
    {
      id: "roastcauli",
      tab: "From the roast",
      name: "Five-Spice Roast Cauliflower",
      desc: "Charred florets lacquered in smoked hoisin, toasted sesame & pickled chilli.",
      price: 495,
      veg: true,
      image: "assets/dishes/dish-greens-sm.png"
    },
    {
      id: "dandan",
      tab: "Noodles & rice",
      name: "Dan Dan Noodles",
      desc: "Hand-pulled noodles in red chilli-sesame sauce with crispy mince & peanuts.",
      price: 545,
      veg: false,
      image: "assets/dishes/dish-dandan-sm.png"
    },
    {
      id: "friedrice",
      tab: "Noodles & rice",
      name: "XO Prawn Fried Rice",
      desc: "Smoky golden jasmine rice, sea prawns, spring onion & house XO sauce.",
      price: 625,
      veg: false,
      image: "assets/dishes/dish-friedrice-sm.png"
    },
    {
      id: "trufflechow",
      tab: "Noodles & rice",
      name: "Wild Mushroom Longevity Noodles",
      desc: "Wok-tossed e-fu noodles with shiitake, yellow chives & aged soy.",
      price: 515,
      veg: true,
      image: "assets/dishes/dish-dandan-sm.png"
    },
    {
      id: "mango",
      tab: "Something sweet",
      name: "Mango Pomelo Sago",
      desc: "Chilled Alphonso mango cream, sago pearls, ruby pomelo & garden mint.",
      price: 395,
      veg: true,
      image: "assets/dishes/dish-mango-sm.png"
    },
    {
      id: "sesameballs",
      tab: "Something sweet",
      name: "Black Sesame Jian Dui",
      desc: "Warm crisp glutinous rice spheres filled with molten roasted black sesame.",
      price: 365,
      veg: true,
      image: "assets/dishes/dish-mango-sm.png"
    }
  ],

  combos: [
    {
      tag: "CHEF'S PICK",
      badge: "STEAMER",
      rating: "4.9",
      reviews: "3.8K",
      title: "DIM SUM PARTY BOX",
      subtitle: "4 baskets · 2 teas · for 2",
      oldPrice: 2180,
      price: 1690,
      save: 490,
      image: "assets/scenes/combo-dimsum.jpg"
    },
    {
      tag: "SIGNATURE",
      badge: "ROAST",
      rating: "4.9",
      reviews: "2.1K",
      title: "ROAST DUCK FEAST",
      subtitle: "Half duck · fried rice · 2 cocktails",
      oldPrice: 3450,
      price: 2750,
      save: 700,
      image: "assets/scenes/combo-duck.jpg"
    },
    {
      tag: "DATE NIGHT",
      badge: "WOK",
      rating: "4.8",
      reviews: "1.6K",
      title: "WOK & SPRITZ FOR TWO",
      subtitle: "2 wok mains · noodles · 2 spritz",
      oldPrice: 2690,
      price: 2190,
      save: 500,
      image: "assets/scenes/combo-wok.jpg"
    },
    {
      tag: "GROUP",
      badge: "SHARING",
      rating: "5.0",
      reviews: "940",
      title: "SUNSET TABLE FOR SIX",
      subtitle: "Hotpot · 6 mains · pitcher",
      oldPrice: 8900,
      price: 6990,
      save: 1910,
      image: "assets/scenes/combo-group.jpg"
    }
  ],

  diningStrips: [
    {
      id: "roast-duck",
      label: "ROAST DUCK",
      title: "Roast Duck",
      subtitle: "48-Hour Lacquered",
      image: "assets/scenes/combo-duck.jpg"
    },
    {
      id: "dim-sum",
      label: "DIM SUM",
      title: "Dim Sum",
      subtitle: "THE WOK · Hand-Folded Daily",
      image: "assets/scenes/combo-dimsum.jpg"
    },
    {
      id: "wok-station",
      label: "WOK STATION",
      title: "Wok Station",
      subtitle: "400°C Carbon Steel Flame",
      image: "assets/scenes/kitchen-fire.jpg"
    },
    {
      id: "noodles",
      label: "HAND-PULLED",
      title: "Hand-Pulled Noodles",
      subtitle: "Pulled Fresh Every Service",
      image: "assets/scenes/strip-noodles.jpg"
    },
    {
      id: "oolong",
      label: "OOLONG SERVICE",
      title: "Oolong Service",
      subtitle: "High-Mountain Gongfu Pour",
      image: "assets/scenes/strip-tea.jpg"
    },
    {
      id: "pantry",
      label: "SICHUAN PANTRY",
      title: "Sichuan Pantry",
      subtitle: "Sun-Dried Chillies & Tribute Pepper",
      image: "assets/scenes/strip-pantry.jpg"
    },
    {
      id: "dumpling-bar",
      label: "DUMPLING BAR",
      title: "Dumpling Bar",
      subtitle: "Watch Eighteen Pleats Folded Live",
      image: "assets/scenes/kitchen-steam.jpg"
    },
    {
      id: "the-bar",
      label: "THE BAR",
      title: "The Bar",
      subtitle: "Botanical Spirits & Sea Air",
      image: "assets/scenes/cocktail-3.jpg"
    },
    {
      id: "long-tables",
      label: "LONG TABLES",
      title: "Long Tables",
      subtitle: "Feasting Beneath Paper Lanterns",
      image: "assets/scenes/combo-group.jpg"
    }
  ],

  cocktails: [
    {
      num: "01",
      name: "FIVE-SPICE DAIQUIRI",
      chinese: "五香朗姆",
      price: 680,
      notes: "Aged coastal rum · charred star anise · lime leaf",
      image: "assets/scenes/cocktail-1.jpg"
    },
    {
      num: "02",
      name: "NEON SOUR",
      chinese: "霓虹酸酒",
      price: 720,
      notes: "Hibiscus infused gin · yuzu · Sichuan mist",
      image: "assets/scenes/cocktail-2.jpg"
    },
    {
      num: "03",
      name: "JASMINE NEGRONI",
      chinese: "茉莉花尼格罗尼",
      price: 750,
      notes: "Jasmine-steeped gin · Campari · bianco vermouth",
      image: "assets/scenes/cocktail-3.jpg"
    },
    {
      num: "04",
      name: "OOLONG FASHIONED",
      chinese: "乌龙古典",
      price: 790,
      notes: "Roasted tieguanyin bourbon · smoked palm sugar",
      image: "assets/scenes/cocktail-4.jpg"
    },
    {
      num: "05",
      name: "YUZU SUNSET",
      chinese: "柚子日落",
      price: 710,
      notes: "Japanese yuzu · vodka · sea salt foam",
      image: "assets/scenes/cocktail-5.jpg"
    },
    {
      num: "06",
      name: "LYCHEE SPRITZ",
      chinese: "荔枝气泡",
      price: 650,
      notes: "Cold-pressed lychee · prosecco · elderflower",
      image: "assets/scenes/cocktail-6.jpg"
    },
    {
      num: "07",
      name: "SICHUAN RITA",
      chinese: "川味玛格丽特",
      price: 740,
      notes: "Blanco tequila · blood orange · chilli salt rim",
      image: "assets/scenes/cocktail-2.jpg"
    },
    {
      num: "08",
      name: "BLACK SESAME ESPRESSO",
      chinese: "黑芝麻马天尼",
      price: 760,
      notes: "Toasted sesame vodka · cold brew · velvet crema",
      image: "assets/scenes/cocktail-4.jpg"
    }
  ],

  offers: [
    {
      eyebrow: "Hand-folded",
      titleLine1: "DIM SUM",
      titleLine2: "BRUNCH FEAST",
      schedule: "Saturday & Sunday",
      badgeTop: "UP TO",
      badgeBig: "30%",
      badgeSub: "SAVE OFF",
      cta: "BOOK BRUNCH",
      note: "12:00 – 16:00",
      subNote: "Unlimited baskets",
      image: "assets/dishes/dish-xlb-lg.png"
    },
    {
      eyebrow: "Golden hour by the sea",
      titleLine1: "SUNSET",
      titleLine2: "COCKTAIL HOUR",
      schedule: "Tuesday to Friday · 5:00 – 7:00 PM",
      badgeTop: "2 FOR",
      badgeBig: "1",
      badgeSub: "SIGNATURE SIPS",
      cta: "RESERVE BAR",
      note: "Deck & Lounge",
      subNote: "Live vinyl sets",
      image: "assets/dishes/dish-kungpao-lg.png"
    },
    {
      eyebrow: "Chef's counter",
      titleLine1: "WOK HEI",
      titleLine2: "TASTING TABLE",
      schedule: "Every Evening · 7:30 PM Seating",
      badgeTop: "SAVE",
      badgeBig: "₹850",
      badgeSub: "WITH TEA PAIRING",
      cta: "BOOK TASTING",
      note: "6 Courses",
      subNote: "Limited to 12 seats",
      image: "assets/dishes/dish-duck-lg.png"
    }
  ],

  // Menu Book spreads (Front cover + 5 content spreads + Back cover)
  menuBook: {
    chapters: [
      {
        id: "cover",
        chip: "COVER",
        title: "The Wok",
        chinese: "镬气"
      },
      {
        id: "dimsum",
        chip: "DIM SUM",
        chapterLabel: "CHAPTER I",
        title: "DIM SUM",
        chinese: "点心",
        stamp: "点",
        tagline: "Folded by hand every morning, steamed to order",
        leftPhoto: "assets/scenes/combo-dimsum.jpg",
        leftHeading: "WELCOME TO THE WOK",
        leftCopy: "Wok hei is the smoky breath a seasoned wok gives food only at full fire. Everything on these pages is cooked for it: fast, hot, and to order.",
        pageNumLeft: "02",
        pageNumRight: "03",
        items: [
          { name: "Truffle Xiao Long Bao", desc: "Soup dumplings, black truffle, ginger vinegar", price: 595, veg: false },
          { name: "Crystal Prawn Har Gow", desc: "Translucent wheat-starch skin, bamboo shoot", price: 545, veg: false },
          { name: "Red Oil Wontons", desc: "Pork & chive, Sichuan chilli oil, black vinegar", price: 475, veg: false },
          { name: "Golden Pot Stickers", desc: "Pan-crisped, lacy base, sesame soy dip", price: 445, veg: false },
          { name: "Jade Spinach Dumplings", desc: "Water chestnut, shiitake, glass noodle", price: 425, veg: true }
        ]
      },
      {
        id: "wok",
        chip: "FROM THE WOK",
        chapterLabel: "CHAPTER II",
        title: "FROM THE WOK",
        chinese: "爆炒",
        stamp: "炒",
        tagline: "Blistered at 400°C over roaring carbon-steel flame",
        leftPhoto: "assets/scenes/kitchen-fire.jpg",
        leftHeading: "BREATH OF THE WOK",
        leftCopy: "High heat sears moisture inside while caramelising soy, Shaoxing wine and aromatics in seconds. Never steamed, never rushed.",
        pageNumLeft: "04",
        pageNumRight: "05",
        items: [
          { name: "Kung Pao Tiger Prawns", desc: "Dried chillies, roasted cashews, tribute pepper", price: 895, veg: false },
          { name: "Wok-Charred Baby Pak Choi", desc: "Golden fried garlic chips, smoky red chilli", price: 425, veg: true },
          { name: "Black Pepper Mud Crab", desc: "Cracked coastal crab, Sarawak pepper, butter", price: 1450, veg: false },
          { name: "Ma Po Silken Tofu", desc: "Fermented broad bean, crispy shiitake, leek", price: 495, veg: true },
          { name: "Typhoon Shelter Calamari", desc: "Crisp garlic crumb, fermented black bean, chilli", price: 645, veg: false }
        ]
      },
      {
        id: "roast",
        chip: "ROAST",
        chapterLabel: "CHAPTER III",
        title: "FROM THE ROAST",
        chinese: "烧味",
        stamp: "烧",
        tagline: "Air-dried, maltose-glazed, carved to order",
        leftPhoto: "assets/scenes/combo-duck.jpg",
        leftHeading: "CANTONESE ROASTERY",
        leftCopy: "Each bird hangs for forty-eight hours in sea-cooled air before meeting glowing charcoal, yielding glass-crisp mahogany skin.",
        pageNumLeft: "06",
        pageNumRight: "07",
        items: [
          { name: "Cantonese Roast Duck (Half)", desc: "Lacquered skin, plum sauce, cucumber batons", price: 1295, veg: false },
          { name: "Honey Char Siu Pork", desc: "Mountain blossom honey, fermented red bean", price: 845, veg: false },
          { name: "Crackling Pork Belly", desc: "Five-spice salt crust, mustard, hoisin", price: 895, veg: false },
          { name: "Five-Spice Cauliflower", desc: "Smoked hoisin glaze, toasted white sesame", price: 495, veg: true },
          { name: "Soy-Braised Aubergine", desc: "Claypot caramelised garlic, Thai basil", price: 465, veg: true }
        ]
      },
      {
        id: "noodles",
        chip: "NOODLES & RICE",
        chapterLabel: "CHAPTER IV",
        title: "NOODLES & RICE",
        chinese: "面饭",
        stamp: "面",
        tagline: "Hand-pulled wheat ribbons and smoked jasmine grains",
        leftPhoto: "assets/scenes/strip-noodles.jpg",
        leftHeading: "PULLED BY HAND",
        leftCopy: "Our noodle bench folds and stretches high-protein dough every afternoon, paired with broths simmered twelve hours.",
        pageNumLeft: "08",
        pageNumRight: "09",
        items: [
          { name: "Chengdu Dan Dan Noodles", desc: "Sesame-chilli sauce, crispy mince, peanuts", price: 545, veg: false },
          { name: "XO Prawn Fried Rice", desc: "Jasmine rice, golden egg, dried scallop XO", price: 625, veg: false },
          { name: "Scallion Oil Biang Biang", desc: "Hand-ripped wide belt noodles, charred leek", price: 485, veg: true },
          { name: "Wild Mushroom Longevity", desc: "E-fu noodles, shiitake, yellow chives", price: 515, veg: true },
          { name: "Mango Pomelo Sago", desc: "Chilled Alphonso cream, ruby pomelo, mint", price: 395, veg: true }
        ]
      },
      {
        id: "bar",
        chip: "BAR & TEA",
        chapterLabel: "CHAPTER V",
        title: "BAR & TEA",
        chinese: "茶酒",
        stamp: "酒",
        tagline: "Coastal botanicals, high-mountain oolong & late-night pours",
        leftPhoto: "assets/scenes/cocktail-3.jpg",
        leftHeading: "AT THE SEA BAR",
        leftCopy: "Tea leaves from Wuyi cliffs meet bright citrus, smoked spirits, and sea air on the sunset deck.",
        pageNumLeft: "10",
        pageNumRight: "11",
        items: [
          { name: "Jasmine Negroni", desc: "Jasmine gin, Campari, bianco vermouth", price: 750, veg: true },
          { name: "Oolong Old Fashioned", desc: "Roasted tieguanyin bourbon, palm sugar", price: 790, veg: true },
          { name: "Yuzu Sunset", desc: "Japanese yuzu, vodka, sea salt foam", price: 710, veg: true },
          { name: "Lychee Elderflower Spritz", desc: "Cold-pressed lychee, sparkling wine", price: 650, veg: true },
          { name: "Gongfu Phoenix Oolong Pot", desc: "Single-estate honey orchid loose leaf", price: 380, veg: true }
        ]
      }
    ]
  },

  barNights: [
    {
      tag: "THE LOUNGE",
      title: "RED ROOM",
      when: "THE LOUNGE · WEDNESDAYS",
      desc: "Low crimson lanterns, vinyl deep cuts and smoky oolong pours until midnight.",
      image: "assets/scenes/cocktail-3.jpg"
    },
    {
      tag: "SIGNATURE",
      title: "SICHUAN RITA",
      when: "SIGNATURE · ALL WEEK",
      desc: "Blood orange, chilli salt rim, a sprig of fire.",
      image: "assets/scenes/cocktail-2.jpg"
    },
    {
      tag: "WEEKENDS",
      title: "LATE NIGHT",
      when: "WEEKENDS · 10 PM – 1 AM",
      desc: "Dim sum baskets, champagne sabrage and ocean breeze on the upper deck.",
      image: "assets/scenes/night-latenight.jpg"
    },
    {
      tag: "FRIDAY",
      title: "NEON FRIDAYS",
      when: "FRIDAY · FROM 9 PM",
      desc: "High-energy house selectors, neon pours and flaming wok counter specials.",
      image: "assets/scenes/cocktail-5.jpg"
    },
    {
      tag: "THURSDAY",
      title: "SUNSET SESSIONS",
      when: "THURSDAY · 5:30 PM",
      desc: "Golden hour aperitivos overlooking the tide with chilled lychee spritzes.",
      image: "assets/scenes/cocktail-6.jpg"
    },
    {
      tag: "SUNDAY",
      title: "CABANA CLUB",
      when: "SUNDAY · ALL AFTERNOON",
      desc: "Private beach cabanas, sharing duck platters and acoustic sunset sets.",
      image: "assets/scenes/combo-group.jpg"
    }
  ],

  seatZones: [
    {
      id: "bar-counter",
      name: "Bar Counter",
      sub: "Front row to shakes & flame",
      capacity: "1–4 guests",
      view: "Cocktail theatre & neon glow",
      image: "assets/scenes/cocktail-4.jpg",
      coords: { x: -115, y: -55, z: 22 }
    },
    {
      id: "terrace",
      name: "Terrace",
      sub: "Open-air lantern tables",
      capacity: "2–8 guests",
      view: "Sea breeze & wok line hum",
      image: "assets/scenes/combo-group.jpg",
      coords: { x: 95, y: -40, z: 26 }
    },
    {
      id: "lounge",
      name: "Red Lounge",
      sub: "Velvet booths & vinyl sound",
      capacity: "2–6 guests",
      view: "Intimate amber lantern light",
      image: "assets/scenes/cocktail-3.jpg",
      coords: { x: -85, y: 75, z: 18 }
    },
    {
      id: "sunset-deck",
      name: "Sunset Deck",
      sub: "Directly above the tide",
      capacity: "2–12 guests",
      view: "Unobstructed horizon & waves",
      image: "assets/scenes/night-latenight.jpg",
      coords: { x: 105, y: 72, z: 32 }
    }
  ]
};
