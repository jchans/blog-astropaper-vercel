const WEEK = "日一二三四五六";

/** 2027-01-08 → 1/8（五） */
export const fmtDay = (d: string) => {
  const t = new Date(`${d}T00:00:00Z`);
  return `${t.getUTCMonth() + 1}/${t.getUTCDate()}（${WEEK[t.getUTCDay()]}）`;
};

export const monthOf = (d: string) => d.slice(5, 7);
