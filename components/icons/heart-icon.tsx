export function HeartIcon({
  filled = false,
  className = '',
}: {
  filled?: boolean;
  className?: string;
}) {
  return (
    <svg
      className={`size-4.5 ${className}`}
      viewBox='0 0 24 24'
      fill='none'
      aria-hidden='true'
    >
      <path
        d='M20.8 8.7c0 5.1-8.8 10-8.8 10S3.2 13.8 3.2 8.7A4.7 4.7 0 0 1 12 7a4.7 4.7 0 0 1 8.8 1.7Z'
        stroke='currentColor'
        strokeWidth='1.5'
        fill={filled ? 'currentColor' : 'none'}
      />
    </svg>
  );
}
