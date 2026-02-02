# JavaScript Complete Study Guide

## Table of Contents

1. **Fundamentals**
   - Variables & Data Types
   - Operators & Control Flow
   - Functions & Scope
   - Objects & Arrays

2. **Intermediate**
   - Closures & Scope Chain
   - Prototypes & Inheritance
   - Asynchronous JavaScript

3. **Advanced**
   - Event Loop
   - Functional Programming
   - Design Patterns

4. **Interview Preparation**
   - Common Questions
   - Coding Challenges
   - Tricky Concepts

5. **Data Structures & Algorithms**
   - Arrays & Strings
   - Sorting Algorithms
   - Recursion

---

## 📝 Essential Concepts

### ES6+ Features (Must Know)

#### 1. let and const
```javascript
// var - function scoped (avoid)
// let - block scoped, reassignable
// const - block scoped, non-reassignable (but can mutate contents)
```

**Key Points:**
- Use `const` by default
- Use `let` when reassignment needed
- Avoid `var` in modern code
- All have Temporal Dead Zone (TDZ) with let/const

#### 2. Arrow Functions
```javascript
// Basic syntax
const add = (a, b) => a + b;

// Important: Arrow functions don't have their own 'this'
// They inherit 'this' from surrounding scope
```

**Key Points:**
- Concise syntax for callbacks
- Don't bind their own `this`
- Cannot be used as constructors
- No `arguments` object

#### 3. Template Literals
```javascript
const name = "John";
const age = 30;
const message = `${name} is ${age} years old`;
```

#### 4. Destructuring
```javascript
// Array destructuring
const [a, b, ...rest] = [1, 2, 3, 4];

// Object destructuring
const { name, age = 18 } = { name: "John" };

// Function parameters
function greet({ name, greeting = "Hello" }) {
  return `${greeting}, ${name}`;
}
```

#### 5. Spread Operator
```javascript
// Arrays
const arr1 = [1, 2];
const arr2 = [...arr1, 3, 4]; // [1, 2, 3, 4]

// Objects
const obj1 = { a: 1 };
const obj2 = { ...obj1, b: 2 }; // { a: 1, b: 2 }

// Function arguments
Math.max(...[1, 2, 3]); // 3
```

#### 6. Rest Parameters
```javascript
function sum(...numbers) {
  return numbers.reduce((a, b) => a + b);
}
```

#### 7. Classes
```javascript
class Animal {
  constructor(name) {
    this.name = name;
  }
  
  speak() {
    return `${this.name} makes a sound`;
  }
}

class Dog extends Animal {
  speak() {
    return `${this.name} barks`;
  }
}
```

#### 8. Default Parameters
```javascript
function greet(name = "Guest") {
  return `Hello, ${name}`;
}
```

---

## 🔑 Core Concepts to Master

### 1. Scope and Closure
- **Global Scope**: Accessible everywhere
- **Function Scope**: Accessible within function
- **Block Scope**: Accessible within block (let, const)
- **Closure**: Function + access to outer scope

```javascript
// Classic closure example
function createCounter() {
  let count = 0;
  return {
    increment() { return ++count; },
    decrement() { return --count; },
    getCount() { return count; }
  };
}
```

### 2. Hoisting
- **var**: Hoisted, initialized to `undefined`
- **let/const**: Hoisted but not initialized (TDZ)
- **Functions**: Hoisted completely

```javascript
// This works (function hoisting)
console.log(greet()); // "Hello"

function greet() {
  return "Hello";
}

// This fails (variable hoisting TDZ)
// console.log(x); // Error
let x = 5;
```

### 3. This Binding
```javascript
// Default binding
this // window/global (non-strict) or undefined (strict)

// Implicit binding
obj.method() // this = obj

// Explicit binding
fn.call(obj, args)
fn.apply(obj, [args])
fn.bind(obj)

// Constructor binding
new ClassName() // this = new instance

// Arrow function
() => {} // this = surrounding context (no binding)
```

### 4. Prototype Chain
```javascript
// Objects inherit from prototypes
Object.create(proto)

// Constructor with prototype methods
function Person(name) {
  this.name = name;
}
Person.prototype.greet = function() { ... }

// Class syntax (cleaner)
class Person {
  constructor(name) {
    this.name = name;
  }
  greet() { ... }
}
```

