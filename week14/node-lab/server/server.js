// Week 14 Part 2 · Homework: my first Node.js server.
// Run: npm install, copy .env.example to .env, then npm start.

import 'dotenv/config';
import http from 'node:http';
import { readFile } from 'node:fs/promises';
import { route } from './routes.js';

// dotenv has copied .env into process.env by now; 3000 is the fallback if there is no .env.
const PORT = Number(process.env.PORT) || 3000;
const DATA_FILE = new URL('./students.json', import.meta.url);

// fs/promises reads without blocking, so one slow read never stalls other visitors.
async function readData() {
  return JSON.parse(await readFile(DATA_FILE, 'utf8'));
}

const server = http.createServer(async (req, res) => {
  const reply = await route(req.method, req.url, { readData });

  res.writeHead(reply.status, {
    'Content-Type': reply.type,
    // Lets a page on another origin (like the coursework site) read the answer.
    'Access-Control-Allow-Origin': '*',
  });
  res.end(reply.body);
});

server.listen(PORT, () => {
  console.info(`Server running at http://localhost:${PORT}`);
});
