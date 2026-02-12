// ============================================
// THE "this" KEYWORD IN JAVASCRIPT
// ============================================

console.log("=== THE 'this' KEYWORD ===\n");

// ============================================
// OVERVIEW
// ============================================
console.log("--- Overview ---");
console.log(`
The "this" keyword refers to the object that is executing the current function.
Its value depends on HOW the function is called, NOT where it's defined.

Four Binding Rules (in order of precedence):
1. new Binding: this = newly created object
2. Explicit Binding: this = object passed to call/apply/bind
3. Implicit Binding: this = object before the dot (obj.method())
4. Default Binding: this = global object (window) or undefined (strict mode)
`);

// ============================================
// 1. DEFAULT BINDING (Global Context)
// ============================================
console.log("\n--- 1. Default Binding ---");

function showThis() {
  console.log("this in regular function:", this);
  console.log("Is window?", this === globalThis);
}

// In Node.js, global object is 'global', in browser it's 'window'
// globalThis works in both environments
showThis(); // this = global object

// In strict mode, this is undefined
function strictFunction() {
  'use strict';
  console.log("this in strict mode:", this); // undefined
}

strictFunction();

console.log(`
Default Binding:
- Standalone function call: this = global object (window/global)
- In strict mode: this = undefined
- Least precedence (fallback rule)
`);

// ============================================
// 2. IMPLICIT BINDING (Object Method)
// ============================================
console.log("\n--- 2. Implicit Binding ---");

const person = {
  name: "John",
  age: 30,
  greet: function() {
    console.log(`Hello, I'm ${this.name} and I'm ${this.age} years old`);
    console.log("this =", this);
  }
};

person.greet(); // this = person object

// Nested objects
const company = {
  name: "TechCorp",
  employee: {
    name: "Alice",
    sayName: function() {
      console.log(`Employee name: ${this.name}`);
    }
  }
};

company.employee.sayName(); // this = employee object (immediate parent)

console.log(`
Implicit Binding:
- When function is called as object method: obj.method()
- this = object before the dot
- Only the last object in chain matters: a.b.c.method() → this = c
`);

// ============================================
// 3. EXPLICIT BINDING (call, apply, bind)
// ============================================
console.log("\n--- 3. Explicit Binding ---");

function introduce(greeting, punctuation) {
  return `${greeting}, I'm ${this.name}${punctuation}`;
}

const person1 = { name: "Bob" };
const person2 = { name: "Alice" };

// call() - invoke with specific this + individual args
console.log("call():", introduce.call(person1, "Hello", "!"));
console.log("call():", introduce.call(person2, "Hi", "."));

// apply() - invoke with specific this + array of args
console.log("apply():", introduce.apply(person1, ["Hey", "..."]));
console.log("apply():", introduce.apply(person2, ["Greetings", "!!"]));

// bind() - returns NEW function with bound this
const boundToBob = introduce.bind(person1);
console.log("bind():", boundToBob("Howdy", "?"));
console.log("bind():", boundToBob("Welcome", "!!!"));

const boundToAlice = introduce.bind(person2, "Good morning"); // Partial application
console.log("bind() with partial:", boundToAlice("."));

console.log(`
Explicit Binding:
- call(thisArg, arg1, arg2, ...): Execute NOW, individual args
- apply(thisArg, [args]): Execute NOW, args as array
- bind(thisArg, arg1, ...): Returns NEW function, can do partial application
- Overrides implicit binding
`);

// ============================================
// 4. new BINDING (Constructor Functions)
// ============================================
console.log("\n--- 4. new Binding ---");

function Person(name, age) {
  // When called with 'new', this = new empty object
  this.name = name;
  this.age = age;
  this.greet = function() {
    console.log(`Hi, I'm ${this.name}`);
  };
  
  console.log("Inside constructor, this =", this);
}

const john = new Person("John", 30);
john.greet();

const alice = new Person("Alice", 25);
alice.greet();

