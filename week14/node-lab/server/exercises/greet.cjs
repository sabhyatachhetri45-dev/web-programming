// Exercise 2 helper: the module IS one function, so it must replace module.exports.
// Writing `exports = greet` would only rebind a local variable and export nothing.
module.exports = function greet(name) {
  return `Hello, ${name}!`;
};
