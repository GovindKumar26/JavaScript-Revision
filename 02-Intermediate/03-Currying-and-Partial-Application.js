// ============================================
// CURRYING AND PARTIAL APPLICATION
// ============================================

console.log("=== CURRYING AND PARTIAL APPLICATION ===\n");

// ============================================
// 1. WHAT IS CURRYING?
// ============================================
console.log("--- What is Currying? ---");

// Normal function (takes all arguments at once)
function addNormal(a, b, c) {
  return a + b + c;
}
console.log("Normal function:", addNormal(1, 2, 3)); // 6

// Curried function (takes one argument at a time)
function addCurried(a) {
  return function(b) {
    return function(c) {
      return a + b + c;
    };
  };
}

console.log("Curried function:", addCurried(1)(2)(3)); // 6

// Arrow function version (more concise)
const addCurriedArrow = a => b => c => a + b + c;
console.log("Arrow curried:", addCurriedArrow(1)(2)(3)); // 6

console.log(`
Currying transforms: f(a, b, c) → f(a)(b)(c)
Each function takes exactly ONE argument and returns a new function
`);

// ============================================
// 2. PARTIAL APPLICATION
// ============================================
console.log("\n--- Partial Application ---");

// Curried function allows partial application
const add1 = addCurriedArrow(1);        // Fix first arg
console.log("add1:", typeof add1);        // function

const add1And2 = add1(2);                 // Fix second arg
console.log("add1And2:", typeof add1And2); // function

const result = add1And2(3);               // Provide last arg
console.log("Final result:", result);     // 6

// Creating specialized functions
const add5 = addCurriedArrow(5);
console.log("5 + 2 + 3 =", add5(2)(3));   // 10
console.log("5 + 10 + 20 =", add5(10)(20)); // 35

console.log(`
Partial application: Pre-filling some arguments
Creates specialized functions from general ones
`);

// ============================================
// 3. CURRYING VS PARTIAL APPLICATION
// ============================================
console.log("\n--- Currying vs Partial Application ---");

// CURRYING: Always one argument at a time
const multiply = a => b => c => a * b * c;
console.log("Currying (one at a time):", multiply(2)(3)(4)); // 24

// PARTIAL APPLICATION: Can fix multiple arguments
function partialMultiply(a, b) {
  return function(c) {
    return a * b * c;
  };
}
console.log("Partial (multiple at once):", partialMultiply(2, 3)(4)); // 24

console.log(`
Key Difference:
- Currying: f(a, b, c) → f(a)(b)(c) (always single args)
- Partial: f(a, b, c) → f(a, b)(c) (can group args)
Both use closures to remember arguments
`);

// ============================================
// 4. GENERIC CURRY FUNCTION
// ============================================
console.log("\n--- Generic Curry Function ---");

function curry(fn) {
  return function curried(...args) {
    // If we have enough args, call the function
    if (args.length >= fn.length) {
      return fn.apply(this, args);
    } else {
      // Otherwise, return a function that takes more args
      return function(...nextArgs) {
        return curried.apply(this, args.concat(nextArgs));
      };
    }
  };
}

// Test with various functions
function sum3(a, b, c) {
  return a + b + c;
}

const curriedSum = curry(sum3);

console.log("All at once:", curriedSum(1, 2, 3));     // 6
console.log("One at a time:", curriedSum(1)(2)(3));   // 6
console.log("Mixed:", curriedSum(1, 2)(3));           // 6
console.log("Mixed:", curriedSum(1)(2, 3));           // 6

// Another example
function greet(greeting, name, punctuation) {
  return `${greeting}, ${name}${punctuation}`;
}

const curriedGreet = curry(greet);

console.log("\nGreeting examples:");
console.log(curriedGreet("Hello")("World")("!")); // "Hello, World!"
console.log(curriedGreet("Hi", "Alice")(".")); // "Hi, Alice."

const sayHello = curriedGreet("Hello");
console.log(sayHello("Bob")("!")); // "Hello, Bob!"

const sayHelloToJohn = sayHello("John");
console.log(sayHelloToJohn(".")); // "Hello, John."
console.log(sayHelloToJohn("!")); // "Hello, John!"

