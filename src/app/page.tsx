'use client';

import { useEffect, useState } from 'react';
import PersonalForm from '@/components/PersonalForm';
import ProjectForm from '@/components/ProjectForm';
import SkillSheet from '@/components/SkillSheet';
import {
  emptyPersonal,
  ProjectDraft,
  type Personal,
  type Project,
} from '@/lib/types';
import { formatPeriod } from '@/lib/format';
import { flushSync } from 'react-dom';

const STORAGE_KEY = 'skillsheet:v1';

export default function Page() {
  const [personal, setPersonal] = useState<Personal>(emptyPersonal);
  const [projects, setProjects] = useState<Project[]>([]);
  const [editing, setEditing] = useState<Project | null>(null);
  const [loaded, setLoaded] = useState(false);
  const [dateStr, setDateStr] =
    useState<string>('PDF出力時ここに日付が表示されます');

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const d = JSON.parse(raw);
        // localStorageはブラウザ側でのみ利用可能なため、
        // 初回レンダリング後に保存済みデータを読込み、stateに反映する。
        // eslint-disable-next-line react-hooks/set-state-in-effect
        setPersonal({ ...emptyPersonal, ...d.personal });
        setProjects(d.projects ?? []);
      }
    } catch {}
    setLoaded(true);
  }, []);

  useEffect(() => {
    if (!loaded) return;
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify({ personal, projects }));
    } catch {}
  }, [personal, projects, loaded]);

  const createUuid = (): string => crypto.randomUUID();

  const submitProject = (p: ProjectDraft) => {
    const id = editing?.id ?? createUuid();
    const project: Project = { ...p, id };
    setProjects((prev) =>
      prev.some((x) => x.id === project.id)
        ? prev.map((x) => (x.id === project.id ? project : x))
        : [...prev, project],
    );
    setEditing(null);
  };

  const remove = (id: string) => {
    if (!confirm('この案件を削除しますか？')) return;
    setProjects((prev) => prev.filter((x) => x.id !== id));
    if (editing?.id === id) setEditing(null);
  };

  const move = (i: number, d: -1 | 1) =>
    setProjects((prev) => {
      const j = i + d;
      if (j < 0 || j >= prev.length) return prev;
      const next = [...prev];
      [next[i], next[j]] = [next[j], next[i]];
      return next;
    });

  const sortNewest = () =>
    setProjects((prev) =>
      [...prev].sort((a, b) => b.startMonth.localeCompare(a.startMonth)),
    );

  const updatePrintDate = () => {
    const today = new Date();
    flushSync(() => {
      setDateStr(
        `${today.getFullYear()}年${today.getMonth() + 1}月${today.getDate()}日現在`,
      );
    });
  };

  const exportPdf = () => {
    updatePrintDate();
    const prev = document.title;
    document.title = `スキルシート_${personal.initials || '名称未設定'}`;
    window.print(); // 印刷ダイアログで「PDFに保存」を選択
    document.title = prev;
  };

  return (
    <main className="layout">
      <div className="editor no-print">
        <h1 className="app-title">スキルシート作成</h1>
        <PersonalForm value={personal} onChange={setPersonal} />
        <ProjectForm
          key={editing?.id ?? 'new'}
          editing={editing}
          onRegister={submitProject}
          onCancel={() => setEditing(null)}
        />

        <section className="card">
          <h2>登録済みの案件（{projects.length}件）</h2>
          {projects.length === 0 && (
            <p className="muted">まだ案件がありません。</p>
          )}
          <ol className="project-list">
            {projects.map((p, i) => (
              <li key={p.id}>
                <div>
                  <strong>{p.name}</strong>
                  <div className="muted">{formatPeriod(p)}</div>
                </div>
                <div className="row-actions">
                  <button
                    onClick={() => move(i, -1)}
                    disabled={i === 0}
                    aria-label="上へ"
                  >
                    ↑
                  </button>
                  <button
                    onClick={() => move(i, 1)}
                    disabled={i === projects.length - 1}
                    aria-label="下へ"
                  >
                    ↓
                  </button>
                  <button onClick={() => setEditing(p)}>編集</button>
                  <button className="danger" onClick={() => remove(p.id)}>
                    削除
                  </button>
                </div>
              </li>
            ))}
          </ol>
          {projects.length > 1 && (
            <button onClick={sortNewest}>開始月の新しい順に並べ替え</button>
          )}
        </section>

        <div className="export-bar">
          <button className="primary large" onClick={exportPdf}>
            PDF出力
          </button>
          <span className="muted">
            印刷ダイアログで送信先を「PDFに保存」、用紙をA4にしてください。
          </span>
        </div>
      </div>

      <div className="preview">
        <p className="preview-label no-print">プレビュー（A4）</p>
        <SkillSheet personal={personal} projects={projects} dateStr={dateStr} />
      </div>
    </main>
  );
}
