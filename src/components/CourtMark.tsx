type CourtMarkProps = {
  className?: string;
  title?: string;
};

export function CourtMark({ className, title }: CourtMarkProps) {
  return (
    <svg
      className={className}
      viewBox="0 0 100 200"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      role={title ? "img" : "presentation"}
      aria-hidden={title ? undefined : true}
      aria-label={title}
    >
      <rect
        x="5"
        y="5"
        width="90"
        height="190"
        stroke="currentColor"
        strokeWidth="1.4"
      />
      <rect
        x="5"
        y="5"
        width="90"
        height="22"
        stroke="currentColor"
        strokeWidth="1.2"
        opacity="0.55"
      />
      <rect
        x="5"
        y="173"
        width="90"
        height="22"
        stroke="currentColor"
        strokeWidth="1.2"
        opacity="0.55"
      />
      <line
        x1="5"
        y1="69.5"
        x2="95"
        y2="69.5"
        stroke="currentColor"
        strokeWidth="1.1"
      />
      <line
        x1="5"
        y1="130.5"
        x2="95"
        y2="130.5"
        stroke="currentColor"
        strokeWidth="1.1"
      />
      <line
        x1="50"
        y1="69.5"
        x2="50"
        y2="130.5"
        stroke="currentColor"
        strokeWidth="1.1"
      />
      <line x1="5" y1="100" x2="95" y2="100" stroke="#d8f12b" strokeWidth="2.2" />
      <circle cx="74" cy="42" r="3.4" fill="#d8f12b" />
    </svg>
  );
}
