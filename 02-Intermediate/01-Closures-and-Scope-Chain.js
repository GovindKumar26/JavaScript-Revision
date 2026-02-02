// ============================================
// INTERMEDIATE: CLOSURES AND SCOPE CHAIN
// ============================================

console.log("=== CLOSURES AND SCOPE CHAIN ===\n");

// ============================================
// 1. LEXICAL SCOPE
// ============================================
console.log("--- Lexical Scope ---");

let global = "global";

function outer() {
  let outerVar = "outer";
  
  function inner() {
    let innerVar = "inner";
    console.log("Inner function can access:");
    console.log("  - innerVar:", innerVar);
    console.log("  - outerVar:", outerVar);
    console.log("  - global:", global);
  }
  
  inner();
}

outer();

// ============================================
// 2. CLOSURE MECHANISM
// ============================================
console.log("\n--- Closure Mechanism ---");

function createSecureCounter() {
  let count = 0; // Private variable - enclosed in closure
  
  return {
    increment() {
      return ++count;
    },
    decrement() {
      return --count;
    },
    getCount() {
      return count;
    }
  };
}

const counter = createSecureCounter();
console.log(counter.increment()); // 1
console.log(counter.increment()); // 2
console.log(counter.decrement()); // 1
console.log(counter.getCount());  // 1
console.log("count in global:", typeof count); // undefined (protected!)

// ============================================
// 3. MODULE PATTERN
// ============================================
console.log("\n--- Module Pattern ---");

const calculator = (function() {
  // Private variables
  let lastResult = 0;
  
  // Private function
  function logOperation(op, a, b, result) {
    console.log(`${a} ${op} ${b} = ${result}`);
  }
  
  // Public API (exposed)
  return {
    add(a, b) {
      lastResult = a + b;
      logOperation('+', a, b, lastResult);
      return lastResult;
    },
    subtract(a, b) {
      lastResult = a - b;
      logOperation('-', a, b, lastResult);
      return lastResult;
    },
    getLastResult() {
      return lastResult;
    }
  };
})();

calculator.add(5, 3);
calculator.subtract(10, 4);
console.log("Last result:", calculator.getLastResult()); // 6
// console.log(logOperation); // Error: not in public API

// ============================================
// 4. PARTIAL APPLICATION & CURRYING
// ============================================
console.log("\n--- Partial Application & Currying ---");

// Partial application
function multiply(a, b, c) {
  return a * b * c;
}

function partial(fn, ...args) {
  return function(...moreArgs) {
    return fn(...args, ...moreArgs);
  };
}

const multiplyBy2 = partial(multiply, 2);
console.log("multiplyBy2(3, 4):", multiplyBy2(3, 4)); // 24

// Currying (convert function to chain of single-arg functions)
function curry(fn) {
  return function curried(...args) {
    if (args.length >= fn.length) {
      return fn(...args);
    } else {
      return function(...moreArgs) {
        return curried(...args, ...moreArgs);
      };
    }
  };
}

function add3(a, b, c) {
  return a + b + c;
}

const curriedAdd = curry(add3);
console.log("Curried - step 1:", curriedAdd(1));     // returns function
console.log("Curried - step 2:", curriedAdd(1)(2));  // returns function
console.log("Curried - step 3:", curriedAdd(1)(2)(3)); // 6

// ============================================
// 5. FUNCTION COMPOSITION
// ============================================
console.log("\n--- Function Composition ---");

const square = x => x * x;
const addOne = x => x + 1;
const double = x => x * 2;

// Manual composition
const result1 = double(addOne(square(3)));
console.log("Manual composition (3):", result1); // ((3^2 + 1) * 2) = 20

// Compose function
function compose(...fns) {
  return function(x) {
    return fns.reduceRight((acc, fn) => fn(acc), x);
  };
}

const composed = compose(double, addOne, square);
console.log("Function composition (3):", composed(3)); // 20

// Pipe (left-to-right, easier to read)
function pipe(...fns) {
  return function(x) {
    return fns.reduce((acc, fn) => fn(acc), x);
  };
}

const piped = pipe(square, addOne, double);
console.log("Function pipe (3):", piped(3)); // 20

// ============================================
// 6. MEMOIZATION
// ============================================
console.log("\n--- Memoization ---");

function memoize(fn) {
  const cache = {};
  
  return function(...args) {
    const key = JSON.stringify(args);
    
    if (key in cache) {
      console.log(`Returning cached result for ${key}`);
      return cache[key];
    }
    
    console.log(`Computing result for ${key}`);
    const result = fn(...args);
    cache[key] = result;
    return result;
  };
}

const expensiveCalculation = (n) => {
  let result = 1;
  for (let i = 2; i <= n; i++) {
    result *= i;
  }
  return result;
};

const memoizedFactorial = memoize(expensiveCalculation);

