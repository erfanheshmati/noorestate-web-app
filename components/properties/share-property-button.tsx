'use client';

import { ShareIcon } from '@/components/icons/share-icon';

export default function SharePropertyButton({ title }: { title: string }) {
  const shareProperty = async () => {
    try {
      if (navigator.share) {
        await navigator.share({
          title,
          url: window.location.href,
        });
      } else {
        await navigator.clipboard.writeText(window.location.href);
      }
    } catch (error) {
      if (error instanceof Error && error.name === 'AbortError') return;
      console.error('Failed to share property link.', error);
    }
  };

  return (
    <button
      type='button'
      onClick={shareProperty}
      aria-label='اشتراک‌گذاری آگهی'
      title='اشتراک گذاری'
      className='btn-accent p-2.5'
    >
      <ShareIcon />
    </button>
  );
}
