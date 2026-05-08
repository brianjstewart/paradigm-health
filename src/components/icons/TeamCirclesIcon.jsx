export default function TeamCirclesIcon({ className = '' }) {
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
      <circle cx="12" cy="11" r="4" stroke="#2D6BE4" strokeWidth="1.5" />
      <path d="M4 25c0-4.418 3.582-8 8-8s8 3.582 8 8" stroke="#2D6BE4" strokeWidth="1.5" strokeLinecap="round" />
      <circle cx="22" cy="11" r="3" stroke="#2D6BE4" strokeWidth="1.5" />
      <path d="M22 19c2.761 0 5 2.239 5 5" stroke="#2D6BE4" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}
