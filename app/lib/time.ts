export const DAYS_KR = ['일', '월', '화', '수', '목', '금', '토'];

export const sameDate = (a: Date, b: Date) =>
  a.getFullYear() === b.getFullYear() &&
  a.getMonth() === b.getMonth() &&
  a.getDate() === b.getDate();

export const dateKey = (date: Date) => date.toISOString().slice(0, 10);
