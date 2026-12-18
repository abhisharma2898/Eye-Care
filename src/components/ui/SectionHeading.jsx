import MaskedText from './MaskedText'

/**
 * align: 'center' (reference style: blue eyebrow, bold title, short blue bar) | 'split' | 'left'
 */
export default function SectionHeading({ eyebrow, title, emphasis = [], lede, as: Tag = 'h2', align = 'center', children }) {
  if (align === 'center') {
    return (
      <header className="mx-auto mb-12 flex max-w-3xl flex-col items-center text-center md:mb-14">
        {eyebrow && <p className="eyebrow mb-3" data-reveal>{eyebrow}</p>}
        <Tag className="display-lg" data-mask><MaskedText text={title} emphasis={emphasis} /></Tag>
        <span className="title-bar mx-auto" data-divider="h" aria-hidden="true" />
        {(lede || children) && (
          <div className="mt-5 flex flex-col items-center gap-5" data-reveal>
            {lede && <p className="max-w-xl text-ink-soft">{lede}</p>}
            {children}
          </div>
        )}
      </header>
    )
  }
  return (
    <header className={`mb-12 grid gap-6 md:mb-16 ${align === 'split' ? 'md:grid-cols-12 md:items-end' : ''}`}>
      <div className={align === 'split' ? 'md:col-span-7' : ''}>
        {eyebrow && <p className="eyebrow mb-4" data-reveal>{eyebrow}</p>}
        <Tag className="display-lg" data-mask><MaskedText text={title} emphasis={emphasis} /></Tag>
        <span className="title-bar" data-divider="h" aria-hidden="true" />
      </div>
      {(lede || children) && (
        <div className={`flex flex-col items-start gap-5 ${align === 'split' ? 'md:col-span-4 md:col-start-9' : 'max-w-xl'}`} data-reveal>
          {lede && <p className="text-ink-soft">{lede}</p>}
          {children}
        </div>
      )}
    </header>
  )
}