### 5. Asynchronous Patterns
```javascript
// Callbacks (avoid nesting)
doSomething((err, result) => { ... })

// Promises (chainable)
doSomething()
  .then(result => { ... })
  .catch(error => { ... })

// Async/await (cleanest)
async function getData() {
  try {
    const result = await doSomething();
  } catch (error) {
    // Handle error
  }
}
```

### 6. Event Loop
- **Call Stack**: Executes functions
- **Task Queue (Macrotask)**: setTimeout, setInterval
- **Microtask Queue**: Promises, queueMicrotask
- **Execution**: Microtasks run before next macrotask

```javascript
console.log("1"); // Sync

setTimeout(() => console.log("2"), 0); // Macrotask

Promise.resolve()
  .then(() => console.log("3")); // Microtask

console.log("4"); // Sync

// Output: 1, 4, 3, 2
```

---

## 🎯 Interview Cheat Sheet

### Must Know Patterns

#### 1. Debounce
```javascript
function debounce(fn, delay) {
  let timeoutId;
  return function(...args) {
    clearTimeout(timeoutId);
    timeoutId = setTimeout(() => fn(...args), delay);
  };
}
```

#### 2. Throttle
```javascript
function throttle(fn, limit) {
  let inThrottle;
  return function(...args) {
    if (!inThrottle) {
      fn(...args);
      inThrottle = true;
      setTimeout(() => inThrottle = false, limit);
    }
  };
}
```

#### 3. Memoization
```javascript
function memoize(fn) {
  const cache = {};
  return function(...args) {
    const key = JSON.stringify(args);
    if (key in cache) return cache[key];
    cache[key] = fn(...args);
    return cache[key];
  };
}
```

#### 4. Curry
```javascript
function curry(fn) {
  return function curried(...args) {
    if (args.length >= fn.length) {
      return fn(...args);
    }
    return (...moreArgs) => curried(...args, ...moreArgs);
  };
}
```

#### 5. Deep Clone
```javascript
function deepClone(obj) {
  if (obj === null || typeof obj !== 'object') return obj;
  if (Array.isArray(obj)) return obj.map(deepClone);
  
  const cloned = {};
  for (let key in obj) {
    cloned[key] = deepClone(obj[key]);
  }
  return cloned;
}
```

---

## 🧪 Common Interview Questions

### JavaScript Concepts

| Question | Answer |
|----------|--------|
| var vs let vs const | var: function-scoped, hoisted, reassignable; let: block-scoped, not hoisted (TDZ), reassignable; const: block-scoped, reassignable |
| == vs === | ==: loose equality (type coercion); ===: strict equality (no coercion) |
| What is closure? | Function that retains access to outer scope variables |
| What is this? | Context object, changes based on how function is called |
| Arrow vs regular function | Arrow: no own this, no arguments, shorter syntax |
| What is hoisting? | Variables/functions moved to top of scope |
| What is event loop? | Manages execution of code: call stack → microtasks → macrotasks |
| Async vs sync | Async: non-blocking, uses callbacks/promises; Sync: blocking |
| What is prototype? | Object storing shared methods/properties for instances |
| What is NaN? | Special value representing "Not-a-Number"; typeof NaN === 'number' |

### Common Coding Challenges

| Problem | Complexity |
|---------|-----------|
| Two Sum | O(n), O(n) space |
| Reverse Array/String | O(n), O(1) space |
| Palindrome Check | O(n), O(n) space |
| Longest Substring | O(n), O(min(n, charset)) space |
| Maximum Subarray | O(n), O(1) space |
| Merge Sorted Arrays | O(n+m), O(n+m) space |
| Remove Duplicates | O(n), O(1) space (in-place) |
| Valid Parentheses | O(n), O(n) space |
| Flatten Array | O(n), O(n) space |
| Fibonacci | O(2^n) naive, O(n) memoized |

---

## 📊 Array Methods Reference

