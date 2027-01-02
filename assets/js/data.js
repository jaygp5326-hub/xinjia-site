/* =========================================================
   網站所有內容資料都在這裡。
   新增作品、經歷：在對應的陣列裡加一行就好，不用改 HTML。
   欄位說明：
     year      年份（數字）
     title     標題
     url       連結（YouTube 會自動抓縮圖；IG 和其他網站顯示文字卡）
     thumb     （選填）自訂縮圖路徑，例如 "images/works/hoka.jpg"，會蓋過自動縮圖
     role      （選填）你在這個案子的角色，例如「動作指導」
     featured  （選填）true = 首頁「商業作品」，選 3 個
     featuredBrand （選填）true = 首頁「品牌合作精選」，選 3 個
     id        （選填）封面檔名。YouTube、IG 不用填，會自動用影片代碼；其他網站才要填
   ========================================================= */

window.SITE_DATA = {
  profile: {
    name: "王信傑",
    nameEn: "Xinjia Wang",
    email: "jay.gp5326@gmail.com",
    instagram: "https://www.instagram.com/xinjia.pk/",
    line: "https://line.me/ti/p/pc4E0de1wx",
    youtubeMain: "https://www.youtube.com/@w.s_watchstep"      // 小心台階：免費教學系列
  },

  /* 作品分類：依「對方請我做什麼」分。key 對應下面 works 的 category
     brand    品牌找我拍的：廣告、形象片、社群業配
     film     商業拍攝：MV、短片、廣告裡的演出或動作指導（role 寫角色）
     show     現場表演
     media    節目、新聞、採訪
     creative 自己企劃拍攝的作品、短片比賽 */
  categories: {
    brand: "品牌合作",
    film: "商業拍攝",
    show: "跑酷表演",
    media: "節目採訪",
    creative: "個人創作"
  },

  /* 精選：featuredBrand = 首頁「品牌合作」3 個；featured = 首頁「商業作品」3 個 */
  works: [
    /* ---------- 品牌合作 ---------- */
    { year: 2026, category: "brand", title: "GVAST 防雨電動滑板車", role: "社群短影音", url: "https://www.instagram.com/reel/DdX2PCZT24R/", featuredBrand: true },
    { year: 2026, category: "brand", title: "跑酷世界盃 X DJI Pocket", role: "社群短影音", url: "https://www.instagram.com/reel/Dejkoqwz7Eb/" },
    { year: 2024, category: "brand", title: "AIPRE AI 精準高蛋白", role: "社群短影音", url: "https://www.instagram.com/p/DDZZxMfzcoi/" },
    { year: 2025, category: "brand", title: "藍光盾 手機保護貼", role: "社群短影音", url: "https://www.instagram.com/reel/DLuu88ax6W1/", featuredBrand: true },
    { year: 2024, category: "brand", title: "果果能量 蛋白能量飲", role: "社群短影音", url: "https://www.instagram.com/reel/C8J2Kf5PR1l/", featuredBrand: true },
    { year: 2022, category: "film", title: "Tumaz Apparel 都會長褲", role: "廣告演出", url: "https://www.youtube.com/watch?v=g4PjPm6A1Z4" },
    { year: 2026, category: "film", title: "汐止跑酷公園 安全介紹", url: "https://www.youtube.com/watch?v=TusZK2Rnib0" },
    { year: 2025, category: "film", title: "Horizons 熊熊去哪兒 冒險篇", url: "https://www.youtube.com/watch?v=a_3EpXZ-IRg" },
    { year: 2024, category: "brand", title: "T-Rex Ultra 軍規 GPS 運動手錶", role: "社群短影音", url: "https://www.instagram.com/p/C01Gd59PUQy/" },
    { year: 2024, category: "brand", title: "VOUX Reboot 甦活機能系列", role: "社群短影音", url: "https://www.instagram.com/reel/C4c2DG-vWtj/" },
    { year: 2024, category: "brand", title: "Pisooka X 肌肉放鬆迷你按摩槍", role: "社群短影音", url: "https://www.instagram.com/reel/C5DlvZVvCVL/" },
    { year: 2023, category: "film", title: "Dcard Taiwan《兔人》", url: "https://www.youtube.com/watch?v=EYzOijTgbuA" },
    { year: 2023, category: "brand", title: "高彈球 魔術方塊版", url: "https://www.youtube.com/watch?v=OtJaHFuEz4o" },
    { year: 2023, category: "film", title: "Horizons｜Surrounded by Horizons", url: "https://www.youtube.com/watch?v=qTAYus33PQk" },
    { year: 2022, category: "brand", id: "hoka-c7", title: "Hoka Challenger 7 越野跑鞋", url: "https://www.outsiders.com.tw/post/20084" },
    { year: 2022, category: "brand", title: "非常G車 越野電動自行車", url: "https://www.youtube.com/watch?v=fte3F1VQPOQ" },
    { year: 2022, category: "brand", title: "1Percent_me 形象影片", url: "https://www.youtube.com/watch?v=Llq4PM_Y0CQ" },
    { year: 2022, category: "film", title: "藍光盾 電競霧面保護貼", url: "https://www.youtube.com/watch?v=Qyp1xYGT1b0" },

    /* ---------- 影視・動作指導 ---------- */
    { year: 2026, category: "film", title: "黃奇斌〈揣無自己彼單純的心〉MV", role: "動作指導", url: "https://www.youtube.com/watch?v=5ki3c8Szt7Y", featured: true },
    { year: 2023, category: "film", title: "火把音樂〈奪回這世代〉MV", role: "演出", url: "https://www.youtube.com/watch?v=Ffb1YlNp_5w", featured: true },
    { year: 2023, category: "film", title: "葉式特工 活屍樂園", role: "演出", url: "https://www.youtube.com/watch?v=Aj7P13k_nso", featured: true },

    /* ---------- 節目採訪 ---------- */
    { year: 2026, category: "media", title: "場邊故事 人物專訪", url: "https://www.instagram.com/reel/DguT1ighHrU/" },
    { year: 2026, category: "media", title: "運動心氣象 Podcast《跑酷 PARKOUR》", url: "https://www.youtube.com/watch?v=g4J3CE_f9MM" },
    { year: 2026, category: "media", title: "57 爆新聞", url: "https://www.youtube.com/watch?v=pbyJyXTT8q0" },
    { year: 2026, category: "media", title: "客家電視台《自學，學到哪裡去》", url: "https://www.youtube.com/watch?v=s_96WbxhQd8" },
    { year: 2025, category: "media", title: "台灣體能王", url: "https://www.youtube.com/watch?v=O-tVEHVzv4U" },
    { year: 2025, category: "media", id: "jinews", title: "即新聞 人物專訪", url: "https://www.facebook.com/share/v/16isDe59CP/" },
    { year: 2025, category: "media", title: "用力生活人物誌", url: "https://www.instagram.com/p/DODh1vLk6Sx/" },
    { year: 2024, category: "media", title: "綜藝大集合 官兵抓添丁冠軍", url: "https://www.youtube.com/watch?v=bSt1kWzrq_I" },
    { year: 2024, category: "media", id: "voux-run", title: "VOUX 主題企劃", url: "https://www.voux.com.tw/blog.ftl?bCode=BS-RUN" },
    { year: 2024, category: "media", id: "lexus-top60", title: "Lexus MY Film 前 60 強頒獎典禮", url: "https://www.instagram.com/stories/highlights/18054753838712088/" },
    { year: 2023, category: "media", title: "吳宗憲《小明星大跟班》", url: "https://www.youtube.com/watch?v=FPSAVaYOBt8" },
    { year: 2023, category: "media", title: "543 潮週娛玩 潮野派", url: "https://www.youtube.com/watch?v=bozHJ4DHU4A" },

    /* ---------- 跑酷表演 ---------- */
    { year: 2026, category: "show", title: "八三夭生日趴 特技表演", url: "https://www.instagram.com/reel/DciHxDfRwlN/" },
    { year: 2026, category: "show", title: "淡江大學跑酷社 招生表演", url: "https://www.instagram.com/reel/DdRmPFCBL5N/" },
    { year: 2023, category: "show", title: "西門電影公園 遊戲方程式", url: "https://www.youtube.com/watch?v=IgP2VkoyhC0" },
    { year: 2023, category: "show", title: "西門電影公園 人生沒有一套標準", url: "https://www.youtube.com/watch?v=D5nc94ZhafE" },
    { year: 2023, category: "show", title: "移動進行式 stay with us", url: "https://www.youtube.com/watch?v=EPoFnaFG07o" },
    { year: 2022, category: "show", title: "松菸水水劇場節 當代跑酷", url: "https://www.youtube.com/watch?v=wOmqpQqupG4" },
    { year: 2022, category: "show", title: "白晝之夜 跑酷工人命", url: "https://www.instagram.com/p/CjMolJ-L1Xq/" },

    /* ---------- 個人創作 ---------- */
    { year: 2026, category: "creative", title: "穿越機 FPV × 跑酷", url: "https://www.instagram.com/reel/DfNWjPGzAZq/" },
    { year: 2026, category: "creative", title: "跑酷形象影片", role: "企劃・演出", url: "https://www.youtube.com/watch?v=hhQ3OvZDypE" },
    { year: 2024, category: "film", title: "Lexus MY Film〈挑戰自我〉前 60 強", role: "短片比賽", url: "https://www.instagram.com/reel/C6lhxF9Ppy3/" },
    { year: 2024, category: "creative", title: "My 2024 Parkour 年度回顧", role: "企劃・剪輯", url: "https://www.instagram.com/p/DEM3-vCzi7_/" },
    { year: 2025, category: "brand", title: "Lexus MY Film 短影片比賽", role: "短片比賽", url: "https://www.instagram.com/reel/DJwPsmZT5ft/" },
    { year: 2024, category: "creative", title: "MFA HONG KONG", url: "https://www.youtube.com/watch?v=1qkXNkKAqLY" },
    { year: 2024, category: "creative", title: "Red Bull 超越極限", url: "https://www.instagram.com/p/DBu6C1Uz0Z_/" },
    { year: 2024, category: "creative", title: "MFA Drop Out Project", url: "https://www.youtube.com/watch?v=c2OVQf1ipSQ" },
    { year: 2024, category: "creative", title: "MFA 台中跑酷", url: "https://www.youtube.com/watch?v=VPePlg5FJ08" },
    { year: 2024, category: "creative", title: "歐洲跑酷雜誌攝影師 跑酷特技照", url: "https://www.instagram.com/p/C6-uk3vNoon/" },
    { year: 2023, category: "creative", title: "小心台階 台灣九份跑酷", url: "https://www.youtube.com/watch?v=lmdfbdP8YdM" },
    { year: 2022, category: "creative", title: "NIGHTMOVERS 夜行者 萬聖節跑酷", url: "https://www.youtube.com/watch?v=pktxWTikPm0" },
    { year: 2022, category: "creative", title: "貓抓獵人 cathunter & flowkiller", url: "https://www.youtube.com/watch?v=1M1peeWGPqM" }
  ],

  /* 照片牆：照片放 images/photos/，每張 200KB 以內。前 6 張會出現在首頁
     { src: "images/photos/01.jpg", alt: "照片內容說明", pos: "臉的位置 左右% 上下%", area: "照片牆位置 a～l" }
     照片上不放文字；pos 讓裁切時一定看得到臉。前 4 張（首頁）：橫、橫、直、直。照片牆 12 格排法在 style.css .photo-grid.wall */
  photos: [
    { src: "images/photos/12.jpg", alt: "王信傑攀上鐵架", pos: "45% 19%", area: "a" },
    { src: "images/photos/01.jpg", alt: "王信傑在藍天下跳躍", pos: "56% 15%", area: "i" },
    { src: "images/photos/10.jpg", alt: "王信傑在比賽中跳躍", pos: "38% 24%", area: "b" },
    { src: "images/photos/04.jpg", alt: "王信傑攀上鐵網", pos: "40% 28%", area: "c" },
    { src: "images/photos/07.jpg", alt: "王信傑穿黑色運動衣", pos: "26% 18%", area: "d" },
    { src: "images/photos/05.jpg", alt: "王信傑做海廢手作", pos: "50% 15%", area: "e" },
    { src: "images/photos/09.jpg", alt: "王信傑穿西裝", pos: "50% 20%", area: "f" },
    { src: "images/photos/06.jpg", alt: "王信傑戴帽子的半身照", pos: "45% 25%", area: "g" },
    { src: "images/photos/11.jpg", alt: "王信傑在攀岩牆上攀爬", pos: "35% 25%", area: "h" },
    { src: "images/photos/02.jpg", alt: "王信傑坐著微笑", pos: "37% 10%", area: "j" },
    { src: "images/photos/03.jpg", alt: "王信傑在比賽中翻越跳箱", pos: "73% 50%", area: "k" },
    { src: "images/photos/08.jpg", alt: "王信傑在攀岩館", pos: "50% 30%", area: "l" }
  ],

  /* 跑酷長影片（關於頁）：想加就在這裡多一行，只支援 YouTube */
  longVideos: [
    { year: 2026, title: "跑酷形象影片", url: "https://www.youtube.com/watch?v=hhQ3OvZDypE" },
    { year: 2024, title: "MFA HONG KONG", url: "https://www.youtube.com/watch?v=1qkXNkKAqLY" },
    { year: 2024, title: "MFA Drop Out Project", url: "https://www.youtube.com/watch?v=c2OVQf1ipSQ" },
    { year: 2023, title: "小心台階 台灣九份跑酷", url: "https://www.youtube.com/watch?v=lmdfbdP8YdM" }
  ],

  /* 免費教學影片（課程頁）：YouTube「小心台階」頻道【跑酷教學系列】，照學習順序排 */
  tutorials: [
    { level: "入門", title: "跑酷新手的第一堂課", showOnSite: true, url: "https://www.youtube.com/watch?v=sisDNXm8HGk" },
    { level: "入門", title: "四足運行", url: "https://www.youtube.com/watch?v=uswqTm86DCI" },
    { level: "入門", title: "護身", showOnSite: true, url: "https://www.youtube.com/watch?v=tb_ZL_uDIco" },
    { level: "入門", title: "後滾翻", url: "https://www.youtube.com/watch?v=1-Dog8oazEw" },
    { level: "入門", title: "欄杆平衡", url: "https://www.youtube.com/watch?v=rP1VfKfKcN4" },
    { level: "跳躍", title: "精準跳", url: "https://www.youtube.com/watch?v=AFWA8EOInUU" },
    { level: "跳躍", title: "助跑精準跳", showOnSite: true, url: "https://www.youtube.com/watch?v=vYe_xDi2LHo" },
    { level: "跳躍", title: "精準突破", url: "https://www.youtube.com/watch?v=r2q1yYOteoU" },
    { level: "撐躍", title: "安全撐躍", url: "https://www.youtube.com/watch?v=sPKzaTIvp3Y" },
    { level: "撐躍", title: "快速撐躍", url: "https://www.youtube.com/watch?v=vBc3xtjSfkg" },
    { level: "撐躍", title: "懶人撐躍", url: "https://www.youtube.com/watch?v=O-v0RHz-3bc" },
    { level: "撐躍", title: "踩牆撐躍", url: "https://www.youtube.com/watch?v=uE8YumGc-MA" },
    { level: "撐躍", title: "金剛撐躍", url: "https://www.youtube.com/watch?v=Ecp1FbTOTs4" },
    { level: "撐躍", title: "Dash", url: "https://www.youtube.com/watch?v=aaocYr-pkJ0" },
    { level: "撐躍", title: "KASH", url: "https://www.youtube.com/watch?v=mE6_dEQsWL8" },
    { level: "撐躍", title: "Monkey", url: "https://www.youtube.com/watch?v=FhzSm4oHcFA" },
    { level: "欄杆・牆", title: "Underbar", url: "https://www.youtube.com/watch?v=87oTjhIKYEk" },
    { level: "欄杆・牆", title: "Splat", url: "https://www.youtube.com/watch?v=-TV8ly52260" },
    { level: "欄杆・牆", title: "Tic Tac", url: "https://www.youtube.com/watch?v=89mka8fCpGc" },
    { level: "欄杆・牆", title: "Wall run", url: "https://www.youtube.com/watch?v=5JM_FcZosVY" },
    { level: "翻轉", title: "側手翻", url: "https://www.youtube.com/watch?v=8mUQZ4EukHk" },
    { level: "翻轉", title: "Reverse", url: "https://www.youtube.com/watch?v=BZsAiQK0vaQ" },
    { level: "翻轉", title: "Palmspin", url: "https://www.youtube.com/watch?v=QDEVL28aXQQ" }
  ],
  tutorialsChannel: "https://www.youtube.com/@w.s_watchstep/search?query=%E8%B7%91%E9%85%B7%E6%95%99%E5%AD%B8%E7%B3%BB%E5%88%97",

  /* 比賽成績與重要經歷（關於頁、首頁戰績條） */
  results: [
    { year: 2026, title: "跑酷亞洲盃 speed", place: "亞軍", highlight: true, url: "https://www.instagram.com/reel/DYCyaajz746/" },
    { year: 2026, title: "TheNextLevel skill", place: "亞軍", url: "https://www.instagram.com/reel/DaPRuT0zjkq/" },
    { year: 2025, title: "韓國 Way to the Top 大賽", place: "亞軍", highlight: true, url: "https://www.instagram.com/reel/DKzAnTKzBJr/" },
    { year: 2025, title: "全台跑酷大交流", place: "主辦人", url: "https://www.instagram.com/reel/DPya9L7E5Qp/" },
    { year: 2024, title: "全國跑酷大賽", place: "冠軍", highlight: true, url: "https://www.instagram.com/reel/DDUQJtAzrb2/" },
    { year: 2024, title: "新加坡 LCG 盃", place: "冠軍", highlight: true, url: "https://www.instagram.com/reel/C-hETcByPhS/" },
    { year: 2024, title: "歐洲跑酷大交流", place: "嘉賓", url: "https://www.instagram.com/reel/C6bJcHvvTFB/" },
    { year: 2023, title: "跑酷世界盃", place: "參賽", url: "https://www.instagram.com/reel/Cx2W-krPeqd/" },
    { year: 2023, title: "全台跑酷大交流", place: "主辦人", url: "https://www.instagram.com/p/C7yzCtiPbKI/" },
    { year: 2022, title: "全國跑酷大賽", place: "亞軍", url: "https://www.instagram.com/reel/CmawiBLqtcL/" }
  ],

  /* 教學經歷（課程頁）：type 是分類，順序看 teachingTypes */
  teachingTypes: ["工作坊", "跑酷營隊", "選手指導", "體驗活動", "學校與機構"],
  teaching: [
    { year: 2026, type: "工作坊", title: "新加坡 TheNextLevel 工作坊", url: "https://www.instagram.com/p/DZcVtZbCXf2/" },
    { year: 2026, type: "工作坊", title: "金牌特務 跑酷大師工作坊", url: "" },
    { type: "跑酷營隊", title: "蘆洲運動中心 跑酷營隊", url: "" },
    { year: 2026, type: "跑酷營隊", title: "樹林跑酷營隊", url: "https://www.instagram.com/p/DhDOEaKhPa0/" },
    { year: 2026, type: "跑酷營隊", title: "華砇實驗教育機構 暑期跑酷探索營", url: "https://www.instagram.com/p/DXymvXrHPax/" },
    { year: 2026, type: "體驗活動", title: "樹林運動中心 聖誕跑酷去", url: "https://www.instagram.com/reel/DhKGrOnhGGb/" },
    { year: 2026, type: "學校與機構", title: "阿格拉 專任跑酷教師", url: "https://www.facebook.com/share/p/1dQNRyNiAc/" },
    { year: 2026, type: "工作坊", title: "移動島嶼 專業工作坊", url: "https://www.instagram.com/p/DVN3mJmEw1w/" },
    { year: 2026, type: "學校與機構", title: "淡江大學跑酷社 特約教師", url: "https://www.instagram.com/p/DVypdd6EbhI/" },
    { year: 2025, type: "選手指導", title: "成為全台女子跑酷冠軍計畫", url: "https://www.instagram.com/reel/DSSRxkEEiNA/" },
    { year: 2025, type: "學校與機構", title: "展賦自學團 專任跑酷教師", url: "https://www.facebook.com/share/r/1JejqC15jV/" },
    { year: 2025, type: "學校與機構", title: "士林紅石 跑酷抱石動態班", url: "" },
    { year: 2026, type: "體驗活動", title: "舊式凹豆｜跑酷體驗", url: "https://www.instagram.com/reel/Dc3dsqHhDtJ/" },
    { year: 2025, type: "體驗活動", title: "玩野季｜跑酷體驗", url: "" },
    { year: 2024, type: "工作坊", title: "跑酷與動態抱石訓練講座", url: "https://www.instagram.com/p/C888YZABRny/" },
    { year: 2024, type: "學校與機構", title: "哈伯祿塔實驗小學 跑酷社團", url: "" },
    { year: 2024, type: "體驗活動", title: "街道小玩咖 跑酷體驗活動", url: "" },
    { year: 2023, type: "跑酷營隊", title: "桃園方圓幼兒園 跑酷營隊", url: "" },
    { year: 2022, type: "選手指導", title: "全國跑酷大賽兒童組冠軍（指導教練）", url: "https://www.facebook.com/share/p/1HWpuF16Fw/" },
    { year: 2024, type: "工作坊", title: "全台跑酷大交流 工作坊", url: "https://www.instagram.com/p/C7yzCtiPbKI/" },
    { year: 2022, type: "體驗活動", title: "新光三越 兒童闖關", url: "" }
  ]
};
