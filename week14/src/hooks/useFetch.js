import { useEffect, useState } from 'react';

export function useFetch(url) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(Boolean(url));
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!url) {
      setData(null);
      setError(null);
      setLoading(false);
      return undefined;
    }
    const controller = new AbortController();
    setLoading(true);
    setError(null);

    async function load() {
      try {
        const response = await fetch(url, {
          signal: controller.signal,
          headers: { Accept: 'application/vnd.github+json' },
        });
        if (!response.ok) {
          if (response.status === 404) throw new Error('GitHub user or repository not found (404).');
          if (response.status === 403) throw new Error('GitHub API rate limit exceeded. Try again later.');
          throw new Error(`HTTP error: ${response.status}`);
        }
        const contentType = response.headers.get('content-type') || '';
        if (!contentType.includes('application/json')) throw new Error('Invalid response format received from server.');
        setData(await response.json());
      } catch (err) {
        if (err.name !== 'AbortError') {
          setData(null);
          setError(err.message || 'Unable to reach GitHub. Check your connection and try again.');
        }
      } finally {
        if (!controller.signal.aborted) setLoading(false);
      }
    }
    load();
    return () => controller.abort();
  }, [url]);

  return { data, isLoading: loading, errorMsg: error };
}
