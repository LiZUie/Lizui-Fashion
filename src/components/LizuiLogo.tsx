interface LizuiLogoProps {
  size?: 'sm' | 'md';
}

export function LizuiLogo({ size = 'md' }: LizuiLogoProps) {
  const width = size === 'sm' ? 92 : 114;
  const height = size === 'sm' ? 32 : 40;

  return (
    <svg
      width={width}
      height={height}
      viewBox="0 0 180 62"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className="lizui-logo-svg"
    >
      {/* Streetwear graffiti wordmark with hard ink outline */}
      <g transform="rotate(-3 90 31)">
        <path
          d="M16 14 L29 12 L25 40 L43 38 L41 49 L11 51 Z"
          fill="#9EFF00"
          stroke="#0D0D0D"
          strokeWidth="3.8"
          strokeLinejoin="round"
        />
        <path
          d="M49 12 L62 11 L57 49 L44 50 Z"
          fill="#9EFF00"
          stroke="#0D0D0D"
          strokeWidth="3.8"
          strokeLinejoin="round"
        />
        <path
          d="M68 12 L102 10 L99 20 L81 39 L101 38 L99 49 L64 51 L67 40 L85 21 L67 22 Z"
          fill="#9EFF00"
          stroke="#0D0D0D"
          strokeWidth="3.8"
          strokeLinejoin="round"
        />
        <path
          d="M108 11 L121 10 L118 35 C118 40 121 41 124 40 C127 40 130 38 131 33 L134 10 L147 9 L143 37 C141 47 132 51 121 51 C111 51 104 46 105 35 Z"
          fill="#9EFF00"
          stroke="#0D0D0D"
          strokeWidth="3.8"
          strokeLinejoin="round"
        />
        <path
          d="M153 10 L166 9 L161 48 L148 49 Z"
          fill="#9EFF00"
          stroke="#0D0D0D"
          strokeWidth="3.8"
          strokeLinejoin="round"
        />
        {/* Paint drip accent */}
        <path
          d="M84 49 C84 55 88 57 90 54 C91 52 90 49 90 49 Z"
          fill="#9EFF00"
          stroke="#0D0D0D"
          strokeWidth="2.6"
        />
      </g>
    </svg>
  );
}
