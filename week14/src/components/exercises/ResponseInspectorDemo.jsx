import { useState } from 'react';

const VALID_URL = 'https://jsonplaceholder.typicode.com/posts/1';
const MISSING_URL = 'https://jsonplaceholder.typicode.com/posts/999999';

// Exercise 4's demo: fires a real request and shows what the Response object reports.
export function ResponseInspectorDemo() {
  const [log, setLog] = useState(null);
  const [loading, setLoading] = useState(false);

  async function testEndpoint(url) {
    setLoading(true);
    try {
      const res = await fetch(url);
      setLog({ url, status: res.status, contentType: res.headers.get('content-type') || 'Not provided', ok: String(res.ok) });
    } catch {
      setLog({ url, status: 'Network Error', contentType: 'N/A', ok: 'false' });
    } finally {
      setLoading(false);
    }
  }

  return <div className="inspector-box">
    <div className="inspector-actions">
      <button type="button" className="filter-btn active" data-type="leaf" disabled={loading} onClick={() => testEndpoint(VALID_URL)}>Test valid JSON (200)</button>
      <button type="button" className="filter-btn" data-type="flame" disabled={loading} onClick={() => testEndpoint(MISSING_URL)}>Test missing resource (404)</button>
    </div>
    {loading && <p role="status">Checking response…</p>}
    {log && <div className="inspector-result" aria-live="polite"><p><strong>URL:</strong> {log.url}</p><p><strong>res.status:</strong> {log.status}</p><p><strong>content-type:</strong> {log.contentType}</p><p><strong>res.ok:</strong> {log.ok}</p></div>}
  </div>;
}
