export default function DocumentPageIcon({ className = '' }) {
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
      <rect
        x="6"
        y="4"
        width="16"
        height="22"
        rx="2"
        stroke="#2D6BE4"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      <path d="M6 12l4-4 4 4" stroke="#2D6BE4" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M10 8v10" stroke="#2D6BE4" strokeWidth="1.5" strokeLinecap="round" />
      <path d="M14 18h6" stroke="#2D6BE4" strokeWidth="1.5" strokeLinecap="round" />
      <path d="M14 22h4" stroke="#2D6BE4" strokeWidth="1.5" strokeLinecap="round" />
      <path d="M14 14h6" stroke="#2D6BE4" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}
