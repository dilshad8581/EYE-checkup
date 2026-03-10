import { useExam } from '../context/ExamContext';
import {
  formatDiopter,
  getConditionLabel,
  getConditionDescription,
  getSeverity,
} from '../utils/optics';
import { SNELLEN_CHART } from '../constants/snellenChart';
import type { EyeCondition } from '../types/eye';

function EyeDiagram({ condition }: { condition: EyeCondition }) {
  const focusX = condition === 'myopia' ? 55 : condition === 'hyperopia' ? 85 : 70;

  return (
    <svg viewBox="0 0 120 60" className="w-full max-w-xs mx-auto" fill="none">
      {/* Eye outline */}
      <ellipse cx="60" cy="30" rx="35" ry="25" stroke="#4B5563" strokeWidth="1.5" />
      {/* Lens */}
      <ellipse cx="35" cy="30" rx="4" ry="18" stroke="#60A5FA" strokeWidth="1.5" fill="#60A5FA" fillOpacity="0.1" />
      {/* Retina */}
      <path d="M 85 10 Q 95 30 85 50" stroke="#F87171" strokeWidth="2" fill="none" />
      {/* Light rays */}
      <line x1="5" y1="15" x2="35" y2="28" stroke="#FCD34D" strokeWidth="0.8" opacity="0.6" />
      <line x1="5" y1="30" x2="35" y2="30" stroke="#FCD34D" strokeWidth="0.8" opacity="0.6" />
      <line x1="5" y1="45" x2="35" y2="32" stroke="#FCD34D" strokeWidth="0.8" opacity="0.6" />
      {/* Converging rays */}
      <line x1="35" y1="28" x2={focusX} y2="30" stroke="#FCD34D" strokeWidth="1" />
      <line x1="35" y1="32" x2={focusX} y2="30" stroke="#FCD34D" strokeWidth="1" />
      {/* Focus point */}
      <circle cx={focusX} cy={30} r="2.5" fill={condition === 'emmetropia' ? '#34D399' : '#F87171'} />
      {/* Labels */}
      <text x="60" y="58" textAnchor="middle" fill="#9CA3AF" fontSize="5">
        {condition === 'myopia'
          ? 'Focus BEFORE retina'
          : condition === 'hyperopia'
          ? 'Focus BEHIND retina'
          : 'Focus ON retina'}
      </text>
    </svg>
  );
}

