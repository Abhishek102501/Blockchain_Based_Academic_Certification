interface CertChainLogoProps {
  className?: string
}

/**
 * CertChain mark: a shield (trust) holding certificate lines,
 * sealed with a chain-link badge (on-chain verification).
 * Cyan-to-teal gradient on a dark navy tile.
 */
export function CertChainLogo({ className = "size-10" }: CertChainLogoProps) {
  return (
    <svg
      viewBox="0 0 64 64"
      role="img"
      aria-label="CertChain logo"
      className={className}
    >
      <defs>
        <linearGradient id="certchain-tile" x1="0" y1="0" x2="64" y2="64" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#0d1730" />
          <stop offset="1" stopColor="#062a33" />
        </linearGradient>
        <linearGradient id="certchain-stroke" x1="14" y1="8" x2="50" y2="56" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#22d3ee" />
          <stop offset="1" stopColor="#2dd4bf" />
        </linearGradient>
        <linearGradient id="certchain-seal" x1="33" y1="33" x2="51" y2="51" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#22d3ee" />
          <stop offset="1" stopColor="#2dd4bf" />
        </linearGradient>
      </defs>
      <rect x="2" y="2" width="60" height="60" rx="15" fill="url(#certchain-tile)" />
      <rect
        x="2.75"
        y="2.75"
        width="58.5"
        height="58.5"
        rx="14.25"
        fill="none"
        stroke="#22d3ee"
        strokeOpacity="0.35"
        strokeWidth="1.5"
      />
      <path
        d="M32 9.5 47.5 15v14.5c0 11.5-6.6 19.3-15.5 23.5C23.1 48.8 16.5 41 16.5 29.5V15Z"
        fill="none"
        stroke="url(#certchain-stroke)"
        strokeWidth="3.5"
        strokeLinejoin="round"
      />
      <path d="M24.5 23.5h15M24.5 29.5h10.5" stroke="#e8f6f9" strokeWidth="3" strokeLinecap="round" />
      <circle cx="42" cy="42" r="9.5" fill="url(#certchain-seal)" />
      <circle cx="42" cy="42" r="9.5" fill="none" stroke="#062a33" strokeWidth="1.5" />
      <g transform="translate(42 42) rotate(-45)" fill="none" stroke="#04202b" strokeWidth="2.1">
        <rect x="-7.5" y="-3.1" width="9.5" height="6.2" rx="3.1" />
        <rect x="-2" y="-3.1" width="9.5" height="6.2" rx="3.1" />
      </g>
    </svg>
  )
}
