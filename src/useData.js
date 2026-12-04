import { useEffect, useRef, useState } from "react";

const ONE_HOUR = 60 * 60 * 1000;

export function useData(count) {
  const [result, setResult] = useState({ count: null, data: null });
  const cachedData = useRef({});

  useEffect(() => {
    const cached = cachedData.current[count];

    if (cached && cached.time >= Date.now() - ONE_HOUR) {
      setResult({ count: count, data: cached.data });
      return;
    }

    setResult({ count: null, data: null });

    const page = Math.floor(Math.random() * 10) + 1;
    const url = `/api/images?count=${count}&page=${page}`;
    let ignore = false;

    fetch(url)
      .then((response) => response.json())
      .then((json) => {
        if (ignore) return;

        setResult({ count: count, data: json.hits });
        cachedData.current[count] = { time: Date.now(), data: json.hits };
      })
      .catch((err) => {
        if (!ignore) console.error("Failed to fetch images:", err);
      });

    return () => (ignore = true);
  }, [count]);

  return result.count === count ? result.data : null;
}
