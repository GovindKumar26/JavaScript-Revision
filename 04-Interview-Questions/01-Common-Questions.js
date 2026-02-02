// ============================================
// JAVASCRIPT INTERVIEW QUESTIONS
// ============================================

console.log("=== JAVASCRIPT INTERVIEW QUESTIONS ===\n");

// ============================================
// 1. OUTPUT PREDICTION
// ============================================
console.log("--- Q1: Output Prediction ---");

console.log("Question 1:");
console.log(1 + 2 + "3");     // "33"
console.log("3" + 1 + 2);     // "312"
console.log(true + 1);        // 2
console.log(false + 1);       // 1
console.log(null + 1);        // 1
console.log(undefined + 1);   // NaN

console.log("\nQuestion 2:");
console.log([] == ![]);       // true (both falsy)
console.log([] === ![]);      // false (different objects)
console.log({} == {});        // false (different objects)
console.log({} === {});       // false (different objects)

console.log("\nQuestion 3:");
let x = 10;
console.log(x++);   // 10
console.log(x);     // 11
console.log(++x);   // 12
console.log(x);     // 12

// ============================================
// 2. HOISTING QUESTIONS
// ============================================
console.log("\n--- Q2: Hoisting ---");

console.log("Question: What is printed?");
// console.log(a);   // undefined (hoisted)
// a = 10;           // assignment
// var a;

// console.log(b);   // Error: Cannot access 'b' before initialization
// let b = 10;

// console.log(c);   // undefined (doesn't execute error, but shows undefined)
// c = 10;           // creates global variable
// var c;

// ============================================
// 3. THIS BINDING
// ============================================
console.log("\n--- Q3: This Binding ---");

const obj1 = {
  name: "Object",
  getName: function() {
    return this.name;
  }
};

console.log("obj1.getName():", obj1.getName()); // "Object"

const getName = obj1.getName;
console.log("getName():", getName()); // undefined (this = window/undefined in strict)

// Bound version
const boundGetName = obj1.getName.bind(obj1);
console.log("boundGetName():", boundGetName()); // "Object"

// ============================================
// 4. CLOSURE QUESTIONS
// ============================================
console.log("\n--- Q4: Closures ---");

// What does this log?
const functions = [];
for (var i = 0; i < 3; i++) {
  functions.push(() => i);
}
console.log("Closure with var:");
console.log(functions[0]()); // 3 (closure captures same variable)
console.log(functions[1]()); // 3
console.log(functions[2]()); // 3

// ============================================
// 5. ARRAY METHOD QUESTIONS
// ============================================
console.log("\n--- Q5: Array Methods ---");

const arr = [1, 2, 3, 4, 5];

// Filter and map
const result1 = arr
  .filter(x => x > 2)
  .map(x => x * 2);
console.log("Filter > 2, map * 2:", result1); // [6, 8, 10]

// Reduce
const result2 = arr.reduce((acc, x) => {
  return acc + x;
}, 0);
console.log("Reduce (sum):", result2); // 15

// Chaining
const result3 = [1, 2, 3, 4, 5, 6]
  .filter(x => x % 2 === 0)
  .map(x => x * 3)
  .reduce((acc, x) => acc + x, 0);
console.log("Filter evens, map *3, reduce sum:", result3); // 36

// ============================================
// 6. PROMISE QUESTIONS
// ============================================
console.log("\n--- Q6: Promises ---");

console.log("Start");

Promise.resolve("Promise resolved")
  .then(result => {
    console.log(result);
    return "Next promise";
  })
  .then(result => {
    console.log(result);
  });

setTimeout(() => {
  console.log("Timeout");
}, 0);

console.log("End");

// Order: Start, End, Promise resolved, Next promise, Timeout
// (Promises have higher priority than setTimeout - microtask queue)

// ============================================
// 7. COMMON CODING CHALLENGES
// ============================================
console.log("\n--- Q7: Coding Challenges ---");

// Challenge 1: Check if string is palindrome
function isPalindrome(str) {
  const cleaned = str.toLowerCase().replace(/[^a-z0-9]/g, '');
  return cleaned === cleaned.split('').reverse().join('');
}
console.log("Is 'A man, a plan, a canal: Panama' palindrome?", 
  isPalindrome("A man, a plan, a canal: Panama")); // true

// Challenge 2: Find duplicates
function findDuplicates(arr) {
  return [...new Set(arr.filter(item => arr.indexOf(item) !== arr.lastIndexOf(item)))];
}
console.log("Duplicates in [1,2,2,3,3,3,4]:", findDuplicates([1,2,2,3,3,3,4])); // [2, 3]

// Challenge 3: Reverse words
function reverseWords(str) {
  return str
    .trim()
    .split(/\s+/)
    .reverse()
    .join(' ');
}
console.log("Reverse 'Hello   World':", reverseWords('Hello   World')); // "World Hello"

