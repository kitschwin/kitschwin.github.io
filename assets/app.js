/* KitschLab Interactive Studio Script (i18n + Theme + AeroTPE Preview + Live Converter) */
(function () {
  "use strict";

  // [TODO: 申請通過後，將下方網址與各方案專屬結帳連結替換為您的實際網址即可生效]
  const SUPPORT_LINKS = {
    tw: "https://oen.tw/",
    en: "https://ko-fi.com/"
  };

  const SUPPORT_TIERS = [
    { priceZh: "NT$ 60", priceEn: "$2", urlTw: "", urlEn: "" },
    { priceZh: "NT$ 120", priceEn: "$5", urlTw: "", urlEn: "" },
    { priceZh: "NT$ 250", priceEn: "$10", urlTw: "", urlEn: "" }
  ];

  const I18N = {
    zh: {
      nav_apps: "旗下作品",
      nav_playground: "線上換算體驗",
      nav_craft: "設計理念",
      nav_privacy: "隱私權條款",
      nav_coffee: "請喝咖啡",
      lang_btn: "EN",
      hero_eyebrow: "台灣獨立開發工作室 · Android 原生工具設計",
      hero_title_1: "打造直覺、精準且",
      hero_title_grad: "貼近台灣日常",
      hero_title_2: "的行動工具體驗",
      hero_lead:
        "KitschLab 專注於以 Jetpack Compose 與 Material 3 打造輕快、免註冊且重視隱私的 Android 工具應用程式——從台斤、台兩、坪、甲到台尺與量米杯，讓日常與專業換算一鍵秒速完成。",
      /* [TODO: AeroTPE 上線後可切換回包含 AeroTPE 的簡介與 5 款數量]
      hero_lead:
        "KitschLab 專注於以 Jetpack Compose 與 Material 3 打造輕快、免註冊且重視隱私的 Android 應用程式——從桃園機場即時航班聯運，到結合台斤、坪、台尺與量米杯的專業單位換算系列。",
      */
      hero_cta_primary: "探索旗下 App",
      hero_cta_secondary: "線上體驗單位換算",
      metric_1_val: "4 款",
      metric_1_lbl: "原生 Android 工具應用",
      metric_2_val: "0 帳號",
      metric_2_lbl: "免註冊登入・資料留存本機",
      metric_3_val: "Material 3",
      metric_3_lbl: "Jetpack Compose 現代介面",

      suite_head: "KitschLab 單位換算系列",
      suite_badge: "支援算式輸入",
      suite_u1: "面積 · 坪 (Ping)",
      suite_u2: "公制 · 平方公尺 (m²)",

      aero_sub: "桃園國際機場 · TPE 即時看板",
      aero_live: "TDX 即時連線",
      bc_dep_label: "桃園 TPE",
      bc_est: "飛行時間",
      bc_terminal_lbl: "航廈 / 櫃檯",
      bc_gate_lbl: "登機門",
      bc_dep_time_lbl: "表定起飛",
      bento_park_lbl: "航廈停車場剩餘",
      bento_mrt_lbl: "機捷往台北車站",
      bento_spaces: "空位",
      bento_min: "分鐘進站",

      apps_kicker: "Featured Products",
      apps_heading: "專為真實生活情境打造的 Android 應用",
      apps_sub: "摒棄繁雜選單與冗餘權限，打開瞬間即能完成查詢與計算。",

      flagship_badge: "旗艦交通工具",
      flagship_title: "AeroTPE — 桃園機場即時看版",
      flagship_desc:
        "整合桃園國際機場出入境航班動態、T1/T2 停車場剩餘車位、機場捷運倒數與高鐵客運轉乘資訊。無論是搭機出國或接送親友，都能將航班釘選為擬真登機證卡片，並在手機桌面透過 Widget 一眼掌握最新狀態。",
      play_download: "前往 Google Play 查看",
      f1_title: "釘選登機證卡片",
      f1_desc: "追蹤最多 3 班出入境班機，即時顯示報到櫃檯、登機門與行李轉盤。",
      f2_title: "T1 / T2 停車空位即時查",
      f2_desc: "串接桃機官方開放資料，隨時掌握 P1–P4 與電動車充電車位餘額。",
      f3_title: "機捷・高鐵・客運聯運",
      f3_desc: "依據班機所屬航廈（A12 / A13），同步提供機捷發車倒數與轉乘指引。",
      f4_title: "Android 桌面即時小工具",
      f4_desc: "免開啟 App，在主畫面即可左右切換釘選航班並一鍵更新動態。",

      series_title: "單位換算系列（Unit Converter Series）",
      series_pill_1: "內建四則與括號次方計算機",
      series_pill_2: "台灣在地度量衡完整收錄",
      series_pill_3: "自動記憶常用單位",

      w_title: "重量換算",
      w_sub: "Weight Converter · 7 種常用單位",
      w_desc: "支援市場買菜與烘焙最常用的「台斤、台兩」與國際公英制雙向即時換算，內建算式鍵盤可直接邊算總價邊轉單位。",
      l_title: "長度換算",
      l_sub: "Length Converter · 16 種公英台市制",
      l_desc: "完整涵蓋室內裝修與工程必備的「台尺、台寸」、市尺、公分、公尺、英尺、英寸與海里，分類清晰秒速切換。",
      a_title: "面積換算",
      a_sub: "Area Converter · 19 種房地產與土地單位",
      a_desc: "針對台灣看屋買房與農地買賣量身打造，精準換算「坪、甲、分、厘」與平方公尺、公頃、英畝。",
      v_title: "容積換算",
      v_sub: "Volume Converter · 27 種料理與材積單位",
      v_desc: "獨家整合台灣廚房常用的「量米杯 (180mL)」、大匙、茶匙、美制/英制加侖，以及裝潢木材「才（立方台尺）、台升」。",
      try_web_btn: "在下方試算 →",
      google_play_link: "Google Play 商店",

      pg_kicker: "Interactive Web Demo",
      pg_heading: "線上即時體驗：台灣在地單位換算",
      pg_sub: "採用與 KitschLab Android App 完全一致的精準換算倍率，立即在網頁上試用雙向秒速轉換。",
      tab_weight: "重量",
      tab_length: "長度",
      tab_area: "面積",
      tab_volume: "容積",
      copy_btn: "複製結果",
      copied_btn: "已複製 ✓",
      pg_get_app: "下載此款 Android App",

      craft_kicker: "Engineering & Privacy",
      craft_heading: "KitschLab 的開發堅持",
      craft_sub: "每一個細節都圍繞速度、準確度與使用者隱私而設計。",
      c1_title: "100% Jetpack Compose 原生架構",
      c1_desc: "全面採用現代 Kotlin 與 Material 3 設計語言，支援動態深淺色主題、Edge-to-Edge 全螢幕視覺與極致流暢的啟動體驗。",
      c2_title: "隱私優先・零帳號綁定",
      c2_desc: "旗下所有工具無需註冊或登入即可完整使用。您輸入的數值與常用單位偏好僅儲存在裝置本機，絕不上傳開發者伺服器。",
      c3_title: "深耕台灣在地生活細節",
      c3_desc: "從 1 台斤 = 600g、1 坪 = 400/121 m²、1 台尺 = 10/33 m 到 1 量米杯 = 180mL，精準解決跨國通用工具忽略的在地需求。",

      sup_badge: "SUPPORT INDEPENDENT STUDIO",
      sup_heading: "喜歡這些免費小工具嗎？請 KitschLab 喝杯咖啡 ☕",
      sup_desc: "旗下所有 App 皆免註冊、免費提供使用。如果我們的工具曾幫您省下換算與查詢的寶貴時間，歡迎小額應援支持，讓我們持續維護更新並打造更多貼近日常的實用作品！",
      tier_1: "美式打氣",
      tier_2: "拿鐵應援",
      tier_3: "下午茶套餐",
      sup_cta: "請開發者喝杯咖啡",
      sup_methods: "支援 Apple Pay · Google Pay · 信用卡 · 亦可自訂金額",

      footer_desc: "專注打造輕快、精準、貼近日常生活的 Android 原生工具應用程式。",
      footer_col_apps: "應用程式",
      footer_col_legal: "開發者資訊與法規",
      footer_privacy: "隱私權條款 (Privacy Policy)",
      footer_appads: "廣告授權驗證 (app-ads.txt)",
      footer_github: "GitHub (@kitschwin)",
      footer_contact: "聯絡信箱",
      footer_rights: "© 2026 KitschLab. All rights reserved."
    },
    en: {
      nav_apps: "Apps",
      nav_playground: "Live Demo",
      nav_craft: "Philosophy",
      nav_privacy: "Privacy Policy",
      nav_coffee: "Support",
      lang_btn: "繁中",
      hero_eyebrow: "Independent Android Studio in Taiwan",
      hero_title_1: "Crafted Android Utilities for ",
      hero_title_grad: "Everyday Precision",
      hero_title_2: "",
      hero_lead:
        "KitschLab builds fast, privacy-first Android utilities with Jetpack Compose and Material 3 — featuring specialized unit converters tailored for both global standards and traditional Taiwan units.",
      /* [TODO: Uncomment when AeroTPE launches]
      hero_lead:
        "KitschLab builds fast, privacy-first Android apps with Jetpack Compose and Material 3 — from real-time Taoyuan Airport flight & transit dashboards to specialized unit converters tailored for Taiwan & global standards.",
      */
      hero_cta_primary: "Explore Our Apps",
      hero_cta_secondary: "Try Live Converter",
      metric_1_val: "4 Apps",
      metric_1_lbl: "Native Android Utilities",
      metric_2_val: "Zero Login",
      metric_2_lbl: "100% On-Device Preferences",
      metric_3_val: "Material 3",
      metric_3_lbl: "Built with Jetpack Compose",

      suite_head: "KitschLab Unit Converter Suite",
      suite_badge: "Expression Keypad",
      suite_u1: "Area · Taiwan Ping (坪)",
      suite_u2: "Metric · Sq Meter (m²)",

      aero_sub: "Taoyuan Int'l Airport · TPE Live Hub",
      aero_live: "TDX Live Connected",
      bc_dep_label: "Taipei TPE",
      bc_est: "Est. Flight",
      bc_terminal_lbl: "Terminal / Counter",
      bc_gate_lbl: "Gate",
      bc_dep_time_lbl: "Scheduled",
      bento_park_lbl: "Terminal Parking Live",
      bento_mrt_lbl: "Airport MRT to Taipei",
      bento_spaces: "spaces",
      bento_min: "min",

      apps_kicker: "Featured Products",
      apps_heading: "Purpose-Built Android Apps for Real Scenarios",
      apps_sub: "No bloated menus or unnecessary permissions — open and get answers in milliseconds.",

      flagship_badge: "Flagship Travel Utility",
      flagship_title: "AeroTPE — Taoyuan Airport Live Hub",
      flagship_desc:
        "All-in-one real-time flight tracker, T1/T2 parking availability monitor, Airport MRT countdown, and transit guide for Taiwan Taoyuan International Airport (TPE). Pin flights as boarding pass cards and glance at live updates right from your Android home screen widget.",
      play_download: "View on Google Play",
      f1_title: "Pinned Boarding Pass Cards",
      f1_desc: "Pin up to 3 departure or arrival flights with live check-in counter, gate, and baggage carousel updates.",
      f2_title: "Live T1 / T2 Parking Spaces",
      f2_desc: "Connected to official airport open data for P1–P4 lots including EV charging zones.",
      f3_title: "Airport MRT, THSR & Bus Sync",
      f3_desc: "Automatically surfaces A12 / A13 Airport MRT departures and transfer options matched to your terminal.",
      f4_title: "Home Screen Live Widget",
      f4_desc: "Cycle through pinned flights and check terminal parking right on your Android home screen.",

      series_title: "Unit Converter Series",
      series_pill_1: "Built-in Scientific Expression Keypad",
      series_pill_2: "Metric, Imperial & Taiwan Local Units",
      series_pill_3: "Remembers Favorite Units",

      w_title: "Weight Converter",
      w_sub: "重量換算 · 7 Essential Units",
      w_desc: "Instant two-way conversion across kg, g, mg, lb, oz, and Taiwan Catty (台斤 600g) & Tael (台兩) with a built-in arithmetic keypad.",
      l_title: "Length Converter",
      l_sub: "長度換算 · 16 Metric, Imperial & Local Units",
      l_desc: "Covers km, m, cm, mm, mile, ft, inch, yard, nautical mile, and traditional Taiwan尺/寸 for interior design and engineering.",
      a_title: "Area Converter",
      a_sub: "面積換算 · 19 Real Estate & Land Units",
      a_desc: "Designed for property & land sizing with exact Ping (坪), Jia (甲), m², hectare, acre, and square feet conversions.",
      v_title: "Volume Converter",
      v_sub: "容積換算 · 27 Culinary & Timber Units",
      v_desc: "Combines culinary measures (180mL Rice Cup, metric/US cups, tbsp, tsp), US/Imperial gallons, liters, and Taiwan cubic尺 (才).",
      try_web_btn: "Try Live Below →",
      google_play_link: "Google Play",

      pg_kicker: "Interactive Web Demo",
      pg_heading: "Try It Live: Instant Unit Conversion",
      pg_sub: "Powered by the exact conversion ratios from KitschLab's Android apps. Test two-way conversion right in your browser.",
      tab_weight: "Weight",
      tab_length: "Length",
      tab_area: "Area",
      tab_volume: "Volume",
      copy_btn: "Copy Result",
      copied_btn: "Copied ✓",
      pg_get_app: "Get This Android App",

      craft_kicker: "Engineering & Privacy",
      craft_heading: "How We Build at KitschLab",
      craft_sub: "Every detail is engineered around speed, mathematical precision, and user privacy.",
      c1_title: "100% Native Jetpack Compose",
      c1_desc: "Crafted with modern Kotlin and Material 3 with adaptive dark/light themes, edge-to-edge layouts, and instant cold starts.",
      c2_title: "Privacy First · Zero Accounts",
      c2_desc: "No sign-ups or logins required. All calculations and favorite unit preferences stay strictly on your device.",
      c3_title: "Exact Local & Global Standards",
      c3_desc: "Exact rational ratios (e.g., 1 Ping = 400/121 m², 1 Taiwan Catty = 600g, 1 Rice Cup = 180mL) without floating-point shortcuts.",

      sup_badge: "SUPPORT INDEPENDENT STUDIO",
      sup_heading: "Enjoying our free tools? Buy KitschLab a coffee ☕",
      sup_desc: "All KitschLab utilities are free to use with zero sign-ups. If our apps have saved you time, consider buying us a coffee to help fuel ongoing updates and new everyday utilities!",
      tier_1: "1 Coffee",
      tier_2: "2 Coffees",
      tier_3: "Coffee & Cake",
      sup_cta: "Buy Me a Coffee",
      sup_methods: "Supports Apple Pay · Google Pay · Credit Card · Custom Amount",

      footer_desc: "Independent Android studio crafting fast, accurate, and thoughtful everyday utilities.",
      footer_col_apps: "Applications",
      footer_col_legal: "Developer & Legal",
      footer_privacy: "Privacy Policy (隱私權條款)",
      footer_appads: "AdMob Verification (app-ads.txt)",
      footer_github: "GitHub (@kitschwin)",
      footer_contact: "Contact Email",
      footer_rights: "© 2026 KitschLab. All rights reserved."
    }
  };

  const FLIGHTS = [
    {
      code: "BR198",
      airlineZh: "長榮航空",
      airlineEn: "EVA Air",
      destCode: "NRT",
      destZh: "東京成田",
      destEn: "Tokyo Narita",
      statusZh: "登機準備 · 準點",
      statusEn: "On Time · Boarding Soon",
      duration: "3h 15m",
      terminal: "T2 / 14",
      gate: "C5",
      depTime: "08:50",
      parkTagZh: "第二航廈 P4",
      parkTagEn: "Terminal 2 · P4",
      parkSpaces: "428",
      mrtTypeZh: "A13 直達車",
      mrtTypeEn: "A13 Express",
      mrtMin: "4"
    },
    {
      code: "JX800",
      airlineZh: "星宇航空",
      airlineEn: "STARLUX",
      destCode: "NRT",
      destZh: "東京成田",
      destEn: "Tokyo Narita",
      statusZh: "報到中 · 準點",
      statusEn: "Check-in Open",
      duration: "3h 15m",
      terminal: "T1 / 5",
      gate: "A7",
      depTime: "08:30",
      parkTagZh: "第一航廈 P2",
      parkTagEn: "Terminal 1 · P2",
      parkSpaces: "312",
      mrtTypeZh: "A12 直達車",
      mrtTypeEn: "A12 Express",
      mrtMin: "6"
    },
    {
      code: "CI110",
      airlineZh: "中華航空",
      airlineEn: "China Airlines",
      destCode: "FUK",
      destZh: "福岡機場",
      destEn: "Fukuoka",
      statusZh: "準點起飛",
      statusEn: "Scheduled · On Time",
      duration: "2h 20m",
      terminal: "T2 / 8",
      gate: "D3",
      depTime: "06:50",
      parkTagZh: "第二航廈 P3",
      parkTagEn: "Terminal 2 · P3",
      parkSpaces: "516",
      mrtTypeZh: "A13 普通車",
      mrtTypeEn: "A13 Commuter",
      mrtMin: "8"
    }
  ];

  const CONVERTER_DATA = {
    weight: {
      playUrl: "https://play.google.com/store/apps/details?id=com.kitschwin.weighttrans",
      defaultFrom: 2,
      defaultTo: 1,
      defaultValue: 1,
      presets: [
        { labelZh: "1 公斤 → 台斤", labelEn: "1 kg → TW Catty", from: 2, to: 1, val: 1 },
        { labelZh: "1 台斤 → 公克", labelEn: "1 TW Catty → g", from: 1, to: 0, val: 1 },
        { labelZh: "16 盎司 → 磅", labelEn: "16 oz → lb", from: 5, to: 4, val: 16 },
        { labelZh: "10 台兩 → 公克", labelEn: "10 TW Tael → g", from: 3, to: 0, val: 10 }
      ],
      units: [
        { zh: "公克 (g)", en: "Gram (g)", sym: "g", factor: 1.0 },
        { zh: "台斤", en: "Taiwan Catty (台斤)", sym: "台斤", factor: 600.0 },
        { zh: "公斤 (kg)", en: "Kilogram (kg)", sym: "kg", factor: 1000.0 },
        { zh: "台兩", en: "Taiwan Tael (台兩)", sym: "台兩", factor: 37.5 },
        { zh: "磅 (lb)", en: "Pound (lb)", sym: "lb", factor: 453.59237 },
        { zh: "盎司 (oz)", en: "Ounce (oz)", sym: "oz", factor: 28.349523125 },
        { zh: "毫克 (mg)", en: "Milligram (mg)", sym: "mg", factor: 0.001 }
      ]
    },
    length: {
      playUrl: "https://play.google.com/store/apps/details?id=com.kitschwin.lengthtranscompose",
      defaultFrom: 8,
      defaultTo: 2,
      defaultValue: 6,
      presets: [
        { labelZh: "6 台尺 → 公分", labelEn: "6 TW Chi → cm", from: 8, to: 2, val: 6 },
        { labelZh: "100 公分 → 英寸", labelEn: "100 cm → in", from: 2, to: 6, val: 100 },
        { labelZh: "5 英尺 → 公分", labelEn: "5 ft → cm", from: 5, to: 2, val: 5 },
        { labelZh: "1 海里 → 公里", labelEn: "1 nmi → km", from: 7, to: 0, val: 1 }
      ],
      units: [
        { zh: "公里 (km)", en: "Kilometer (km)", sym: "km", factor: 100000.0 },
        { zh: "公尺 (m)", en: "Meter (m)", sym: "m", factor: 100.0 },
        { zh: "公分 (cm)", en: "Centimeter (cm)", sym: "cm", factor: 1.0 },
        { zh: "毫米 (mm)", en: "Millimeter (mm)", sym: "mm", factor: 0.1 },
        { zh: "英里 (mi)", en: "Mile (mi)", sym: "mi", factor: 160934.4 },
        { zh: "英尺 (ft)", en: "Foot (ft)", sym: "ft", factor: 30.48 },
        { zh: "英寸 (in)", en: "Inch (in)", sym: "in", factor: 2.54 },
        { zh: "海里 (nmi)", en: "Nautical Mile (nmi)", sym: "nmi", factor: 185200.0 },
        { zh: "台尺", en: "Taiwan Chi (台尺)", sym: "台尺", factor: 1000.0 / 33.0 },
        { zh: "台寸", en: "Taiwan Cun (台寸)", sym: "台寸", factor: 100.0 / 33.0 }
      ]
    },
    area: {
      playUrl: "https://play.google.com/store/apps/details?id=com.kitschwin.areatranscompose",
      defaultFrom: 6,
      defaultTo: 2,
      defaultValue: 30,
      presets: [
        { labelZh: "30 坪 → 平方公尺", labelEn: "30 Ping → m²", from: 6, to: 2, val: 30 },
        { labelZh: "100 m² → 坪", labelEn: "100 m² → Ping", from: 2, to: 6, val: 100 },
        { labelZh: "1 甲 → 坪", labelEn: "1 Jia → Ping", from: 4, to: 6, val: 1 },
        { labelZh: "1 公頃 → 坪", labelEn: "1 ha → Ping", from: 1, to: 6, val: 1 }
      ],
      units: [
        { zh: "平方公里 (km²)", en: "Sq Kilometer (km²)", sym: "km²", factor: 1000000.0 },
        { zh: "公頃 (ha)", en: "Hectare (ha)", sym: "ha", factor: 10000.0 },
        { zh: "平方公尺 (m²)", en: "Sq Meter (m²)", sym: "m²", factor: 1.0 },
        { zh: "英畝 (ac)", en: "Acre (ac)", sym: "ac", factor: 4046.8564224 },
        { zh: "甲 (台制)", en: "Taiwan Jia (甲)", sym: "甲", factor: (2934.0 * 400.0) / 121.0 },
        { zh: "分 (台制)", en: "Taiwan Fen (分)", sym: "分", factor: (293.4 * 400.0) / 121.0 },
        { zh: "坪", en: "Taiwan Ping (坪)", sym: "坪", factor: 400.0 / 121.0 },
        { zh: "平方英尺 (ft²)", en: "Sq Foot (ft²)", sym: "ft²", factor: 0.09290304 }
      ]
    },
    volume: {
      playUrl: "https://play.google.com/store/apps/details?id=com.kitschwin.volumetranscompose",
      defaultFrom: 5,
      defaultTo: 2,
      defaultValue: 2,
      presets: [
        { labelZh: "2 量米杯 → 毫升", labelEn: "2 Rice Cups → mL", from: 5, to: 2, val: 2 },
        { labelZh: "1 美制加侖 → 公升", labelEn: "1 US gal → L", from: 3, to: 1, val: 1 },
        { labelZh: "3 大匙 → 毫升", labelEn: "3 tbsp → mL", from: 6, to: 2, val: 3 },
        { labelZh: "10 才 → 立方公尺", labelEn: "10 Cai → m³", from: 8, to: 0, val: 10 }
      ],
      units: [
        { zh: "立方公尺 (m³)", en: "Cubic Meter (m³)", sym: "m³", factor: 1000.0 },
        { zh: "公升 (L)", en: "Liter (L)", sym: "L", factor: 1.0 },
        { zh: "毫升 (mL)", en: "Milliliter (mL)", sym: "mL", factor: 0.001 },
        { zh: "加侖 (美制 gal)", en: "US Gallon (gal)", sym: "gal", factor: 3.785411784 },
        { zh: "美制量杯 (cup)", en: "US Cup (cup)", sym: "cup", factor: 3.785411784 / 16.0 },
        { zh: "量米杯 (180mL)", en: "TW Rice Cup (180mL)", sym: "量米杯", factor: 0.18 },
        { zh: "大匙 (tbsp 15mL)", en: "Tablespoon (15mL)", sym: "tbsp", factor: 0.015 },
        { zh: "茶匙 (tsp 5mL)", en: "Teaspoon (5mL)", sym: "tsp", factor: 0.005 },
        { zh: "立方台尺 (才)", en: "Taiwan Cai (才)", sym: "才", factor: 1000000.0 / 35937.0 },
        { zh: "台升", en: "Taiwan Sheng (台升)", sym: "台升", factor: 2401.0 / 1331.0 }
      ]
    }
  };

  let currentLang = localStorage.getItem("kl_lang") || "zh";
  let currentFlightIdx = 0;
  let currentCat = "weight";
  let currentTierIdx = 0;

  function renderSupportTiers() {
    const isZh = currentLang === "zh";
    const tierBtns = document.querySelectorAll(".coffee-tier");
    tierBtns.forEach((btn, idx) => {
      btn.classList.toggle("active", idx === currentTierIdx);
      const priceEl = btn.querySelector(".tier-price");
      const tier = SUPPORT_TIERS[idx];
      if (priceEl && tier) {
        priceEl.textContent = isZh ? tier.priceZh : tier.priceEn;
      }
    });

    const activeTier = SUPPORT_TIERS[currentTierIdx] || SUPPORT_TIERS[0];
    const priceLabel = isZh ? activeTier.priceZh : activeTier.priceEn;
    const ctaTextEl = document.getElementById("bmc-cta-text");
    if (ctaTextEl) {
      ctaTextEl.textContent = `${I18N[currentLang].sup_cta} · ${priceLabel}`;
    }

    const bmcBtn = document.getElementById("bmc-main-link");
    if (bmcBtn) {
      const specificUrl = isZh ? activeTier.urlTw : activeTier.urlEn;
      const fallbackUrl = isZh ? SUPPORT_LINKS.tw : (SUPPORT_LINKS.en || SUPPORT_LINKS.tw);
      bmcBtn.href = specificUrl || fallbackUrl;
    }
  }

  function formatNum(num) {
    if (!Number.isFinite(num)) return "—";
    if (num === 0) return "0";
    const abs = Math.abs(num);
    if (abs >= 1e9 || (abs > 0 && abs < 1e-6)) {
      return num.toExponential(6).replace(/\.?0+e/, "e");
    }
    const fixed = Number(num.toPrecision(9));
    return fixed.toLocaleString("en-US", { maximumFractionDigits: 7 });
  }

  function applyTheme(theme) {
    document.documentElement.setAttribute("data-theme", theme);
    const sun = document.getElementById("icon-sun");
    const moon = document.getElementById("icon-moon");
    if (sun && moon) {
      sun.style.display = theme === "dark" ? "block" : "none";
      moon.style.display = theme === "dark" ? "none" : "block";
    }
  }

  function initTheme() {
    const saved = localStorage.getItem("kl_theme");
    if (saved === "light" || saved === "dark") {
      applyTheme(saved);
    } else {
      const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
      applyTheme(prefersDark ? "dark" : "light");
    }

    const themeBtn = document.getElementById("theme-toggle");
    if (themeBtn) {
      themeBtn.addEventListener("click", function () {
        const next = document.documentElement.getAttribute("data-theme") === "dark" ? "light" : "dark";
        localStorage.setItem("kl_theme", next);
        applyTheme(next);
      });
    }
  }

  function renderFlightCard() {
    const f = FLIGHTS[currentFlightIdx];
    const isZh = currentLang === "zh";
    const setEl = (id, text) => {
      const el = document.getElementById(id);
      if (el) el.textContent = text;
    };
    setEl("bc-flight-title", `${f.code} · ${isZh ? f.airlineZh : f.airlineEn}`);
    setEl("bc-status", isZh ? f.statusZh : f.statusEn);
    setEl("bc-dest-code", f.destCode);
    setEl("bc-dest-name", isZh ? f.destZh : f.destEn);
    setEl("bc-duration", f.duration);
    setEl("bc-terminal", f.terminal);
    setEl("bc-gate", f.gate);
    setEl("bc-time", f.depTime);
    setEl("bento-park-tag", isZh ? f.parkTagZh : f.parkTagEn);
    setEl("bento-park-val", f.parkSpaces);
    setEl("bento-mrt-tag", isZh ? f.mrtTypeZh : f.mrtTypeEn);
    setEl("bento-mrt-val", f.mrtMin);

    document.querySelectorAll(".flight-tab").forEach((btn, idx) => {
      btn.classList.toggle("active", idx === currentFlightIdx);
    });
  }

  function populateConverterCategory(catKey, preserveSelection) {
    currentCat = catKey;
    const cat = CONVERTER_DATA[catKey];
    const fromSel = document.getElementById("pg-from-unit");
    const toSel = document.getElementById("pg-to-unit");
    const inputEl = document.getElementById("pg-input");
    const presetsEl = document.getElementById("pg-presets");
    const appLink = document.getElementById("pg-app-link");

    if (!fromSel || !toSel || !inputEl) return;

    const prevFrom = preserveSelection ? Number(fromSel.value) : cat.defaultFrom;
    const prevTo = preserveSelection ? Number(toSel.value) : cat.defaultTo;

    fromSel.innerHTML = "";
    toSel.innerHTML = "";

    cat.units.forEach((u, i) => {
      const label = currentLang === "zh" ? u.zh : u.en;
      fromSel.add(new Option(label, String(i)));
      toSel.add(new Option(label, String(i)));
    });

    fromSel.value = String(prevFrom < cat.units.length ? prevFrom : cat.defaultFrom);
    toSel.value = String(prevTo < cat.units.length ? prevTo : cat.defaultTo);

    if (!preserveSelection) {
      inputEl.value = String(cat.defaultValue);
    }

    if (presetsEl) {
      presetsEl.innerHTML = "";
      cat.presets.forEach((p) => {
        const chip = document.createElement("button");
        chip.type = "button";
        chip.className = "preset-chip";
        chip.textContent = currentLang === "zh" ? p.labelZh : p.labelEn;
        chip.addEventListener("click", () => {
          fromSel.value = String(p.from);
          toSel.value = String(p.to);
          inputEl.value = String(p.val);
          computeConversion();
        });
        presetsEl.appendChild(chip);
      });
    }

    if (appLink) {
      appLink.href = cat.playUrl;
    }

    document.querySelectorAll(".pg-tab").forEach((btn) => {
      btn.classList.toggle("active", btn.getAttribute("data-cat") === catKey);
    });

    computeConversion();
  }

  function computeConversion() {
    const cat = CONVERTER_DATA[currentCat];
    const fromSel = document.getElementById("pg-from-unit");
    const toSel = document.getElementById("pg-to-unit");
    const inputEl = document.getElementById("pg-input");
    const outEl = document.getElementById("pg-output");
    const formulaEl = document.getElementById("pg-formula");

    if (!fromSel || !toSel || !inputEl || !outEl || !formulaEl) return;

    const fromUnit = cat.units[Number(fromSel.value)] || cat.units[0];
    const toUnit = cat.units[Number(toSel.value)] || cat.units[1];
    const raw = parseFloat(inputEl.value);

    if (Number.isNaN(raw)) {
      outEl.textContent = "0";
    } else {
      const result = (raw * fromUnit.factor) / toUnit.factor;
      outEl.textContent = formatNum(result);
    }

    const oneRatio = fromUnit.factor / toUnit.factor;
    formulaEl.textContent = `1 ${fromUnit.sym} = ${formatNum(oneRatio)} ${toUnit.sym}`;
  }

  function applyLanguage(lang) {
    currentLang = lang;
    localStorage.setItem("kl_lang", lang);
    document.documentElement.lang = lang === "zh" ? "zh-Hant" : "en";

    const dict = I18N[lang];
    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      if (Object.prototype.hasOwnProperty.call(dict, key)) {
        el.textContent = dict[key];
      }
    });

    renderFlightCard();
    populateConverterCategory(currentCat, true);
    renderSupportTiers();
  }

  document.addEventListener("DOMContentLoaded", function () {
    initTheme();

    // Coffee tier visual & price selector
    document.querySelectorAll(".coffee-tier").forEach((tierBtn, idx) => {
      tierBtn.addEventListener("click", () => {
        currentTierIdx = idx;
        renderSupportTiers();
      });
    });

    // Flight tabs
    document.querySelectorAll(".flight-tab").forEach((btn, idx) => {
      btn.addEventListener("click", () => {
        currentFlightIdx = idx;
        renderFlightCard();
      });
    });

    // Playground category tabs
    document.querySelectorAll(".pg-tab").forEach((btn) => {
      btn.addEventListener("click", () => {
        const cat = btn.getAttribute("data-cat");
        if (cat) populateConverterCategory(cat, false);
      });
    });

    // Quick jump buttons from app cards ("Try Live Below")
    document.querySelectorAll("[data-jump-cat]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const cat = btn.getAttribute("data-jump-cat");
        if (cat) {
          populateConverterCategory(cat, false);
          const section = document.getElementById("playground");
          if (section) section.scrollIntoView({ behavior: "smooth" });
        }
      });
    });

    // Converter inputs & swap
    const fromSel = document.getElementById("pg-from-unit");
    const toSel = document.getElementById("pg-to-unit");
    const inputEl = document.getElementById("pg-input");
    const swapBtn = document.getElementById("pg-swap");
    const copyBtn = document.getElementById("pg-copy");

    if (fromSel) fromSel.addEventListener("change", computeConversion);
    if (toSel) toSel.addEventListener("change", computeConversion);
    if (inputEl) inputEl.addEventListener("input", computeConversion);

    if (swapBtn && fromSel && toSel) {
      swapBtn.addEventListener("click", () => {
        const tmp = fromSel.value;
        fromSel.value = toSel.value;
        toSel.value = tmp;
        computeConversion();
      });
    }

    if (copyBtn) {
      copyBtn.addEventListener("click", () => {
        const outEl = document.getElementById("pg-output");
        if (!outEl) return;
        navigator.clipboard.writeText(outEl.textContent.replace(/,/g, "")).then(() => {
          copyBtn.textContent = I18N[currentLang].copied_btn;
          setTimeout(() => {
            copyBtn.textContent = I18N[currentLang].copy_btn;
          }, 1600);
        });
      });
    }

    // Language toggle
    const langBtn = document.getElementById("lang-toggle");
    if (langBtn) {
      langBtn.addEventListener("click", () => {
        applyLanguage(currentLang === "zh" ? "en" : "zh");
      });
    }

    populateConverterCategory("weight", false);
    applyLanguage(currentLang);
  });
})();