console.log(`
new Binding (what happens with 'new'):
1. Creates new empty object
2. Sets this = new object
3. Sets prototype: object.__proto__ = Constructor.prototype
4. Executes constructor function
5. Returns this (unless constructor explicitly returns object)

Highest precedence!
`);

// ============================================
// 5. ARROW FUNCTIONS (Lexical this)
// ============================================
console.log("\n--- 5. Arrow Functions ---");

const obj = {
  name: "Object",
  regularFunc: function() {
    console.log("Regular function 'this':", this.name);
  },
  arrowFunc: () => {
    console.log("Arrow function 'this':", this); // Inherits from outer scope
    console.log("Is global?", this === globalThis);
  },
  nested: function() {
    // Regular function inside
    const regular = function() {
      console.log("Nested regular 'this':", this); // global/undefined
    };
    
    // Arrow function inside
    const arrow = () => {
      console.log("Nested arrow 'this':", this.name); // 'Object' (inherits)
    };
    
    regular();
    arrow();
  }
};

obj.regularFunc(); // this = obj
obj.arrowFunc();   // this = global (not obj!)
obj.nested();

console.log(`
Arrow Functions:
- DON'T have their own 'this'
- Inherit 'this' from enclosing lexical scope (where defined)
- 'this' is set at creation time, not call time
- call/apply/bind cannot change their 'this'
- No 'arguments' object either
- Cannot be used as constructors (no 'new')
`);

// ============================================
// 6. COMMON PITFALL: LOST CONTEXT
// ============================================
console.log("\n--- 6. Common Pitfall: Lost Context ---");

const user = {
  name: "Sarah",
  greet: function() {
    console.log(`Hello, ${this.name}`);
  }
};

console.log("Direct call:");
user.greet(); // Works: this = user

console.log("\nLost context (assigned to variable):");
const greetFunc = user.greet;
// greetFunc(); // Error or undefined: this = global (no 'name' property)

console.log("Fix 1: Wrap in arrow function:");
const wrappedGreet = () => user.greet();
wrappedGreet(); // Works

console.log("Fix 2: Use bind:");
const boundGreet = user.greet.bind(user);
boundGreet(); // Works

console.log(`
Lost Context Problem:
- When method is separated from object, it loses 'this' context
- Common in: callbacks, setTimeout, event handlers
- Fixes: arrow functions, bind(), or store reference
`);

// ============================================
// 7. CALLBACKS AND CONTEXT
// ============================================
console.log("\n--- 7. Callbacks and Context ---");

const timer = {
  seconds: 0,
  start: function() {
    console.log("Starting timer...");
    
    // Problem: this is lost in callback
    // setTimeout(function() {
    //   this.seconds++; // Error: this = global, not timer
    //   console.log(this.seconds);
    // }, 1000);
    
    // Solution 1: Arrow function (inherits this)
    setTimeout(() => {
      this.seconds++;
      console.log(`Elapsed: ${this.seconds} second(s)`);
    }, 100);
    
    // Solution 2: bind
    // setTimeout(function() {
    //   this.seconds++;
    //   console.log(this.seconds);
    // }.bind(this), 1000);
    
    // Solution 3: Store reference
    // const self = this;
    // setTimeout(function() {
    //   self.seconds++;
    //   console.log(self.seconds);
    // }, 1000);
  }
};

timer.start();

// Wait a bit to see timer output
setTimeout(() => {
  console.log(`\nTimer context problem:
  - Callbacks lose 'this' context
  - setTimeout/setInterval callbacks run in global context
  - Solutions: arrow functions, bind, or store 'this' in variable
  `);
}, 200);

// ============================================
// 8. EVENT HANDLERS
// ============================================
console.log("\n--- 8. Event Handlers (Simulated) ---");

const button = {
  text: "Click me",
  handleClick: function(event) {
    console.log(`Button text: ${this.text}`);
    console.log(`Event target: ${event.target}`);
  }
};

// Simulating event attachment
console.log("Problem: Direct method reference");
const simulateClick1 = (handler) => {
  handler({ target: "button element" }); // Lost context!
};
// simulateClick1(button.handleClick); // Error: this.text is undefined

