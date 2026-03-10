import { ExamProvider, useExam } from './context/ExamContext';
import WelcomeScreen from './screens/WelcomeScreen';
import SetupScreen from './screens/SetupScreen';
import ExamScreen from './screens/ExamScreen';
import ResultsScreen from './screens/ResultsScreen';

function AppContent() {
  const { state } = useExam();

  switch (state.step) {
    case 'welcome':
      return <WelcomeScreen />;
    case 'setup':
      return <SetupScreen />;
    case 'exam-right':
    case 'exam-left':
      return <ExamScreen />;
    case 'results':
      return <ResultsScreen />;
    default:
      return <WelcomeScreen />;
  }
}

export default function App() {
  return (
    <ExamProvider>
      <AppContent />
    </ExamProvider>
  );
}
