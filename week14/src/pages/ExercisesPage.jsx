import { PostDetail } from '../components/exercises/PostDetail.jsx';
import { ResponseInspectorDemo } from '../components/exercises/ResponseInspectorDemo.jsx';

const POST_DETAIL_CODE = [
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
].join('\n');

// Printed sample code for the exercise answer, not code this app runs.
const STATUS_CHECK_CODE = [
  "const res = await fetch('/api/data');",
  'console.log(res.status);                      // e.g. 200, 404, 500',
  "console.log(res.headers.get('content-type')); // e.g. application/json",
  'if (!res.ok) throw new Error(`HTTP error: ${res.status}`);',
  'const data = await res.json();',
].join('\n');

// The exercises are the binder's rule booklet: one rule card per exercise.
export function ExercisesPage() {
  return <div className="container page-content">
    <div className="explorer-header explorer-header--exercises"><div><span className="pill-tag">Exercises 1–4 · 30%</span><h1>API Integration Exercises</h1><p className="muted">Completed by Sabhyata Chhetri</p></div></div>
    <div className="exercises-list">
      <article className="exercise-card"><h2>Exercise 1: Why can’t you mark the useEffect callback itself as async?</h2><p>An <code>async</code> function implicitly returns a <strong>Promise</strong>. React expects the effect callback to return either nothing (<code>undefined</code>) or a cleanup function. If React receives a Promise, it cannot use it as cleanup.</p><p className="highlight-note"><strong>The fix:</strong> Define an inner <code>async</code> function and call it inside the effect.</p></article>
      <article className="exercise-card"><h2>Exercise 2: Fetch Post #1 on mount</h2><div className="live-demo-box"><span className="demo-badge">Live component output</span><PostDetail /></div><pre className="code-viewer">{POST_DETAIL_CODE}</pre></article>
      <article className="exercise-card"><h2>Exercise 3: JSON.parse(text) vs. response.json()</h2><ul className="exercise-bullets"><li><code>response.json()</code> reads the response body stream and parses it as JSON. It returns a <strong>Promise</strong>.</li><li><code>JSON.parse(text)</code> synchronously parses a string already in memory.</li><li>In a fetch workflow, use <code>await res.json()</code> rather than <code>JSON.parse(await res.text())</code>.</li></ul></article>
      <article className="exercise-card"><h2>Exercise 4: Check status code and Content-Type</h2><ResponseInspectorDemo /><pre className="code-viewer">{STATUS_CHECK_CODE}</pre></article>
    </div>
  </div>;
}
