import { SectionLabel } from '@/components/SectionLabel'

type PageIntroProps = {
  kicker: string
  title: string
  text: string
  align?: 'left' | 'center'
}

export function PageIntro({ kicker, title, text, align = 'left' }: PageIntroProps) {
  const centered = align === 'center'

  return (
    <section className={`page-intro${centered ? ' page-intro--center' : ''}`}>
      <div className="container">
        <SectionLabel align={centered ? 'center' : 'left'}>{kicker}</SectionLabel>
        <h1>{title}</h1>
        <p className="lead">{text}</p>
      </div>
    </section>
  )
}
