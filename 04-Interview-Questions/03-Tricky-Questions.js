// ============================================
// TRICKY JAVASCRIPT QUESTIONS
// ============================================

console.log("=== TRICKY JAVASCRIPT QUESTIONS ===\n");

// ============================================
// 1. TYPE COERCION TRICKS
// ============================================
console.log("--- Type Coercion Tricks ---");

console.log("Question 1: What is printed?");
console.log("[] == ![]: ", [] == ![]); // true!
console.log("Reason: ![] = false, [] == false = true (coercion)")

console.log("\nQuestion 2:");
console.log("0 == false: ", 0 == false); // true
console.log("'0' == false: ", '0' == false); // true
console.log("'' == false: ", '' == false); // true
console.log("'0' === 0: ", '0' === 0); // false

console.log("\nQuestion 3:");
console.log("typeof null: ", typeof null); // "object" (quirk!)
console.log("typeof undefined: ", typeof undefined); // "undefined"
console.log("null == undefined: ", null == undefined); // true
console.log("null === undefined: ", null === undefined); // false

console.log("\nQuestion 4:");
console.log("[1,2,3] == '1,2,3': ", [1,2,3] == '1,2,3'); // true
console.log("Reason: Array toString converts to '1,2,3'")

console.log("\nQuestion 5:");
console.log("true + false: ", true + false); // 1
console.log("true + true: ", true + true); // 2
console.log("true * 2: ", true * 2); // 2

// ============================================
// 2. HOISTING TRICKS
// ============================================
console.log("\n--- Hoisting Tricks ---");

console.log("Question 1: What is printed?");
console.log(typeof hoistedVar); // "undefined" (hoisted but not initialized)
var hoistedVar = 10;

// console.log(letVar); // Error: Cannot access before initialization
// let letVar = 10;

console.log("\nQuestion 2: What is the function result?");
function hoistingTest() {
  console.log(x); // undefined
  var x = 5;
  console.log(x); // 5
}
hoistingTest();

console.log("\nQuestion 3:");
function test() {
  console.log(a); // ReferenceError: a is not defined
  // a = 5; // Would create global variable
}
// test();

console.log("\nQuestion 4: Hoisting with functions");
console.log("Function hoisting:", typeof sayHello); // "function"
console.log(sayHello()); // Works!

function sayHello() {
  return "Hello!";
}

const sayGoodbye = function() {
  return "Goodbye!";
};
console.log("Function expression hoisting:", typeof sayGoodbye); // "function"

// ============================================
// 3. THIS BINDING TRICKS
// ============================================
console.log("\n--- This Binding Tricks ---");

console.log("Question 1: What is this?");
const person = {
  name: "John",
  greet: function() {
    console.log("this in method:", this.name); // "John"
  },
  arrowFunc: () => {
    console.log("this in arrow:", this); // window/global
  }
};

person.greet();
person.arrowFunc();

console.log("\nQuestion 2: What is this after assignment?");
const obj = {
  value: 42,
  getValue: function() {
    return this.value;
  }
};

const getValueFunc = obj.getValue;
console.log("Direct call:", getValueFunc()); // undefined

console.log("\nQuestion 3: Nested function this");
const person2 = {
  name: "Alice",
  outer: function() {
    console.log("Outer this:", this.name); // "Alice"
    
    function inner() {
      console.log("Inner this:", this); // window/undefined (lost context)
    }
    inner();
    
    const arrow = () => {
      console.log("Arrow this:", this.name); // "Alice" (bound)
    };
    arrow();
  }
};
person2.outer();

// ============================================
// 4. CLOSURE TRICKS
// ============================================
console.log("\n--- Closure Tricks ---");

console.log("Question 1: What do these print?");
const functions = [];
for (var i = 0; i < 3; i++) {
  functions.push(() => i);
}
console.log("With var:", functions[0](), functions[1](), functions[2]()); // 3, 3, 3

