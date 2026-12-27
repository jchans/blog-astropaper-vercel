/** 頁面上用到的一張卡牌圖。圖檔放 public/projects/magic/cards/，清單和來源見 notes/magic-images.md。 */
export type CardImage = {
  /** 英文卡名 */
  name: string;
  /** 繁體中文版印過的卡名（Scryfall 查得到才填） */
  zh?: string;
  /** public/projects/magic/cards/ 底下的檔名 */
  file: string;
  /** 系列英文名和發售年 */
  set: string;
  year: number;
  artist: string;
  /** Scryfall 上這個版本的頁面 */
  url: string;
};
