import { ProjectSchema, type Project } from './types';

// 共通のデータ、テストケース毎の型定義
type CommnProjectData = Omit<
    Project,
    'id' | 'startMonth' | 'endMonth' | 'ongoing'
>;
type TestId = { id: string };
type Expected = { Expected: boolean };
type TestCase = Pick<Project, 'startMonth' | 'endMonth' | 'ongoing'> &
    TestId &
    Expected;
type resultArry = TestId &
    Expected & {
        actual: boolean; // safeParse()の結果
        passed: boolean; // Expectedとactualの比較
    };

// テストに影響しない共通の正常データ
const commnData: CommnProjectData = {
    name: 'テストプロジェクト',
    processes: ['要件定義'],
    os: 'Windows',
    languages: 'JavaScript',
    frameworks: 'React',
    databases: 'MySQL',
    tools: 'Git',
    appeal: '自己アピールポイント',
};

// テストケース毎のテスト番号・変更項目・期待結果の配列
// id・Expected：テスト管理用の項目
const testCases: TestCase[] = [
    {
        startMonth: '2026-04',
        endMonth: '2026-10',
        ongoing: false,
        id: '1',
        Expected: false,
    },
    {
        startMonth: '2026-04',
        endMonth: '2026-04',
        ongoing: false,
        id: '2',
        Expected: true,
    },
    {
        startMonth: '2026-04',
        endMonth: '2026-03',
        ongoing: false,
        id: '3',
        Expected: false,
    },
    {
        startMonth: '2026-04',
        endMonth: '',
        ongoing: false,
        id: '4',
        Expected: false,
    },
    {
        startMonth: '2026-04',
        endMonth: '',
        ongoing: true,
        id: '5',
        Expected: true,
    },
    {
        startMonth: '2026-04',
        endMonth: '2026-03',
        ongoing: true,
        id: '6',
        Expected: true,
    },
    {
        startMonth: '2026-04',
        endMonth: '2026-13',
        ongoing: false,
        id: '7',
        Expected: false,
    },
    {
        startMonth: '2026-04',
        endMonth: 'abc',
        ongoing: false,
        id: '8',
        Expected: false,
    },
    {
        startMonth: '2026-04',
        endMonth: 'abc',
        ongoing: true,
        id: '9',
        Expected: true,
    },
    {
        startMonth: '2026-00',
        endMonth: '2026-10',
        ongoing: false,
        id: '10',
        Expected: false,
    },
    {
        startMonth: '',
        endMonth: '2026-10',
        ongoing: false,
        id: '11',
        Expected: false,
    },
    {
        startMonth: '2026-4',
        endMonth: '2026-10',
        ongoing: false,
        id: '12',
        Expected: false,
    },
];

const runTests = (targetCases: TestCase[], sourceObj: CommnProjectData) => {
    const resultTable: resultArry[] = [];
    targetCases.forEach((element) => {
        const projectData = { ...element, ...sourceObj };
        const result = ProjectSchema.safeParse(projectData);
        resultTable.push({
            id: projectData.id,
            Expected: projectData.Expected,
            actual: result.success,
            passed: projectData.Expected === result.success,
        });
    });
    console.table(resultTable);
    if (resultTable.some((element) => element.passed === false)) {
        // GitHub Actionsで成功・失敗の判断に使用
        process.exitCode = 1;
    } else {
        process.exitCode = 0;
    }
};

runTests(testCases, commnData);
