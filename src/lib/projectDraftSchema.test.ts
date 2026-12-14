import { type ProjectDraft, ProjectDraftSchema } from './types';

type CommonProjectData = Omit<ProjectDraft, 'startMonth' | 'endMonth' | 'ongoing'>;
type TestId = { testId: string };
type Expected = { expected: boolean };
type TestCase = Pick<ProjectDraft, 'startMonth' | 'endMonth' | 'ongoing'> & TestId & Expected;
type TestResult = Expected & {
  testId: string;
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

const testCases: TestCase[] = [
  {
    startMonth: '2026-04',
    endMonth: '2026-10',
    ongoing: false,
    testId: '1',
    expected: true,
  },
  {
    startMonth: '2026-04',
    endMonth: '', // ongoingが「false」で終了月が空
    ongoing: false,
    testId: '2',
    expected: false,
  },
  {
    startMonth: '2026-04',
    endMonth: '',
    ongoing: true,
    testId: '3',
    expected: true,
  },
]

const runTests = (targetCases: TestCase[], sourceObj: CommonProjectData) => {
    const resultTable: TestResult[] = [];
    targetCases.forEach((element) => {
        const projectData = { ...element, ...sourceObj };
        const result = ProjectDraftSchema.safeParse(projectData);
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

runTests(testCases, commonData);