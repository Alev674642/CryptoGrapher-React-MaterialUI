import axios from "axios";
import { useEffect, useRef, useState } from "react";

// Résultats rangés par URL : une réponse tardive ne peut pas écraser une autre requête.
export function useFetch<T>(urls: string[]) {
  const [results, setResults] = useState<Record<string, T | null>>({}); // null = échec
  const pending = useRef(new Set<string>());
  const key = urls.join(" ");

  // on oublie les URL abandonnées pour refaire la requête si on y revient
  if (Object.keys(results).some((url) => !urls.includes(url))) {
    setResults(
      Object.fromEntries(
        Object.entries(results).filter(([url]) => urls.includes(url))
      )
    );
  }

  useEffect(() => {
    for (const url of key.split(" ")) {
      if (url in results || pending.current.has(url)) continue;
      pending.current.add(url);
      axios
        .get<T>(url)
        .then(
          (response) => response.data,
          () => null
        )
        .then((data) => {
          pending.current.delete(url);
          setResults((previous) => ({ ...previous, [url]: data }));
        });
    }
  }, [key, results]);

  const retry = () =>
    setResults((previous) =>
      Object.fromEntries(
        Object.entries(previous).filter(([, data]) => data !== null)
      )
    );

  return {
    data: urls.map((url) => results[url] ?? undefined),
    loading: urls.some((url) => !(url in results)),
    error: urls.some((url) => results[url] === null),
    retry,
  };
}