// ============================================
// 5. REAL-WORLD USE CASES
// ============================================
console.log("\n--- Real-World Use Cases ---");

// Use Case 1: Event Handlers with Parameters
console.log("\n1. Event Handlers:");

const handleClick = (id) => (event) => {
  console.log(`  Clicked item ${id}`);
  // In real code: event.preventDefault(), etc.
};

// Simulate attaching event handlers
console.log("  Attaching handlers to buttons:");
const handler1 = handleClick(1);
const handler2 = handleClick(2);
const handler3 = handleClick(3);
console.log("  button1.onclick = handleClick(1)");
console.log("  button2.onclick = handleClick(2)");
console.log("  button3.onclick = handleClick(3)");

// Simulate clicks
console.log("\n  Simulating clicks:");
handler1({ type: 'click' });
handler2({ type: 'click' });
handler3({ type: 'click' });

// Use Case 2: Logging with Context
console.log("\n2. Logging with Context:");

const log = (level) => (module) => (message) => {
  const timestamp = new Date().toISOString();
  console.log(`  [${timestamp}] [${level}] [${module}] ${message}`);
};

const logError = log("ERROR");
const logErrorAuth = logError("Auth");
const logErrorDB = logError("Database");

logErrorAuth("User not found");
logErrorDB("Connection timeout");

const logInfo = log("INFO");
const logInfoServer = logInfo("Server");
logInfoServer("Server started on port 3000");

// Use Case 3: Calculation Pipelines
console.log("\n3. Calculation Pipelines:");

const discount = (percent) => (price) => price * (1 - percent / 100);
const tax = (percent) => (price) => price * (1 + percent / 100);

const apply10PercentDiscount = discount(10);
const apply20PercentTax = tax(20);

let price = 100;
console.log(`  Original price: $${price}`);
price = apply10PercentDiscount(price);
console.log(`  After 10% discount: $${price}`);
price = apply20PercentTax(price);
console.log(`  After 20% tax: $${price}`);

// Use Case 4: API Client Builder
console.log("\n4. API Client Builder:");

const apiCall = (baseUrl) => (endpoint) => (method) => (data) => {
  const url = `${baseUrl}${endpoint}`;
  console.log(`  API Call: ${method} ${url}`);
  if (data) console.log(`  Data:`, data);
  return `Response from ${url}`;
};

const myApi = apiCall("https://api.example.com");
const usersEndpoint = myApi("/users");
const getUsers = usersEndpoint("GET");
const postUser = usersEndpoint("POST");

console.log(getUsers(null));
console.log(postUser({ name: "John", email: "john@example.com" }));

// Use Case 5: Validation Pipeline
console.log("\n5. Validation Pipeline:");

const validate = (fieldName) => (validator) => (value) => {
  const isValid = validator(value);
  return {
    field: fieldName,
    value: value,
    valid: isValid,
    message: isValid ? "Valid" : `${fieldName} is invalid`
  };
};

const validateEmail = validate("email");
const validatePassword = validate("password");

const isValidEmail = (email) => email.includes("@");
const isValidPassword = (password) => password.length >= 8;

const emailValidator = validateEmail(isValidEmail);
const passwordValidator = validatePassword(isValidPassword);

console.log("  ", emailValidator("user@example.com"));
console.log("  ", emailValidator("invalid-email"));
console.log("  ", passwordValidator("secret123"));
console.log("  ", passwordValidator("short"));

// ============================================
// 6. CURRYING WITH ARRAY METHODS
// ============================================
console.log("\n--- Currying with Array Methods ---");

// Curried map
const map = (fn) => (array) => array.map(fn);

const double = x => x * 2;
const square = x => x * x;

const doubleAll = map(double);
const squareAll = map(square);

console.log("Original:", [1, 2, 3, 4]);
console.log("Doubled:", doubleAll([1, 2, 3, 4]));
console.log("Squared:", squareAll([1, 2, 3, 4]));

// Curried filter
const filter = (predicate) => (array) => array.filter(predicate);

const isEven = x => x % 2 === 0;
const isPositive = x => x > 0;

