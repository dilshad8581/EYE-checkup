import { SNELLEN_CHART } from '../constants/snellenChart';

interface Props {
  blurRadius: number;
}

export default function SnellenChart({ blurRadius }: Props) {
  return (
    <div
      className="vision-blur bg-white rounded-lg p-6 sm:p-8 w-full max-w-md mx-auto"
      style={{ '--blur-radius': `${blurRadius}px` } as React.CSSProperties}
    >
      <div className="flex flex-col items-center gap-1">
        {SNELLEN_CHART.map((row) => (
          <div key={row.line} className="flex items-center w-full gap-2">
            <span className="text-gray-400 text-xs w-14 text-right shrink-0 font-mono">
              {row.acuity}
            </span>
            <span
              className="text-black font-bold tracking-widest text-center flex-1"
              style={{
                fontSize: `${row.fontSize}px`,
                lineHeight: 1.2,
                fontFamily: "'Courier New', Courier, monospace",
                letterSpacing: `${Math.max(2, row.fontSize * 0.15)}px`,
              }}
            >
              {row.letters}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
