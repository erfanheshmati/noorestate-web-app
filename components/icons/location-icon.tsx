export function LocationIcon({ className }: { className?: string }) {
  return (
    <svg
      width='24'
      height='24'
      viewBox='0 0 24 24'
      fill='none'
      aria-hidden='true'
      className={className}
    >
      <path
        d='M12 21s6-5.1 6-12A6 6 0 1 0 6 9c0 6.9 6 12 6 12Z'
        stroke='currentColor'
        strokeWidth='1.7'
      />
      <circle cx='12' cy='9' r='2' stroke='currentColor' strokeWidth='1.7' />
    </svg>
  );
}
