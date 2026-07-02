const ICONS: Record<string, React.ReactNode> = {
  crown: (
    <path d="M3 8l4 3 5-6 5 6 4-3-2 10H5L3 8zm2 12h14v2H5v-2z" />
  ),
  hammer: (
    <path d="M17.5 2.5l4 4-3 3-1.5-1.5-6 6L13 16l-2 2-2-2-6 6-2-2 6-6-2-2 2-2 2.5 2.5 6-6L15.5 5l2-2.5z" />
  ),
  sword: (
    <path d="M21 2l-9.5 9.5 1 1L22 3l-1-1zM11 12.5L3 20.5 4.5 22l8-8-1.5-1.5zM10 9l5 5-1.5 1.5-1-1-1 1-1.5-1.5 1-1-1-1L12 9.5 10 9z" />
  ),
  scroll: (
    <path d="M6 3a2 2 0 00-2 2v1h1a1 1 0 010 2H4v8h1a1 1 0 010 2H4v1a2 2 0 002 2h2a2 2 0 002-2V5a2 2 0 00-2-2H6zm6 0a2 2 0 00-2 2v14a2 2 0 002 2h6a2 2 0 002-2V8h-1a1 1 0 010-2h1V5a2 2 0 00-2-2h-6z" />
  ),
};

export default function PillarIcon({ name }: { name: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      className="h-9 w-9 fill-current text-gold"
      aria-hidden="true"
    >
      {ICONS[name] ?? ICONS.scroll}
    </svg>
  );
}
