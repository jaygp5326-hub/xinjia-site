/* =========================================================
   網站所有內容資料都在這裡。
   新增作品、經歷：在對應的陣列裡加一行就好，不用改 HTML。
   欄位說明：
     year      年份（數字）
     title     標題
     url       連結（YouTube 會自動抓縮圖；IG 和其他網站顯示文字卡）
     thumb     （選填）自訂縮圖路徑，例如 "images/works/hoka.jpg"，會蓋過自動縮圖
     role      （選填）你在這個案子的角色，例如「動作指導」
     featured  （選填）true = 出現在首頁「精選作品」，建議只選 4 個
   ========================================================= */

window.SITE_DATA = {
  profile: {
    name: "王信傑",
    nameEn: "Xinjia Wang",
    email: "jay.gp5326@gmail.com",
    instagram: "https://www.instagram.com/xinjia.pk/",
    line: "https://line.me/ti/p/pc4E0de1wx",
    youtubeMain: "https://www.youtube.com/@w.s_watchstep",      // 待確認：要不要放
    youtubeShorts: "https://www.youtube.com/@王信傑Parkour"      // 待確認：網址是否正確
  },

  /* 作品分類：key 對應下面 works 的 category */
  categories: {
    commercial: "商業拍攝",
    ad: "商品廣告",
    media: "節目採訪",
    show: "跑酷表演",
    creative: "個人創作"
  },

  works: [
    /* ---------- 商業拍攝 ---------- */
    { year: 2026, category: "commercial", title: "黃奇斌〈揣無自己彼單純的心〉MV", role: "動作指導", url: "https://www.youtube.com/watch?v=5ki3c8Szt7Y", featured: true },
    { year: 2026, category: "commercial", title: "汐止跑酷公園 安全介紹", url: "https://www.youtube.com/watch?v=TusZK2Rnib0" },
    { year: 2025, category: "commercial", title: "Horizens 熊熊去哪兒 冒險篇", url: "https://www.youtube.com/watch?v=a_3EpXZ-IRg" },
    { year: 2023, category: "commercial", title: "Dcard Taiwan《兔人》", url: "https://www.youtube.com/watch?v=EYzOijTgbuA", featured: true },
    { year: 2023, category: "commercial", title: "火把音樂〈奪回這世代〉MV", url: "https://www.youtube.com/watch?v=Ffb1YlNp_5w" },
    { year: 2023, category: "commercial", title: "高彈球 魔術方塊版", url: "https://www.youtube.com/watch?v=OtJaHFuEz4o" },
    { year: 2023, category: "commercial", title: "Horizons｜Surrounded by Horizons", url: "https://www.youtube.com/watch?v=qTAYus33PQk" },
    { year: 2023, category: "commercial", title: "葉式特工 活屍樂園", url: "https://www.youtube.com/watch?v=Aj7P13k_nso" },
    { year: 2022, category: "commercial", title: "Hoka Challenger 7 越野跑鞋", url: "https://www.outsiders.com.tw/post/20084" },
    { year: 2022, category: "commercial", title: "非常G車 越野電動自行車", url: "https://www.youtube.com/watch?v=fte3F1VQPOQ" },
    { year: 2022, category: "commercial", title: "1Percent_me 形象影片", url: "https://www.youtube.com/watch?v=Llq4PM_Y0CQ" },
    { year: 2022, category: "commercial", title: "藍光盾 電競霧面保護貼", url: "https://www.youtube.com/watch?v=Qyp1xYGT1b0" },
    { year: 2022, category: "commercial", title: "Tumaz Apparel 都會長褲", url: "https://www.youtube.com/watch?v=g4PjPm6A1Z4" },

    /* ---------- 商品廣告 ---------- */
    { year: 2025, category: "ad", title: "藍光盾 手機保護貼", url: "https://www.instagram.com/reel/DLuu88ax6W1/" },
    { year: 2025, category: "ad", title: "Lexus MY Film 短影片比賽", url: "https://www.instagram.com/reel/DJwPsmZT5ft/" },
    { year: 2024, category: "ad", title: "T-Rex Ultra 軍規 GPS 運動手錶", url: "https://www.instagram.com/p/C01Gd59PUQy/" },
    { year: 2024, category: "ad", title: "VOUX Reboot 甦活機能系列", url: "https://www.instagram.com/reel/C4c2DG-vWtj/" },
    { year: 2024, category: "ad", title: "Pisooka X 肌肉放鬆迷你按摩槍", url: "https://www.instagram.com/reel/C5DlvZVvCVL/" },
    { year: 2024, category: "ad", title: "果果能量 蛋白能量飲", url: "https://www.instagram.com/reel/C8J2Kf5PR1l/" },
    { year: 2024, category: "ad", title: "Lexus MY Film 短影片比賽", url: "https://www.instagram.com/reel/C6lhxF9Ppy3/" },

    /* ---------- 節目採訪 ---------- */
    { year: 2026, category: "media", title: "客家電視台《自學，學到哪裡去》", url: "https://www.youtube.com/watch?v=s_96WbxhQd8", featured: true },
    { year: 2025, category: "media", title: "台灣體能王", url: "https://www.youtube.com/watch?v=O-tVEHVzv4U" },
    { year: 2025, category: "media", title: "即新聞 人物專訪", url: "https://www.facebook.com/share/v/16isDe59CP/" },
    { year: 2025, category: "media", title: "用力生活人物誌", url: "https://www.instagram.com/p/DODh1vLk6Sx/" },
    { year: 2024, category: "media", title: "綜藝大集合 官兵抓添丁冠軍", url: "https://www.youtube.com/watch?v=bSt1kWzrq_I" },
    { year: 2024, category: "media", title: "VOUX 主題企劃", url: "https://www.voux.com.tw/blog.ftl?bCode=BS-RUN" },
    { year: 2024, category: "media", title: "Lexus MY Film 前 60 強頒獎典禮", url: "https://www.instagram.com/stories/highlights/18054753838712088/" },
    { year: 2023, category: "media", title: "吳宗憲《小明星大跟班》", url: "https://www.youtube.com/watch?v=FPSAVaYOBt8" },
    { year: 2023, category: "media", title: "543 潮週娛玩 潮野派", url: "https://www.youtube.com/watch?v=bozHJ4DHU4A" },

    /* ---------- 跑酷表演 ---------- */
    { year: 2025, category: "show", title: "淡江大學跑酷社 招生表演", url: "" },
    { year: 2023, category: "show", title: "西門電影公園 遊戲方程式", url: "https://www.youtube.com/watch?v=IgP2VkoyhC0" },
    { year: 2023, category: "show", title: "西門電影公園 人生沒有一套標準", url: "https://www.youtube.com/watch?v=D5nc94ZhafE" },
    { year: 2023, category: "show", title: "移動進行式 stay with us", url: "https://www.youtube.com/watch?v=EPoFnaFG07o" },
    { year: 2022, category: "show", title: "松菸水水劇場節 當代跑酷", url: "https://www.youtube.com/watch?v=wOmqpQqupG4" },
    { year: 2022, category: "show", title: "白晝之夜 跑酷工人命", url: "https://www.instagram.com/p/CjMolJ-L1Xq/" },

    /* ---------- 個人創作 ---------- */
    { year: 2024, category: "creative", title: "MFA HONG KONG", url: "https://www.youtube.com/watch?v=1qkXNkKAqLY", featured: true },
    { year: 2024, category: "creative", title: "Red Bull 超越極限", url: "https://www.instagram.com/p/DBu6C1Uz0Z_/" },
    { year: 2024, category: "creative", title: "MFA Drop Out Project", url: "https://www.youtube.com/watch?v=c2OVQf1ipSQ" },
    { year: 2024, category: "creative", title: "MFA 台中跑酷", url: "https://www.youtube.com/watch?v=VPePlg5FJ08" },
    { year: 2024, category: "creative", title: "歐洲跑酷雜誌攝影師 跑酷特技照", url: "https://www.instagram.com/p/C6-uk3vNoon/" },
    { year: 2023, category: "creative", title: "小心台階 台灣九份跑酷", url: "https://www.youtube.com/watch?v=lmdfbdP8YdM" },
    { year: 2022, category: "creative", title: "NIGHTMOVERS 夜行者 萬聖節跑酷", url: "https://www.youtube.com/watch?v=pktxWTikPm0" },
    { year: 2022, category: "creative", title: "貓抓獵人 cathunter & flowkiller", url: "https://www.youtube.com/watch?v=1M1peeWGPqM" }
  ],

  /* 比賽成績與重要經歷（關於頁、首頁戰績條） */
  results: [
    { year: 2026, title: "跑酷亞洲盃 速度賽", place: "亞軍", highlight: true, url: "https://www.instagram.com/reel/DYCyaajz746/" },
    { year: 2026, title: "TheNextLevel 技巧賽", place: "亞軍", url: "https://www.instagram.com/reel/DaPRuT0zjkq/" },
    { year: 2025, title: "韓國 Way to the Top 大賽", place: "亞軍", highlight: true, url: "https://www.instagram.com/reel/DKzAnTKzBJr/" },
    { year: 2025, title: "全台跑酷大交流", place: "主辦人", url: "https://www.instagram.com/reel/DPya9L7E5Qp/" },
    { year: 2024, title: "全國跑酷大賽", place: "冠軍", highlight: true, url: "https://www.instagram.com/reel/DDUQJtAzrb2/" },
    { year: 2024, title: "新加坡 LCG 盃", place: "冠軍", highlight: true, url: "https://www.instagram.com/reel/C-hETcByPhS/" },
    { year: 2024, title: "歐洲跑酷大交流", place: "嘉賓", url: "https://www.instagram.com/reel/C6bJcHvvTFB/" },
    { year: 2023, title: "跑酷世界盃", place: "參賽", url: "https://www.instagram.com/reel/Cx2W-krPeqd/" },
    { year: 2023, title: "全台跑酷大交流", place: "主辦人", url: "https://www.instagram.com/p/C7yzCtiPbKI/" },
    { year: 2022, title: "全國跑酷大賽", place: "亞軍", url: "https://www.instagram.com/reel/CmawiBLqtcL/" }
  ],

  /* 教學經歷（關於頁、課程頁） */
  teaching: [
    { year: 2026, title: "移動島嶼 專業工作坊", url: "https://www.instagram.com/p/DVN3mJmEw1w/" },
    { year: 2026, title: "淡江大學跑酷社 特約教師", url: "" },
    { year: 2025, title: "成為全台女子跑酷冠軍計畫", url: "https://www.instagram.com/reel/DSSRxkEEiNA/" },
    { year: 2025, title: "展賦自學團 專任跑酷教師", url: "https://www.facebook.com/share/r/1JejqC15jV/" },
    { year: 2025, title: "士林紅石 跑酷抱石動態班", url: "" },
    { year: 2025, title: "舊式凹豆｜跑酷體驗", url: "" },
    { year: 2025, title: "玩野季｜跑酷體驗", url: "" },
    { year: 2024, title: "跑酷與動態抱石訓練講座", url: "https://www.instagram.com/p/C888YZABRny/" },
    { year: 2024, title: "哈柏露塔實驗小學 跑酷社團", url: "" },
    { year: 2024, title: "街道小玩咖 跑酷體驗活動", url: "" },
    { year: 2023, title: "桃園方圓幼兒園 跑酷體驗課", url: "" },
    { year: 2022, title: "全國跑酷大賽兒童組冠軍（指導教練）", url: "" },
    { year: 2022, title: "全台跑酷大交流 教練營", url: "" },
    { year: 2022, title: "新光三越 兒童闖關", url: "" }
  ]
};
