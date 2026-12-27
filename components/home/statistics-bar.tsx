'use client';

import { useEffect, useState } from 'react';
import { homePageData } from '../../lib/constants';

const persianDigits = '۰۱۲۳۴۵۶۷۸۹';
const animationDuration = 1500;

function parseStatisticValue(value: string) {
  return Number(
    value.replace(/[۰-۹]/g, (digit) => String(persianDigits.indexOf(digit))),
  );
}

function formatStatisticValue(value: number) {
  return String(value).replace(/\d/g, (digit) => persianDigits[Number(digit)]);
}

function StatisticValue({ value }: { value: string }) {
  const target = parseStatisticValue(value);
  const [count, setCount] = useState(0);

  useEffect(() => {
    const shouldReduceMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches;
    const startedAt = performance.now();
    let frameId = 0;

    const animate = (now: number) => {
      const progress = shouldReduceMotion
        ? 1
        : Math.min((now - startedAt) / animationDuration, 1);
      setCount(Math.round(target * progress));

      if (progress < 1) {
        frameId = requestAnimationFrame(animate);
      }
    };

    frameId = requestAnimationFrame(animate);

    return () => cancelAnimationFrame(frameId);
  }, [target]);

  return <>{formatStatisticValue(count)}</>;
}

export default function StatisticsBar() {
  return (
    <section className='bg-background'>
      <div className='site-container grid h-19 md:h-24 grid-cols-3 items-center'>
        {homePageData.statistics.map(({ value, label }) => (
          <div className='flex flex-col items-center gap-1' key={label}>
            <strong className='text-[21px] md:text-[27px] font-extrabold text-navy'>
              <StatisticValue key={value} value={value} />
            </strong>
            <span className='text-[10px] md:text-[12px] font-medium text-slate-500'>
              {label}
            </span>
          </div>
        ))}
      </div>
    </section>
  );
}
