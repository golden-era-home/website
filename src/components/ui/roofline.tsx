/** The brand's stacked roofline chevrons, used as a quiet background mark. */
export function Roofline({ className, strokeWidth = 2 }: { className?: string; strokeWidth?: number }) {
  return (
    <svg className={className} viewBox="0 0 600 400" fill="none" stroke="currentColor" strokeWidth={strokeWidth} aria-hidden="true">
      <path d="M20 400 300 130 580 400" />
      <path d="M90 400 300 198 510 400" />
      <path d="M160 400 300 266 440 400" />
    </svg>
  );
}
