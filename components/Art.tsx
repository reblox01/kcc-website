/** Korean-inspired SVG art. Drawn in code, no fake photos. */

export function Taegeuk({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 100 100" className={className} role="img" aria-label="Taegeuk, symbole coréen">
      <circle cx="50" cy="50" r="48" fill="#1d4e89" />
      <path d="M2 50 A48 48 0 0 1 98 50 A24 24 0 0 1 50 50 A24 24 0 0 0 2 50 Z" fill="#c73e2e" />
      <circle cx="50" cy="50" r="48" fill="none" stroke="#f3ecdd" strokeWidth="2" />
    </svg>
  );
}

export function HanokRoof({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 400 260" className={className} aria-hidden="true" preserveAspectRatio="xMidYMid slice">
      <rect width="400" height="260" fill="#14365f" />
      <circle cx="318" cy="58" r="34" fill="#c9a227" />
      <path d="M20 150 Q200 84 380 150 L352 168 Q200 116 48 168 Z" fill="#121016" />
      <path d="M52 168 Q200 122 348 168 L348 182 Q200 140 52 182 Z" fill="#c73e2e" />
      <rect x="92" y="182" width="216" height="78" fill="#f3ecdd" />
      {[112, 152, 192, 232, 272].map((x) => (
        <rect key={x} x={x} y="182" width="10" height="78" fill="#9e2b1f" />
      ))}
      <rect x="92" y="206" width="216" height="8" fill="#121016" opacity="0.25" />
      <rect x="92" y="234" width="216" height="8" fill="#121016" opacity="0.25" />
    </svg>
  );
}

export function DancheongPattern({ className = "" }: { className?: string }) {
  const colors = ["#c73e2e", "#c9a227", "#1d4e89", "#2e7d6b", "#f3ecdd"];
  return (
    <svg viewBox="0 0 400 260" className={className} aria-hidden="true" preserveAspectRatio="xMidYMid slice">
      <rect width="400" height="260" fill="#121016" />
      {Array.from({ length: 5 }).map((_, row) =>
        Array.from({ length: 8 }).map((_, col) => (
          <g key={`${row}-${col}`} transform={`translate(${col * 50 + 25} ${row * 52 + 26})`}>
            <circle r="21" fill="none" stroke={colors[(row + col) % colors.length]} strokeWidth="5" />
            <circle r="10" fill={colors[(row + col + 2) % colors.length]} />
          </g>
        ))
      )}
    </svg>
  );
}

export function SeoulSkyline({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 400 260" className={className} aria-hidden="true" preserveAspectRatio="xMidYMid slice">
      <rect width="400" height="260" fill="#1b1822" />
      <circle cx="78" cy="62" r="40" fill="#c73e2e" />
      <path d="M0 210 L70 150 L130 196 L205 128 L275 188 L340 142 L400 196 L400 260 L0 260 Z" fill="#14365f" />
      <path d="M0 232 L90 182 L175 224 L260 176 L400 228 L400 260 L0 260 Z" fill="#121016" />
      {/* N Seoul Tower silhouette */}
      <g fill="#f3ecdd">
        <rect x="196" y="58" width="7" height="96" />
        <rect x="182" y="78" width="35" height="16" rx="4" />
        <rect x="198" y="34" width="3" height="26" />
      </g>
      {[40, 110, 300, 352].map((x, i) => (
        <circle key={x} cx={x} cy={44 + i * 14} r="3" fill="#c9a227" />
      ))}
    </svg>
  );
}

export function PicnicSun({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 400 260" className={className} aria-hidden="true" preserveAspectRatio="xMidYMid slice">
      <rect width="400" height="260" fill="#f3ecdd" />
      <circle cx="200" cy="118" r="72" fill="#c73e2e" />
      <path d="M128 118 A72 72 0 0 0 272 118 A36 36 0 0 1 200 118 A36 36 0 0 0 128 118 Z" fill="#1d4e89" />
      <path d="M0 222 Q100 192 200 218 T400 210 L400 260 L0 260 Z" fill="#2e7d6b" />
      <path d="M0 240 Q120 216 240 238 T400 234 L400 260 L0 260 Z" fill="#121016" />
      {[52, 96, 310, 352].map((x) => (
        <g key={x}>
          <rect x={x - 3} y="196" width="6" height="32" fill="#121016" />
          <circle cx={x} cy="178" r="22" fill="#1d4e89" />
          <circle cx={x - 16} cy="192" r="14" fill="#2e7d6b" />
          <circle cx={x + 16} cy="192" r="14" fill="#14365f" />
        </g>
      ))}
    </svg>
  );
}

export function HangulPoster({ className = "" }: { className?: string }) {
  return (
    <div className={`relative overflow-hidden bg-red ${className}`} aria-hidden="true">
      <span className="kr absolute -top-4 left-4 text-[9rem] leading-none font-black text-paper">
        서울
      </span>
      <span className="kr absolute right-4 bottom-2 text-[6rem] leading-none font-black text-ink/80">
        카사
      </span>
      <span className="display absolute bottom-5 left-5 text-2xl font-black text-paper">
        Séoul / Casa
      </span>
    </div>
  );
}

export function FanArt({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 400 260" className={className} aria-hidden="true" preserveAspectRatio="xMidYMid slice">
      <rect width="400" height="260" fill="#c9a227" />
      {Array.from({ length: 9 }).map((_, i) => {
        const angle = -72 + i * 18;
        const colors = ["#c73e2e", "#f3ecdd", "#1d4e89", "#2e7d6b"];
        return (
          <path
            key={i}
            d="M200 238 L168 52 A190 190 0 0 1 232 52 Z"
            fill={colors[i % colors.length]}
            opacity="0.92"
            transform={`rotate(${angle} 200 238)`}
          />
        );
      })}
      <circle cx="200" cy="238" r="16" fill="#121016" />
    </svg>
  );
}
