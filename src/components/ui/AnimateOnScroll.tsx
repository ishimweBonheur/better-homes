import type { ReactNode, CSSProperties, ElementType } from 'react'
import { useInView } from '../../hooks/useInView'

type AnimationVariant = 'fade-up' | 'fade-in' | 'slide-left' | 'slide-right' | 'scale-in'

type AnimateOnScrollProps = {
  children: ReactNode
  className?: string
  variant?: AnimationVariant
  delay?: number
  as?: ElementType
}

const variantClass: Record<AnimationVariant, string> = {
  'fade-up': 'animate-fade-up',
  'fade-in': 'animate-fade-in',
  'slide-left': 'animate-slide-left',
  'slide-right': 'animate-slide-right',
  'scale-in': 'animate-scale-in',
}

export default function AnimateOnScroll({
  children,
  className = '',
  variant = 'fade-up',
  delay = 0,
  as: Tag = 'div',
}: AnimateOnScrollProps) {
  const { ref, inView } = useInView()

  const style = { '--animation-delay': `${delay}ms` } as CSSProperties

  return (
    <Tag
      ref={ref}
      className={`${variantClass[variant]} ${inView ? 'is-visible' : ''} ${className}`}
      style={style}
    >
      {children}
    </Tag>
  )
}
