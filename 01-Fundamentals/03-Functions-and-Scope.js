// ============================================
// 03. FUNCTIONS AND SCOPE
// ============================================

console.log("=== FUNCTIONS AND SCOPE ===\n");

// ============================================
// 1. FUNCTION DECLARATION
// ============================================
console.log("--- Function Declaration ---");

function greet(name) {
  return `Hello, ${name}!`;
}

console.log(greet("Alice")); // "Hello, Alice!"

// Hoisting: function declarations are hoisted
console.log(add(5, 3)); // 8 (works before declaration!)

function add(a, b) {
  return a + b;
}

// ============================================
// 2. FUNCTION EXPRESSION
// ============================================
console.log("\n--- Function Expression ---");

const subtract = function(a, b) {
  return a - b;
};

console.log(subtract(10, 3)); // 7

// Anonymous function
const multiply = function(a, b) {
  return a * b;
};

// Named function expression
const divide = function divideFunc(a, b) {
  return a / b;
};

console.log(multiply(4, 5)); // 20

// ============================================
// 3. ARROW FUNCTIONS
// ============================================
console.log("\n--- Arrow Functions ---");

// Multiple parameters
const sum = (a, b) => {
  return a + b;
};
console.log(sum(2, 3)); // 5

// Single parameter (parentheses optional)
const square = x => x * x;
console.log(square(5)); // 25

// No parameters
const greetWorld = () => "Hello, World!";
console.log(greetWorld()); // "Hello, World!"

// Concise body (implicit return)
const multiply2 = (a, b) => a * b;
console.log(multiply2(3, 4)); // 12

// ============================================
// 4. DEFAULT PARAMETERS
// ============================================
console.log("\n--- Default Parameters ---");

function welcome(name = "Guest", greeting = "Welcome") {
  return `${greeting}, ${name}!`;
}

console.log(welcome());                    // "Welcome, Guest!"
console.log(welcome("John"));              // "Welcome, John!"
console.log(welcome("Alice", "Hi"));       // "Hi, Alice!"

// ============================================
// 5. REST PARAMETERS
// ============================================
console.log("\n--- Rest Parameters ---");

function printAll(...items) {
  console.log("Items:", items);
  console.log("Count:", items.length);
}

printAll(1, 2, 3, 4, 5);

// Rest in middle position
function sumNumbers(first, ...rest) {
  console.log("First:", first);
  console.log("Rest:", rest);
  return rest.reduce((sum, n) => sum + n, first);
}

console.log("Sum:", sumNumbers(10, 1, 2, 3)); // 16

// ============================================
// 6. SPREAD OPERATOR
// ============================================
console.log("\n--- Spread Operator ---");

// Spread in function call
const numbers = [1, 2, 3];
console.log(Math.max(...numbers)); // 3

// Spread in array
const arr1 = [1, 2, 3];
const arr2 = [4, 5, 6];
const combined = [...arr1, ...arr2];
console.log("Combined array:", combined); // [1, 2, 3, 4, 5, 6]

// Spread in object
const user1 = { name: "John", age: 30 };
const user2 = { ...user1, city: "NYC" };
console.log("Spread object:", user2); // { name: 'John', age: 30, city: 'NYC' }

// ============================================
// 7. FUNCTION SCOPE
// ============================================
console.log("\n--- Function Scope ---");

let globalVar = "global";

function scopeExample() {
  let functionVar = "function";
  
  function innerFunc() {
    let innerVar = "inner";
    console.log("Inner can access all:", globalVar, functionVar, innerVar);
  }
  
  innerFunc();
  // console.log(innerVar); // Error: undefined
}

scopeExample();
// console.log(functionVar); // Error: undefined

// ============================================
// 8. BLOCK SCOPE (let vs var)
// ============================================
console.log("\n--- Block Scope ---");

if (true) {
  var varVariable = "var";
  let letVariable = "let";
  const constVariable = "const";
}

console.log("var is accessible:", varVariable); // "var" (function-scoped)
// console.log(letVariable); // Error (block-scoped)
// console.log(constVariable); // Error (block-scoped)

// ============================================
// 9. HOISTING
// ============================================
console.log("\n--- Hoisting ---");

// Function hoisting works
console.log("Function result:", hoistedFunc()); // Works!

function hoistedFunc() {
  return "This function is hoisted";
}

// Variable hoisting with var (initialized to undefined)
console.log("Before declaration, x:", x); // undefined (hoisted but not initialized)
var x = 5;
console.log("After declaration, x:", x); // 5

// let and const are hoisted but not initialized (Temporal Dead Zone)
// console.log(y); // Error: Cannot access 'y' before initialization
let y = 10;

// ============================================
// 10. CLOSURE
// ============================================
console.log("\n--- Closure ---");

