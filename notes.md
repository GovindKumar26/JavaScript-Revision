var, let, and const differ mainly in scope, hoisting, and rebinding. var is function-scoped, ignores block scope, can be redeclared, is hoisted and initialized to undefined, and in browsers it attaches to the global object—there is no real equivalent of this behavior in C++. let and const are block-scoped like C++, but unlike C++ they are hoisted without initialization, which creates the Temporal Dead Zone (TDZ): from the start of the scope until the declaration line, accessing them throws a ReferenceError. A key concept is binding, which is the association between a variable name and a value; let allows rebinding, while const prevents rebinding but not mutation, so objects and arrays declared with const can be modified but not reassigned. In loops, let creates a fresh binding per iteration (important for closures), whereas var reuses the same binding. Modern JavaScript practice is to use const by default, let when reassignment is needed, and avoid var except in legacy code.


“Primitive values in JavaScript are immutable and copied by value, meaning assignments and function calls create independent copies of the value. Objects are mutable and copied by reference, so mutations are shared.”


falsy values are : 
false
0
-0
0n
""
null
undefined
NaN


## Event Propagation

Event propagation describes how events flow through the DOM tree. When an event occurs on an element, it doesn't just fire on that element—it propagates through the DOM in three phases:

### Three Phases of Event Propagation:

1. **Capturing Phase (Capture)**: Event travels DOWN from window → document → root element → target's ancestors → target
2. **Target Phase**: Event reaches the actual target element
3. **Bubbling Phase (Bubble)**: Event travels UP from target → ancestors → root element → document → window

```
Example DOM: <div id="parent"><button id="child">Click</button></div>

Click on button triggers:
1. Capturing: window → document → html → body → div#parent → button#child
2. Target: button#child
3. Bubbling: button#child → div#parent → body → html → document → window
```

### Event Listener Syntax:
```javascript
element.addEventListener(event, handler, useCapture)
// useCapture: false (default) = bubbling phase, true = capturing phase
```

### Key Concepts:

**event.target** vs **event.currentTarget**:
- `event.target`: The element that triggered the event (the actual clicked element)
- `event.currentTarget`: The element the listener is attached to (same as `this` in handler)

**Stopping Propagation**:
- `event.stopPropagation()`: Stops event from propagating to next phase (capture or bubble)
- `event.stopImmediatePropagation()`: Stops propagation AND prevents other listeners on same element
- `event.preventDefault()`: Prevents default browser action (form submit, link navigation) but doesn't stop propagation

**Event Delegation**: Attach single listener to parent, use event.target to determine which child triggered it. More efficient than attaching listeners to many children.

```javascript
// Instead of adding listener to each <li>:
document.querySelector('ul').addEventListener('click', (e) => {
  if (e.target.tagName === 'LI') {
    console.log('Clicked:', e.target.textContent);
  }
});
```

### Common Interview Questions:

**Q: What's the difference between stopPropagation and preventDefault?**
- `stopPropagation()`: Stops the event from moving to next elements (stops bubbling/capturing)
- `preventDefault()`: Cancels the default browser behavior (like following a link or submitting a form)
- They're independent—you can use one, both, or neither

**Q: Why use event delegation?**
- Performance: One listener instead of hundreds
- Dynamic elements: Works for elements added after page load
- Memory: Fewer event listeners = less memory usage

**Q: What happens if you don't stop propagation?**
- Event bubbles up through all ancestors, potentially triggering their listeners
- Can cause unintended behavior if parent elements have click handlers

**Q: Can you stop capturing phase?**
- Yes, call `stopPropagation()` during capturing phase with `addEventListener(event, handler, true)`

### Events that DON'T Bubble:
- focus, blur (use focusin/focusout instead for bubbling)
- mouseenter, mouseleave (use mouseover/mouseout instead)
- load, unload
- scroll (in most browsers)


## Currying

**Currying** is a functional programming technique that transforms a function with multiple arguments into a sequence of functions, each taking a single argument.

```javascript
// Normal function
const add = (a, b, c) => a + b + c;
add(1, 2, 3); // 6

// Curried function
const curriedAdd = a => b => c => a + b + c;
curriedAdd(1)(2)(3); // 6

// Partial application
const add1 = curriedAdd(1);
const add1and2 = add1(2);
add1and2(3); // 6
```

### Currying vs Partial Application

**Currying**: Transforms f(a, b, c) into f(a)(b)(c) - always one argument at a time
**Partial Application**: Fixes some arguments, returns function expecting the rest - can take multiple args

```javascript
// Currying - one arg at a time
const curry = a => b => c => a + b + c;
curry(1)(2)(3);

// Partial Application - fix some args
const partial = (a, b) => c => a + b + c;
partial(1, 2)(3);
```

### Benefits of Currying

1. **Reusability**: Create specialized functions from general ones
2. **Composition**: Easily compose functions together
3. **Delayed Execution**: Build up function calls over time
4. **Configuration**: Pre-configure functions with some parameters

### Generic Curry Function

