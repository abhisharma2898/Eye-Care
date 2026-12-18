import { Fragment } from 'react'

/**
 * Splits a string into words, each wrapped in an overflow-hidden mask so a
 * preset can slide the inner span up. Text stays in the DOM (readable, selectable).
 *
 * `emphasis` words (array) render in italic accent via <em>.
 * `hero` switches the hook attribute: data-hero-mask (mount timeline) vs scroll mask.
 */
export default function MaskedText({ text, emphasis = [], hero = false }) {
  const words = text.split(' ')
  const attr = hero ? { 'data-hero-mask': '' } : {}
  return (
    <>
      {words.map((word, i) => {
        const isEm = emphasis.includes(word.replace(/[.,!?]/g, ''))
        const inner = <span className="mask-inner" {...attr}>{word}</span>
        return (
          <Fragment key={`${word}-${i}`}>
            <span className="mask">{isEm ? <em>{inner}</em> : inner}</span>
            {i < words.length - 1 ? ' ' : null}
          </Fragment>
        )
      })}
    </>
  )
}