console.log("First call (5):", memoizedFactorial(5));   // Computed
console.log("Second call (5):", memoizedFactorial(5));  // Cached
console.log("First call (6):", memoizedFactorial(6));   // Computed

// ============================================
// 7. IMMEDIATELY INVOKED FUNCTION EXPRESSION (IIFE)
// ============================================
console.log("\n--- IIFE ---");

// Basic IIFE
(function() {
  const localVar = "This is local to IIFE";
  console.log(localVar);
})();

// IIFE with parameter
(function(name) {
  console.log(`Hello from IIFE, ${name}`);
})("World");

// Arrow IIFE
(() => {
  const secret = "Secret inside IIFE";
  console.log(secret);
})();

// IIFE for data privacy
const app = (function() {
  let privateState = { count: 0 };
  
  return {
    increment() {
      privateState.count++;
      return privateState.count;
    },
    getCount() {
      return privateState.count;
    }
  };
})();

console.log(app.increment()); // 1
console.log(app.increment()); // 2

// ============================================
// 8. CALLBACK FUNCTIONS
// ============================================
console.log("\n--- Callback Functions ---");

function processData(data, callback) {
  console.log("Processing:", data);
  const result = data * 2;
  callback(result);
}

function handleResult(result) {
  console.log("Result received:", result);
}

processData(5, handleResult);

// Inline callback
processData(10, (result) => {
  console.log("Inline callback result:", result);
});

// ============================================
// 9. CALLBACK HELL (Pyramid of Doom)
// ============================================
console.log("\n--- Callback Hell ---");

function simulateAsync(value, delay, callback) {
  setTimeout(() => {
    console.log("Async operation returned:", value);
    callback(value);
  }, delay);
}

// This creates callback hell (hard to read)
// simulateAsync(1, 100, (result1) => {
//   simulateAsync(result1 + 1, 100, (result2) => {
//     simulateAsync(result2 + 1, 100, (result3) => {
//       console.log("Final result:", result3);
//     });
//   });
// });

// Better to use Promises or async/await

// ============================================
// 10. SCOPE CHAIN AND CLOSURE IN LOOPS
// ============================================
console.log("\n--- Closure in Loops ---");

// Common mistake
const functions = [];
for (var i = 0; i < 3; i++) {
  functions.push(() => {
    console.log("var i:", i);
  });
}

console.log("Calling functions created with var:");
functions.forEach(fn => fn()); // All print 3!

// Fix with let (block scope)
const functions2 = [];
for (let i = 0; i < 3; i++) {
  functions2.push(() => {
    console.log("let i:", i);
  });
}

console.log("Calling functions created with let:");
functions2.forEach(fn => fn()); // Prints 0, 1, 2

// Fix with closure (older approach)
const functions3 = [];
for (var i = 0; i < 3; i++) {
  functions3.push((function(index) {
    return () => console.log("Closure i:", index);
  })(i));
}

console.log("Calling functions created with closure:");
functions3.forEach(fn => fn()); // Prints 0, 1, 2