const functions2 = [];
for (let i = 0; i < 3; i++) {
  functions2.push(() => i);
}
console.log("With let:", functions2[0](), functions2[1](), functions2[2]()); // 0, 1, 2

console.log("\nQuestion 2: What is the value?");
let outer = 5;
function closure() {
  let inner = 10;
  return function() {
    return inner + outer;
  };
}
const result = closure();
outer = 20;
console.log("Closure result:", result()); // 30 (uses current value)

console.log("\nQuestion 3: Counter with closure");
function makeCounter() {
  let count = 0;
  return {
    increment: () => ++count,
    decrement: () => --count,
    get: () => count
  };
}

const counter = makeCounter();
console.log("After increment:", counter.increment()); // 1
console.log("After increment:", counter.increment()); // 2
console.log("After decrement:", counter.decrement()); // 1
console.log("Count value:", counter.get()); // 1
// count is not directly accessible - it's private!

// ============================================
// 5. PROTOTYPAL INHERITANCE TRICKS
// ============================================
console.log("\n--- Prototypal Inheritance Tricks ---");

console.log("Question 1: What is the output?");
const proto = { x: 10 };
const obj1 = Object.create(proto);
console.log("obj1.x:", obj1.x); // 10 (from proto)
console.log("obj1.hasOwnProperty('x'):", obj1.hasOwnProperty('x')); // false

obj1.x = 20;
console.log("After setting obj1.x = 20:");
console.log("obj1.x:", obj1.x); // 20 (own property)
console.log("proto.x:", proto.x); // 10 (unchanged)

console.log("\nQuestion 2: Prototype chain");
function Animal(name) {
  this.name = name;
}
Animal.prototype.speak = function() {
  return this.name + " makes a sound";
};

function Dog(name) {
  Animal.call(this, name);
}
Dog.prototype = Object.create(Animal.prototype);
Dog.prototype.constructor = Dog;
Dog.prototype.speak = function() {
  return this.name + " barks";
};

const dog = new Dog("Rex");
console.log("Dog speaks:", dog.speak()); // "Rex barks"
console.log("instanceof Dog:", dog instanceof Dog); // true
console.log("instanceof Animal:", dog instanceof Animal); // true

// ============================================
// 6. ARRAY AND OBJECT TRICKS
// ============================================
console.log("\n--- Array and Object Tricks ---");

console.log("Question 1: Array methods");
const arr = [1, 2, 3];
console.log("arr.map(x => x * 2):", arr.map(x => x * 2)); // [2, 4, 6]
console.log("Original arr:", arr); // [1, 2, 3] (not mutated)

arr.push(4);
console.log("After push(4):", arr); // [1, 2, 3, 4] (mutated!)

console.log("\nQuestion 2: Array holes");
const sparse = [1, , 3]; // Hole at index 1
console.log("Sparse array length:", sparse.length); // 3
console.log("Index 1:", sparse[1]); // undefined
console.log("Hole vs undefined:", sparse.includes(undefined)); // false

console.log("\nQuestion 3: Object property access");
const obj3 = { 'key': 'value' };
console.log("obj3.key:", obj3.key); // "value"
console.log("obj3['key']:", obj3['key']); // "value"

const key = 'key';
console.log("obj3[key]:", obj3[key]); // "value"

console.log("\nQuestion 4: Spread operator");
const arr1 = [1, 2];
const arr2 = [3, 4];
const combined = [...arr1, ...arr2];
console.log("Combined:", combined); // [1, 2, 3, 4]

const obj4 = { a: 1, b: 2 };
const obj5 = { b: 3, c: 4 };
const merged = { ...obj4, ...obj5 };
console.log("Merged (b overridden):", merged); // { a: 1, b: 3, c: 4 }

// ============================================
// 7. PROMISE AND ASYNC TRICKS
// ============================================
console.log("\n--- Promise and Async Tricks ---");

console.log("Question 1: Promise vs then");
const p1 = Promise.resolve(10);
console.log("Promise itself:", p1); // Promise object
console.log("Promise.then():", p1.then(x => x * 2)); // Promise

