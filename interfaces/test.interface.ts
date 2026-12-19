export default interface ITest {
  question: string;
  choices: string[];
  answer: number;
  explainations: string[];
}

export interface ITestResult {
  success: boolean;
  test: ITest[];
}
