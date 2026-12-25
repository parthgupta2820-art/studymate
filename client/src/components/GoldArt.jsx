export default function GoldArt() {
  return (
    <svg
        className="absolute inset-0 w-full h-full object-cover pointer-events-none select-none"
        viewBox="0 0 900 900"
        preserveAspectRatio="xMidYMid slice"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="goldAccent" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#D2BA96" />
            <stop offset="100%" stopColor="#B89B72" />
          </linearGradient>
          <linearGradient id="creamAccent" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#F7F4ED" />
            <stop offset="100%" stopColor="#E9E2D2" />
          </linearGradient>
        </defs>
        <g fill="none" stroke="#334E68" strokeWidth="1.5">
          <circle cx="960" cy="860" r="260" />
          <circle cx="960" cy="860" r="440" />
          <circle cx="960" cy="860" r="620" />
          <circle cx="960" cy="860" r="800" />
          <line x1="960" y1="860" x2="220" y2="540" />
          <line x1="960" y1="860" x2="360" y2="160" />
          <line x1="960" y1="860" x2="640" y2="-40" />
          <line x1="960" y1="860" x2="880" y2="-80" />
        </g>
        <path d="M 730 55 A 800 800 0 0 1 920 55 L 920 245 A 620 620 0 0 0 770 245 Z" fill="url(#creamAccent)" opacity="0.92" />
        <path d="M 730 -20 L 920 -20 L 920 55 A 800 800 0 0 0 730 55 Z" fill="url(#goldAccent)" />
        <path d="M 410 150 A 800 800 0 0 1 585 80 L 650 260 A 620 620 0 0 0 515 315 Z" fill="#1B2D40" />
        <path d="M 515 315 A 620 620 0 0 1 770 245 L 800 430 A 440 440 0 0 0 600 485 Z" fill="url(#goldAccent)" />
        <path d="M 480 490 A 440 440 0 0 1 600 485 L 655 680 A 260 260 0 0 0 560 725 Z" fill="#2F4B68" />
        <path d="M 655 680 A 260 260 0 0 1 780 655 L 820 900 L 700 900 Z" fill="url(#goldAccent)" opacity="0.88" />
        <path d="M 560 725 A 260 260 0 0 1 655 680 L 700 900 L 580 900 Z" fill="#162536" />
        <path d="M 350 900 L 495 815 L 540 900 Z" fill="url(#creamAccent)" opacity="0.85" />
      </svg>
  );
}