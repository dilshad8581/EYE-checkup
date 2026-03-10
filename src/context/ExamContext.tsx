import { createContext, useContext, useReducer, type ReactNode } from 'react';
import type { ExamState, Diopter, EyeSide, TestResult } from '../types/eye';
import { generateRandomError } from '../utils/optics';

type Action =
  | { type: 'SET_LENS_POWER'; power: Diopter }
  | { type: 'STEP_LENS'; direction: 1 | -1 }
  | { type: 'SET_ACTIVE_EYE'; eye: EyeSide }
  | { type: 'CONFIRM_SELECTION'; result: TestResult }
  | { type: 'NEXT_STEP' }
  | { type: 'START_EXAM'; mode: 'random' | 'myopia' | 'hyperopia' }
  | { type: 'RESET' };

const initialState: ExamState = {
  simulatedErrorRight: 0,
  simulatedErrorLeft: 0,
  currentLensPower: 0,
  activeEye: 'right',
  results: [],
  step: 'welcome',
};

function reducer(state: ExamState, action: Action): ExamState {
  switch (action.type) {
    case 'SET_LENS_POWER':
      return { ...state, currentLensPower: Math.round(Math.max(-6, Math.min(6, action.power)) * 100) / 100 };
    case 'STEP_LENS': {
      const newPower = Math.round((state.currentLensPower + action.direction * 0.25) * 100) / 100;
      return { ...state, currentLensPower: Math.max(-6, Math.min(6, newPower)) };
    }
    case 'SET_ACTIVE_EYE':
      return { ...state, activeEye: action.eye };
    case 'CONFIRM_SELECTION':
      return { ...state, results: [...state.results, action.result] };
    case 'NEXT_STEP': {
      const steps: ExamState['step'][] = ['welcome', 'setup', 'exam-right', 'exam-left', 'results'];
      const idx = steps.indexOf(state.step);
      const nextStep = steps[Math.min(idx + 1, steps.length - 1)];
      return { ...state, step: nextStep, currentLensPower: 0 };
    }
    case 'START_EXAM': {
      let errR: Diopter, errL: Diopter;
      if (action.mode === 'random') {
        errR = generateRandomError();
        errL = generateRandomError();
      } else if (action.mode === 'myopia') {
        errR = -(Math.round((Math.random() * 3 + 1) * 4) / 4);
        errL = -(Math.round((Math.random() * 3 + 1) * 4) / 4);
      } else {
        errR = Math.round((Math.random() * 3 + 1) * 4) / 4;
        errL = Math.round((Math.random() * 3 + 1) * 4) / 4;
      }
      return {
        ...state,
        simulatedErrorRight: errR,
        simulatedErrorLeft: errL,
        step: 'exam-right',
        activeEye: 'right',
        currentLensPower: 0,
        results: [],
      };
    }
    case 'RESET':
      return initialState;
    default:
      return state;
  }
}

const ExamContext = createContext<{
  state: ExamState;
  dispatch: React.Dispatch<Action>;
} | null>(null);

export function ExamProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(reducer, initialState);
  return (
    <ExamContext.Provider value={{ state, dispatch }}>
      {children}
    </ExamContext.Provider>
  );
}

export function useExam() {
  const ctx = useContext(ExamContext);
  if (!ctx) throw new Error('useExam must be used within ExamProvider');
  return ctx;
}
