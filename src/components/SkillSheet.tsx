import type { Personal, Project } from '@/lib/types';
import { formatPeriod } from '@/lib/format';

type Props = {
  personal: Personal;
  projects: Project[];
  dateStr: string;
};

const envRows = (p: Project): [string, string][] => [
  ['OS', p.os],
  ['言語', p.languages],
  ['FW', p.frameworks],
  ['DB', p.databases],
  ['ツール', p.tools],
];

export default function SkillSheet({ personal, projects, dateStr }: Props) {
  return (
    <div className="sheet" id="sheet">
      <header className="sheet-header">
        <h1>スキルシート</h1>
        <span>{dateStr}</span>
      </header>

      <table className="profile">
        <tbody>
          <tr>
            <th>氏名</th>
            <td>{personal.initials}</td>
            <th>年齢</th>
            <td>{personal.age && `${personal.age}歳`}</td>
            <th>性別</th>
            <td>{personal.gender}</td>
          </tr>
          <tr>
            <th>経験年数</th>
            <td>{personal.years && `${personal.years}年`}</td>
            <th>最寄駅</th>
            <td colSpan={3}>{personal.station}</td>
          </tr>
          <tr>
            <th>保有資格</th>
            <td colSpan={5} className="pre">
              {personal.qualifications}
            </td>
          </tr>
        </tbody>
      </table>

      <section className="block">
        <h2>自己PR</h2>
        <p className="pre">{personal.selfPR}</p>
      </section>

      <section>
        <h2>業務経歴</h2>
        {projects.length === 0 && (
          <p className="muted">案件が登録されていません。</p>
        )}
        {projects.map((p, i) => (
          <article className="project" key={p.id}>
            <div className="project-head">
              <span className="no">{i + 1}</span>
              <span className="pname">{p.name}</span>
              <span className="period">{formatPeriod(p)}</span>
            </div>
            <table className="project-table">
              <tbody>
                <tr>
                  <th>担当工程</th>
                  <td>
                    {p.processes.length > 0 ? (
                      <ul className="chips">
                        {p.processes.map((x) => (
                          <li key={x}>{x}</li>
                        ))}
                      </ul>
                    ) : null}
                  </td>
                </tr>
                <tr>
                  <th>開発環境</th>
                  <td className="env">
                    <table>
                      <tbody>
                        {envRows(p)
                          .filter(([, v]) => v)
                          .map(([k, v]) => (
                            <tr key={k}>
                              <th>{k}</th>
                              <td>{v}</td>
                            </tr>
                          ))}
                      </tbody>
                    </table>
                  </td>
                </tr>
                <tr>
                  <th>
                    アピール
                    <br />
                    ポイント
                  </th>
                  <td className="pre">{p.appeal}</td>
                </tr>
              </tbody>
            </table>
          </article>
        ))}
      </section>
    </div>
  );
}