const filterEven = filter(isEven);
const filterPositive = filter(isPositive);

console.log("\nFiltering [-2, -1, 0, 1, 2, 3, 4]:");
console.log("Even numbers:", filterEven([-2, -1, 0, 1, 2, 3, 4]));
console.log("Positive numbers:", filterPositive([-2, -1, 0, 1, 2, 3, 4]));

// Curried reduce
const reduce = (fn) => (initial) => (array) => array.reduce(fn, initial);

const sum = (a, b) => a + b;
const sumAll = reduce(sum)(0);

console.log("\nSum of [1, 2, 3, 4, 5]:", sumAll([1, 2, 3, 4, 5]));

// ============================================
// 7. FUNCTION COMPOSITION WITH CURRYING
// ============================================
console.log("\n--- Function Composition with Currying ---");

// Compose function
const compose = (...fns) => (x) => 
  fns.reduceRight((acc, fn) => fn(acc), x);

// Pipe function (left-to-right)
const pipe = (...fns) => (x) => 
  fns.reduce((acc, fn) => fn(acc), x);

// Build a processing pipeline
const addOne = x => x + 1;
const multiplyByTwo = x => x * 2;
const subtractThree = x => x - 3;

const process1 = pipe(
  addOne,           // 5 + 1 = 6
  multiplyByTwo,    // 6 * 2 = 12
  subtractThree     // 12 - 3 = 9
);

console.log("Pipe (5):", process1(5)); // 9

const process2 = compose(
  subtractThree,    // Last: x - 3
  multiplyByTwo,    // Then: x * 2
  addOne            // First: x + 1
);

console.log("Compose (5):", process2(5)); // 9 (same result)

// Complex example: Data processing
const users = [
  { name: "Alice", age: 25, active: true },
  { name: "Bob", age: 30, active: false },
  { name: "Charlie", age: 35, active: true },
  { name: "David", age: 28, active: true }
];

const prop = (key) => (obj) => obj[key];
const filterBy = (key) => (value) => (array) => 
  array.filter(item => item[key] === value);
const mapBy = (key) => (array) => 
  array.map(item => item[key]);

const getActiveUserNames = pipe(
  filterBy("active")(true),
  mapBy("name")
);

console.log("\nActive users:", getActiveUserNames(users));

// ============================================
// 8. ADVANCED CURRYING TECHNIQUES
// ============================================
console.log("\n--- Advanced Currying Techniques ---");

// Infinite currying
console.log("1. Infinite Currying:");

function infiniteSum(a) {
  return function(b) {
    if (b) {
      return infiniteSum(a + b);
    }
    return a;
  };
}

console.log("  infiniteSum(1)(2)(3)(4)() =", infiniteSum(1)(2)(3)(4)());
console.log("  infiniteSum(5)(10)(15)() =", infiniteSum(5)(10)(15)());

// Placeholder currying (like lodash/ramda)
console.log("\n2. Placeholder Currying:");

const _ = Symbol('placeholder');

function curriedAdvanced(fn) {
  return function curried(...args) {
    const hasPlaceholder = args.some(arg => arg === _);
    
    if (args.length >= fn.length && !hasPlaceholder) {
      return fn.apply(this, args);
    }
    
    return function(...nextArgs) {
      const finalArgs = args.map(arg => 
        arg === _ && nextArgs.length ? nextArgs.shift() : arg
      ).concat(nextArgs);
      return curried.apply(this, finalArgs);
    };
  };
}

function divide(a, b, c) {
  return a / b / c;
}

const curriedDivide = curriedAdvanced(divide);

console.log("  divide(100, 10, 2) =", curriedDivide(100)(10)(2)); // 5
console.log("  Using placeholder:", curriedDivide(_, 10, 2)(100)); // 5
console.log("  Multiple placeholders:", curriedDivide(_, _, 2)(100, 10)); // 5

// ============================================
// 9. PERFORMANCE CONSIDERATIONS
// ============================================
console.log("\n--- Performance Considerations ---");

