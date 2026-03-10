import { useExam } from '../context/ExamContext';
import SnellenChart from '../components/SnellenChart';
import LensDial from '../components/LensDial';
import EyeSelector from '../components/EyeSelector';
import PhoropterFrame from '../components/PhoropterFrame';
import { calculateBlur, getVisualAcuity, determineDiagnosis, formatDiopter } from '../utils/optics';

export default function ExamScreen() {
  const { state, dispatch } = useExam();
  const { activeEye, currentLensPower, simulatedErrorRight, simulatedErrorLeft } = state;

  const simulatedError = activeEye === 'right' ? simulatedErrorRight : simulatedErrorLeft;
  const blurRadius = calculateBlur(simulatedError, currentLensPower);
  const currentAcuity = getVisualAcuity(blurRadius);

  const handleConfirm = () => {
    const condition = determineDiagnosis(-simulatedError);
    dispatch({
      type: 'CONFIRM_SELECTION',
      result: {
        eye: activeEye,
        correctedPower: currentLensPower,
        condition,
        visualAcuity: currentAcuity,
      },
    });

    if (state.step === 'exam-right') {
      dispatch({ type: 'NEXT_STEP' });
    } else {
      dispatch({ type: 'NEXT_STEP' });
    }
  };

  return (
    <div className="min-h-screen flex flex-col items-center p-4 sm:p-6 animate-fade-in">
      {/* Header */}
      <div className="flex items-center justify-between w-full max-w-4xl mb-4">
        <div>
          <h2 className="text-2xl font-bold text-white">
            {activeEye === 'right' ? 'Right Eye (OD)' : 'Left Eye (OS)'} Examination
          </h2>
          <p className="text-gray-500 text-sm mt-1">
            Adjust the lens until the letters are as clear as possible
          </p>
        </div>
        <EyeSelector />
      </div>

      {/* Progress */}
      <div className="flex items-center gap-2 mb-6">
        <div className={`w-3 h-3 rounded-full ${state.step === 'exam-right' ? 'bg-blue-500' : 'bg-green-500'}`} />
        <span className="text-xs text-gray-500">{state.step === 'exam-right' ? 'Step 1 of 2' : 'Step 2 of 2'}</span>
      </div>

      {/* Phoropter + Chart */}
      <div className="flex-1 flex items-center justify-center w-full max-w-3xl">
        <PhoropterFrame activeEye={activeEye}>
          <SnellenChart blurRadius={blurRadius} />
        </PhoropterFrame>
      </div>

      {/* Visual Acuity Indicator */}
      <div className="my-4 flex items-center gap-6">
        <div className="text-center">
          <div className="text-xs text-gray-500 uppercase tracking-wider mb-1">Visual Acuity</div>
          <div className={`text-2xl font-bold font-mono ${
            blurRadius <= 1 ? 'text-green-400' : blurRadius <= 5 ? 'text-yellow-400' : 'text-red-400'
          }`}>
            {currentAcuity}
          </div>
        </div>
        <div className="w-px h-10 bg-gray-700" />
        <div className="text-center">
          <div className="text-xs text-gray-500 uppercase tracking-wider mb-1">Blur Level</div>
          <div className="text-2xl font-bold font-mono text-gray-300">
            {blurRadius.toFixed(1)}px
          </div>
        </div>
        <div className="w-px h-10 bg-gray-700" />
        <div className="text-center">
          <div className="text-xs text-gray-500 uppercase tracking-wider mb-1">Current Lens</div>
          <div className={`text-2xl font-bold font-mono ${
            currentLensPower < 0 ? 'text-blue-400' : currentLensPower > 0 ? 'text-red-400' : 'text-green-400'
          }`}>
            {formatDiopter(currentLensPower)}
          </div>
        </div>
      </div>

      {/* Lens Dial */}
      <div className="mb-4">
        <LensDial />
      </div>

      {/* Confirm Button */}
      <button
        onClick={handleConfirm}
        className="px-8 py-3 bg-green-600 hover:bg-green-500 text-white font-bold rounded-xl
                   transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-green-500/30 mb-4"
      >
        ✓ Confirm — This Is The Clearest
      </button>

      {/* Hint */}
      {blurRadius > 10 && (
        <p className="text-yellow-500/70 text-xs animate-pulse">
          Hint: The chart is still quite blurry. Try adjusting the lens power more.
        </p>
      )}
    </div>
  );
}
