import { Link } from 'react-router-dom'

export const LOGO_SRC = '/logo-image.png'
export const LOGO_ALT = 'Better Homes Rwanda'

type LogoProps = {
  size?: 'sm' | 'md' | 'lg'| 'xl' | 'xxl'
  className?: string
  linkToHome?: boolean
  onClick?: () => void
}

const sizeClass = {
  sm: 'h-8 md:h-9',
  md: 'h-10 md:h-12',
  lg: 'h-14 md:h-16',
  xl: 'h-20 md:h-24',
  xxl: 'h-28 md:h-32',
}

export default function Logo({
  size = 'lg',
  className = '',
  linkToHome = false,
  onClick,
}: LogoProps) {
  const imageClass = `w-auto object-contain ${sizeClass[size]}`

  if (linkToHome) {
    return (
      <Link
        to="/"
        className={`inline-flex flex-shrink-0 ${className}`}
        onClick={onClick}
      >
        <img src={LOGO_SRC} alt={LOGO_ALT} className={imageClass} />
      </Link>
    )
  }

  return <img src={LOGO_SRC} alt={LOGO_ALT} className={`${imageClass} ${className}`} />
}
