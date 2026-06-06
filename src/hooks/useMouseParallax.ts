// hooks/useMouseParallax.ts
import { useRef, useEffect, useState, useCallback, type RefObject } from 'react'

type Offset = { x: number; y: number }

export function useMouseParallax<T extends HTMLElement = HTMLElement>() {
  const ref = useRef<T>(null)
  const [offset, setOffset] = useState<Offset>({ x: 0, y: 0 })

  useEffect(() => {
    const el = ref.current
    if (!el) return

    const handleMove = (e: MouseEvent) => {
      const rect = el.getBoundingClientRect()
      const x = (e.clientX - rect.left) / rect.width - 0.5
      const y = (e.clientY - rect.top) / rect.height - 0.5
      setOffset({ x, y })
    }

    const handleLeave = () => setOffset({ x: 0, y: 0 })

    el.addEventListener('mousemove', handleMove)
    el.addEventListener('mouseleave', handleLeave)
    return () => {
      el.removeEventListener('mousemove', handleMove)
      el.removeEventListener('mouseleave', handleLeave)
    }
  }, [])

  const getParallaxStyle = useCallback(
    (depth = 20) => {
      const moveX = offset.x * depth
      const moveY = offset.y * depth
      return {
        transform: `translate(${moveX}px, ${moveY}px)`,
        transition: 'transform 0.15s cubic-bezier(0.2, 0.8, 0.2, 1)',
        willChange: 'transform',
      }
    },
    [offset]
  )

  return { ref: ref as RefObject<T>, offset, getParallaxStyle }
}