console.log(`
Currying creates many small functions and closures.

Pros:
  - More readable and maintainable code
  - Better code reusability
  - Easier function composition
  - Excellent for functional programming

Cons:
  - Slight performance overhead (function calls, closures)
  - More memory usage (each closure captures scope)
  - Can be harder to debug (deep call stacks)

Best Practices:
  1. Use for configuration and setup code
  2. Avoid in performance-critical loops
  3. Cache curried functions
  4. Use native functions when possible
  5. Consider partial application for fewer args
`);

// ============================================
// 10. COMMON PATTERNS
// ============================================
console.log("\n--- Common Patterns ---");

// Pattern 1: Configuration
const createServer = (protocol) => (hostname) => (port) => (routes) => {
  return {
    url: `${protocol}://${hostname}:${port}`,
    routes: routes,
    start: () => console.log(`  Server started at ${protocol}://${hostname}:${port}`)
  };
};

const httpServer = createServer("http");
const localhostServer = httpServer("localhost");
const devServer = localhostServer(3000);
const myServer = devServer(["/", "/about", "/contact"]);

console.log("1. Configuration Pattern:");
myServer.start();

// Pattern 2: Conditional Execution
const ifElse = (condition) => (onTrue) => (onFalse) => (value) => {
  return condition(value) ? onTrue(value) : onFalse(value);
};

const isAdult = (age) => age >= 18;
const allowEntry = (age) => `${age} years old: Welcome!`;
const denyEntry = (age) => `${age} years old: Access denied`;

const checkAge = ifElse(isAdult)(allowEntry)(denyEntry);

console.log("\n2. Conditional Execution:");
console.log("  ", checkAge(20));
console.log("  ", checkAge(15));

// Pattern 3: Accumulator
const createAccumulator = (operation) => (initial) => {
  let acc = initial;
  return (value) => {
    if (value === undefined) return acc;
    acc = operation(acc, value);
    return acc;
  };
};

const sumAccumulator = createAccumulator((a, b) => a + b)(0);

console.log("\n3. Accumulator Pattern:");
console.log("  Add 5:", sumAccumulator(5));
console.log("  Add 10:", sumAccumulator(10));
console.log("  Add 3:", sumAccumulator(3));
console.log("  Current total:", sumAccumulator());

