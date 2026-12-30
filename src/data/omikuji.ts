export type OmikujiCategoryId = 'study' | 'love' | 'health' | 'guitar';

export type OmikujiLuck = '大吉' | '中吉' | '小吉' | '吉';

export interface OmikujiCategory {
  id: OmikujiCategoryId;
  label: string;
  yokaiName: string;
  emaHint: string;
}

export interface OmikujiSlip {
  number: number;
  numberLabel: string;
  luck: OmikujiLuck;
  guardianId: string;
  guardianName: string;
  poem: [string, string, string, string]; // 四句原創七言詩
  meaning: string;
  advice: Record<OmikujiCategoryId, string>;
  monthlyTask: string;
}

export const OMIKUJI_CATEGORIES: OmikujiCategory[] = [
  {
    id: 'study',
    label: '學業',
    yokaiName: '筆妖',
    emaHint: '課業・語言・研究',
  },
  {
    id: 'love',
    label: '感情',
    yokaiName: '狐狸',
    emaHint: '緣分・相處・心意',
  },
  {
    id: 'health',
    label: '健康',
    yokaiName: '河童',
    emaHint: '作息・元氣・飲食',
  },
  {
    id: 'guitar',
    label: '吉他',
    yokaiName: '六弦付喪神',
    emaHint: '練琴・旋律・創作',
  },
];

