import type { Project } from './types';

const ym = (v: string) => (v ? v.replace('-', '/') : '');

const diffMonths = (start: string, end: string): number | null => {
  if (!start || !end) return null;
  const [sy, sm] = start.split('-').map(Number);
  const [ey, em] = end.split('-').map(Number);
  return (ey - sy) * 12 + (em - sm) + 1;
};

export const formatPeriod = (p: Project): string => {
  if (!p.startMonth) return '';
  const now = new Date();
  const nowYm = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}`;
  const end = p.ongoing ? nowYm : p.endMonth;
  const m = diffMonths(p.startMonth, end);
  const range = `${ym(p.startMonth)} 〜 ${p.ongoing ? '現在' : ym(p.endMonth)}`;
  if (m === null || m <= 0) return range;
  const y = Math.floor(m / 12);
  const r = m % 12;
  const len = `${y ? `${y}年` : ''}${r ? `${r}ヶ月` : ''}`;
  return `${range}（${len}）`;
};
