/**
 * The house mark: a wood-oven mouth with a coal in the hearth.
 * CurrentColor for the arch so it works on cream and on wine bands.
 */
export default function Mark({ className = 'h-8 w-7', title }) {
  return (
    <svg
      className={className}
      viewBox="0 0 28 36"
      fill="none"
      aria-hidden={title ? undefined : true}
      role={title ? 'img' : undefined}
    >
      {title ? <title>{title}</title> : null}
      <path
        d="M4 33V16.5c0-5.8 4.5-10.5 10-10.5s10 4.7 10 10.5V33"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="square"
      />
      <path d="M4 33h20" stroke="currentColor" strokeWidth="1.75" />
      <rect x="10" y="24" width="8" height="3.5" fill="currentColor" />
    </svg>
  )
}
