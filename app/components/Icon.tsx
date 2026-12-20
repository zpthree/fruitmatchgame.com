const icons = {
  reset: <path d="M3 4v6h6M3.5 10a9 9 0 1 1 2 8" />,
  help: (
    <>
      <circle cx="12" cy="12" r="9.25" />
      <path d="M9.4 9a2.65 2.65 0 1 1 3.9 2.5c-1 .6-1.3 1-1.3 2M12 16.7v.1" />
    </>
  ),
  clock: (
    <>
      <circle cx="12" cy="14" r="8" />
      <path d="M10 2h4m-2 0v3m6 3 2-2m-8 4v4l2 1" />
    </>
  ),
  play: (
    <path
      d="M4 2h4v2h4v3h4v3h4v4h-4v3h-4v3H8v2H4z"
      fill="currentColor"
      stroke="none"
    />
  ),
  arrow: <path d="M5 12h14m-6-6 6 6-6 6" />,
  undo: (
    <path d="M21 6a1 1 0 0 0-1-1H8l-6 7 6 7h12a1 1 0 0 0 1-1zM11 9.5l5 5m0-5-5 5" />
  ),
  share: (
    <path d="M8 11H5a1 1 0 0 0-1 1v8a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1v-8a1 1 0 0 0-1-1h-3m-4 4V2m-4 4 4-4 4 4" />
  ),
  check: <path d="M4 12l5 5L20 6" />,
  link: <path d="M5 19 19 5M6 5h13v13" />,
  board: (
    <>
      <rect x="3" y="3" width="7" height="7" rx="1" />
      <rect x="14" y="3" width="7" height="7" rx="1" />
      <rect x="3" y="14" width="7" height="7" rx="1" />
      <rect x="14" y="14" width="7" height="7" rx="1" />
    </>
  ),
};
export function Icon({ name }: { name: keyof typeof icons }) {
  return (
    <svg
      viewBox="0 0 24 24"
      stroke="currentColor"
      fill="none"
      strokeWidth={1.85}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {icons[name]}
    </svg>
  );
}
