import { useEffect, useState } from 'react';

function LivePostDemo() {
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

  if (loading) return <p className="demo-output" role="status">Loading post #1…</p>;
  if (error) return <p className="demo-output text-danger" role="alert">Error: {error}</p>;
  return <div className="demo-output"><strong>Live API result (Post #1):</strong> {post?.title}</div>;
}

export default function ExercisesLab() {
  return (
    <section className="container section-space">
      <div className="hero-banner"><div><p className="eyebrow">Week 14 · API Integration (30%)</p><h1>Exercises 1–4 solutions</h1><p className="lead">Conceptual answers and live React fetch demonstrations by Sabhyata Chhetri.</p></div></div>
      <div className="exercise-stack">
        <article className="panel-card">
          <h2>Exercise 1: Why can’t you mark the useEffect callback itself as async?</h2>
          <p>An <code>async</code> function implicitly returns a <strong>Promise</strong>. React expects the <code>useEffect</code> callback to return either <code>undefined</code> or a synchronous cleanup function. If React receives a Promise, it cannot use it as cleanup.</p>
          <p className="note-box"><strong>Solution:</strong> Declare an inner <code>async</code> function inside <code>useEffect</code> and invoke it.</p>
        </article>
        <article className="panel-card">
          <h2>Exercise 2: Fetch Post #1 on mount (with AbortController)</h2>
          <LivePostDemo />
          <pre className="code-block">{[
            'function PostDetail() {',
            '  const [post, setPost] = useState(null);',
            '  const [loading, setLoading] = useState(true);',
            '  const [error, setError] = useState(null);',
            '',
            '  useEffect(() => {',
            '    const controller = new AbortController();',
            '    async function load() {',
            '      try {',
            "        const res = await fetch('https://jsonplaceholder.typicode.com/posts/1', { signal: controller.signal });",
            '        if (!res.ok) throw new Error(`HTTP ${res.status}`);',
            '        setPost(await res.json());',
            '      } catch (err) {',
            "        if (err.name !== 'AbortError') setError(err.message);",
            '      } finally {',
            '        if (!controller.signal.aborted) setLoading(false);',
            '      }',
            '    }',
            '    load();',
            '    return () => controller.abort();',
            '  }, []);',
            '}',
          ].join('\n')}</pre>
        </article>
        <article className="panel-card">
          <h2>Exercise 3: JSON.parse(text) vs. response.json()</h2>
          <ul className="clean-list"><li><code>response.json()</code> is an asynchronous Fetch API method that reads the HTTP response stream and returns a <strong>Promise</strong> resolving to parsed JSON.</li><li><code>JSON.parse(text)</code> is a synchronous JavaScript method that parses a raw JSON string already stored in memory.</li></ul>
        </article>
        <article className="panel-card">
          <h2>Exercise 4: Programmatically checking status and Content-Type</h2>
          <pre className="code-block">{[
            "const res = await fetch('/api/data');",
            'console.log(res.status);                      // e.g. 200, 404, 500',
            'console.log(res.headers.get(\'content-type\')); // e.g. "application/json"',
            'if (!res.ok) throw new Error(`HTTP error: ${res.status}`);',
            'const data = await res.json();',
          ].join('\n')}</pre>
        </article>
      </div>
    </section>
  );
}