```javascript
function curry(fn) {
  return function curried(...args) {
    if (args.length >= fn.length) {
      return fn.apply(this, args);
    } else {
      return function(...nextArgs) {
        return curried.apply(this, args.concat(nextArgs));
      };
    }
  };
}
```

### Real-World Use Cases

**1. Event Handlers with Parameters**:
```javascript
const handleClick = id => event => {
  console.log(`Clicked item ${id}`);
};
button.addEventListener('click', handleClick(123));
```

**2. API Clients**:
```javascript
const apiCall = baseUrl => endpoint => params => 
  fetch(`${baseUrl}${endpoint}`, params);

const myApi = apiCall('https://api.example.com');
const getUsers = myApi('/users');
getUsers({ method: 'GET' });
```

**3. Data Transformations**:
```javascript
const map = fn => array => array.map(fn);
const filter = fn => array => array.filter(fn);

const double = x => x * 2;
const doubleAll = map(double);
doubleAll([1, 2, 3]); // [2, 4, 6]
```

### Interview Questions

**Q: What's the difference between currying and partial application?**
- Currying: Always transforms to single-argument functions f(a)(b)(c)
- Partial Application: Fixes some arguments, can take multiple at once f(a, b)(c)
- Both create closures to remember arguments

**Q: Why use currying?**
- Function reusability and specialization
- Better function composition
- Improved code clarity in functional programming
- Easier to test and reason about

**Q: Implement a curry function**
- Check if enough args received (fn.length)
- If yes, call original function
- If no, return function waiting for more args
- Use closures to accumulate arguments


## The "this" Keyword

**"this"** refers to the object that is executing the current function. Its value depends on HOW the function is called, not where it's defined.

### Four Binding Rules (in order of precedence):

1. **new Binding**: `this` = newly created object
2. **Explicit Binding**: `this` = object passed to call/apply/bind
3. **Implicit Binding**: `this` = object before the dot
4. **Default Binding**: `this` = global object (window) or undefined (strict mode)

```javascript
// 1. new Binding
function Person(name) {
  this.name = name; // this = new object
}
const person = new Person('John');

// 2. Explicit Binding (call/apply/bind)
function greet() {
  return this.name;
}
const obj = { name: 'Alice' };
greet.call(obj); // this = obj

// 3. Implicit Binding
const user = {
  name: 'Bob',
  sayName() {
    return this.name; // this = user
  }
};
user.sayName(); // 'Bob'

// 4. Default Binding
function showThis() {
  return this; // window (or undefined in strict mode)
}
showThis();
```

### Arrow Functions and "this"

Arrow functions DON'T have their own `this`. They inherit `this` from the enclosing lexical scope (where they're defined, not called).

```javascript
const obj = {
  name: 'Object',
  regular: function() {
    console.log(this.name); // 'Object'
  },
  arrow: () => {
    console.log(this); // window/global (not obj!)
  }
};
```

### Common Pitfalls

**Pitfall 1: Lost Context**
```javascript
const obj = {
  name: 'John',
  greet() { return this.name; }
};
const fn = obj.greet;
fn(); // undefined (lost context)

// Fix with bind:
const boundFn = obj.greet.bind(obj);
boundFn(); // 'John'
```

**Pitfall 2: Callbacks**
```javascript
setTimeout(obj.greet, 1000); // undefined (lost context)

// Fix 1: Arrow function
setTimeout(() => obj.greet(), 1000);

// Fix 2: bind
setTimeout(obj.greet.bind(obj), 1000);
```

**Pitfall 3: Event Handlers**
```javascript
button.addEventListener('click', obj.greet); // this = button

// Fix: Arrow function or bind
button.addEventListener('click', () => obj.greet());
button.addEventListener('click', obj.greet.bind(obj));
```

### Key Methods: call, apply, bind

- **call(thisArg, arg1, arg2, ...)**: Invokes immediately with individual args
- **apply(thisArg, [args])**: Invokes immediately with args array
- **bind(thisArg, arg1, ...)**: Returns new function with bound this

```javascript
function introduce(greeting, punctuation) {
  return `${greeting}, I'm ${this.name}${punctuation}`;
}
const person = { name: 'Alice' };

introduce.call(person, 'Hello', '!');  // "Hello, I'm Alice!"
introduce.apply(person, ['Hi', '.']); // "Hi, I'm Alice."
const bound = introduce.bind(person, 'Hey');
bound('...'); // "Hey, I'm Alice..."
```

### Interview Questions

**Q: What determines the value of "this"?**
- HOW the function is called (not where it's defined)
- Four rules: new > explicit > implicit > default
- Arrow functions: lexical (inherit from parent scope)

**Q: How do arrow functions handle "this"?**
- Don't have their own "this"
- Inherit from enclosing scope (lexical binding)
- Cannot be changed with call/apply/bind
- Useful for callbacks and event handlers

**Q: What's the difference between call, apply, and bind?**
- call/apply: Execute immediately
- bind: Returns new function
- call: Individual args
- apply: Array of args

**Q: How do you fix lost "this" context?**
- Use arrow functions: `() => obj.method()`
- Use bind: `obj.method.bind(obj)`
- Store reference: `const self = this`
- Use class fields with arrow functions
