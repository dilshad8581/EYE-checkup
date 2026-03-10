import { useExam } from '../context/ExamContext';

export default function SetupScreen() {
  const { dispatch } = useExam();

  const modes = [
    {
      id: 'random' as const,
      title: 'Random Condition',
      desc: 'The simulator assigns a random eye condition. Find the right lens!',
      icon: '🎲',
      color: 'border-purple-500/50 hover:border-purple-400',
      bg: 'hover:bg-purple-500/10',
    },
    {
      id: 'myopia' as const,
      title: 'Explore Myopia',
      desc: 'Experience nearsightedness — distant objects appear blurry.',
      icon: '🔵',
      color: 'border-blue-500/50 hover:border-blue-400',
      bg: 'hover:bg-blue-500/10',
    },
    {
      id: 'hyperopia' as const,
      title: 'Explore Hyperopia',
      desc: 'Experience farsightedness — close objects appear blurry.',
      icon: '🔴',
      color: 'border-red-500/50 hover:border-red-400',
      bg: 'hover:bg-red-500/10',
    },
  ];

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-6 animate-fade-in">
      <h2 className="text-3xl font-bold text-white mb-3">Choose Simulation Mode</h2>
      <p className="text-gray-400 mb-10 text-center">Select how you want to experience the eye exam</p>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 max-w-3xl w-full">
        {modes.map((mode) => (
          <button
            key={mode.id}
            onClick={() => dispatch({ type: 'START_EXAM', mode: mode.id })}
            className={`bg-gray-900/80 border-2 ${mode.color} ${mode.bg} rounded-2xl p-8 text-left
                       transition-all duration-300 hover:scale-105 cursor-pointer group`}
          >
            <div className="text-4xl mb-4">{mode.icon}</div>
            <h3 className="text-xl font-bold text-white mb-2 group-hover:text-blue-300">
              {mode.title}
            </h3>
            <p className="text-gray-500 text-sm leading-relaxed">{mode.desc}</p>
          </button>
        ))}
      </div>

      {/* How it works */}
      <div className="mt-12 max-w-xl text-center">
        <h3 className="text-lg font-semibold text-gray-300 mb-4">How It Works</h3>
        <div className="flex items-center gap-4 text-sm text-gray-500">
          <div className="flex-1">
            <div className="w-8 h-8 rounded-full bg-blue-600 text-white flex items-center justify-center mx-auto mb-2 text-sm font-bold">1</div>
            <p>View the blurred chart</p>
          </div>
          <div className="text-gray-700">→</div>
          <div className="flex-1">
            <div className="w-8 h-8 rounded-full bg-blue-600 text-white flex items-center justify-center mx-auto mb-2 text-sm font-bold">2</div>
            <p>Adjust the lens dial</p>
          </div>
          <div className="text-gray-700">→</div>
          <div className="flex-1">
            <div className="w-8 h-8 rounded-full bg-blue-600 text-white flex items-center justify-center mx-auto mb-2 text-sm font-bold">3</div>
            <p>Find clearest vision</p>
          </div>
          <div className="text-gray-700">→</div>
          <div className="flex-1">
            <div className="w-8 h-8 rounded-full bg-blue-600 text-white flex items-center justify-center mx-auto mb-2 text-sm font-bold">4</div>
            <p>Get your diagnosis</p>
          </div>
        </div>
      </div>
    </div>
  );
}
