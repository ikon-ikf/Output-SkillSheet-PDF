import { z } from 'zod';

export type Personal = {
    initials: string;
    age: string;
    gender: string;
    years: string;
    station: string;
    qualifications: string;
    selfPR: string;
};

// 開始月 / 終了月の形式を確認
// (startMonth endMonth) ： YYYY-MM
export const isPatternMatch = (value: string): boolean => {
    const pattern = /^\d{4}-(0[1-9]|1[0-2])$/;
    return pattern.test(value);
};

// frameworksのみ必須項目ではない理由はFWを使用しない案件を考慮しているため
export const ProjectDraftSchema = z
    .object({
        name: z
            .string()
            .trim()
            .min(1, { message: 'プロジェクト名は必須項目です。' }),
        startMonth: z.string().trim().refine(isPatternMatch, {
            message: '開始月を選択してください。',
        }),
        endMonth: z.string().trim(),
        ongoing: z.boolean(),
        processes: z
            .array(z.string())
            // Fix：定義済みの担当工程以外の文字列を拒否するものではないため考慮が必要
            .nonempty('担当工程は1つ以上選択してください。'),
        os: z.string().trim().min(1, { message: 'OSは必須項目です。' }),
        languages: z
            .string()
            .trim()
            .min(1, { message: '言語は必須項目です。' }),
        frameworks: z.string().trim(),
        databases: z
            .string()
            .trim()
            .min(1, { message: 'データベースは必須項目です。' }),
        tools: z.string().trim(),
        appeal: z.string().trim(),
    })
    .refine(
        (data) => {
            if (data.ongoing) return true;
            return data.endMonth.length > 0;
        },
        {
            message: '参画中でない場合は終了月を入力してください。',
            path: ['endMonth'],
        },
    )
    .refine(
        (data) => {
            if (data.ongoing || data.endMonth.length === 0) return true;
            return isPatternMatch(data.endMonth);
        },
        {
            message:
                '不正な値が入力されています。正しく入力しなおしてください。',
            path: ['endMonth'],
        },
    )
    .refine(
        (data) => {
            if (data.ongoing) return true;
            if (data.endMonth.length === 0 || !isPatternMatch(data.endMonth)) {
                return true;
            }
            return data.startMonth <= data.endMonth;
        },
        {
            message: '終了月は開始月と同じか後にする必要があります。',
            path: ['endMonth'],
        },
    );

// スキーマから型導出
export type ProjectDraft = z.infer<typeof ProjectDraftSchema>;

// ProjectDraftを拡張してidのスキーマを生成
export const ProjectSchema = ProjectDraftSchema.safeExtend({
    id: z.string(),
})

// Project型はProjectSchemaの型推論で導出
export type Project = z.infer<typeof ProjectSchema>;


export const PROCESSES = [
    '要件定義',
    '基本設計',
    '詳細設計',
    '実装',
    '単体テスト',
    '結合テスト',
    '総合テスト',
    '運用・保守',
] as const;

export const emptyPersonal: Personal = {
    initials: '',
    age: '',
    gender: '',
    years: '',
    station: '',
    qualifications: '',
    selfPR: '',
};

export const emptyProject = (): ProjectDraft => ({
    name: '',
    startMonth: '',
    endMonth: '',
    ongoing: false,
    processes: [],
    os: '',
    languages: '',
    frameworks: '',
    databases: '',
    tools: '',
    appeal: '',
});