// ============================================
// INTERVIEW QUESTIONS WITH DETAILED ANSWERS
// ============================================
console.log("\n=== INTERVIEW QUESTIONS WITH DETAILED ANSWERS ===");
console.log(`
Q1: What is currying in JavaScript?
A:
  Currying is a functional programming technique that transforms a function
  with multiple arguments into a sequence of functions, each taking a single argument.
  
  Example:
    // Original function
    function add(a, b, c) {
      return a + b + c;
    }
    add(1, 2, 3); // 6
    
    // Curried version
    const addCurried = a => b => c => a + b + c;
    addCurried(1)(2)(3); // 6
    
    // Partial application
    const add1 = addCurried(1);
    const add1And2 = add1(2);
    add1And2(3); // 6
  
  Key characteristics:
    - Transforms f(a, b, c) into f(a)(b)(c)
    - Each function takes exactly ONE argument
    - Uses closures to remember previous arguments
    - Returns a new function until all args are provided
    - Named after mathematician Haskell Curry

Q2: What's the difference between currying and partial application?
A:
  Currying: Transforms function to ALWAYS take one arg at a time
    const curry = a => b => c => a + b + c;
    curry(1)(2)(3);
    // Must call with exactly one arg each time
  
  Partial Application: Fixes SOME arguments, returns function for rest
    const partial = (a, b) => c => a + b + c;
    partial(1, 2)(3);
    // Can fix multiple args at once
  
  Key differences:
    1. Arity (number of args per call):
       - Currying: Always 1
       - Partial: Can be any number
    
    2. Function calls:
       - Currying: f(a)(b)(c) - n calls for n args
       - Partial: f(a, b)(c) - variable calls
    
    3. Flexibility:
       - Currying: Strict transformation
       - Partial: More flexible
    
    4. Use cases:
       - Currying: Function composition, pipelines
       - Partial: Pre-configuring functions
  
  Both use closures and enable function reusability!

Q3: Why would you use currying?
A:
  Benefits:
  
  1. Reusability - Create specialized functions:
     const multiply = a => b => a * b;
     const double = multiply(2);
     const triple = multiply(3);
     double(5); // 10
     triple(5); // 15
  
  2. Function Composition - Easier to compose:
     const map = fn => array => array.map(fn);
     const filter = fn => array => array.filter(fn);
     const doubleAll = map(x => x * 2);
     const evensOnly = filter(x => x % 2 === 0);
  
  3. Configuration - Pre-configure complex functions:
     const log = level => module => message => 
       console.log(\`[\${level}] [\${module}] \${message}\`);
     const logError = log("ERROR");
     const logErrorAuth = logError("Auth");
     logErrorAuth("Login failed");
  
  4. Delayed Execution - Build up calls over time:
     const apiCall = baseUrl => endpoint => method => data => 
       fetch(\`\${baseUrl}\${endpoint}\`, { method, body: data });
     const myApi = apiCall("https://api.com");
     const users = myApi("/users");
     const getUsers = users("GET");
     getUsers(null); // Execute when ready
  
  5. Event Handlers - Pass parameters to handlers:
     const handleClick = id => event => {
       console.log(\`Clicked \${id}\`);
     };
     button.onclick = handleClick(123);
  
  6. Better Testing - Easier to mock and test:
     const send = config => data => { /* ... */ };
     const sendTest = send(testConfig);
     // Test with various data easily
  
  Downsides:
    - Slight performance overhead
    - Can be less readable if overused
    - Harder to debug (many function calls)
    - More memory (closures)

Q4: How do you implement a generic curry function?
A:
  function curry(fn) {
    // Return a curried version of fn
    return function curried(...args) {
      // If we have enough arguments, call the original function
      if (args.length >= fn.length) {
        return fn.apply(this, args);
      } else {
        // Otherwise, return a function that collects more args
        return function(...nextArgs) {
          return curried.apply(this, args.concat(nextArgs));
        };
      }
    };
  }
  
  How it works:
    1. curry() takes a function fn
    2. Returns a new function curried()
    3. curried() checks if enough args provided (fn.length)
    4. If yes: calls original function with all args
    5. If no: returns another function to collect more args
    6. Uses recursion to keep collecting args
    7. Preserves 'this' context with apply()
  
  Usage:
    function sum(a, b, c) {
      return a + b + c;
    }
    
    const curriedSum = curry(sum);
    
    // All these work:
    curriedSum(1, 2, 3);    // 6
    curriedSum(1)(2)(3);    // 6
    curriedSum(1, 2)(3);    // 6
    curriedSum(1)(2, 3);    // 6
  
  Key concepts:
    - fn.length gives number of parameters
    - ...args collects arguments
    - args.concat(nextArgs) accumulates args
    - Recursion via curried.apply()
    - Closures remember previous args

Q5: What are some real-world use cases for currying?
A:
  1. React Event Handlers:
     const handleInputChange = field => event => {
       setState({ [field]: event.target.value });
     };
     <input onChange={handleInputChange('username')} />
     <input onChange={handleInputChange('email')} />
  
  2. Redux Action Creators:
     const updateField = field => value => ({
       type: 'UPDATE_FIELD',
       payload: { field, value }
     });
     const updateName = updateField('name');
     dispatch(updateName('John'));
  
  3. API Client Libraries:
     const api = baseUrl => endpoint => method => data =>
       fetch(\`\${baseUrl}\${endpoint}\`, { method, body: data });
     
     const myApi = api('https://api.example.com');
     const users = myApi('/users');
     const getUsers = users('GET');
     const createUser = users('POST');
  
  4. Validation Pipelines:
     const validate = rules => value => 
       rules.every(rule => rule(value));
     
     const emailRules = [hasAtSign, hasValidDomain];
     const validateEmail = validate(emailRules);
     validateEmail('user@example.com');
  
  5. Logging Systems:
     const log = level => timestamp => module => message =>
       console.log(\`[\${level}] \${timestamp} \${module}: \${message}\`);
     
     const error = log('ERROR');
     const errorNow = error(Date.now());
     const errorAuth = errorNow('Auth');
     errorAuth('Login failed');
  
  6. Database Queries:
     const query = db => table => field => value =>
       db.select(table).where(field, value);
     
     const myDB = query(database);
     const users = myDB('users');
     const byId = users('id');
     byId(123); // Execute query
  
  7. Functional Array Operations:
     const map = fn => array => array.map(fn);
     const filter = fn => array => array.filter(fn);
     const reduce = fn => init => array => array.reduce(fn, init);
     
     const double = map(x => x * 2);
     const evens = filter(x => x % 2 === 0);
     double([1, 2, 3]); // [2, 4, 6]

Q6: What is partial application?
A:
  Partial application is fixing some arguments of a function and getting
  a new function that takes the remaining arguments.
  
  Example:
    function multiply(a, b, c) {
      return a * b * c;
    }
    
    // Partial application - fix first arg
    function multiplyBy2(b, c) {
      return multiply(2, b, c);
    }
    
    multiplyBy2(3, 4); // 24
  
  Generic partial function:
    function partial(fn, ...fixedArgs) {
      return function(...remainingArgs) {
        return fn(...fixedArgs, ...remainingArgs);
      };
    }
    
    const multiplyBy2 = partial(multiply, 2);
    multiplyBy2(3, 4); // 24
    
    const multiplyBy2And3 = partial(multiply, 2, 3);
    multiplyBy2And3(4); // 24
  
  Differences from currying:
    - Partial: Fix ANY number of args
    - Currying: Always one arg at a time
    - Partial: More flexible
    - Currying: More composable
  
  Use cases:
    - Pre-configure functions
    - Create specialized versions
    - Reduce repetition
    - Bind context with bind()
  
  JavaScript's built-in partial application:
    const multiplyBy2 = multiply.bind(null, 2);
    multiplyBy2(3, 4); // 24

Q7: Can you explain closure's role in currying?
A:
  Closures are ESSENTIAL for currying because each curried function
  needs to "remember" the arguments from previous calls.
  
  Example breakdown:
    const add = a => b => c => a + b + c;
    
    Step 1: Call with first arg
    const step1 = add(1);
    // Returns: b => c => 1 + b + c
    // Closure captures: a = 1
    
    Step 2: Call with second arg
    const step2 = step1(2);
    // Returns: c => 1 + 2 + c
    // Closure captures: a = 1, b = 2
    
    Step 3: Call with third arg
    const result = step2(3);
    // Returns: 1 + 2 + 3 = 6
    // Closure still has: a = 1, b = 2
  
  How closures work here:
    1. Each returned function maintains reference to outer scope
    2. Variables (a, b) stay in memory even after outer function returns
    3. Inner function can access outer variables when called later
    4. Closure = function + its lexical environment
  
  Without closures, currying is impossible:
    // This won't work (no closure)
    function brokenCurry(a) {
      let stored = a; // Local variable
      return function(b) {
        // 'a' is not accessible if no closure
        return a + b; // Would fail!
      };
    }
  
  Memory implications:
    - Each curried call creates a new closure
    - Closure keeps outer variables in memory
    - Can cause memory leaks if not careful
    - Clean up by setting references to null when done
  
  Example with multiple closures:
    const createLogger = level => {
      // Closure 1: remembers level
      return module => {
        // Closure 2: remembers level and module
        return message => {
          // Closure 3: remembers everything
          console.log(\`[\${level}] [\${module}] \${message}\`);
        };
      };
    };
    
    const error = createLogger('ERROR'); // Closes over 'ERROR'
    const errorDB = error('Database');    // Closes over 'ERROR' and 'Database'
    errorDB('Connection lost');           // Uses all closed-over values
`);

console.log("\n=== Summary ===");
console.log(`
Key Takeaways:
1. Currying transforms f(a, b, c) into f(a)(b)(c)
2. Each curried function takes exactly ONE argument
3. Partial application fixes some args, returns function for rest
4. Both rely heavily on closures
5. Benefits: reusability, composition, configuration
6. Use cases: event handlers, API clients, validation, logging
7. Implement with generic curry function checking fn.length
8. Trade-off: cleaner code vs slight performance overhead
`);
