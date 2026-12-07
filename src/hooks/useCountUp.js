import { useEffect, useRef, useState } from 'react';

/** Animates a number from its previous value to `target` using an ease-out curve. */
export default function useCountUp(target, duration = 1000) {
  const [value, setValue] = useState(0);
  const fromRef = useRef(0);

  useEffect(() => {
    let raf;
    const from = fromRef.current;
    const start = performance.now();
    const tick = (now) => {
      const p = Math.min((now - start) / duration, 1);
      const v = Math.round(from + (target - from) * (1 - Math.pow(1 - p, 3)));
      fromRef.current = v;
      setValue(v);
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [target, duration]);

  return value;
}
