export function HouseIcon({ className }: { className?: string }) {
  return (
    <svg
      width='44'
      height='44'
      viewBox='0 0 44 44'
      fill='none'
      xmlns='http://www.w3.org/2000/svg'
      className={className}
    >
      <rect width='44' height='44' rx='12' fill='#172B4D' />
      <g clipPath='url(#clip0_3_466)'>
        <path
          d='M10 23.5L22 13L34 23.5'
          strokeWidth='2.6'
          strokeLinecap='square'
          stroke='#D4A64A'
        />
        <path d='M21.25 22H17.25V26H21.25V22Z' fill='#D4A64A' />
        <path d='M26.75 22H22.75V26H26.75V22Z' fill='#D4A64A' />
        <path d='M21.25 27.5H17.25V31.5H21.25V27.5Z' fill='#D4A64A' />
        <path d='M26.75 27.5H22.75V31.5H26.75V27.5Z' fill='#D4A64A' />
      </g>
      <defs>
        <clipPath id='clip0_3_466'>
          <rect
            width='30'
            height='30'
            fill='white'
            transform='translate(7 7)'
          />
        </clipPath>
      </defs>
    </svg>
  );
}
