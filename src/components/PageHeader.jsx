/**
 * Every inner page opens with the same kicker-over-italic-title pattern.
 * Keeping it here stops the six copies from drifting apart on padding,
 * alignment and — the reason this exists — responsive type size.
 */
export default function PageHeader({ kicker, title, align = 'left', className = '', children }) {
  return (
    <header className={`${align === 'center' ? 'text-center' : ''} ${className}`.trim()}>
      {kicker ? <p className="eyebrow text-olive">{kicker}</p> : null}
      <h1 className="mt-4 font-display text-5xl leading-[1.04] font-light italic sm:text-6xl">
        {title}
      </h1>
      {children}
    </header>
  )
}