| Method | Mutating | Returns | Use Case |
|--------|----------|---------|----------|
| push() | ✓ | length | Add to end |
| pop() | ✓ | element | Remove from end |
| shift() | ✓ | element | Remove from start |
| unshift() | ✓ | length | Add to start |
| splice() | ✓ | removed | Insert/remove at index |
| reverse() | ✓ | reversed | Reverse array |
| sort() | ✓ | sorted | Sort array |
| map() | ✗ | new array | Transform elements |
| filter() | ✗ | new array | Keep matching elements |
| reduce() | ✗ | single value | Accumulate |
| find() | ✗ | element | Get first match |
| findIndex() | ✗ | index | Get index of first match |
| includes() | ✗ | boolean | Check existence |
| indexOf() | ✗ | index | Get index of element |
| slice() | ✗ | new array | Copy portion |
| concat() | ✗ | new array | Combine arrays |
| join() | ✗ | string | Convert to string |
| flat() | ✗ | new array | Flatten nested arrays |
| flatMap() | ✗ | new array | Map then flatten |

---

## 🛠️ String Methods Reference

| Method | Returns | Use Case |
|--------|---------|----------|
| charAt(i) | character | Get character at index |
| charCodeAt(i) | number | Get character code |
| slice(start, end) | string | Extract substring |
| substring(start, end) | string | Extract substring |
| substr(start, length) | string | Extract substring (deprecated) |
| indexOf(search) | index | Find first occurrence |
| lastIndexOf(search) | index | Find last occurrence |
| includes(search) | boolean | Check if contains |
| startsWith(search) | boolean | Check start |
| endsWith(search) | boolean | Check end |
| toUpperCase() | string | Convert to uppercase |
| toLowerCase() | string | Convert to lowercase |
| trim() | string | Remove whitespace |
| split(separator) | array | Split into array |
| replace(old, new) | string | Replace first match |
| replaceAll(old, new) | string | Replace all matches |
| repeat(count) | string | Repeat string |
| padStart(length, char) | string | Pad start |
| padEnd(length, char) | string | Pad end |

---

## 💡 Pro Tips

1. **Prefer const by default** - Less mental overhead
2. **Use === over ==** - Avoid type coercion bugs
3. **Use arrow functions for callbacks** - Cleaner syntax
4. **Use async/await** - More readable than .then()
5. **Destructure parameters** - Clearer function signature
6. **Use rest parameters** - More flexible than arguments
7. **Use Array methods** - More expressive than for loops
8. **Avoid global variables** - Use modules or IIFE
9. **Use meaningful variable names** - Self-documenting code
10. **Test edge cases** - Empty arrays, null, undefined, etc.

---

## 🚀 Practice Strategy

### Week 1-2: Fundamentals
- [ ] Complete all fundamentals files
- [ ] Run code examples in Node.js
- [ ] Answer all interview questions
- [ ] Write code from memory

### Week 3-4: Intermediate
- [ ] Deep dive into closures
- [ ] Master prototype inheritance
- [ ] Understand async patterns
- [ ] Build small projects

### Week 5-6: Advanced + Interview Prep
- [ ] Study event loop
- [ ] Practice coding challenges
- [ ] Review interview questions
- [ ] Mock interviews

### Week 7-8: Algorithms + Projects
- [ ] Master sorting algorithms
- [ ] Solve LeetCode problems
- [ ] Build portfolio projects
- [ ] Final review

---

## 📚 Additional Resources

### Online Judges
- LeetCode (JavaScript section)
- HackerRank (JavaScript)
- CodeSignal
- Project Euler

### Learning Platforms
- MDN Web Docs (Mozilla)
- JavaScript.info
- Eloquent JavaScript (book)
- You Don't Know JS (book series)

### Practice Sites
- Codewars
- Frontend Masters
- Udemy courses
- YouTube channels

---

## ✅ Pre-Interview Checklist

- [ ] Understand var vs let vs const
- [ ] Know closure mechanism
- [ ] Master array/string methods
- [ ] Understand async/await
- [ ] Know prototype chain
- [ ] Can write common algorithms
- [ ] Understand event loop
- [ ] Can do object/array destructuring
- [ ] Know this binding rules
- [ ] Can reverse string/array
- [ ] Can find duplicates
- [ ] Can implement debounce/throttle
- [ ] Can solve 2-sum problem
- [ ] Can implement binary search
- [ ] Know Big O complexity
- [ ] Can explain hoisting
- [ ] Understand type coercion
- [ ] Know callback vs promise vs async/await

---

**Good Luck with Your JavaScript Learning! 🎉**

Remember: The key to mastering JavaScript is consistent practice and building projects. Don't just read code - write it, break it, and fix it!
