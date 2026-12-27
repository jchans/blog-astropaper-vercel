import type { Source } from "../../types";
import { CIP, S } from "./sources";

export type Entry = {
  kind: string;
  where: string;
  who: string;
  when: string;
  text: string;
  src: Source[];
  note?: string;
};
export type People = {
  id: string;
  name: string;
  self: string;
  recognized?: string;
  entries: Entry[];
  registered?: string[];
  pending?: string;
};
const NA = "來源沒寫";

export const peoples: People[] = [
  {
    id: "amis",
    name: "阿美族",
    self: "Pangcah（自稱）；Amis",
    entries: [
      {
        kind: "起源",
        where: "北部阿美、南部阿美",
        who: NA,
        when: NA,
        text: "原民會的介紹說，阿美族的起源神話有「創生神話」和「發祥傳說」兩類：北部阿美族人傳說祖先由神降生，南部阿美族人認為祖先由石頭誕生。",
        src: [CIP.amis],
      },
      {
        kind: "洪水",
        where: "台東長濱 真柄",
        who: "董保風（Lofong）講述，黃貴潮（Lifok）記音翻譯",
        when: "1982 年採錄",
        text: "講述者說以前發生洪水，陸地都被淹沒，阿美族是當時生還的一對兄妹傳下來的。",
        src: [S.aya],
        note: "中研院的資料庫註明非經同意不得擷取出版，這裡只寫一句大意。資料庫的族別欄標成「雅美族」，但採集地是台東長濱真柄、講述內容自稱阿美族，應該是網站標錯。",
      },
    ],
    registered: [
      "第 10 號 Ci Sera a ci Nakaw－阿美族奇美部落始祖傳說及歌謠（奇美部落，2018）",
      "第 76 號 二兄弟神話傳說與人頭祭歌（太巴塱部落，2020）",
      "第 89 號 阿美族迦納納部落的石柱傳說與立柱舞（迦納納部落，2023）",
    ],
  },
  {
    id: "atayal",
    name: "泰雅族",
    self: "atayal",
    entries: [
      {
        kind: "起源",
        where: "賽考列克群、澤敖列群",
        who: NA,
        when: NA,
        text: "原民會的介紹說，祖先是從裂開的大石頭走出的一男一女。石頭在哪裡，兩個亞群說法不同：賽考列克群說在南投仁愛鄉瑞岩（Piasebukan），澤敖列群說在新竹五峰的大霸尖山（Papakwaqa）。",
        src: [CIP.atayal],
      },
      {
        kind: "起源",
        where: "Masitobaon 社（南投瑞岩）",
        who: "臺北帝國大學土俗人種學研究室調查",
        when: "日治時期",
        text: "史前館的文章引這份調查：古時候這塊石頭裂開，生出一男一女，就是他們的祖先。",
        src: [S.nmpFu],
      },
    ],
  },
  {
    id: "paiwan",
    name: "排灣族",
    self: "Paiwan",
    entries: [
      {
        kind: "起源",
        where: "（全族概述）",
        who: NA,
        when: NA,
        text: "原民會的介紹說，在排灣族的文化傳說中，古陶壺是祖先誕生的來源，具有創生的意義。",
        src: [CIP.paiwan],
      },
      {
        kind: "起源",
        where: "屏東來義 古樓部落（Kulalau）",
        who: "高芳逢耆老講述；賴顯松與原民會文化園區管理局訪談",
        when: "2009 年訪談影音",
        text: "耆老講到大武山上有兩顆很大的蛋，蛋裡走出一男一女，就是始祖神。",
        src: [S.gulou],
      },
    ],
  },
  {
    id: "bunun",
    name: "布農族",
    self: "Bunun",
    entries: [
      {
        kind: "起源",
        where: "（全族概述）",
        who: NA,
        when: NA,
        text: "原民會的介紹說，布農族的起源有糞生、石生、葫蘆生等說法，流傳較廣的是葫蘆生（天上掉下葫蘆，裂開走出一對男女）和糞生（Naihai 蟲把糞球投進兩個洞，各出現一男一女）。",
        src: [CIP.bunun],
      },
      {
        kind: "射日",
        where: NA,
        who: "出自尹建中《臺灣山胞各族傳統神話故事與傳說文獻編纂研究》",
        when: "1994 年編",
        text: "太古時天上有兩個太陽，晝夜不分、酷熱難耐；有人射中其中一個太陽的眼睛。",
        src: [S.kidsBunun],
      },
      {
        kind: "洪水",
        where: "（提到卓社大山、東巒大山）",
        who: NA,
        when: NA,
        text: "玉山國家公園的介紹：巨蛇堵住溪水引發洪水，最後螃蟹用巨螯剪斷蛇身；族人逃難時忘了帶火種，還有取火的故事。",
        src: [S.ysnp],
      },
    ],
  },
  {
    id: "puyuma",
    name: "卑南族",
    self: "puyuma；近年有族人提倡 Pinuyumayan",
    entries: [
      {
        kind: "起源（石生）",
        where: "知本社",
        who: NA,
        when: NA,
        text: "原民會的介紹說，「石生」傳說以知本社為中心，祖先由巨石裂開所生；史前館文章引日治時期伊能嘉矩等人的紀錄，也寫巨石裂開生出男女兩人。",
        src: [S.kidsPuyuma, S.nmpFu],
      },
      {
        kind: "起源（竹生）",
        where: "卑南社（南王）",
        who: "日治時期《番族慣習調查報告書》（1915）等；事典由陳文德撰寫",
        when: "1915 年起的紀錄",
        text: "祖先是從一位神人插入土中的竹子上節生出來的。",
        src: [S.ipPuyuma],
        note: "事典說 1990 年代初有些族人主張發祥地是都蘭山，和文獻記載不同；也提醒「竹生／石生」的二分可能簡化了族內的情況。",
      },
    ],
  },
  {
    id: "rukai",
    name: "魯凱族",
    self: "Ngudradrekai（簡稱 Rukai）",
    entries: [
      {
        kind: "起源",
        where: "東魯凱群、西魯凱群、茂林下三社",
        who: NA,
        when: NA,
        text: "原民會的介紹說有三種說法：東魯凱群說祖先從海外登陸東海岸；西魯凱群說先祖由太陽、陶壺或石頭創生；茂林下三社的口述歷史說祖先發源於大、小鬼湖一帶。",
        src: [CIP.rukai],
      },
      {
        kind: "部落起源",
        where: "屏東霧台 好茶",
        who: "李金龍口述",
        when: NA,
        text: "魯凱族的祖先跟著雲豹的腳步，找到了好茶這個地方。",
        src: [S.haocha],
      },
    ],
  },
  {
    id: "tsou",
    name: "鄒族",
    self: "Tsou（原民會另一頁寫 Cou）",
    entries: [
      {
        kind: "起源",
        where: "（全族概述）",
        who: NA,
        when: NA,
        text: "原民會的介紹提到鄒族有大神哈默（hamo）造人的起源傳說，請看原民會頁面。特富野社的「hamo、洪水及 nivnu」已登記為傳統智慧創作（第 60 號），這裡不轉述情節。",
        src: [CIP.tsou],
      },
      {
        kind: "洪水",
        where: "嘉義阿里山 茶山部落網站",
        who: NA,
        when: NA,
        text: "茶山部落網站有一則鄒族的洪水傳說，請看原頁。鄒族的洪水故事可能和已登記的第 60 號是同一組，這裡不轉述情節。",
        src: [S.chashan],
        note: "茶山是多族同住的部落，這是部落網站的說法。",
      },
    ],
    registered: [
      "第 60 號 鄒族特富野社神話故事「hamo、洪水及 nivnu」（特富野社，2019）",
    ],
  },
  {
    id: "saisiyat",
    name: "賽夏族",
    self: "saisiyat",
    entries: [
      {
        kind: "起源",
        where: "見各出處",
        who: "見各出處",
        when: NA,
        text: "原民會的介紹提到賽夏族有洪水後倖存者的起源傳說，請看原民會頁面。國家文化記憶庫也有起源傳說的整理，和族人武茂‧叭細‧撒萬講述的影片（2019）。賽夏族的起源傳說已登記為傳統智慧創作（第 95 號），這裡不轉述內容。",
        src: [CIP.saisiyat, S.saisiyat, S.wumao],
      },
    ],
    registered: [
      "第 72 號 ta’ay 傳說（2020）",
      "第 86 號 雷女神話（2023）",
      "第 95 號 ’oepoeh na bo:ong 及 ’oepoeh na maya’（賽夏族起源傳說）（2024）",
    ],
  },
  {
    id: "yami",
    name: "雅美族（達悟）",
    self: "Yami；部分族人使用 Tao（原民會寫「官方採用雅美、民間採用達悟」）",
    entries: [
      {
        kind: "起源",
        where: "紅頭部落",
        who: "日治時期馬淵東一的紀錄（史前館文章引中譯本）",
        when: NA,
        text: "蘭嶼的祖先有石生和竹生兩種傳說。紅頭部落的說法：神觸動山上的巨石，巨石落海裂開，走出男神 Nemotacolulito，另一位從竹子出來；兩位神的膝蓋各生出一男一女。",
        src: [CIP.yami, S.nmpFu],
      },
      {
        kind: "洪水",
        where: NA,
        who: "余光弘、董森永《臺灣原住民史‧雅美族史篇》（1998）",
        when: "1998 年出版",
        text: "史前館的文章引這本書，寫了兩件事：先是從外地來的人殺害蘭嶼的人，天神可憐他們，震動大地、把島嶼切開，讓蘭嶼成為一個島；後來人們反而「更亂」，天神才用洪水毀滅他們，海水淹了九年。",
        src: [S.nmp208],
      },
      {
        kind: "兩個太陽",
        where: "紅頭部落（故事裡寫的）",
        who: "原視界 2018 年的文章；沒寫這則出自哪本書，文末參考資料列有田哲益《達悟族神話與傳說》等書",
        when: "2018 年文章",
        text: "天上原本有兩個太陽，一對夫婦的孩子被曬死，父母詛咒其中一個，那個太陽就消失了。",
        src: [S.insight25],
      },
    ],
  },
  {
    id: "thau",
    name: "邵族",
    self: "Thau",
    recognized: "2001 年",
    entries: [
      {
        kind: "遷徙",
        where: "日月潭",
        who: NA,
        when: NA,
        text: "祖先追逐白鹿來到日月潭的傳說。已登記為傳統智慧創作（第 42 號），這裡不轉述內容，請看原民會頁面。",
        src: [CIP.thau, S.kidsThau],
      },
    ],
    registered: [
      "第 41 號 Shmadia wa lalawa（邵族傳統貓頭鷹傳說故事與文化意義）（2019）",
      "第 42 號 qnuan a lalawa（追逐白鹿的傳說）（2019）",
    ],
  },
  {
    id: "kavalan",
    name: "噶瑪蘭族",
    self: "kavalan",
    recognized: "2002 年",
    entries: [
      {
        kind: "遷徙",
        where: "（全族概述）",
        who: NA,
        when: NA,
        text: "原民會的介紹說，族人最早從南方島嶼途經 Sanasai 遷入臺灣，落腳蘭陽平原；十九世紀初開始遷到花蓮、臺東海岸。",
        src: [CIP.kavalan],
      },
      {
        kind: "遷徙",
        where: "抵美社",
        who: "伊能嘉矩記錄",
        when: "1896 年調查",
        text: "蘭陽博物館引伊能嘉矩的紀錄：祖先從馬利利安（Mariyan）乘船來，族人說不知道馬利利安在哪裡，相傳在東方海外。",
        src: [S.lym],
      },
    ],
    pending: "洪水、射日等故事：這次沒找到可靠來源，待查。",
  },
  {
    id: "truku",
    name: "太魯閣族",
    self: "Truku",
    recognized: "2004 年",
    entries: [
      {
        kind: "遷徙",
        where: "（全族概述）",
        who: NA,
        when: NA,
        text: "原民會的介紹說，祖先在史前時代從南洋一帶乘 rowcing（漂流木）在臺灣西南沿海登陸，後來遷往中部山區，最後到南投仁愛鄉的德鹿灣（Truku Truwan）。",
        src: [CIP.truku],
      },
      {
        kind: "起源",
        where: NA,
        who: "文史工作者吉洛哈婁克（Jiru Haruq）講述",
        when: "2020 年報導",
        text: "始祖是從很大的岩石蹦出來的。報導也提到內太魯閣的部落流傳「蠅生說」和「石生說」兩種。",
        src: [S.ipcfTruku],
      },
    ],
  },
  {
    id: "sakizaya",
    name: "撒奇萊雅族",
    self: "Sakizaya",
    recognized: "2007 年",
    entries: [
      {
        kind: "起源",
        where: "花蓮",
        who: "日治時期移川子之藏的紀錄（事典轉述）",
        when: NA,
        text: "原民會的介紹說祖先由海外遷入東部、落腳花蓮平原。事典引移川子之藏的紀錄，說最初的祖先住在米崙山東北的 Nararacanan；事典也說文獻上關於族源的紀錄很少。",
        src: [CIP.sakizaya, S.ipSakizaya],
      },
      {
        kind: "洪水",
        where: NA,
        who: NA,
        when: NA,
        text: "原民會兒童網有一則撒奇萊雅族的洪水故事，請看原頁。撒奇萊雅族的洪水傳說已登記為傳統智慧創作（第 78 號「撒奇萊雅族的圖騰與抗洪戰汛傳說」），這裡不轉述情節。",
        src: [S.kidsSakizaya],
      },
    ],
    registered: ["第 78 號 撒奇萊雅族的圖騰與抗洪戰汛傳說（2021）"],
  },
  {
    id: "seediq",
    name: "賽德克族",
    self: "Seediq／Sediq／Sejiq（三個語群的拼法）",
    recognized: "2008 年",
    entries: [
      {
        kind: "起源地",
        where: "（全族概述）；南投仁愛鄉",
        who: NA,
        when: NA,
        text: "原民會的介紹說，賽德克族發源於中央山脈的 Pusu Qhuni（今稱牡丹岩），是世代口耳相傳的起源地；兒童網的白石傳說也說白石山是祖先發源的地方、是聖山。",
        src: [CIP.seediq, S.kidsSeediq],
      },
    ],
    pending: "祖先如何從起源地誕生的故事：可靠來源沒有完整的敘述，待查。",
  },
  {
    id: "hlaalua",
    name: "拉阿魯哇族",
    self: "Hla’alua",
    recognized: "2014 年",
    entries: [
      {
        kind: "起源",
        where: "（全族）",
        who: "族群簡介由郭基鼎撰寫、族人審查",
        when: "2014 年審查",
        text: "相傳族人原居東方的 Hlasʉnga，和小矮人（kavurua）同住；拉阿魯哇人要離開時，小矮人送上最珍貴的寶物聖貝 takiarʉ，囑咐他們奉為神。",
        src: [S.hlaaluaPdf, CIP.hlaalua],
      },
      {
        kind: "射日",
        where: NA,
        who: NA,
        when: NA,
        text: "原民會的介紹：從前有兩個太陽，一位孤兒少女的兒子 Hla’ungali 去射日；故事最後解釋傳統領袖（rahli）的由來。族人配戴公雞羽毛髮飾，相傳是紀念幫族人與太陽談判成功的公雞。",
        src: [CIP.hlaalua],
      },
    ],
  },
  {
    id: "kanakanavu",
    name: "卡那卡那富族",
    self: "Kanakanavu",
    recognized: "2014 年",
    entries: [
      {
        kind: "起源",
        where: "（全族）",
        who: NA,
        when: NA,
        text: "原民會說這是唯一和卡族發祥有關的傳說：母親 Niun 和兒子 Parumaci 相依為命，Parumaci 踢落樹葉，落葉變成了許多人。",
        src: [CIP.kanakanavu],
      },
      {
        kind: "地名由來",
        where: "高雄那瑪夏",
        who: "族群簡介由孔賢傑撰寫、族人審查",
        when: "2015 年審查",
        text: "相傳一位名叫「那瑪夏」（Namasia）的年輕男子，發現巨大的鱸鰻堵住溪水，趕回部落通報，卻因驚嚇過度染病，幾天後去世；族人和山豬聯手殺了鱸鰻。族人為了紀念他，用他的名字稱呼楠梓仙溪。",
        src: [S.kanaPdf],
      },
    ],
  },
];