// Challenge 4: Remove duplicates (keep order)
function removeDuplicates(arr) {
  return [...new Set(arr)];
}
console.log("Remove duplicates [1,2,2,3,1,4]:", removeDuplicates([1,2,2,3,1,4])); // [1, 2, 3, 4]

// Challenge 5: Flatten array
function flattenArray(arr) {
  return arr.flat(Infinity);
}
console.log("Flatten [1,[2,[3,[4]]]]:", flattenArray([1,[2,[3,[4]]]])); // [1, 2, 3, 4]

// ============================================
// 8. OBJECT MANIPULATION
// ============================================
console.log("\n--- Q8: Object Manipulation ---");

// Challenge 1: Deep clone
function deepClone(obj) {
  if (obj === null || typeof obj !== 'object') return obj;
  if (Array.isArray(obj)) return obj.map(deepClone);
  
  const cloned = {};
  for (let key in obj) {
    if (obj.hasOwnProperty(key)) {
      cloned[key] = deepClone(obj[key]);
    }
  }
  return cloned;
}

const original = { a: 1, b: { c: 2 } };
const cloned = deepClone(original);
cloned.b.c = 99;
console.log("Original after clone modified:", original.b.c); // 2 (not affected)

// Challenge 2: Merge objects deeply
function mergeDeep(obj1, obj2) {
  const result = { ...obj1 };
  for (let key in obj2) {
    if (obj2[key] && typeof obj2[key] === 'object' && !Array.isArray(obj2[key])) {
      result[key] = mergeDeep(result[key] || {}, obj2[key]);
    } else {
      result[key] = obj2[key];
    }
  }
  return result;
}

const merged = mergeDeep(
  { a: 1, b: { c: 2 } },
  { b: { d: 3 }, e: 4 }
);
console.log("Merged objects:", merged); // { a: 1, b: { c: 2, d: 3 }, e: 4 }

// ============================================
// 9. FUNCTIONAL PROGRAMMING
// ============================================
console.log("\n--- Q9: Functional Programming ---");

// Challenge: Create pipe function
function pipe(...fns) {
  return function(value) {
    return fns.reduce((acc, fn) => fn(acc), value);
  };
}

const addOne = x => x + 1;
const double = x => x * 2;
const square = x => x * x;

const result4 = pipe(addOne, double, square)(3);
console.log("pipe(addOne, double, square)(3):", result4); // ((3+1)*2)^2 = 64

// Challenge: Create debounce function
function debounce(fn, delay) {
  let timeoutId;
  return function(...args) {
    clearTimeout(timeoutId);
    timeoutId = setTimeout(() => {
      fn(...args);
    }, delay);
  };
}

// Challenge: Create throttle function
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

// ============================================
// 10. THIS AND ARROW FUNCTIONS
// ============================================
console.log("\n--- Q10: This and Arrow Functions ---");

const person = {
  name: "John",
  age: 30,
  greet: function() {
    console.log("Regular function - this.name:", this.name);
  },
  greetArrow: () => {
    console.log("Arrow function - this:", this); // Window/global
  },
  nested: function() {
    const regularFunc = function() {
      console.log("Nested regular - this:", this); // undefined/window
    };
    const arrowFunc = () => {
      console.log("Nested arrow - this.name:", this.name); // "John"
    };
    regularFunc();
    arrowFunc();
  }
};

person.greet();        // Regular function - this.name: John
person.greetArrow();   // Arrow function - this: Window/global object
person.nested();       // Shows this binding differences

// ============================================
// 11. SPREAD AND REST
// ============================================
console.log("\n--- Q11: Spread and Rest ---");

// Rest in function
function sum(...numbers) {
  return numbers.reduce((a, b) => a + b, 0);
}
console.log("sum(1, 2, 3, 4):", sum(1, 2, 3, 4)); // 10

// Spread in array
const arr1 = [1, 2, 3];
const arr2 = [...arr1, 4, 5];
console.log("Spread array:", arr2); // [1, 2, 3, 4, 5]

// Spread in object
const obj2 = { a: 1, b: 2 };
const obj3 = { ...obj2, c: 3 };
console.log("Spread object:", obj3); // { a: 1, b: 2, c: 3 }

// ============================================
// 12. DESTRUCTURING
// ============================================
console.log("\n--- Q12: Destructuring ---");

// Array destructuring
const [first, second, ...rest] = [1, 2, 3, 4, 5];
console.log("Array destructure - first:", first, "rest:", rest); // 1, [3, 4, 5]

// Object destructuring
const { name: personName, age: personAge } = { name: "Alice", age: 25 };
console.log("Object destructure:", personName, personAge); // Alice, 25

// Function parameter destructuring
function printUser({ name, age = 18 }) {
  console.log(`${name} is ${age} years old`);
}
printUser({ name: "Bob" }); // Bob is 18 years old

console.log("\n=== END OF INTERVIEW QUESTIONS ===");
