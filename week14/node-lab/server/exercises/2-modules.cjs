// Exercise 2: CommonJS modules, module.exports vs exports.
// .cjs because package.json says "type": "module"; this file keeps the classic require().
const student = require('./student.cjs');
const greet = require('./greet.cjs');

console.info(greet(student.name));
console.info(student.describe());
console.info('student exports:', Object.keys(student).join(', '));
console.info('greet is a', typeof greet);
