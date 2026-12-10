type Props = {
  eyebrow: string
  title: string
  children?: React.ReactNode
  className?: string
}

/** En-tête commun aux sections : sur-titre, titre, chapeau facultatif. */
export default function SectionHeading({ eyebrow, title, children, className = "" }: Props) {
  return (
    <div className={className}>
      <p className="font-display text-[16px] font-semibold text-clay mb-3">{eyebrow}</p>
      <h2 className="font-display text-[36px] sm:text-[48px] leading-[1.05] font-bold tracking-[-0.025em] text-ink">
        {title}
      </h2>
      {children && <p className="mt-5 text-[18px] leading-relaxed text-stone-700">{children}</p>}
    </div>
  )
}