export const OMIKUJI_SLIPS: OmikujiSlip[] = [
  {
    number: 1,
    numberLabel: '第一籤',
    luck: '大吉',
    guardianId: 'fox',
    guardianName: '狐狸籤守',
    poem: [
      '除夜鐘聲破寒煙',
      '朱門初開見晴天',
      '一路提燈無阻礙',
      '春風先到小窗前',
    ],
    meaning: '新年開局氣勢明朗，先前累積的努力會在接下來的日子慢慢看見成果，只要維持自己的步調向前就好。',
    advice: {
      study: '適合整理新學期的讀書節奏，把大目標拆成每天都能完成的段落。',
      love: '保持真誠與自然互動，主動多說一句關心就能拉近彼此距離。',
      health: '早睡早起會很有感，記得多喝溫水、伸展肩頸。',
      guitar: '手感特別順暢，試著把一直想學的那首前奏練起來吧。',
    },
    monthlyTask: '挑一個安靜的晚上，寫下今年最想完成的三件小事。',
  },
  {
    number: 2,
    numberLabel: '第二籤',
    luck: '中吉',
    guardianId: 'brush',
    guardianName: '筆妖',
    poem: [
      '筆落和紙墨香浮',
      '一筆一畫慢慢鋪',
      '莫急山頭雲散處',
      '工夫積久自成圖',
    ],
    meaning: '穩紮穩打是這個階段最棒的節奏。不求一步登天，每一點小練習都會悄悄替你鋪好路。',
    advice: {
      study: '遇到卡住的章節不妨換個筆記畫法，寫下來就會清晰很多。',
      love: '細水長流比轟轟烈烈更踏實，多傾聽對方近期的小煩惱。',
      health: '讀書或打電腦滿一小時就起身走動幾分鐘。',
      guitar: '把拍子放慢一半來練和弦轉換，很快就能順到不行。',
    },
    monthlyTask: '把手邊最常翻的筆記或教材整理成清楚好找的索引。',
  },
  {
    number: 3,
    numberLabel: '第三籤',
    luck: '吉',
    guardianId: 'kappa',
    guardianName: '河童',
    poem: [
      '清溪細水繞石行',
      '波紋映月靜無聲',
      '不爭急流先到海',
      '自在安穩一路明',
    ],
    meaning: '心境越平和，事情越容易往好方向流動。不必跟別人比較速度，照顧好自己的能量最重要。',
    advice: {
      study: '先把基礎題穩穩吃透，後續進階主題會輕鬆許多。',
      love: '放輕鬆做自己，不刻意迎合反而最能吸引合得來的人。',
      health: '注意補充蔬菜與水分，天氣轉涼時別忘了保暖脖子。',
      guitar: '挑一首溫柔的指彈曲當作睡前放鬆的小習慣。',
    },
    monthlyTask: '連續三天在睡前半小時遠離螢幕，喝杯熱茶休息。',
  },
  {
    number: 4,
    numberLabel: '第四籤',
    luck: '大吉',
    guardianId: 'guitar',
    guardianName: '六弦付喪神',
    poem: [
      '六弦輕撥動幽燈',
      '夜半風來應笑聲',
      '舊曲新彈添意趣',
      '知音千里亦相迎',
    ],
    meaning: '創意與表達力特別旺盛，適合把心裡想到的點子化為實際作品或分享出去，會遇到欣賞你的夥伴。',
    advice: {
      study: '主動與同學或社群夥伴交流想法，常會有意外的靈感突破。',
      love: '共同的興趣是最好的破冰話題，大方分享你最近喜歡的事物吧。',
      health: '心情好身體跟著輕鬆，適度流汗運動會讓精神更飽滿。',
      guitar: '很適合嘗試錄下一小段彈唱或改編幾個自己喜歡的和弦。',
    },
    monthlyTask: '錄下 30 秒的練習片段留作紀錄，下個月再聽會有成就感。',
  },
  {
    number: 5,
    numberLabel: '第五籤',
    luck: '小吉',
    guardianId: 'kasa',
    guardianName: '唐傘小僧',
    poem: [
      '細雨微風撐傘行',
      '街燈照影步輕盈',
      '偶逢小事莫心煩',
      '轉角自有好風景',
    ],
    meaning: '路上偶爾會有小插曲，但只要帶著幽默感轉個彎，反而能遇到預期之外的小驚喜。',
    advice: {
      study: '進度稍微落後也沒關係，重新排好這週兩件最重要的事就行。',
      love: '別急著替對方的回覆腦補，直接溫和確認反而更安心。',
      health: '下雨天或變天時留意腳部保暖，也別熬夜追進度。',
      guitar: '卡關的樂句先休息十分鐘去倒杯水，回來常會突然彈通。',
    },
    monthlyTask: '遇到計畫被打亂時，試著說一句「那就換個有趣的方式吧」。',
  },
  {
    number: 6,
    numberLabel: '第六籤',
    luck: '中吉',
    guardianId: 'chochin',
    guardianName: '提燈お化け',
    poem: [
      '小燈照路不須長',
      '前步踏實後步光',
      '夜色深時星愈亮',
      '自有微風送芬芳',
    ],
    meaning: '不需要一次看清楚一整年的終點，只要照亮眼前這一步，走過去後下一段風景自然會出現。',
    advice: {
      study: '把一個想做的小工具拆成最小可行版本，先動手跑起來。',
      love: '從一場輕鬆的散步或吃頓好料開始，關係會在日常中慢慢升溫。',
      health: '試著維持固定的三餐時間，身體會回饋給你更穩定的精神。',
      guitar: '每天只要練 15 分鐘，比假日一次狂練三小時更容易進步。',
    },
    monthlyTask: '把原本拖著沒開始的清單挑出最小的一步，今天就完成它。',
  },
  {
    number: 7,
    numberLabel: '第七籤',
    luck: '吉',
    guardianId: 'abacus',
    guardianName: '算盤巧匠靈',
    poem: [
      '珠算聲中理萬端',
      '井然有序心自寬',
      '少添繁雜多留白',
      '一器精巧解千難',
    ],
    meaning: '這個月適合做「減法」，刪掉不必要的負擔與分心，留下真正重要的事情，效率與心情都會大幅提升。',
    advice: {
      study: '關掉不必要的分頁與通知，一次只專心處理一項作業。',
      love: '簡單真誠的一句問候，勝過想了半天的長篇訊息。',
      health: '整理一下書桌與房間通風，環境清爽了人也更好睡。',
      guitar: '先專心練好換弦或爬格子等基本功，彈起來會乾淨很多。',
    },
    monthlyTask: '幫手機或書桌做一次十分鐘的小斷捨離。',
  },
  {
    number: 8,
    numberLabel: '第八籤',
    luck: '大吉',
    guardianId: 'drum',
    guardianName: '音律小鼓妖',
    poem: [
      '鼓韻初鳴萬象新',
      '春風吹暖渡江津',
      '心懷熱望勤耕作',
      '處處開花笑語頻',
    ],
    meaning: '整體運勢活潑向上，很適合主動跨出舒適圈，認識新朋友、試試新題目或展開新習慣。',
    advice: {
      study: '這陣子吸收力佳，適合挑戰一直好奇的新技術或日文文章。',
      love: '保持開朗笑容，參加聚會或社團活動會遇到令人開心的互動。',
      health: '精力充沛的日子很適合安排戶外散步或慢跑。',
      guitar: '試著跟著節拍器加強掃弦律動，整個人的狀態會跟著熱血起來。',
    },
    monthlyTask: '這個月至少主動邀一位朋友或社群夥伴聊聊最近的新點子。',
  },
  {
    number: 9,
    numberLabel: '第九籤',
    luck: '中吉',
    guardianId: 'pot',
    guardianName: '杓釜小童',
    poem: [
      '暖爐沸湯煙微升',
      '一飯一蔬皆是恩',
      '慢火細熬滋味好',
      '平淡日常最動人',
    ],
    meaning: '真正的幸運藏在日常細節裡。把一頓飯吃好、把覺睡飽，就是替接下來的挑戰存滿最好的力氣。',
    advice: {
      study: '遇到難題先吃飽喝足，精神恢復後思路會轉得快一倍。',
      love: '一起分享好吃的食物或生活小事，感情會自然而然變得親近。',
      health: '多吃溫熱好消化的家常料理，少喝太冰的飲料。',
      guitar: '把練琴當作下廚一樣享受過程，偶爾彈錯也是很可愛的味道。',
    },
    monthlyTask: '親手煮一道讓自己開心又暖胃的料理犒賞自己。',
  },
  {
    number: 10,
    numberLabel: '第十籤',
    luck: '小吉',
    guardianId: 'momen',
    guardianName: '一反木綿',
    poem: [
      '白絹乘風飄遠空',
      '順勢而行路自通',
      '偶遇逆吹且舒卷',
      '終歸晴日笑談中',
    ],
    meaning: '保持彈性是最近的關鍵。不必執著於唯一做法，順著眼前的條件靈活調整，反而走得更遠。',
    advice: {
      study: '換個學習方式（聽音檔、畫心智圖或寫小範例）會更容易記住。',
      love: '尊重彼此的節奏，給對方一點空間也讓彼此更舒服。',
      health: '覺得肩頸緊繃時，做幾組深呼吸與溫和拉筋。',
      guitar: '嘗試換個曲風或移調夾位置，耳朵會瞬間充滿新鮮感。',
    },
    monthlyTask: '在日記或備忘錄記下三個「原本沒料到但結果不錯」的小轉折。',
  },
  {
    number: 11,
    numberLabel: '第十一籤',
    luck: '吉',
    guardianId: 'nurikabe',
    guardianName: '塗壁',
    poem: [
      '穩如厚壁立寒庭',
      '風吹雨打亦安寧',
      '根基既固不須懼',
      '靜待晨光映青萍',
    ],
    meaning: '你是個很可靠的存在。遇到看似巨大的難關時，記得你背後已經累積了足夠的底氣，安心一步步拆解就好。',
    advice: {
      study: '把過去學過的作品或筆記回顧一次，你會發現自己已經走了很遠。',
      love: '你的穩定與真誠是很大的優點，持續做自己就讓人很安心。',
      health: '注意姿勢與眼睛休息，長時間專注後記得望遠放鬆。',
      guitar: '偶爾回頭彈最初學會的那首歌，會明顯感受到音色變穩了。',
    },
    monthlyTask: '回顧過去三個月自己進步最多的一件事，並肯定自己的努力。',
  },
  {
    number: 12,
    numberLabel: '第十二籤',
    luck: '中吉',
    guardianId: 'gear',
    guardianName: '絡繰機巧怪',
    poem: [
      '機巧齒輪相扣鳴',
      '細心調校見神明',
      '差之毫釐莫懊惱',
      '一旋便得滿室晴',
    ],
    meaning: '好成果來自一次次的微調。測試、修正、再試一次的過程本身就是最寶貴的魔法。',
    advice: {
      study: '寫程式或學語言時把錯誤當成線索，每次修正都是實打實的升級。',
      love: '坦率說出自己的想法與需要，磨合過後的關係會更順暢。',
      health: '試著微調一個小習慣（例如早睡十五分鐘），長期下來差很多。',
      guitar: '調好音準、換上新弦，手感與聲音會立刻讓人愛不釋手。',
    },
    monthlyTask: '找一個卡住的小問題，花十分鐘記錄可能原因並測試其中一個解法。',
  },
];

export function formatThrowResultMeta(result: 'sheng' | 'xiao' | 'yin'): {
  name: string;
  foxLine: string;
  detail: string;
} {
  if (result === 'sheng') {
    return {
      name: '聖筊（一平一凸）',
      foxLine: '「嗯哼，鬼火轉亮了！神明與百鬼點頭，就是這支籤。」',
      detail: '一個平面朝上、一個凸面朝上，代表已獲允准。',
    };
  }
  if (result === 'xiao') {
    return {
      name: '笑筊（兩個平面）',
      foxLine: '「嘻嘻，這回是笑筊呢～心裡好像還藏著小疑問，再擲一次試試。」',
      detail: '兩個平面同時朝上，狐狸偷笑，請再擲一次。',
    };
  }
  return {
    name: '陰筊（兩個凸面）',
    foxLine: '「哎呀，鬼火轉暗了……看來緣分還差一點點，回去重抽一支吧！」',
    detail: '兩個凸面同時朝上，請重新搖筒抽一支。',
  };
}
