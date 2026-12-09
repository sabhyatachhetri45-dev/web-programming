// Week 14 Part 2 · Practice Challenge (page 13): student grade calculator.
// Reads students.json, averages three scores each, gives a letter grade and writes grades.json.
// Run: npm run grades  (or: node grades.js <input.json> <output.json>)

import { readFileSync, writeFileSync } from 'node:fs';
import { gradeStudents, isValidScore } from './grade-utils.js';

const [input = 'students.json', output = 'grades.json'] = process.argv.slice(2);

// A one-off script may block: nothing else is waiting on this process.
const students = JSON.parse(readFileSync(input, 'utf8'));

const broken = students.find(({ scores }) => scores.length !== 3 || !scores.every(isValidScore));
if (broken) {
  console.error(`${broken.name} needs three scores from 0 to 100.`);
  process.exit(1);
}

const grades = gradeStudents(students);
writeFileSync(output, `${JSON.stringify(grades, null, 2)}\n`);

console.table(grades.map(({ name, average, grade }) => ({ name, average, grade })));
console.info(`Saved ${grades.length} grades to ${output}`);