p1.then(x => console.log("Value:", x)); // "Value: 10"

console.log("\nQuestion 2: Promise order");
console.log("Start");

setTimeout(() => console.log("setTimeout"), 0);
Promise.resolve().then(() => console.log("Promise"));
console.log("End");

// Output: Start, End, Promise, setTimeout

console.log("\nQuestion 3: Promise error handling");
const failPromise = Promise.reject("Error!");
failPromise
  .catch(err => {
    console.log("Caught error:", err);
    return "Recovered";
  })
  .then(result => console.log("Then:", result));

// ============================================
// 8. OBJECT EQUALITY TRICKS
// ============================================
console.log("\n--- Object Equality Tricks ---");

console.log("Question 1: Object comparison");
const obj6 = { a: 1 };
const obj7 = { a: 1 };
console.log("obj6 == obj7:", obj6 == obj7); // false (different references)
console.log("obj6 === obj7:", obj6 === obj7); // false

const obj8 = obj6;
console.log("obj6 === obj8:", obj6 === obj8); // true (same reference)

console.log("\nQuestion 2: Array comparison");
const arr3 = [1, 2, 3];
const arr4 = [1, 2, 3];
console.log("arr3 == arr4:", arr3 == arr4); // false
console.log("arr3 === arr4:", arr3 === arr4); // false

// ============================================
// 9. NUMBER TRICKS
// ============================================
console.log("\n--- Number Tricks ---");

console.log("Question 1: Decimal precision");
console.log("0.1 + 0.2:", 0.1 + 0.2); // 0.30000000000000004
console.log("0.1 + 0.2 === 0.3:", 0.1 + 0.2 === 0.3); // false!

console.log("\nQuestion 2: Special numbers");
console.log("Infinity:", Infinity);
console.log("1 / 0:", 1 / 0); // Infinity
console.log("-1 / 0:", -1 / 0); // -Infinity
console.log("0 / 0:", 0 / 0); // NaN
console.log("typeof NaN:", typeof NaN); // "number"
console.log("NaN === NaN:", NaN === NaN); // false!

console.log("\nQuestion 3: Integer limits");
console.log("MAX_SAFE_INTEGER:", Number.MAX_SAFE_INTEGER); // 9007199254740991
console.log("MAX_SAFE_INTEGER + 1 === MAX_SAFE_INTEGER + 2:", 
  Number.MAX_SAFE_INTEGER + 1 === Number.MAX_SAFE_INTEGER + 2); // true!

// ============================================
// 10. STRING TRICKS
// ============================================
console.log("\n--- String Tricks ---");

console.log("Question 1: String indexing");
const str = "hello";
console.log("str[0]:", str[0]); // "h"
console.log("str[0] = 'H':", (str[0] = 'H')); // 'H' (but doesn't change!)
console.log("After assignment, str:", str); // "hello" (unchanged)

console.log("\nQuestion 2: String concatenation");
console.log("'5' + 3:", '5' + 3); // "53"
console.log("'5' - 3:", '5' - 3); // 2
console.log("'5' * '3':", '5' * '3'); // 15

console.log("\nQuestion 3: Template literals");
const name = "World";
const greeting = `Hello, ${name}!`;
console.log("Template literal:", greeting); // "Hello, World!"

// ============================================
// BONUS: WEIRD COMPARISONS
// ============================================
console.log("\n--- Bonus: Weird Comparisons ---");

console.log("null > 0:", null > 0); // false
console.log("null >= 0:", null >= 0); // true (!!)
console.log("undefined > 0:", undefined > 0); // false
console.log("undefined >= 0:", undefined >= 0); // false

console.log("[] == true:", [] == true); // false
console.log("[] == false:", [] == false); // true
console.log("[1] == true:", [1] == true); // true
console.log("[1] == 1:", [1] == 1); // true

console.log("\n=== END OF TRICKY QUESTIONS ===");
console.log("These tricks highlight why === is preferred over ==");
console.log("And why understanding JavaScript's quirks is important!");
