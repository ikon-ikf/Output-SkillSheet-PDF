import { useState } from 'react';
import {
  PROCESSES,
  ProjectDraft,
  emptyProject,
  type Project,
} from '@/lib/types';

type Props = {
  editing: Project | null;
  onSubmit: (p: ProjectDraft) => void;
  onCancel: () => void;
};

export default function ProjectForm({ editing, onSubmit, onCancel }: Props) {
  const [draft, setDraft] = useState<ProjectDraft>(
    () => editing ?? emptyProject(),
  );
  const [error, setError] = useState('');

  const set =
    (k: keyof ProjectDraft) =>
    (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
      setDraft({ ...draft, [k]: e.target.value });

  const toggleProcess = (name: string) =>
    setDraft({
      ...draft,
      processes: PROCESSES.filter((x) =>
        x === name ? !draft.processes.includes(x) : draft.processes.includes(x),
      ),
    });

  const submit = () => {
    if (!draft.name.trim())
      return setError('プロジェクト名を入力してください。');
    if (!draft.startMonth) return setError('開始月を入力してください。');
    if (!draft.ongoing && draft.endMonth && draft.endMonth < draft.startMonth)
      return setError('終了月は開始月以降にしてください。');
    onSubmit(draft);
    setDraft(emptyProject());
    setError('');
  };

  return (
    <section className="card">
      <h2>② 経歴情報 {editing ? '（編集中）' : '（新規案件）'}</h2>
      <div className="grid">
        <label className="full">
          プロジェクト名 *
          <input
            value={draft.name}
            onChange={set('name')}
            placeholder="○○社 基幹システム刷新"
          />
        </label>
        <label>
          開始月 *
          <input
            type="month"
            value={draft.startMonth}
            onChange={set('startMonth')}
          />
        </label>
        <label>
          終了月
          <input
            type="month"
            value={draft.endMonth}
            onChange={set('endMonth')}
            disabled={draft.ongoing}
          />
          <span className="check">
            <input
              type="checkbox"
              checked={draft.ongoing}
              onChange={(e) =>
                setDraft({
                  ...draft,
                  ongoing: e.target.checked,
                })
              }
            />
            現在も継続中
          </span>
        </label>

        <fieldset className="full">
          <legend>担当工程</legend>
          <div className="process-list">
            {PROCESSES.map((p) => (
              <label key={p} className="check">
                <input
                  type="checkbox"
                  checked={draft.processes.includes(p)}
                  onChange={() => toggleProcess(p)}
                />
                {p}
              </label>
            ))}
          </div>
        </fieldset>

        <label>
          OS
          <input
            value={draft.os}
            onChange={set('os')}
            placeholder="Windows 11, Amazon Linux 2"
          />
        </label>
        <label>
          言語
          <input
            value={draft.languages}
            onChange={set('languages')}
            placeholder="TypeScript, Java"
          />
        </label>
        <label>
          フレームワーク
          <input
            value={draft.frameworks}
            onChange={set('frameworks')}
            placeholder="React, Spring Boot"
          />
        </label>
        <label>
          データベース
          <input
            value={draft.databases}
            onChange={set('databases')}
            placeholder="PostgreSQL"
          />
        </label>
        <label className="full">
          ツール
          <input
            value={draft.tools}
            onChange={set('tools')}
            placeholder="Git, Jira, Docker, Slack"
          />
        </label>
        <label className="full">
          アピールポイント（課題解決の行動・工夫した点など）
          <textarea
            rows={6}
            value={draft.appeal}
            onChange={set('appeal')}
            placeholder={'【課題】\n【行動】\n【成果】'}
          />
        </label>
      </div>
      {error && <p className="error">{error}</p>}
      <div className="actions">
        <button className="primary" onClick={submit}>
          {editing ? '案件を更新' : '案件を登録'}
        </button>
        {editing && <button onClick={onCancel}>キャンセル</button>}
      </div>
    </section>
  );
}
