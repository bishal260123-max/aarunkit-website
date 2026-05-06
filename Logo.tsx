export default function Logo({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 200 200" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
      {/* Outer Circle */}
      <circle cx="100" cy="100" r="95" className="stroke-brand-primary" strokeWidth="4" />
      {/* Inner Circle Gold */}
      <circle cx="100" cy="100" r="90" className="stroke-brand-accent" strokeWidth="2" />
      
      {/* Hexagon/House Border */}
      <path d="M50 75 L100 40 L150 75 L150 120 L100 155 L50 120 Z" className="stroke-brand-border" strokeWidth="2" fill="none" />

      {/* Roof / Arrow */}
      <path d="M55 75 L100 45 L145 75 L145 85 L100 55 L55 85 Z" className="fill-brand-primary" />
      
      {/* Letter A */}
      <path d="M90 65 L70 110 L85 110 L88 100 L112 100 L115 110 L130 110 L110 65 Z M94 85 L106 85 L100 70 Z" className="fill-brand-primary" />
      
      {/* Wavy lines */}
      <path d="M65 115 Q 75 105 85 115 T 105 115" className="stroke-brand-primary" strokeWidth="6" strokeLinecap="round" fill="none" />
      <path d="M75 125 Q 85 115 95 125 T 115 125" className="stroke-brand-primary" strokeWidth="6" strokeLinecap="round" fill="none" />
      
      {/* Gold Diamond */}
      <path d="M115 95 L140 120 L115 145 L90 120 Z" fill="url(#goldGrad)" className="stroke-brand-accent" strokeWidth="1" />

      {/* Main Text */}
      <text x="100" y="160" fontFamily="sans-serif" fontSize="20" fontWeight="900" className="fill-brand-primary" textAnchor="middle" letterSpacing="1">AARUNKIT</text>
      
      {/* Sub text */}
      <text x="100" y="172" fontFamily="sans-serif" fontSize="8" fontWeight="bold" className="fill-brand-accent" textAnchor="middle" letterSpacing="3">ENTERPRISE</text>
      
      <line x1="50" y1="180" x2="150" y2="180" className="stroke-brand-accent" strokeWidth="1" />

      <defs>
        <linearGradient id="goldGrad" x1="90" y1="95" x2="140" y2="145" gradientUnits="userSpaceOnUse">
          <stop stopColor="#F5D061"/>
          <stop offset="0.5" stopColor="#E6B84A"/>
          <stop offset="1" stopColor="#B38933"/>
        </linearGradient>
      </defs>
    </svg>
  );
}
