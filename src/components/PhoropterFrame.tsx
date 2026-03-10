import type { ReactNode } from 'react';

interface Props {
  children: ReactNode;
  activeEye: 'right' | 'left';
}

export default function PhoropterFrame({ children, activeEye }: Props) {
  return (
    <div className="relative">
      {/* Frame container */}
      <div className="flex items-center justify-center gap-3">
        {/* Left eye viewport */}
        <div
          className={`phoropter-viewport w-44 h-44 sm:w-56 sm:h-56 flex items-center justify-center transition-all duration-500 ${
            activeEye === 'left' ? 'scale-100 opacity-100' : 'scale-90 opacity-40'
          }`}
        >
          {activeEye === 'left' ? (
            <div className="w-full h-full flex items-center justify-center overflow-hidden p-2">
              {children}
            </div>
          ) : (
            <div className="text-gray-600 text-xs text-center font-medium">COVERED</div>
          )}
        </div>

        {/* Bridge */}
        <div className="w-6 h-4 bg-gray-700 rounded-sm self-center" />

        {/* Right eye viewport */}
        <div
          className={`phoropter-viewport w-44 h-44 sm:w-56 sm:h-56 flex items-center justify-center transition-all duration-500 ${
            activeEye === 'right' ? 'scale-100 opacity-100' : 'scale-90 opacity-40'
          }`}
        >
          {activeEye === 'right' ? (
            <div className="w-full h-full flex items-center justify-center overflow-hidden p-2">
              {children}
            </div>
          ) : (
            <div className="text-gray-600 text-xs text-center font-medium">COVERED</div>
          )}
        </div>
      </div>

      {/* Labels */}
      <div className="flex justify-between px-8 mt-2">
        <span className={`text-xs font-medium ${activeEye === 'left' ? 'text-blue-400' : 'text-gray-600'}`}>
          OS (Left)
        </span>
        <span className={`text-xs font-medium ${activeEye === 'right' ? 'text-blue-400' : 'text-gray-600'}`}>
          OD (Right)
        </span>
      </div>
    </div>
  );
}
