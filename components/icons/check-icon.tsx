export function CheckIcon({ className }: { className?: string }) {
  return (
    <svg
      aria-hidden='true'
      className={className}
      fill='none'
      height='15'
      viewBox='0 0 15 15'
      width='15'
    >
      <path
        d='M3.125 7.5L5.625 10L11.875 3.75'
        stroke='#172B4D'
        strokeLinecap='round'
        strokeLinejoin='round'
      />
    </svg>
  );
}
