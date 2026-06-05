import { useEffect, useRef, useState } from 'react'

type UseInViewOptions = IntersectionObserverInit & {
  triggerOnce?: boolean
}

export function useInView({
  triggerOnce = true,
  threshold = 0.15,
  rootMargin = '0px 0px -8% 0px',
  ...options
}: UseInViewOptions = {}) {
  const ref = useRef<HTMLDivElement | null>(null)
  const [inView, setInView] = useState(false)

  useEffect(() => {
    const element = ref.current
    if (!element) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true)
          if (triggerOnce) observer.disconnect()
        } else if (!triggerOnce) {
          setInView(false)
        }
      },
      { threshold, rootMargin, ...options }
    )

    observer.observe(element)
    return () => observer.disconnect()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [threshold, rootMargin, triggerOnce])

  return { ref, inView }
}
