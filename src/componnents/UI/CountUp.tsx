"use client";
import React, { useEffect, useState } from "react";

type CountUpProps = {
  target: number;
  duration: number;
};

function CountUp({ target, duration }: CountUpProps) {
  const [count, setCount] = useState(0);

  console.log("Count UP > ", target, duration);

  useEffect(() => {
    const startTime = performance.now();

    function step(now: number) {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);

      const currCount = Math.floor(target * eased);

      setCount(currCount);

      if (progress < 1) requestAnimationFrame(step);
    }

    requestAnimationFrame(step);
  }, [target, duration]);

  return <>{count}</>;
}

export default CountUp;
