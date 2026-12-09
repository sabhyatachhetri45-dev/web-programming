// Exercise 1: reading a file synchronously and asynchronously.
import { readFileSync, readFile } from 'node:fs';

const file = new URL('../students.json', import.meta.url);

// Blocking: the next line waits until the whole file is read.
const students = JSON.parse(readFileSync(file, 'utf8'));
console.info('1. sync read finished:', students.length, 'students');

// Non-blocking: Node starts the read and moves on; the callback runs later.
readFile(file, 'utf8', (error, text) => {
  if (error) {
    console.error('async read failed:', error.message);
    return;
  }
  console.info('3. async read finished:', JSON.parse(text)[0].name, 'is first');
});

// Prints before step 3, which proves readFile did not block.
console.info('2. this line ran while the async read was still going');
