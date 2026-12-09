import type { Personal } from '@/lib/types';

type Props = { value: Personal; onChange: (v: Personal) => void };

export default function PersonalForm({ value, onChange }: Props) {
  const set =
    (k: keyof Personal) =>
    (
      e: React.ChangeEvent<
        HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
      >,
    ) =>
      onChange({ ...value, [k]: e.target.value });

  return (
    <section className="card">
      <h2>① 個人情報</h2>
      <div className="grid">
        <label>
          名前（イニシャル）
          <input
            value={value.initials}
            onChange={set('initials')}
            placeholder="T.Y"
          />
        </label>
        <label>
          年齢
          <input
            type="number"
            min={18}
            max={80}
            value={value.age}
            onChange={set('age')}
          />
        </label>
        <label>
          性別
          <select value={value.gender} onChange={set('gender')}>
            <option value="">選択してください</option>
            <option value="男性">男性</option>
            <option value="女性">女性</option>
            <option value="その他">その他</option>
          </select>
        </label>
        <label>
          経験年数（年）
          <input
            type="number"
            min={0}
            step={0.5}
            value={value.years}
            onChange={set('years')}
          />
        </label>
        <label className="full">
          最寄駅
          <input
            value={value.station}
            onChange={set('station')}
            placeholder="JR大阪駅"
          />
        </label>
        <label className="full">
          保有資格（改行区切り）
          <textarea
            rows={3}
            value={value.qualifications}
            onChange={set('qualifications')}
            placeholder={
              '基本情報技術者\nAWS認定ソリューションアーキテクト アソシエイト'
            }
          />
        </label>
        <label className="full">
          自己PR
          <textarea rows={6} value={value.selfPR} onChange={set('selfPR')} />
        </label>
      </div>
    </section>
  );
}
