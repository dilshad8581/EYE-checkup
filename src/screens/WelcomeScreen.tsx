import { useExam } from '../context/ExamContext';

export default function WelcomeScreen() {
  const { dispatch } = useExam();

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-6 animate-fade-in">
      {/* Eye Icon */}
      <div className="mb-8">
        <svg className="w-24 h-24 text-blue-400" viewBox="0 0 100 100" fill="none">
          <ellipse cx="50" cy="50" rx="45" ry="28" stroke="currentColor" strokeWidth="3" />
          <circle cx="50" cy="50" r="16" stroke="currentColor" strokeWidth="3" />
          <circle cx="50" cy="50" r="8" fill="currentColor" />
          <circle cx="46" cy="46" r="3" fill="white" opacity="0.8" />
        </svg>
      </div>

      <h1 className="text-4xl sm:text-5xl font-bold text-white mb-4 text-center">
        Eye Checkup <span className="text-blue-400">Simulation</span>
      </h1>

      <p className="text-gray-400 text-center max-w-lg mb-8 text-lg leading-relaxed">
        Experience how an eye doctor determines your lens prescription.
        Try different lens powers and discover how vision correction works.
      </p>

      {/* Feature cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 max-w-2xl mb-10">
        <div className="bg-gray-900/80 border border-gray-800 rounded-xl p-5 text-center">
          <div className="text-3xl mb-2">🔍</div>
          <h3 className="text-white font-semibold mb-1">Snellen Chart</h3>
          <p className="text-gray-500 text-sm">Standard eye chart used by doctors worldwide</p>
        </div>
        <div className="bg-gray-900/80 border border-gray-800 rounded-xl p-5 text-center">
          <div className="text-3xl mb-2">⚙️</div>
          <h3 className="text-white font-semibold mb-1">Lens Trial</h3>
          <p className="text-gray-500 text-sm">Try lenses from -6.00D to +6.00D like a real exam</p>
        </div>
        <div className="bg-gray-900/80 border border-gray-800 rounded-xl p-5 text-center">
          <div className="text-3xl mb-2">📋</div>
          <h3 className="text-white font-semibold mb-1">Diagnosis</h3>
          <p className="text-gray-500 text-sm">Understand Myopia vs Hyperopia conditions</p>
        </div>
      </div>

      <button
        onClick={() => dispatch({ type: 'NEXT_STEP' })}
        className="px-8 py-4 bg-blue-600 hover:bg-blue-500 text-white font-bold text-lg rounded-xl
                   transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-blue-500/30
                   pulse-glow"
      >
        Start Eye Exam →
      </button>

      <p className="text-gray-600 text-xs mt-8 text-center max-w-sm">
        ⚠️ This is an educational simulation only. It does not replace a professional eye examination.
      </p>
    </div>
  );
}