console.log("\nSolution 1: Arrow function wrapper");
const simulateClick2 = (handler) => {
  handler({ target: "button element" });
};
simulateClick2((e) => button.handleClick(e)); // Works!

console.log("\nSolution 2: bind");
const simulateClick3 = (handler) => {
  handler({ target: "button element" });
};
simulateClick3(button.handleClick.bind(button)); // Works!

console.log(`
Event Handlers:
- In browsers: 'this' = element that triggered event
- Callbacks often lose original context
- Fix with arrow functions or bind
`);

// ============================================
// 9. CLASS METHODS
// ============================================
console.log("\n--- 9. Class Methods ---");

class Counter {
  constructor(name) {
    this.name = name;
    this.count = 0;
    
    // Method binding in constructor
    this.boundIncrement = this.boundIncrement.bind(this);
  }
  
  // Regular method
  increment() {
    this.count++;
    console.log(`${this.name}: ${this.count}`);
  }
  
  // Already bound method
  boundIncrement() {
    this.count++;
    console.log(`${this.name} (bound): ${this.count}`);
  }
  
  // Arrow function as class field (automatically bound)
  arrowIncrement = () => {
    this.count++;
    console.log(`${this.name} (arrow): ${this.count}`);
  }
}

const counter = new Counter("MyCounter");

console.log("Direct call:");
counter.increment();

console.log("\nLost context:");
const inc = counter.increment;
// inc(); // Error: cannot read 'count' of undefined

console.log("Bound method:");
const boundInc = counter.boundIncrement;
boundInc(); // Works!

console.log("Arrow method:");
const arrowInc = counter.arrowIncrement;
arrowInc(); // Works!

console.log(`
Class Methods:
- Regular methods: lose context when extracted
- Bind in constructor: manually bind methods
- Arrow fields: automatically bound (modern solution)
- Trade-off: arrow fields create copy per instance (memory)
`);

// ============================================
// 10. PRECEDENCE ORDER
// ============================================
console.log("\n--- 10. Binding Precedence ---");

function testBinding() {
  console.log("this.value:", this.value);
}

const obj1 = { value: 1 };
const obj2 = { value: 2 };
obj1.test = testBinding;

console.log("1. Implicit binding:");
obj1.test(); // this.value = 1

console.log("\n2. Explicit beats implicit:");
obj1.test.call(obj2); // this.value = 2 (call overrides)

console.log("\n3. new beats explicit:");
const boundTest = testBinding.bind(obj1);
const instance = new boundTest(); // Creates new object, ignores bind
instance.value = 3;
console.log("After new:", instance.value); // 3

console.log(`
Precedence (highest to lowest):
1. new binding (highest)
2. Explicit binding (call/apply/bind)
3. Implicit binding (obj.method())
4. Default binding (lowest)

Arrow functions: ALWAYS lexical (ignore all rules)
`);

// ============================================
// 11. PRACTICAL EXAMPLES
// ============================================
console.log("\n--- 11. Practical Examples ---");

// Example 1: Method chaining
class Calculator {
  constructor() {
    this.value = 0;
  }
  
  add(n) {
    this.value += n;
    return this; // Return this for chaining
  }
  
  subtract(n) {
    this.value -= n;
    return this;
  }
  
  multiply(n) {
    this.value *= n;
    return this;
  }
  
  getResult() {
    return this.value;
  }
}

const calc = new Calculator();
const result = calc.add(5).multiply(2).subtract(3).getResult();
console.log("Calculator result:", result); // 7

// Example 2: Array methods with this context
const scores = {
  values: [10, 20, 30, 40],
  multiplier: 2,
  
  getDoubled: function() {
    // 'this' inside map callback
    return this.values.map(function(val) {
      // Problem: 'this' is undefined here
      // return val * this.multiplier;
    });
  },
  
  getDoubledFixed1: function() {
    // Fix 1: Arrow function (inherits this)
    return this.values.map((val) => val * this.multiplier);
  },
  
  getDoubledFixed2: function() {
    // Fix 2: bind
    return this.values.map(function(val) {
      return val * this.multiplier;
    }.bind(this));
  },
  
  getDoubledFixed3: function() {
    // Fix 3: thisArg parameter (map's 2nd argument)
    return this.values.map(function(val) {
      return val * this.multiplier;
    }, this);
  }
};

