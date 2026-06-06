import { useEffect, useState } from 'react'
import { ArrowUp } from 'lucide-react'

export default function BackToTop() {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 400)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  if (!visible) return null

  return (
    <button
      type="button"
      onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      aria-label="Back to top"
      className="fixed bottom-6 right-4 sm:right-6 z-40 w-11 h-11 md:w-12 md:h-12 rounded-md bg-orange-accent hover:bg-orange-accent-hover text-text-inverse shadow-lg hover:shadow-accent-glow flex items-center justify-center transition-all duration-300 hover:scale-105"
    >
      <ArrowUp size={20} />
    </button>
  )
}
