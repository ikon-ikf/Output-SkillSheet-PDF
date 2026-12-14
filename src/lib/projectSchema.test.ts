import { ProjectSchema, type Project } from './types';

// 共通のデータ、テストケース毎の型定義
type CommonProjectData = Omit<Project, 'id' | 'startMonth' | 'endMonth' | 'ongoing'>;
type TestId = { testId: string };
type Expected = { expected: boolean };
type TestCase = Pick<Project, 'id' | 'startMonth' | 'endMonth' | 'ongoing'> & TestId & Expected;
type IdLessTestCase = Omit<TestCase, 'id'>;
type TestResult = TestId & Expected & {
	actual: boolean; // safeParse()の結果
	passed: boolean; // expectedとactualの比較
};

// テストに影響しない共通の正常データ
const commonData: CommonProjectData = {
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
// testId・expected：テスト管理用の項目
const testCases: TestCase[] = [
    {
        startMonth: '2026-04',
        endMonth: '2026-10',
        ongoing: false,
        testId: '1',
				id: '1',
        expected: true,
    },
    {
        startMonth: '2026-04',
        endMonth: '2026-04',
        ongoing: false,
        testId: '2',
				id: '2',
        expected: true,
    },
    {
        startMonth: '2026-04',
        endMonth: '2026-03', // 終了月が開始月よりも前の日付
        ongoing: false,
        testId: '3',
				id: '3',
        expected: false,
    },
    {
        startMonth: '2026-04',
        endMonth: '', // ongoingが「false」で終了月が空
        ongoing: false,
        testId: '4',
				id: '4',
        expected: false,
    },
    {
        startMonth: '2026-04',
        endMonth: '',
        ongoing: true,
        testId: '5',
				id: '5',
        expected: true,
    },
    {
        startMonth: '2026-04',
        endMonth: '2026-03',
        ongoing: true,
        testId: '6',
				id: '6',
        expected: true,
    },
    {
        startMonth: '2026-04',
        endMonth: '2026-13', // 終了月が存在しない
        ongoing: false,
        testId: '7',
				id: '7',
        expected: false,
    },
    {
        startMonth: '2026-04',
        endMonth: 'abc', // 終了月が文字
        ongoing: false,
        testId: '8',
				id: '8',
        expected: false,
    },
    {
        startMonth: '2026-04',
        endMonth: 'abc',
        ongoing: true,
        testId: '9',
				id: '9',
        expected: true,
    },
    {
        startMonth: '2026-00', // 開始月が不正
        endMonth: '2026-10',
        ongoing: false,
        testId: '10',
				id: '10',
        expected: false,
    },
    {
        startMonth: '', // 開始月が空
        endMonth: '2026-10',
        ongoing: false,
        testId: '11',
				id: '11',
        expected: false,
    },
    {
        startMonth: '2026-4', // 開始月が不正
        endMonth: '2026-10',
        ongoing: false,
        testId: '12',
				id: '12',
        expected: false,
    },
    {
        startMonth: '2026-04',
        endMonth: '2026-10',
        ongoing: false,
        testId: '13',
				id: '',
        expected: true,
    },
];

const idLessTestCases: IdLessTestCase[] = [
    {
      // idプロパティが存在しない
        startMonth: '2026-04',
        endMonth: '2026-10',
        ongoing: false,
        testId: '14',
        expected: false,
    },
]

const runTests = (targetCases: (TestCase | IdLessTestCase)[], sourceObj: CommonProjectData) => {
    const resultTable: TestResult[] = [];
    targetCases.forEach((element) => {
        const projectData = { ...element, ...sourceObj };
        const result = ProjectSchema.safeParse(projectData);
        resultTable.push({
            testId: projectData.testId,
            expected: projectData.expected,
            actual: result.success,
            passed: projectData.expected === result.success,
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

runTests([...testCases, ...idLessTestCases], commonData);