type FeatherDividerProps = {
  color?: string;
  className?: string;
};

/**
 * A repeating peacock-feather-eye motif, drawn as a single thin line.
 * This is the page's signature element — reused (recolored) as the
 * divider between every major section instead of a generic hairline rule.
 */
export default function FeatherDivider({ color = '#C79A3D', className = '' }: FeatherDividerProps) {
  const eyes = Array.from({ length: 7 });
  return (
    <div className={`w-full overflow-hidden ${className}`} aria-hidden="true">
      <svg viewBox="0 0 700 40" className="w-full h-8" preserveAspectRatio="none">
        <line x1="0" y1="20" x2="700" y2="20" stroke={color} strokeWidth="1" opacity="0.35" />
        {eyes.map((_, i) => {
          const cx = 50 + i * 100;
          return (
            <g key={i} transform={`translate(${cx},20)`}>
              <ellipse rx="14" ry="9" fill="none" stroke={color} strokeWidth="1.2" opacity="0.9" />
              <ellipse rx="7" ry="4.5" fill={color} opacity="0.75" />
              <line x1="0" y1="-9" x2="0" y2="-16" stroke={color} strokeWidth="1" opacity="0.6" />
            </g>
          );
        })}
      </svg>
    </div>
  );
}