console.log("\nArray methods with 'this':");
console.log("Doubled (arrow):", scores.getDoubledFixed1());
console.log("Doubled (bind):", scores.getDoubledFixed2());
console.log("Doubled (thisArg):", scores.getDoubledFixed3());

// Example 3: Object factory
function createAccount(name, balance) {
  return {
    name: name,
    balance: balance,
    
    deposit(amount) {
      this.balance += amount;
      console.log(`${this.name} deposited ${amount}. Balance: ${this.balance}`);
      return this;
    },
    
    withdraw(amount) {
      if (amount <= this.balance) {
        this.balance -= amount;
        console.log(`${this.name} withdrew ${amount}. Balance: ${this.balance}`);
      } else {
        console.log(`${this.name}: Insufficient funds`);
      }
      return this;
    },
    
    getBalance() {
      return this.balance;
    }
  };
}

console.log("\nAccount example:");
const account = createAccount("John", 100);
account.deposit(50).withdraw(30).deposit(20);
console.log("Final balance:", account.getBalance());

// ============================================
// 12. COMMON MISTAKES
// ============================================
console.log("\n--- 12. Common Mistakes ---");

console.log(`
Common 'this' Mistakes:

1. Extracting Methods:
   const method = obj.method;
   method(); // Lost context!
   Fix: obj.method.bind(obj) or () => obj.method()

2. Callbacks:
   setTimeout(obj.method, 1000); // Lost context!
   Fix: setTimeout(() => obj.method(), 1000)

3. Array Methods:
   arr.map(function() { this... }); // 'this' is undefined
   Fix: arr.map(() => this...) or arr.map(fn, this)

4. Event Handlers:
   button.onclick = obj.method; // 'this' = button, not obj
   Fix: button.onclick = () => obj.method()

5. Nested Functions:
   obj.method = function() {
     function inner() {
       this... // Lost context!
     }
   }
   Fix: Use arrow function for inner()

6. Arrow in Object Methods:
   const obj = {
     method: () => { this... } // 'this' is NOT obj!
   }
   Fix: Use regular function

7. Forgetting 'new':
   const obj = Person("John"); // Missing 'new'
   // 'this' = global, pollutes global scope
   Fix: Always use 'new' with constructors
`);

