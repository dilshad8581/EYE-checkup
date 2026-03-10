import { useEffect, useCallback } from 'react';
import { useExam } from '../context/ExamContext';
import { formatDiopter } from '../utils/optics';

export default function LensDial() {
  const { state, dispatch } = useExam();
  const { currentLensPower } = state;

  const step = useCallback(
    (dir: 1 | -1) => dispatch({ type: 'STEP_LENS', direction: dir }),
    [dispatch]
  );

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'ArrowLeft' || e.key === 'ArrowDown') {
        e.preventDefault();
        step(-1);
      }
      if (e.key === 'ArrowRight' || e.key === 'ArrowUp') {
        e.preventDefault();
        step(1);
      }
    };
    const handleWheel = (e: WheelEvent) => {
      e.preventDefault();
      step(e.deltaY < 0 ? 1 : -1);
    };
    window.addEventListener('keydown', handleKey);
    window.addEventListener('wheel', handleWheel, { passive: false });
    return () => {
      window.removeEventListener('keydown', handleKey);
      window.removeEventListener('wheel', handleWheel);
    };
  }, [step]);

  const color =
    currentLensPower < 0
      ? 'text-blue-400'
      : currentLensPower > 0
      ? 'text-red-400'
      : 'text-green-400';

  const bgGlow =
    currentLensPower < 0
      ? 'shadow-[0_0_20px_rgba(59,130,246,0.4)]'
      : currentLensPower > 0
      ? 'shadow-[0_0_20px_rgba(239,68,68,0.4)]'
      : 'shadow-[0_0_20px_rgba(34,197,94,0.4)]';

  const rotation = currentLensPower * 15;

  return (
    <div className="flex flex-col items-center gap-4">
      <div className="text-sm text-gray-400 font-medium uppercase tracking-wider">
        Lens Power
      </div>

      <div className="flex items-center gap-6">
        {/* Minus button */}
        <button
          onClick={() => step(-1)}
          disabled={currentLensPower <= -6}
          className="w-12 h-12 rounded-full bg-gray-800 border-2 border-gray-600 text-2xl font-bold text-blue-400
                     hover:bg-gray-700 hover:border-blue-500 disabled:opacity-30 disabled:cursor-not-allowed
                     transition-all duration-200 flex items-center justify-center"
        >
          −
        </button>

        {/* Dial */}
        <div className={`relative w-36 h-36 rounded-full bg-gray-900 border-4 border-gray-700 ${bgGlow} transition-shadow duration-300`}>
          {/* Tick marks */}
          {Array.from({ length: 24 }, (_, i) => (
            <div
              key={i}
              className="absolute w-0.5 h-3 bg-gray-600 left-1/2 -translate-x-1/2"
              style={{
                top: '4px',
                transformOrigin: '50% 64px',
                transform: `translateX(-50%) rotate(${i * 15}deg)`,
              }}
            />
          ))}

          {/* Pointer */}
          <div
            className="absolute w-1 h-12 bg-blue-400 left-1/2 rounded-full transition-transform duration-300"
            style={{
              top: '10px',
              transformOrigin: '50% 58px',
              transform: `translateX(-50%) rotate(${rotation}deg)`,
            }}
          />

          {/* Center display */}
          <div className="absolute inset-0 flex items-center justify-center">
            <div className={`text-2xl font-bold font-mono ${color} transition-colors duration-200`}>
              {formatDiopter(currentLensPower)}
            </div>
          </div>
        </div>

        {/* Plus button */}
        <button
          onClick={() => step(1)}
          disabled={currentLensPower >= 6}
          className="w-12 h-12 rounded-full bg-gray-800 border-2 border-gray-600 text-2xl font-bold text-red-400
                     hover:bg-gray-700 hover:border-red-500 disabled:opacity-30 disabled:cursor-not-allowed
                     transition-all duration-200 flex items-center justify-center"
        >
          +
        </button>
      </div>

      {/* Power type label */}
      <div className={`text-sm font-medium ${color}`}>
        {currentLensPower < 0 ? 'Concave Lens (−)' : currentLensPower > 0 ? 'Convex Lens (+)' : 'No Correction'}
      </div>

      <div className="text-xs text-gray-500 mt-1">
        Use arrow keys or scroll wheel to adjust
      </div>
    </div>
  );
}
