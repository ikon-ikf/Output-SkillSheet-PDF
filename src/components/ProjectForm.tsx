import { PROCESSES, ProjectDraft, emptyProject, type Project, ProjectDraftSchema } from '@/lib/types';
import { useForm, SubmitHandler, useWatch } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';

type Props = {
  editing: Project | null;
  onRegister: (p: ProjectDraft) => void;
  onCancel: () => void;
};

export default function ProjectForm({ editing, onRegister, onCancel }: Props) {
  const {
    register,
    handleSubmit,
    control,
    reset,
    formState: {
      errors
    },
  } = useForm<ProjectDraft>({
    resolver: zodResolver(ProjectDraftSchema),
    defaultValues: editing ?? emptyProject()
  });

  const onSubmit: SubmitHandler<ProjectDraft> = (data) => {
    onRegister(data);
    reset();
  }

  // 終了月 活性／非活性 フラグ
  const isOnGoing = useWatch({ control, name: 'ongoing' });

  return (
    <section className="card">
      <h2>② 経歴情報 {editing ? '（編集中）' : '（新規案件）'}</h2>
      <form className="grid" onSubmit={handleSubmit(onSubmit)}>
        <div className="full form-field">
          <label className="full" htmlFor="projectName">
            プロジェクト名 *
            <input
              type="text"
              id="projectName"
              {...register('name')}
              placeholder="○○社 基幹システム刷新"
            />
          </label>
          {errors.name?.message && <p className="error">{errors.name.message}</p>}
        </div>
        <div className="form-field">
          <label htmlFor="startMonth">
            開始月 *
            <input
              type="month"
              id="startMonth"
              {...register("startMonth")}
            />
          </label>
          {errors.startMonth?.message && <p className="error">{errors.startMonth.message}</p>}
        </div>
        <div className="form-field">
          <label htmlFor="endMonth">
            終了月
            <input
              type="month"
              id="endMonth"
              disabled={isOnGoing}
              {...register('endMonth')}
              />
          </label>
          <label className="check" htmlFor="engaging">
            <input
              type="checkbox"
              id="engaging"
              {...register('ongoing')}
            />
            現在も継続中
          </label>
          {errors.endMonth?.message && <p className="error">{errors.endMonth.message}</p>}
        </div>
        <div className="full form-field">
          <fieldset className="full">
            <legend>担当工程</legend>
            <div className="process-list">
              {PROCESSES.map((p) => (
                <label key={p} className="check">
                  <input
                    type="checkbox"
                    value={p}
                    {...register('processes')}
                  />
                  {p}
                </label>
              ))}
            </div>
          </fieldset>
          {errors.processes?.message && <p className="error">{errors.processes.message}</p>}
        </div>
        <div className="form-field">
          <label htmlFor="os">
            OS
            <input
              type="text"
              id="os"
              {...register('os')}
              placeholder="Windows 11"
            />
          </label>
          {errors.os?.message && <p className="error">{errors.os.message}</p>}
        </div>
        <div className="form-field">
          <label htmlFor="language">
            言語
            <input
              type="text"
              id="language"
              {...register('languages')}
              placeholder="TypeScript, Java, Python"
            />
          </label>
          {errors.languages?.message && <p className="error">{errors.languages.message}</p>}
        </div>
        <div className="form-field">
          <label htmlFor="frameworks">
            フレームワーク
            <input
              type="text"
              id="frameworks"
              {...register('frameworks')}
              placeholder="React, Spring Boot"
            />
          </label>
        </div>
        <div className="form-field">
          <label htmlFor="database">
            データベース
            <input
              type="text"
              id="database"
              {...register('databases')}
              placeholder="PostgreSQL, Oracle Database"
            />
          </label>
          {errors.databases?.message && <p className="error">{errors.databases.message}</p>}
        </div>
        <div className="full form-field">
          <label className="full" htmlFor="tools">
            ツール
            <input
              type="text"
              id="tools"
              {...register('tools')}
              placeholder="Git, Jira, Docker, Slack"
            />
          </label>
        </div>
        <div className="full form-field">
          <label className="full" htmlFor="appeal">
            アピールポイント（課題解決の行動・工夫した点など）
            <textarea
              rows={6}
              id="appeal"
              {...register('appeal')}
              placeholder={'【課題】\n【行動】\n【成果】'}
            />
          </label>
        </div>
        <div className="full actions">
          <button type="submit" className="primary">
            {editing ? '案件を更新' : '案件を登録'}
          </button>
          {editing && (
            <button type="button" onClick={onCancel}>
              キャンセル
            </button>
          )}
        </div>
      </form>
    </section>
  );
}