function makeCounter() {
  let count = 0; // Private variable
  
  return function() {
    count++;
    return count;
  };
}

const counter = makeCounter();
console.log("Counter:", counter()); // 1
console.log("Counter:", counter()); // 2
console.log("Counter:", counter()); // 3

// Another example
function createMultiplier(factor) {
  return function(number) {
    return number * factor;
  };
}

const double = createMultiplier(2);
const triple = createMultiplier(3);

console.log("Double 5:", double(5));   // 10
console.log("Triple 5:", triple(5));   // 15

// ============================================
// 11. HIGHER-ORDER FUNCTIONS
// ============================================
console.log("\n--- Higher-Order Functions ---");

// Function that returns a function
function createAdder(x) {
  return function(y) {
    return x + y;
  };
}

const add5 = createAdder(5);
console.log("add5(3):", add5(3)); // 8

// Function that takes a function
function performOperation(a, b, operation) {
  return operation(a, b);
}

const result = performOperation(10, 5, (a, b) => a - b);
console.log("Operation result:", result); // 5

// ============================================
// 12. ARROW FUNCTIONS AND 'THIS'
// ============================================
console.log("\n--- Arrow Functions and 'this' ---");

const obj = {
  name: "Object",
  regularFunc: function() {
    console.log("Regular function 'this':", this.name); // "Object"
  },
  arrowFunc: () => {
    console.log("Arrow function 'this':", this); // Window/global
  }
};

obj.regularFunc(); // "Object"
obj.arrowFunc();   // Window/global (not bound)

// ============================================
// 13. FUNCTION METHODS
// ============================================
console.log("\n--- Function Methods ---");

const person = {
  name: "John",
  age: 30,
  greet: function() {
    return `Hi, I'm ${this.name}`;
  }
};

console.log(person.greet()); // "Hi, I'm John"

// call() - invoke function with specific this
function introduce(greeting) {
  return `${greeting}, I'm ${this.name}`;
}

console.log(introduce.call(person, "Hello")); // "Hello, I'm John"

// apply() - like call but takes array of arguments
console.log(introduce.apply(person, ["Hey"])); // "Hey, I'm John"

// bind() - creates new function with bound this
const boundIntroduce = introduce.bind(person);
console.log(boundIntroduce("Howdy")); // "Howdy, I'm John"

// ============================================
// 14. PURE FUNCTIONS
// ============================================
console.log("\n--- Pure Functions ---");

// Pure function (same input → same output, no side effects)
const pureAdd = (a, b) => a + b;
console.log("Pure function:", pureAdd(2, 3)); // 5 (always)

// Impure function (depends on external state)
let globalMultiplier = 2;
const impureMultiply = (a) => a * globalMultiplier;
console.log("Impure result 1:", impureMultiply(5)); // 10
globalMultiplier = 3;
console.log("Impure result 2:", impureMultiply(5)); // 15 (different!)