// ============================================
// INTERVIEW QUESTIONS WITH DETAILED ANSWERS
// ============================================
console.log("\n=== INTERVIEW QUESTIONS WITH DETAILED ANSWERS ===");
console.log(`
Q1: What is a closure?
A: 
  - Function that has access to variables from its outer scope
  - Access persists even after the outer function returns
  - Created automatically; every function creates a closure
  Example:
    function outer(x) {
      return function inner() {
        return x * 2; // Accesses x from outer scope
      };
    }
    const fn = outer(5);
    console.log(fn()); // 10 (even though outer() already finished)
  Why it works:
    - When inner() is created, it forms closure
    - Closure remembers the environment it was created in
    - x is protected and only accessible through inner()
  Key insight: Every nested function is a closure

Q2: Why are closures useful?
A:
  1. Data Privacy (Encapsulation)
     function counter() {
       let count = 0; // Private variable
       return () => ++count;
     }
     const inc = counter();
     inc(); // 1
     inc(); // 2
     count; // ReferenceError - cannot access directly
  2. Avoiding Global Namespace Pollution
     // Without closure
     var globalCounter = 0;
     // Many variables pollute global scope
     // With closure
     const counter = (() => {
       let count = 0; // Private
       return () => ++count;
     })();
  3. Callbacks and Event Handlers
     const element = document.querySelector('#btn');
     const data = { userId: 123 };
     element.addEventListener('click', () => {
       console.log(data.userId); // Closure remembers data
     });
  4. Factory Functions
     function makeMultiplier(multiplier) {
       return (number) => number * multiplier;
     }
     const double = makeMultiplier(2);
     const triple = makeMultiplier(3);
  5. Function Decorators and Middleware

Q3: What's the difference between closure and scope?
A:
  - Scope: Region where variables can be accessed
    - Local scope: Inside function/block
    - Global scope: Everywhere
    - Function scope: Entire function
    - Block scope: let/const inside {} only
  - Closure: Function + access to variables from its outer scope
    Scope determines what variables exist
    Closure is the mechanism for accessing them
  Example showing difference:
    const x = 10; // Global scope
    function outer() {
      const y = 20; // Outer function scope
      function inner() {
        const z = 30; // Inner function scope
        console.log(x, y, z); // Access via closure
      }
      return inner;
    }
    const fn = outer();
    fn(); // Logs: 10, 20, 30
    // inner's scope includes: z
    // inner's closure includes: x, y, z
  - Think: Scope = what's available, Closure = how it stays available

Q4: Explain the Module Pattern.
A:
  - Using IIFE + closures to create modules with private/public API
  - Encapsulates code and prevents global namespace pollution
  Example:
    const calculator = (() => {
      // Private variables
      const history = [];
      
      // Private function
      const saveToHistory = (result) => {
        history.push(result);
      };
      
      // Public API
      return {
        add: (a, b) => {
          const result = a + b;
          saveToHistory(result);
          return result;
        },
        subtract: (a, b) => {
          const result = a - b;
          saveToHistory(result);
          return result;
        },
        getHistory: () => history.slice() // Return copy
      };
    })();
    
    calculator.add(5, 3); // 8
    calculator.subtract(10, 4); // 6
    calculator.getHistory(); // [8, 6]
    calculator.history; // undefined (private)
  Benefits:
    - Data privacy
    - Only expose what's needed
    - No conflicts with other code
    - Organized code structure

Q5: What is currying?
A:
  - Converting function with multiple parameters into chain of functions
  - Each function takes single argument and returns function for next argument
  Regular function:
    const add = (a, b, c) => a + b + c;
    add(1, 2, 3); // 6
  Curried version:
    const curriedAdd = (a) => (b) => (c) => a + b + c;
    curriedAdd(1)(2)(3); // 6
    
    // Partial application
    const add1 = curriedAdd(1);
    const add1and2 = add1(2);
    const result = add1and2(3); // 6
  Manual currying function:
    function curry(fn) {
      return function curried(...args) {
        if (args.length >= fn.length) {
          return fn.apply(null, args);
        } else {
          return (...nextArgs) => curried(...args, ...nextArgs);
        }
      };
    }
    const curriedAdd = curry((a, b, c) => a + b + c);
    curriedAdd(1)(2)(3); // 6
    curriedAdd(1, 2)(3); // 6 (flexible)
  Benefits:
    - Partial application
    - Function reuse
    - Better composition
    - Cleaner code for some patterns

Q6: What is function composition?
A:
  - Creating new function by combining multiple functions
  - Output of one function becomes input to next
  Example:
    const add5 = (x) => x + 5;
    const multiply2 = (x) => x * 2;
    
    // Manual composition
    const result = multiply2(add5(3)); // multiply2(8) = 16
  Compose function (right-to-left):
    const compose = (...fns) => (x) => 
      fns.reduceRight((val, fn) => fn(val), x);
    
    const addThenMultiply = compose(multiply2, add5);
    addThenMultiply(3); // 16
    // add5(3) = 8, then multiply2(8) = 16
  Pipe function (left-to-right):
    const pipe = (...fns) => (x) => 
      fns.reduce((val, fn) => fn(val), x);
    
    const addThenMultiply = pipe(add5, multiply2);
    addThenMultiply(3); // 16
    // add5(3) = 8, then multiply2(8) = 16
  Benefits:
    - Reusable functions
    - Cleaner code
    - Testable individual functions
    - Declarative style
  Real-world example:
    const getUsers = pipe(fetchUsers, filterActive, sortByName, formatOutput);

Q7: What is memoization?
A:
  - Caching function results based on input arguments
  - Avoids redundant calculations for same inputs
  - Performance optimization technique
  Example without memoization:
    function fibonacci(n) {
      if (n <= 1) return n;
      return fibonacci(n - 1) + fibonacci(n - 2); // Recalculates many times
    }
    fibonacci(10); // 55 but calculates fibonacci(5) many times
  With memoization:
    function memoize(fn) {
      const cache = {};
      return (...args) => {
        const key = JSON.stringify(args);
        if (key in cache) {
          return cache[key]; // Return cached result
        }
        const result = fn(...args);
        cache[key] = result;
        return result;
      };
    }
    const memoizedFib = memoize((n) => {
      if (n <= 1) return n;
      return memoizedFib(n - 1) + memoizedFib(n - 2);
    });
    memoizedFib(10); // Much faster - calculations cached
  When to use:
    - Expensive calculations
    - Pure functions (same input = same output)
    - Frequently called with same arguments
    - NOT for functions with side effects
  Trade-off:
    + Much faster for repeated calls
    - Uses more memory to store cache
    - Cache grows over time
`);
