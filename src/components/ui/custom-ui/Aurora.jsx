export default function Aurora() {
  return (
    <svg
      className="absolute left-1/2 top-8 -translate-x-1/2 w-[90vw] max-w-[900px] h-auto pointer-events-none"
      viewBox="0 0 900 320"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      preserveAspectRatio="xMidYMid meet"
    >
      <defs>
        <linearGradient id="aurora" x1="0" x2="1">
          <stop offset="0%" stopColor="#9b5cf6" stopOpacity="0.7" />
          <stop offset="30%" stopColor="#fff" stopOpacity="0.6" />
          <stop offset="50%" stopColor="#9b5cf6" stopOpacity="0.6" />
          <stop offset="70%" stopColor="#fff" stopOpacity="0.6" />
          <stop offset="100%" stopColor="#9b5cf6" stopOpacity="0.7" />
        </linearGradient>
      </defs>

      {/* main aurora arc */}
      <path
        d="M40 280 C 220 40, 680 40, 860 280"
        stroke="url(#aurora)"
        strokeWidth="22"
        strokeLinecap="round"
        style={{
          filter: "blur(20px) drop-shadow(0 8px 16px rgba(0,0,0,0.25))",
        }}
      />

      {/* white arc */}
      <path
        d="M60 240 C 200 40, 620 40, 820 220"
        stroke="rgba(255,255,255,0.08)"
        strokeWidth="3"
        strokeLinecap="round"
      />
    </svg>
  );
}
