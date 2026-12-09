import { useEffect, useState } from "react";

const ONE_HOUR = 60 * 60 * 1000;

export function useData() {
  const [data, setData] = useState(null);
  const [updateTime, setUpdateTime] = useState(0);

  useEffect(() => {
    if (data?.length > 0 && updateTime >= Date.now() - ONE_HOUR) return;

    let ignore = false;
    fetch("/api/images")
      .then((response) => {
        if (!response.ok) {
          throw new Error(`HTTP ${response.status}`);
        }
        return response.json();
      })
      .then((json) => {
        if (ignore) return;
        setData(json.hits);
        setUpdateTime(Date.now());
      })
      .catch((err) => {
        if (!ignore) console.error("failed to fetch images:", err);
      });

    return () => (ignore = true);
  });

  return data;
}
