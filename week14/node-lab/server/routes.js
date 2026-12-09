// Week 14 Part 2 · the server's routes.
// This file only decides what to answer; it never touches http or fs itself.
// That is why server.js can use it in Node and the vending machine on the
// coursework page can import the very same file in the browser.

const WELCOME = "Welcome to Sabhyata's first Node.js server! Try /time or /data.";

export async function route(method, url, { readData, now = new Date() }) {
  // A URL object drops the query string, so /time?x=1 still matches /time.
  const { pathname } = new URL(url, 'http://localhost');

  if (method !== 'GET') {
    return json(405, { error: 'Method not allowed', method, allowed: 'GET' });
  }

  switch (pathname) {
    case '/':
      return { status: 200, type: 'text/plain; charset=utf-8', body: WELCOME };
    case '/time':
      return json(200, { time: now.toISOString() });
    case '/data':
      try {
        return json(200, await readData());
      } catch {
        // A missing or broken data file is the server's fault, not the visitor's.
        return json(500, { error: 'Could not read students.json' });
      }
    default:
      // Unknown paths get a real answer instead of crashing or hanging.
      return json(404, { error: 'Not found', path: pathname });
  }
}

function json(status, value) {
  return { status, type: 'application/json; charset=utf-8', body: JSON.stringify(value, null, 2) };
}
