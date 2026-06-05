const iconClass = 'w-12 h-12 sm:w-14 sm:h-14'

export function HouseIcon() {
  return (
    <svg className={iconClass} viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">

      {/* Roof (separate color) */}
      <path
        d="M6 20L24 6L42 20Z"
        fill="#FFB26B"
        stroke="#EB7100"
        strokeWidth="2.5"
        strokeLinejoin="round"
      />

      {/* House body */}
      <path
        d="M10 20V40C10 41.1 10.9 42 12 42H36C37.1 42 38 41.1 38 40V20Z"
        fill="#FFD699"
        stroke="#EB7100"
        strokeWidth="2.5"
      />

      {/* Door */}
      <rect x="20" y="28" width="8" height="14" fill="#EB7100" rx="1" />

      {/* Windows */}
      <rect x="13" y="26" width="6" height="6" fill="#87CEEB" stroke="#EB7100" />
      <rect x="29" y="26" width="6" height="6" fill="#87CEEB" stroke="#EB7100" />

    </svg>
  )
}

export function ToolsIcon() {
  return (
    <svg className={iconClass} viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">

      {/* Wrench (horizontal) */}
      <rect x="10" y="22" width="28" height="6" rx="3"
        fill="#555"
        transform="rotate(-20 24 24)"
      />

      {/* Wrench head */}
      <circle cx="12" cy="24" r="5" fill="#EB7100" />

      {/* Hammer (crossing) */}
      <rect x="18" y="10" width="6" height="28" rx="2"
        fill="#555"
        transform="rotate(70 24 24)"
      />

      {/* Hammer head */}
      <rect x="16" y="12" width="16" height="6" rx="2"
        fill="#EB7100"
        transform="rotate(70 24 24)"
      />

    </svg>
  )
}

export function PaintRollerIcon() {
  return (
    <svg className={iconClass} viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">

      {/* Roller paint head */}
      <rect x="8" y="10" width="22" height="10" rx="3"
        fill="#EB7100"
      />

      {/* Texture lines */}
      <line x1="14" y1="10" x2="14" y2="20" stroke="#CC5A00" />
      <line x1="20" y1="10" x2="20" y2="20" stroke="#CC5A00" />

      {/* Connector arm */}
      <rect x="30" y="14" width="6" height="4" rx="1" fill="#555" />

      {/* Handle */}
      <rect x="36" y="8" width="4" height="26" rx="2" fill="#555" />

      {/* Grip bottom */}
      <rect x="35" y="32" width="6" height="4" rx="1" fill="#333" />

    </svg>
  )
}