export default function ResultsScreen() {
  const { state, dispatch } = useExam();
  const { results, simulatedErrorRight, simulatedErrorLeft } = state;

  const rightResult = results.find((r) => r.eye === 'right');
  const leftResult = results.find((r) => r.eye === 'left');

  return (
    <div className="min-h-screen flex flex-col items-center p-6 animate-fade-in">
      <h2 className="text-3xl font-bold text-white mb-2">Examination Results</h2>
      <p className="text-gray-500 mb-8">Your simulated eye examination is complete</p>

      {/* Prescription Card */}
      <div className="bg-gray-900 border border-gray-700 rounded-2xl p-8 max-w-2xl w-full mb-8">
        <div className="flex items-center gap-3 mb-6">
          <svg className="w-6 h-6 text-blue-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M9 5H7a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2h-2" />
            <rect x="9" y="3" width="6" height="4" rx="1" />
          </svg>
          <h3 className="text-xl font-bold text-white">Simulated Prescription</h3>
        </div>

        <table className="w-full text-left">
          <thead>
            <tr className="border-b border-gray-700">
              <th className="pb-3 text-gray-400 text-sm font-medium">Eye</th>
              <th className="pb-3 text-gray-400 text-sm font-medium">Actual Error</th>
              <th className="pb-3 text-gray-400 text-sm font-medium">Your Correction</th>
              <th className="pb-3 text-gray-400 text-sm font-medium">Acuity</th>
              <th className="pb-3 text-gray-400 text-sm font-medium">Condition</th>
            </tr>
          </thead>
          <tbody>
            {rightResult && (
              <tr className="border-b border-gray-800">
                <td className="py-4 text-white font-semibold">OD (Right)</td>
                <td className="py-4 font-mono text-yellow-400">{formatDiopter(simulatedErrorRight)}</td>
                <td className="py-4 font-mono text-blue-400">{formatDiopter(rightResult.correctedPower)}</td>
                <td className="py-4 font-mono text-gray-300">{rightResult.visualAcuity}</td>
                <td className="py-4">
                  <span className={`px-3 py-1 rounded-full text-xs font-bold ${
                    rightResult.condition === 'myopia'
                      ? 'bg-blue-500/20 text-blue-400'
                      : rightResult.condition === 'hyperopia'
                      ? 'bg-red-500/20 text-red-400'
                      : 'bg-green-500/20 text-green-400'
                  }`}>
                    {rightResult.condition.toUpperCase()}
                  </span>
                </td>
              </tr>
            )}
            {leftResult && (
              <tr>
                <td className="py-4 text-white font-semibold">OS (Left)</td>
                <td className="py-4 font-mono text-yellow-400">{formatDiopter(simulatedErrorLeft)}</td>
                <td className="py-4 font-mono text-blue-400">{formatDiopter(leftResult.correctedPower)}</td>
                <td className="py-4 font-mono text-gray-300">{leftResult.visualAcuity}</td>
                <td className="py-4">
                  <span className={`px-3 py-1 rounded-full text-xs font-bold ${
                    leftResult.condition === 'myopia'
                      ? 'bg-blue-500/20 text-blue-400'
                      : leftResult.condition === 'hyperopia'
                      ? 'bg-red-500/20 text-red-400'
                      : 'bg-green-500/20 text-green-400'
                  }`}>
                    {leftResult.condition.toUpperCase()}
                  </span>
                </td>
              </tr>
            )}
          </tbody>
        </table>

        {/* Accuracy score */}
        {rightResult && leftResult && (
          <div className="mt-6 pt-6 border-t border-gray-700">
            <div className="flex justify-between items-center">
              <span className="text-gray-400 text-sm">Correction Accuracy</span>
              <div className="flex gap-4">
                <span className="text-sm">
                  <span className="text-gray-500">OD: </span>
                  <span className={`font-bold ${
                    Math.abs(rightResult.correctedPower + simulatedErrorRight) <= 0.25 ? 'text-green-400' : 'text-yellow-400'
                  }`}>
                    {Math.abs(rightResult.correctedPower + simulatedErrorRight) <= 0.25 ? 'Excellent' :
                     Math.abs(rightResult.correctedPower + simulatedErrorRight) <= 0.75 ? 'Good' : 'Needs Improvement'}
                  </span>
                </span>
                <span className="text-sm">
                  <span className="text-gray-500">OS: </span>
                  <span className={`font-bold ${
                    Math.abs(leftResult.correctedPower + simulatedErrorLeft) <= 0.25 ? 'text-green-400' : 'text-yellow-400'
                  }`}>
                    {Math.abs(leftResult.correctedPower + simulatedErrorLeft) <= 0.25 ? 'Excellent' :
                     Math.abs(leftResult.correctedPower + simulatedErrorLeft) <= 0.75 ? 'Good' : 'Needs Improvement'}
                  </span>
                </span>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Diagnosis Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 max-w-2xl w-full mb-8">
        {rightResult && (
          <div className="bg-gray-900 border border-gray-700 rounded-2xl p-6">
            <h4 className="text-lg font-bold text-white mb-1">Right Eye (OD)</h4>
            <p className={`text-sm font-semibold mb-4 ${
              rightResult.condition === 'myopia' ? 'text-blue-400' : rightResult.condition === 'hyperopia' ? 'text-red-400' : 'text-green-400'
            }`}>
              {getConditionLabel(rightResult.condition)}
            </p>
            <p className="text-sm text-gray-400 mb-1">Severity: <span className="text-white">{getSeverity(simulatedErrorRight)}</span></p>
            <EyeDiagram condition={rightResult.condition} />
            <p className="text-xs text-gray-500 mt-4 leading-relaxed">
              {getConditionDescription(rightResult.condition)}
            </p>
          </div>
        )}
        {leftResult && (
          <div className="bg-gray-900 border border-gray-700 rounded-2xl p-6">
            <h4 className="text-lg font-bold text-white mb-1">Left Eye (OS)</h4>
            <p className={`text-sm font-semibold mb-4 ${
              leftResult.condition === 'myopia' ? 'text-blue-400' : leftResult.condition === 'hyperopia' ? 'text-red-400' : 'text-green-400'
            }`}>
              {getConditionLabel(leftResult.condition)}
            </p>
            <p className="text-sm text-gray-400 mb-1">Severity: <span className="text-white">{getSeverity(simulatedErrorLeft)}</span></p>
            <EyeDiagram condition={leftResult.condition} />
            <p className="text-xs text-gray-500 mt-4 leading-relaxed">
              {getConditionDescription(leftResult.condition)}
            </p>
          </div>
        )}
      </div>

      {/* Vision Comparison */}
      <div className="bg-gray-900 border border-gray-700 rounded-2xl p-6 max-w-2xl w-full mb-8">
        <h4 className="text-lg font-bold text-white mb-4 text-center">Vision Comparison</h4>
        <div className="grid grid-cols-2 gap-6">
          <div className="text-center">
            <p className="text-xs text-red-400 font-semibold mb-3 uppercase tracking-wider">Without Correction</p>
            <div className="bg-white rounded-lg p-4 mx-auto" style={{ filter: `blur(${Math.abs(simulatedErrorRight) * 5}px)` }}>
              {SNELLEN_CHART.slice(0, 5).map((row) => (
                <div key={row.line} className="text-black font-bold" style={{ fontSize: `${row.fontSize * 0.4}px`, fontFamily: 'monospace' }}>
                  {row.letters}
                </div>
              ))}
            </div>
          </div>
          <div className="text-center">
            <p className="text-xs text-green-400 font-semibold mb-3 uppercase tracking-wider">With Correction</p>
            <div className="bg-white rounded-lg p-4 mx-auto">
              {SNELLEN_CHART.slice(0, 5).map((row) => (
                <div key={row.line} className="text-black font-bold" style={{ fontSize: `${row.fontSize * 0.4}px`, fontFamily: 'monospace' }}>
                  {row.letters}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Actions */}
      <div className="flex gap-4 mb-8">
        <button
          onClick={() => dispatch({ type: 'RESET' })}
          className="px-8 py-3 bg-blue-600 hover:bg-blue-500 text-white font-bold rounded-xl
                     transition-all duration-300 hover:scale-105"
        >
          Take Another Exam
        </button>
      </div>

      <p className="text-gray-600 text-xs text-center max-w-sm">
        ⚠️ This is an educational simulation only. It does not replace a professional eye examination.
        Always consult a qualified eye care professional for actual vision testing.
      </p>
    </div>
  );
}
