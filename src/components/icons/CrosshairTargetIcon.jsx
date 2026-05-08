export default function CrosshairTargetIcon({ className = '' }) {
  return (
    <svg
      width="32"
      height="32"
      viewBox="0 0 32 32"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={className}
    >
      <circle cx="16" cy="16" r="10" stroke="#2D6BE4" strokeWidth="1.5" />
      <circle cx="16" cy="16" r="5" stroke="#2D6BE4" strokeWidth="1.5" />
      <circle cx="16" cy="16" r="1.5" fill="#2D6BE4" />
      <path d="M16 2v6" stroke="#2D6BE4" strokeWidth="1.5" strokeLinecap="round" />
      <path d="M16 24v6" stroke="#2D6BE4" strokeWidth="1.5" strokeLinecap="round" />
      <path d="M2 16h6" stroke="#2D6BE4" strokeWidth="1.5" strokeLinecap="round" />
      <path d="M24 16h6" stroke="#2D6BE4" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}
