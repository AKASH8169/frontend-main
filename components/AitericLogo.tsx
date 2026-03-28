const AitericLogo = ({ className = "h-10" }: { className?: string }) => {
  return (
    <svg
      viewBox="0 0 300 52"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      style={{ width: "auto" }}
      aria-label="AITERIC"
    >
      {/* Stylized "A" icon — triangle with crossbar and interlocking legs */}
      <g stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" fill="none" strokeWidth="2.4">
        {/* Left leg of triangle: apex down to left */}
        <path d="M24 2 L6 34" />
        {/* Right leg of triangle: apex down to right */}
        <path d="M24 2 L42 34" />
        {/* Crossbar */}
        <path d="M13 22 L35 22" />

        {/* Left leg extension below base — goes down-right */}
        <path d="M6 34 L20 50" />
        {/* Right leg extension below base — goes down-left */}
        <path d="M42 34 L12 50" />

        {/* Weave effect */}
        <line x1="14" y1="39" x2="18" y2="46" stroke="var(--background, white)" strokeWidth="5" />
        <path d="M14 39 L18 46" />
      </g>

      {/* Wordmark */}
      <text
        x="56"
        y="37"
        fill="currentColor"
        fontFamily="'Inter', 'Helvetica Neue', Arial, sans-serif"
        fontWeight="600"
        fontSize="30"
        letterSpacing="5"
      >
        ITERIC
      </text>
    </svg>
  );
};

export default AitericLogo;