// ============================================
// INTERVIEW QUESTIONS WITH DETAILED ANSWERS
// ============================================
console.log("\n=== INTERVIEW QUESTIONS WITH DETAILED ANSWERS ===");
console.log(`
Q1: What's the difference between function declaration and expression?
A:
  - Declaration: Hoisted completely (can call before defining)
    console.log(greet()); // Works! Returns 'Hello'
    function greet() { return 'Hello'; }
    Characteristics:
    - Hoisted to top of scope
    - Can be called before definition
    - Named and must have function name
    - Cannot be used in conditionals
  - Expression: NOT hoisted (with var, hoisted as undefined)
    const greet = function() { return 'Hello'; };
    // console.log(greet()); // Error: Cannot access before initialization
    const greet2 = () => 'Hello'; // Arrow function
    Characteristics:
    - Not hoisted (or hoisted as undefined if var)
    - Variable must be defined before use
    - Can be anonymous
    - Can be used conditionally
    - More flexible (can assign to variables, pass as args)
  - Best practice: Use declarations for main functions, expressions for callbacks

Q2: What is a closure?
A:
  - A function that has access to variables from its outer scope
  - Continues to have access even after the outer function returns
  - Every function forms a closure around its lexical environment
  Example:
    function outer(x) {
      return function inner() {
        return x; // Accesses outer's x even after outer returns
      };
    }
    const fn = outer(10);
    console.log(fn()); // 10 (x is remembered)
  - Use cases:
    1. Data privacy: Protect variables from external access
    2. Function factories: Create customized functions
    3. Event handlers: Remember data across events
    4. Module pattern: Create modules with private and public methods
  - Every function closure maintains reference to its scope chain

Q3: How are arrow functions different?
A:
  - Don't have their own 'this'
    const obj = {
      name: 'John',
      regular: function() { console.log(this.name); }, // 'John'
      arrow: () => { console.log(this); } // window/global
    };
    obj.regular(); // Works: 'John'
    obj.arrow(); // window/global object
  - Don't have 'arguments' object
    const fn = () => arguments[0]; // ReferenceError
    const fn2 = function() { return arguments[0]; }; // Works
  - Cannot be used as constructors
    const Arrow = () => {};
    new Arrow(); // TypeError: Arrow is not a constructor
    function Regular() {}
    new Regular(); // Works fine
  - Concise syntax
    const add = (a, b) => a + b; // Implicit return
  - Cannot use generators (no * syntax)
  - Bind/call/apply won't change their 'this'
    const fn = () => this.x;
    fn.call({x: 5}); // Still won't use {x: 5} as this

Q4: What's the difference between call, apply, and bind?
A:
  - All used to explicitly set 'this' context
  - call(thisArg, arg1, arg2, ...)
    const obj = { x: 10 };
    function add(a, b) { return this.x + a + b; }
    add.call(obj, 1, 2); // 13 (executes immediately)
  - apply(thisArg, [arg1, arg2, ...])
    add.apply(obj, [1, 2]); // 13 (executes immediately, args as array)
    Use case: Math.max.apply(null, [1, 2, 3, 4, 5]); // 5
  - bind(thisArg, arg1, arg2, ...)
    const boundAdd = add.bind(obj, 1); // Returns new function
    boundAdd(2); // 13 (executes when called, not immediately)
    const boundAdd2 = add.bind(obj); // Partial application
    boundAdd2(1, 2); // 13
  Summary:
    call: Execute now, args individually
    apply: Execute now, args as array
    bind: Return new function with bound this, execute later
  Partial application with bind:
    const multiply = (a, b) => a * b;
    const double = multiply.bind(null, 2);
    double(5); // 10

Q5: What is hoisting?
A:
  - Variables and functions are moved to top of their scope
  - Var and function declarations are hoisted
  - Let and const are hoisted but not initialized (TDZ)
  Example 1 - Function declaration (fully hoisted):
    console.log(greet()); // 'Hello' - works!
    function greet() { return 'Hello'; }
  Example 2 - Var (hoisted as undefined):
    console.log(x); // undefined (not error!)
    var x = 5;
    console.log(x); // 5
    // Equivalent to:
    // var x; // Declaration hoisted
    // console.log(x); // undefined
    // x = 5; // Assignment not hoisted
  Example 3 - Let/Const (Temporal Dead Zone)
    console.log(y); // ReferenceError
    let y = 5;
    // y is hoisted but in TDZ until declaration reached
  Example 4 - Function expression (not hoisted)
    console.log(fn()); // Error: fn is not a function
    var fn = function() { return 'hello'; };
  - Function hoisting happens before variable hoisting
  - Hoisting is source of many bugs - use const/let and declare before use

Q6: What is a pure function?
A:
  - Returns same output for same input (predictable)
  - Has no side effects (doesn't modify external state)
  Example of PURE function:
    const add = (a, b) => a + b; // Always returns same result
  Example of IMPURE function:
    let globalCounter = 0;
    const increment = () => globalCounter++; // Modifies external state
  Example of IMPURE (depends on external state):
    let multiplier = 2;
    const multiply = (x) => x * multiplier; // Result changes if multiplier changes
    const result1 = multiply(5); // 10
    multiplier = 3;
    const result2 = multiply(5); // 15 (different result!)
  Side effects to avoid:
    - Modifying arguments
    - Using global variables
    - Performing I/O (console.log, API calls)
    - Mutating external state
    - Using Math.random() or Date.now()
  Benefits of pure functions:
    - Testable
    - Reusable
    - Parallelizable
    - Cacheable (memoization)
    - Easy to reason about
  Functional programming emphasizes pure functions

Q7: What's the difference between rest and spread?
A:
  - Rest (...): Collects multiple arguments into array
    function sum(...numbers) { // numbers is array
      return numbers.reduce((a, b) => a + b, 0);
    }
    sum(1, 2, 3); // 6 (1,2,3 collected into array)
    Use cases:
      - Collect function arguments
      - Get remaining array elements
      const [first, ...rest] = [1, 2, 3, 4];
      // first = 1, rest = [2, 3, 4]
  - Spread (...): Expands array or object into individual elements
    const arr = [1, 2, 3];
    const arr2 = [0, ...arr, 4]; // [0, 1, 2, 3, 4]
    const obj1 = { a: 1 };
    const obj2 = { ...obj1, b: 2 }; // { a: 1, b: 2 }
    Use cases:
      - Copy arrays/objects
      - Combine arrays
      - Pass array elements as function arguments
      const max = Math.max(...[1, 2, 3, 4, 5]); // 5
  - Both use same ... syntax but context determines meaning:
    Rest: left side of = or in parameters
    Spread: right side of = or in function call
  - Rest must be last parameter
  - Can only have one rest parameter per function
`);
