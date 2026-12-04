export default function Logo({ size = 34 }) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem' }}>
      <svg
        width={size}
        height={size}
        viewBox="0 0 48 48"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <linearGradient id="vaultGrad" x1="4" y1="4" x2="44" y2="44" gradientUnits="userSpaceOnUse">
            <stop stopColor="#34D399" />
            <stop offset="1" stopColor="#059669" />
          </linearGradient>
        </defs>
        <polygon
          points="24,3 43,14 43,34 24,45 5,34 5,14"
          fill="#0E1513"
          stroke="url(#vaultGrad)"
          strokeWidth="2.5"
        />
        <polygon
          points="24,11 35,17.5 35,30.5 24,37 13,30.5 13,17.5"
          fill="rgba(16,185,129,0.12)"
          stroke="#34D399"
          strokeWidth="1.5"
        />
        <circle cx="24" cy="22" r="3.5" fill="#34D399" />
        <path d="M22.2 24.5H25.8L26.8 31H21.2L22.2 24.5Z" fill="#34D399" />
      </svg>
      <span
        className="brand-font"
        style={{ fontSize: '1.3rem', fontWeight: 700, letterSpacing: '-0.02em', color: '#ECFDF5' }}
      >
        Aether<span style={{ color: '#10B981' }}>Vault</span>
      </span>
    </div>
  );
}