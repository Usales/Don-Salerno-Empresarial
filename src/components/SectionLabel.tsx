type SectionLabelProps = {
  children: string
  align?: 'center' | 'left'
}

export function SectionLabel({ children, align = 'center' }: SectionLabelProps) {
  return (
    <p className={`section-label${align === 'left' ? ' section-label--left' : ''}`}>
      <span aria-hidden />
      {children}
      <span aria-hidden />
    </p>
  )
}
