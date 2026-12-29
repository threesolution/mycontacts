/**
 * 梁榮恩（William Leung）NFC 電子名片核心設定檔
 * 日後只需修改本檔內容，全站資訊、vCard 通訊錄檔案與繁簡切換皆會同步更新。
 */
window.PROFILE_DATA = {
  meta: {
    siteTitle: "梁榮恩 William Leung｜NFC 數位名片",
    brandName: "mycontacts",
    publicUrl: "https://threesolution.github.io/mycontacts/",
    // 個人大頭貼照片
    avatarUrl: "assets/images/avatar.jpg",
    // 若日後有自訂封面圖，將圖片放入 assets/images/cover.jpg 並把下方 null 改為 "assets/images/cover.jpg"
    coverUrl: null
  },

  identity: {
    nameZh: "梁榮恩",
    nameEn: "William Leung",
    initials: "WL",
    role: "占星師 · 作家 · 原創牌卡設計師",
    organization: "澳門占星協會／澳門塔羅協會會長",
    brandTitle: "梁榮恩的占星工房",
    brandEn: "WILLIAM LEUNG ASTROLOGY & DESIGN",
    tagline: "深耕星圖，連結古今智慧｜澳門原創牌卡與占星美學",
    location: "澳門 · Macau",
    mapsUrl: "https://maps.google.com/?q=Macau"
  },

  contact: {
    // 若想加入電話號碼，填入例如 "+853 6XXX XXXX" 即可自動顯示撥號按鈕與 vCard 電話欄位
    phone: "",
    wechatId: "astrologicalwilliam",
    lineId: "astrologicalwilliam",
    lineUrl: "https://line.me/ti/p/~astrologicalwilliam",
    email: "astrologicalwilliam@hotmail.com",
    websites: []
  },

  featuredBook: {
    badge: "暢銷專書 · 2026 出版",
    title: "《西洋占星擇日全書》",
    subtitle: "結合古典與現代占星技巧，挑出星盤最佳時間點",
    publisher: "大樹林出版 · 2026年7月",
    isbn: "ISBN 9786267592472",
    description:
      "系統整理古典擇日法則與現代星盤實戰，從開業、簽約、婚嫁到重要人生決策，收錄大量真實事件盤解析，帶你挑出最契合的星盤時間點。",
    url: "https://www.books.com.tw/products/0011055626?sloc=main",
    ctaLabel: "前往博客來查看本書"
  },

  about: [
    "來自澳門的占星師、作家與原創牌卡設計師，擁有中山大學哲學碩士學位，現任澳門占星協會及澳門塔羅協會會長。",
    "持有中世紀占星權威羅伯特·左拉（Robert Zoller）頒發之占星文憑，並曾師承梅蘭妮·瑞哈特（Melanie Reinhart）、琳恩·貝兒（Lynn Bell）等當代大師，擅長將古典占星（擇日、卜卦、世俗占星）與現代心理占星融會貫通。",
    "除了一對一星盤諮詢與教學，也致力於把傳統神諭系統與在地文化美學結合，著有《西洋占星擇日全書》，並原創設計三十八張中葡雙主角豪華版《澳門雷諾曼》。"
  ],

  socials: [
    {
      id: "youtube",
      name: "YouTube",
      handle: "@梁榮恩LiangRongEn",
      url: "https://www.youtube.com/@%E6%A2%81%E6%A6%AE%E6%81%A9LiangRongEn",
      action: "link"
    },
    {
      id: "vocus",
      name: "方格子",
      handle: "梁榮恩的占星工房",
      url: "https://vocus.cc/user/@astrologicalwilliam",
      action: "link"
    },
    {
      id: "facebook",
      name: "FB 專頁",
      handle: "聽海恩言",
      url: "https://www.facebook.com/105512788714217",
      action: "link"
    },
    {
      id: "instagram",
      name: "Instagram",
      handle: "@liangrongenastrology",
      url: "https://www.instagram.com/liangrongenastrology/",
      action: "link"
    },
    {
      id: "threads",
      name: "Threads",
      handle: "@william_leungwingen",
      url: "https://www.threads.net/@william_leungwingen",
      action: "link"
    },
    {
      id: "xiaohongshu",
      name: "小紅書",
      handle: "95169866054",
      copyText: "95169866054",
      action: "copy"
    },
    {
      id: "wechat_oa",
      name: "微信公眾號",
      handle: "梁榮恩占星",
      copyText: "梁榮恩占星",
      action: "copy"
    },
    {
      id: "wechat_channels",
      name: "微信視頻號",
      handle: "梁榮恩",
      copyText: "梁榮恩",
      action: "copy"
    },
    {
      id: "bilibili",
      name: "Bilibili",
      handle: "海恩占星",
      url: "https://search.bilibili.com/upuser?keyword=%E6%B5%B7%E6%81%A9%E5%8D%A0%E6%98%9F",
      action: "link"
    },
    {
      id: "douyin",
      name: "抖音",
      handle: "astrologywilliam",
      copyText: "astrologywilliam",
      action: "copy"
    },
    {
      id: "tiktok",
      name: "TikTok",
      handle: "@liangrongenastrology",
      url: "https://www.tiktok.com/@liangrongenastrology",
      action: "link"
    },
    {
      id: "line",
      name: "LINE",
      handle: "astrologicalwilliam",
      url: "https://line.me/ti/p/~astrologicalwilliam",
      action: "link"
    }
  ],

  specialties: [
    "古典占星",
    "西洋占星擇日",
    "卜卦占星",
    "世俗占星",
    "雷諾曼牌陣",
    "原創牌卡設計",
    "品牌平面視覺"
  ],

  languages: ["粵語", "國語／普通話", "English"],

  services: [
    "一對一星盤諮詢",
    "重要事件擇日評估",
    "雷諾曼實戰教學",
    "原創牌卡視覺全案",
    "品牌識別與出版設計",
    "授權聯名與商業合作"
  ],

  consultations: {
    note: "加 LINE／微信（astrologicalwilliam）先回覆適合方案與報價，確認有需要再約時間。",
    templateText: "你好梁老師，我想了解一對一諮詢（擇日／卜卦／本命），目前想處理的問題是：",
    templateBtnLabel: "複製私訊開口範本",
    items: [
      {
        badge: "擇日評估",
        title: "重要事件擇日",
        desc: "開業、簽約、婚嫁、醫美手術｜結合西洋古典與印度曆雙系統，挑出專屬你的避坑吉時。",
        prep: "需提供：預計事件、地區、盡可能精準的出生資料"
      },
      {
        badge: "一事一占",
        title: "卜卦占星／雷諾曼",
        desc: "針對單一急迫難題（合作成敗、感情動向、財務決策、訴訟），直接給出明確吉凶與行動建議。",
        prep: "無需出生時間，加好友後直接簡述問題背景即可"
      },
      {
        badge: "全盤解析",
        title: "本命與年度流年",
        desc: "人生定位、事業轉折、財運與感情週期深度拆解，提前掌握未來一年關鍵節點。",
        prep: "需提供：西曆出生年月日時分與出生地"
      }
    ]
  },

  portfolio: [
    {
      title: "《澳門雷諾曼》三十八張豪華版",
      caption:
        "把傳統 Blue Owl 雷諾曼體系安放進澳門四百年街巷記憶，額外繪製葡籍／土生葡人雙主角牌，結合四花色葡磚視覺系統。",
      linkLabel: "瀏覽完整 38 張線上圖鑑 →",
      linkUrl: "https://threesolution.github.io/macau-lenormand/",
      images: [
        { src: "assets/images/box-cover.webp", alt: "澳門雷諾曼牌盒封面", label: "典藏牌盒封面" },
        { src: "assets/images/card-01.webp", alt: "01 驛者", label: "01 驛者" },
        { src: "assets/images/card-31.webp", alt: "31 太陽", label: "31 太陽" },
        { src: "assets/images/card-00.webp", alt: "青花葡磚牌背", label: "青花葡磚牌背" }
      ]
    }
  ],

  experience: [
    {
      title: "會長",
      org: "澳門占星協會 · 澳門塔羅協會",
      period: "現任",
      desc: "推動澳門與華語圈古典占星、塔羅與雷諾曼系統化研究、講座及專業交流。"
    },
    {
      title: "創辦人 · 占星師 · 作家",
      org: "梁榮恩的占星工房",
      period: "持續耕耘",
      desc: "提供本命、流年、卜卦與擇日深度諮詢，並透過專書與影音頻道分享歷史世俗占星與實戰技法。"
    },
    {
      title: "主創設計師",
      org: "《澳門雷諾曼》原創牌卡與平面設計全案",
      period: "2026",
      desc: "獨立完成世界觀企劃、38 張牌面視覺統籌、牌盒結構與印前完稿，並承接品牌與出版設計專案。"
    }
  ],

  education: [
    {
      title: "哲學碩士",
      org: "中山大學",
      period: "學歷",
      desc: "以哲學與人文思維為根基，將理性架構與象徵解讀融入星盤分析與教學。"
    }
  ],

  certificates: [
    {
      title: "中世紀占星文憑（Diploma in Medieval Astrology）",
      org: "Robert Zoller（羅伯特·左拉）",
      period: "國際認證",
      desc: "師承中世紀古典占星權威，系統研習傳統技法與星圖論斷。"
    },
    {
      title: "當代占星深度師承進修",
      org: "Melanie Reinhart · Lynn Bell 等國際大師",
      period: "專業進修",
      desc: "廣納當代殿堂級占星學者精髓，融貫心理占星、凱龍星與流年週期解讀。"
    }
  ],

  publications: [
    {
      title: "《西洋占星擇日全書》",
      org: "大樹林出版 · ISBN 9786267592472",
      period: "2026",
      desc: "結合古典與現代占星技巧，挑出星盤最佳時間點。"
    },
    {
      title: "《澳門雷諾曼》三十八張中葡雙主角豪華版",
      org: "原創設計典藏版 · 57 × 89 mm",
      period: "2026",
      desc: "揉合澳門四百年城市記憶與傳統 Blue Owl 朝向標準的原創神諭卡。"
    }
  ],

  footerNote: "© 2026 梁榮恩 William Leung · NFC 數位名片"
};
