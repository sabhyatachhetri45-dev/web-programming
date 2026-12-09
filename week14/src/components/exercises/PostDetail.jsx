import { useEffect, useState } from 'react';

// Exercise 2's live output: the same component whose code is printed underneath it.
export function PostDetail() {
  const [post, setPost] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const controller = new AbortController();
    async function load() {
      try {
        const res = await fetch('https://jsonplaceholder.typicode.com/posts/1', { signal: controller.signal });
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        setPost(await res.json());
      } catch (err) {
        if (err.name !== 'AbortError') setError(err.message);
      } finally {
        if (!controller.signal.aborted) setLoading(false);
      }
    }
    load();
    return () => controller.abort();
  }, []);

  if (loading) return <p role="status">Loading…</p>;
  if (error) return <p className="error-text" role="alert">Error: {error}</p>;
  return <h3 className="live-post-title">{post?.title}</h3>;
}