// ============================================
// INTERVIEW QUESTIONS WITH DETAILED ANSWERS
// ============================================
console.log("\n=== INTERVIEW QUESTIONS WITH DETAILED ANSWERS ===");
console.log(`
Q1: What is the "this" keyword in JavaScript?
A:
  "this" is a special keyword that refers to the object that is executing
  the current function. Its value is determined by HOW the function is called,
  NOT where it's defined (except for arrow functions).
  
  Key points:
  - Runtime binding (determined at call time)
  - Different from lexical scoping
  - Follows 4 binding rules
  - Arrow functions are exception (lexical this)
  
  Example:
    const obj = {
      name: "Object",
      method() {
        console.log(this.name); // 'this' = obj
      }
    };
    
    obj.method(); // "Object"
    
    const fn = obj.method;
    fn(); // undefined (lost context)
  
  Context vs Scope:
  - Context (this): WHAT is executing
  - Scope: WHERE variables are accessible
  - Context is dynamic, scope is lexical

Q2: What are the four binding rules for "this"?
A:
  Four rules in order of PRECEDENCE (highest to lowest):
  
  1. NEW BINDING (highest precedence):
     function Person(name) {
       this.name = name; // 'this' = new object
     }
     const p = new Person("John");
     
     What 'new' does:
     a) Creates empty object
     b) Sets this = new object
     c) Links to prototype
     d) Executes constructor
     e) Returns this
  
  2. EXPLICIT BINDING:
     function greet() {
       return this.name;
     }
     const obj = { name: "Alice" };
     
     greet.call(obj);      // 'this' = obj
     greet.apply(obj);     // 'this' = obj
     greet.bind(obj)();    // 'this' = obj
  
  3. IMPLICIT BINDING:
     const obj = {
       name: "Bob",
       greet() {
         return this.name; // 'this' = obj
       }
     };
     obj.greet(); // Called as method
  
  4. DEFAULT BINDING (lowest precedence):
     function test() {
       console.log(this); // global or undefined
     }
     test(); // Standalone call
     
     - Non-strict mode: this = global (window/global)
     - Strict mode: this = undefined
  
  Precedence order:
  new > explicit > implicit > default
  
  Arrow functions: IGNORE all rules, use lexical binding

Q3: How do arrow functions handle "this"?
A:
  Arrow functions DON'T have their own 'this'. They inherit 'this'
  from the enclosing lexical scope (where they're defined).
  
  Key characteristics:
  
  1. Lexical 'this' (not dynamic):
     const obj = {
       name: "Object",
       regular: function() {
         console.log(this); // obj
       },
       arrow: () => {
         console.log(this); // NOT obj! (inherits from outer scope)
       }
     };
  
  2. Set at creation time:
     function outer() {
       const arrow = () => console.log(this);
       return arrow;
     }
     const fn = outer.call({ name: "Test" });
     fn(); // 'this' = { name: "Test" } (captured at creation)
  
  3. call/apply/bind don't work:
     const arrow = () => console.log(this);
     const obj = { name: "Object" };
     arrow.call(obj); // 'this' is NOT obj (ignored)
  
  4. Perfect for callbacks:
     class Timer {
       constructor() {
         this.seconds = 0;
       }
       start() {
         setInterval(() => {
           this.seconds++; // 'this' = Timer instance (inherited)
         }, 1000);
       }
     }
  
  5. Cannot use as constructor:
     const Arrow = () => {};
     new Arrow(); // TypeError: Arrow is not a constructor
  
  When to use arrow functions:
  ✓ Callbacks (setTimeout, map, filter, etc.)
  ✓ Event handlers (when you want to preserve context)
  ✓ Class field methods
  ✗ Object methods (use regular functions)
  ✗ Methods that need dynamic 'this'
  ✗ Constructors

Q4: What's the difference between call, apply, and bind?
A:
  All three explicitly set 'this' context, but differ in HOW and WHEN:
  
  1. call(thisArg, arg1, arg2, ...):
     - Invokes function IMMEDIATELY
     - Arguments passed INDIVIDUALLY
     - Returns function result
     
     Example:
       function greet(greeting, punctuation) {
         return \`\${greeting}, \${this.name}\${punctuation}\`;
       }
       const obj = { name: "Alice" };
       greet.call(obj, "Hello", "!"); // "Hello, Alice!"
  
  2. apply(thisArg, [args]):
     - Invokes function IMMEDIATELY
     - Arguments passed as ARRAY
     - Returns function result
     
     Example:
       greet.apply(obj, ["Hi", "."]); // "Hi, Alice."
       
       // Useful for spreading arrays:
       const numbers = [5, 6, 2, 3, 7];
       Math.max.apply(null, numbers); // 7
  
  3. bind(thisArg, arg1, ...):
     - Returns NEW function (doesn't invoke)
     - 'this' is PERMANENTLY bound
     - Supports partial application
     - Can be called multiple times
     
     Example:
       const boundGreet = greet.bind(obj, "Hey");
       boundGreet("!"); // "Hey, Alice!"
       boundGreet("?"); // "Hey, Alice?"
  
  Comparison table:
  ┌────────┬──────────┬─────────────┬─────────────┐
  │ Method │ Execute? │ Args Format │ Returns     │
  ├────────┼──────────┼─────────────┼─────────────┤
  │ call   │ Now      │ Individual  │ Result      │
  │ apply  │ Now      │ Array       │ Result      │
  │ bind   │ Later    │ Individual  │ New Function│
  └────────┴──────────┴─────────────┴─────────────┘
  
  Mnemonic:
  - call: Comma separated args
  - apply: Array of args
  - bind: Binds permanently
  
  Common use cases:
  call: Simple one-time context change
  apply: Spreading array arguments
  bind: Event handlers, callbacks, partial application

Q5: What is "lost context" and how do you fix it?
A:
  Lost context occurs when a method is separated from its object,
  causing 'this' to become undefined or global instead of the object.
  
  Common scenarios:
  
  1. ASSIGNING TO VARIABLE:
     const obj = {
       name: "John",
       greet() { return this.name; }
     };
     
     const fn = obj.greet;
     fn(); // undefined - lost context!
     
     Fixes:
     a) Arrow function: const fn = () => obj.greet();
     b) bind: const fn = obj.greet.bind(obj);
  
  2. PASSING AS CALLBACK:
     setTimeout(obj.greet, 1000); // Lost context!
     
     Fixes:
     a) setTimeout(() => obj.greet(), 1000);
     b) setTimeout(obj.greet.bind(obj), 1000);
  
  3. EVENT HANDLERS:
     button.addEventListener('click', obj.greet); // 'this' = button
     
     Fixes:
     a) button.addEventListener('click', () => obj.greet());
     b) button.addEventListener('click', obj.greet.bind(obj));
  
  4. ARRAY METHODS:
     const obj = {
       multiplier: 2,
       double(arr) {
         return arr.map(function(n) {
           return n * this.multiplier; // Lost context!
         });
       }
     };
     
     Fixes:
     a) arr.map(n => n * this.multiplier); // Arrow function
     b) arr.map(function(n) { return n * this.multiplier; }, this);
     c) arr.map(function(n) { return n * this.multiplier; }.bind(this));
  
  5. NESTED FUNCTIONS:
     const obj = {
       method() {
         function inner() {
           console.log(this); // Lost context!
         }
         inner();
       }
     };
     
     Fixes:
     a) Use arrow function: const inner = () => { ... };
     b) Store reference: const self = this;
     c) Call with context: inner.call(this);
  
  General Solutions:
  1. Arrow functions (modern, preferred)
  2. bind() (explicit binding)
  3. Store 'this' in variable (const self = this)
  4. Pass as parameter (thisArg in array methods)
  5. Class fields with arrows (modern classes)

Q6: How does "this" work in classes?
A:
  In ES6 classes, 'this' works similarly to constructor functions
  but with some modern conveniences:
  
  1. CONSTRUCTOR:
     class Person {
       constructor(name) {
         this.name = name; // 'this' = new instance
       }
     }
     const p = new Person("John");
  
  2. REGULAR METHODS:
     class Counter {
       constructor() {
         this.count = 0;
       }
       
       increment() {
         this.count++; // 'this' = instance
       }
     }
     
     const c = new Counter();
     c.increment(); // Works
     
     const fn = c.increment;
     fn(); // Error! Lost context
  
  3. BINDING IN CONSTRUCTOR:
     class Counter {
       constructor() {
         this.count = 0;
         this.increment = this.increment.bind(this);
       }
       
       increment() {
         this.count++;
       }
     }
     
     const c = new Counter();
     const fn = c.increment;
     fn(); // Works! Pre-bound
  
  4. ARROW FUNCTION FIELDS (Modern):
     class Counter {
       count = 0;
       
       increment = () => {
         this.count++; // 'this' always correct
       }
     }
     
     const c = new Counter();
     const fn = c.increment;
     fn(); // Works! Lexically bound
     
     Pros:
     - Automatically bound
     - No manual binding needed
     - Perfect for event handlers
     
     Cons:
     - Created per instance (memory)
     - Not on prototype
     - Harder to override/spy
  
  5. STATIC METHODS:
     class Utils {
       static helper() {
         console.log(this); // 'this' = class itself (Utils)
       }
     }
     Utils.helper();
  
  Best practices:
  - Use arrow fields for event handlers
  - Use regular methods for prototypal inheritance
  - Bind in constructor if needed
  - Document expected 'this' context

Q7: What happens to "this" in nested functions?
A:
  Each function has its own 'this' binding. Nested functions
  DON'T inherit 'this' from parent (except arrow functions).
  
  Problem:
    const obj = {
      name: "Object",
      method() {
        console.log(this.name); // "Object" ✓
        
        function inner() {
          console.log(this.name); // undefined ✗
        }
        inner();
      }
    };
  
  Why?
  - inner() is called as standalone function
  - Standalone call = default binding
  - Default binding = global or undefined
  - NOT obj!
  
  Solutions:
  
  1. Arrow Function (Modern, Preferred):
     method() {
       console.log(this.name); // "Object"
       
       const inner = () => {
         console.log(this.name); // "Object" ✓
       };
       inner();
     }
  
  2. Store Reference (Old Pattern):
     method() {
       const self = this;
       
       function inner() {
         console.log(self.name); // "Object" ✓
       }
       inner();
     }
  
  3. Explicit Binding:
     method() {
       function inner() {
         console.log(this.name); // "Object" ✓
       }
       inner.call(this);
     }
  
  4. Pass as Parameter:
     method() {
       function inner(context) {
         console.log(context.name); // "Object" ✓
       }
       inner(this);
     }
  
  Arrow Functions vs Regular:
  - Arrow: Inherits 'this' lexically
  - Regular: Gets own 'this' based on call
  
  Rule of thumb:
  - Need inherited 'this'? → Arrow function
  - Need dynamic 'this'? → Regular function

Q8: How do you debug "this" issues?
A:
  Debugging strategies:
  
  1. LOG EARLY AND OFTEN:
     function method() {
       console.log("'this' is:", this);
       console.log("'this' type:", typeof this);
       console.log("'this' constructor:", this.constructor.name);
       // Your code...
     }
  
  2. CHECK CALL SITE:
     // Look at HOW function is called, not WHERE it's defined
     obj.method();        // 'this' = obj
     method();            // 'this' = global/undefined
     new method();        // 'this' = new object
     method.call(obj);    // 'this' = obj
  
  3. TRACE THE BINDING RULE:
     Ask yourself:
     - Is there 'new'? → new binding
     - Is there call/apply/bind? → explicit binding
     - Is there dot notation? → implicit binding
     - Otherwise → default binding
  
  4. CHECK FOR ARROW FUNCTIONS:
     const obj = {
       arrow: () => this  // NOT obj! Inherits from outer scope
     };
  
  5. LOOK FOR CONTEXT LOSS:
     const method = obj.method;  // ⚠️ Lost context!
     setTimeout(obj.method);     // ⚠️ Lost context!
     arr.map(obj.method);        // ⚠️ Lost context!
  
  6. USE STRICT MODE:
     'use strict';
     // Makes bugs more obvious (this = undefined, not global)
  
  7. COMMON PATTERNS TO CHECK:
     ✗ Arrow in object literal: { method: () => this }
     ✗ Method extraction: const fn = obj.method
     ✗ Callbacks without bind: setTimeout(obj.method)
     ✗ Array methods: arr.map(function() { this... })
  
  8. TOOLS:
     - debugger; statement
     - console.trace() - shows call stack
     - Chrome DevTools - hover over 'this'
     - ESLint: no-invalid-this rule
  
  Prevention:
  - Use arrow functions for callbacks
  - Bind methods in constructor
  - Use class field arrows
  - Document expected 'this' context
  - Write tests checking 'this' behavior
`);

console.log("\n=== Summary ===");
console.log(`
Key Takeaways:
1. 'this' depends on HOW function is called, not WHERE it's defined
2. Four rules: new > explicit > implicit > default
3. Arrow functions: lexical 'this' (inherit from parent)
4. call/apply: execute now | bind: execute later
5. Lost context: fixed with arrows, bind, or self = this
6. Classes: use arrow fields for auto-binding
7. Nested functions: use arrows to inherit 'this'
8. Debug: log 'this', check call site, trace binding rule
`);
