"use client";

import CountUpLib from "react-countup";
import { useInView } from "react-intersection-observer";

export function CountUp({
  end,
  prefix = "",
  suffix = "",
  duration = 2.2,
  decimals = 0,
}: {
  end: number;
  prefix?: string;
  suffix?: string;
  duration?: number;
  decimals?: number;
}) {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.3 });

  return (
    <span ref={ref} className="tabular-nums">
      {inView ? (
        <CountUpLib
          start={0}
          end={end}
          duration={duration}
          prefix={prefix}
          suffix={suffix}
          decimals={decimals}
          enableScrollSpy={false}
        />
      ) : (
        <span className="opacity-0">{prefix}0{suffix}</span>
      )}
    </span>
  );
}
