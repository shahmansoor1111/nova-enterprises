import { useLayoutEffect } from 'react'

// What animates. To leave something out, add its class to a :not() list.
const ITEMS = [
  'main section:not(.front, .pillars) > :not(.gallery, .team, .lightbox)',
  'main .street-head > *',
  'main .split > div > *',
  'main .split > .shot',
  'main .gallery > button',
  'main .team > a',
  'main dl > div',
  'footer .fcols > *',
  'footer .fbase',
].join(',')

export default function useScrollReveal() {
  useLayoutEffect(() => {
    if (!window.IntersectionObserver || matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const seen = new WeakSet()

    const io = new IntersectionObserver(entries => {
      entries.filter(e => e.isIntersecting).forEach(({ target }, i) => {
        io.unobserve(target)
        target.removeAttribute('data-reveal')
        target.animate(
          [{ opacity: 0, translate: '0 36px', scale: '.97', offset: 0 }],
          { duration: 850, delay: Math.min(i, 5) * 90, easing: 'cubic-bezier(.16,1,.3,1)', fill: 'backwards' }
        )
      })
    }, { rootMargin: '0px 0px -24px 0px' })

    const scan = () => document.querySelectorAll(ITEMS).forEach(el => {
      // skip boxes whose children animate on their own, so nothing fades twice
      if (seen.has(el) || el.querySelector(ITEMS)) return
      seen.add(el)
      el.setAttribute('data-reveal', '')
      io.observe(el)
    })

    scan()
    // also catches new pages, uploaded images and filtered lists
    const mo = new MutationObserver(scan)
    mo.observe(document.body, { childList: true, subtree: true })

    return () => {
      io.disconnect()
      mo.disconnect()
      document.querySelectorAll('[data-reveal]').forEach(el => el.removeAttribute('data-reveal'))
    }
  }, [])
}