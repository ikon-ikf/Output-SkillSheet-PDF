export type Personal = {
  initials: string;
  age: string;
  gender: string;
  years: string;
  station: string;
  qualifications: string;
  selfPR: string;
};

export type Project = {
  id: string;
  name: string;
  startMonth: string; // YYYY-MM
  endMonth: string; // YYYY-MM
  ongoing: boolean;
  processes: string[];
  os: string;
  languages: string;
  frameworks: string;
  databases: string;
  tools: string;
  appeal: string;
};

export const PROCESSES = [
  "要件定義",
  "基本設計",
  "詳細設計",
  "実装",
  "単体テスト",
  "結合テスト",
  "総合テスト",
  "運用・保守",
] as const;

export const emptyPersonal: Personal = {
  initials: "",
  age: "",
  gender: "",
  years: "",
  station: "",
  qualifications: "",
  selfPR: "",
};

export const emptyProject = (): Project => ({
  id: crypto.randomUUID(),
  name: "",
  startMonth: "",
  endMonth: "",
  ongoing: false,
  processes: [],
  os: "",
  languages: "",
  frameworks: "",
  databases: "",
  tools: "",
  appeal: "",
});
