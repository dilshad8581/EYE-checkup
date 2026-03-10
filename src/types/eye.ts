export type Diopter = number;

export type EyeCondition = 'myopia' | 'hyperopia' | 'emmetropia';

export type EyeSide = 'right' | 'left';

export interface TestResult {
  eye: EyeSide;
  correctedPower: Diopter;
  condition: EyeCondition;
  visualAcuity: string;
}

export interface ExamState {
  simulatedErrorRight: Diopter;
  simulatedErrorLeft: Diopter;
  currentLensPower: Diopter;
  activeEye: EyeSide;
  results: TestResult[];
  step: 'welcome' | 'setup' | 'exam-right' | 'exam-left' | 'results';
}

export interface SnellenRow {
  line: number;
  letters: string;
  acuity: string;
  fontSize: number;
}
