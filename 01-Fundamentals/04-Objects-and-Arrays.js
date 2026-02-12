// ============================================
// 04. OBJECTS AND ARRAYS
// ============================================

console.log("=== OBJECTS AND ARRAYS ===\n");

// ============================================
// 1. OBJECTS - CREATION AND BASICS
// ============================================
console.log("--- Object Creation ---");

// Object literal
const user = {
  name: "John",
  age: 30,
  email: "john@example.com",
  isActive: true
};
console.log("User object:", user);

// Dynamic property access
console.log("Access by dot:", user.name);
console.log("Access by bracket:", user["email"]);

// Adding properties
user.city = "NYC";
user["phone"] = "123-456-7890";
console.log("After adding:", user);

// Deleting properties
delete user.phone;
console.log("After delete:", user);

// ============================================
// 2. OBJECTS - ADVANCED OPERATIONS
// ============================================
console.log("\n--- Object Advanced ---");

const obj = { a: 1, b: 2, c: 3 };

// Object.keys() - get all keys
console.log("Keys:", Object.keys(obj)); // ['a', 'b', 'c']

// Object.values() - get all values
console.log("Values:", Object.values(obj)); // [1, 2, 3]

// Object.entries() - get key-value pairs
console.log("Entries:", Object.entries(obj)); // [['a', 1], ['b', 2], ['c', 3]]

// Object.assign() - merge objects
const target = { x: 1 };
const source = { y: 2 };
const merged = Object.assign({}, target, source);
console.log("Merged:", merged); // { x: 1, y: 2 }

// Spread operator for objects
const obj1 = { a: 1, b: 2 };
const obj2 = { b: 3, c: 4 }; 
const combined = { ...obj1, ...obj2 };
console.log("Combined:", combined); // { a: 1, b: 3, c: 4 }

// ============================================
// 3. OBJECT DESTRUCTURING
// ============================================
console.log("\n--- Object Destructuring ---");

const person = {
  firstName: "Alice",
  lastName: "Smith",
  age: 28,
  city: "Boston"
};

// Basic destructuring
const { firstName, age } = person;
console.log("firstName:", firstName, "age:", age);

// Renaming
const { firstName: fName, city: location } = person;
console.log("fName:", fName, "location:", location);

// Default values
const { email = "no@email.com" } = person;
console.log("email:", email); // "no@email.com"

// Nested destructuring
const employee = {
  id: 1,
  info: {
    name: "Bob",
    position: "Manager"
  }
};

// const { info: { name, position } } = employee;
// console.log("name:", name, "position:", position);

// ============================================
// 4. ARRAYS - CREATION AND BASICS
// ============================================
console.log("\n--- Array Creation ---");

// Array literal
const arr1 = [1, 2, 3, 4, 5];
console.log("Array literal:", arr1);

// Array constructor
const arr2 = new Array(1, 2, 3);
console.log("Array constructor:", arr2);

// Array of any type
const mixed = [1, "string", true, null, { id: 1 }, [1, 2]];
console.log("Mixed array:", mixed);

// Accessing and modifying
console.log("First element:", arr1[0]);
console.log("Length:", arr1.length);
arr1[0] = 10;
arr1[5] = 20; // Creates gap
console.log("After modification:", arr1); // [ 10, 2, 3, 4, 5, 20 ]

// ============================================
// 5. ARRAY METHODS - MUTATING
// ============================================
console.log("\n--- Array Mutating Methods ---");

let arr = [1, 2, 3];

// push() - add to end
arr.push(4, 5);
console.log("After push:", arr); // [1, 2, 3, 4, 5]

// pop() - remove from end
const popped = arr.pop();
console.log("Popped:", popped, "Array:", arr); // 5, [1, 2, 3, 4]

// unshift() - add to beginning
arr.unshift(0);
console.log("After unshift:", arr); // [0, 1, 2, 3, 4]

// shift() - remove from beginning
const shifted = arr.shift();
console.log("Shifted:", shifted, "Array:", arr); // 0, [1, 2, 3, 4]

// splice() - add/remove elements at index
arr = [1, 2, 3, 4, 5];
arr.splice(2, 1, "a", "b"); // Remove 1 element at index 2, insert "a", "b"
console.log("After splice:", arr); // [1, 2, 'a', 'b', 4, 5]

// reverse()
arr = [1, 2, 3];
arr.reverse();
console.log("After reverse:", arr); // [3, 2, 1]

// sort()
arr = [3, 1, 4, 1, 5];
arr.sort();
console.log("After sort:", arr); // [1, 1, 3, 4, 5]
arr.sort((a, b) => b - a); // Descending
console.log("After sort descending:", arr); // [5, 4, 3, 1, 1]

// ============================================
// 6. ARRAY METHODS - NON-MUTATING
// ============================================
console.log("\n--- Array Non-Mutating Methods ---");

const nums = [1, 2, 3, 4, 5];

// slice() - copy portion
const sliced = nums.slice(1, 3);
console.log("Sliced:", sliced, "Original:", nums); // [2, 3], [1, 2, 3, 4, 5]

// concat() - combine arrays
const combined2 = nums.concat([6, 7]);
console.log("Concatenated:", combined2); // [1, 2, 3, 4, 5, 6, 7]

// join() - convert to string
const str = nums.join("-");
console.log("Joined:", str); // "1-2-3-4-5"

// indexOf() and lastIndexOf()
const arr2a = [1, 2, 3, 2, 1];
console.log("indexOf(2):", arr2a.indexOf(2)); // 1
console.log("lastIndexOf(2):", arr2a.lastIndexOf(2)); // 3
console.log("indexOf(10):", arr2a.indexOf(10)); // -1

// ============================================
// 7. ARRAY METHODS - HIGHER-ORDER
// ============================================
console.log("\n--- Array Higher-Order Methods ---");

const numbers = [1, 2, 3, 4, 5];

// forEach() - execute function for each element
console.log("forEach:");
numbers.forEach((num, index) => {
  console.log(`Index ${index}: ${num}`);
});

// map() - transform each element
const doubled = numbers.map(n => n * 2);
console.log("map (doubled):", doubled); // [2, 4, 6, 8, 10]

// filter() - keep elements that pass test
const evens = numbers.filter(n => n % 2 === 0);
console.log("filter (evens):", evens); // [2, 4]

// find() - get first element that matches
const found = numbers.find(n => n > 3);
console.log("find (> 3):", found); // 4

// findIndex() - get index of first match
const foundIndex = numbers.findIndex(n => n > 3);
console.log("findIndex (> 3):", foundIndex); // 3

// some() - check if any element passes test
const hasEven = numbers.some(n => n % 2 === 0);
console.log("some (any even):", hasEven); // true

// every() - check if all elements pass test
const allPositive = numbers.every(n => n > 0);
console.log("every (all positive):", allPositive); // true

// reduce() - accumulate single value
const sum = numbers.reduce((acc, n) => acc + n, 0);
console.log("reduce (sum):", sum); // 15

const product = numbers.reduce((acc, n) => acc * n, 1);
console.log("reduce (product):", product); // 120

// ============================================
// 8. ARRAY DESTRUCTURING
// ============================================
console.log("\n--- Array Destructuring ---");

const [a, b, c] = [1, 2, 3];
console.log("a:", a, "b:", b, "c:", c);

// Skip elements
const [first, , third] = [10, 20, 30];
console.log("first:", first, "third:", third);

// Rest element
const [head, ...tail] = [1, 2, 3, 4, 5];
console.log("head:", head, "tail:", tail); // 1, [2, 3, 4, 5]

// Swap variables
let x = 5, y = 10;
[x, y] = [y, x];
console.log("After swap - x:", x, "y:", y); // 10, 5

// ============================================
// 9. ARRAY FLATTENING
// ============================================
console.log("\n--- Array Flattening ---");

const nested = [1, [2, 3], [4, [5, 6]]];

// flat() - flatten by depth
const flat1 = nested.flat();
console.log("flat():", flat1); // [1, 2, 3, 4, [5, 6]]

const flat2 = nested.flat(2);
console.log("flat(2):", flat2); // [1, 2, 3, 4, 5, 6]

const flat3 = nested.flat(Infinity);
console.log("flat(Infinity):", flat3); // [1, 2, 3, 4, 5, 6]

// flatMap() - map then flatten
const mapped = [1, 2, 3].flatMap(n => [n, n * 2]);
console.log("flatMap:", mapped); // [1, 2, 2, 4, 3, 6]

// ============================================
// 10. STRING METHODS
// ============================================
console.log("\n--- String Methods ---");

const text = "Hello, World!";

console.log("length:", text.length); // 13
console.log("charAt(0):", text.charAt(0)); // "H"
console.log("charCodeAt(0):", text.charCodeAt(0)); // 72
console.log("indexOf('o'):", text.indexOf('o')); // 4
console.log("lastIndexOf('o'):", text.lastIndexOf('o')); // 8

console.log("slice(0, 5):", text.slice(0, 5)); // "Hello"
console.log("substring(0, 5):", text.substring(0, 5)); // "Hello"
console.log("substr(0, 5):", text.substr(0, 5)); // "Hello" (deprecated)

console.log("toUpperCase():", text.toUpperCase()); // "HELLO, WORLD!"
console.log("toLowerCase():", text.toLowerCase()); // "hello, world!"

console.log("startsWith('Hello'):", text.startsWith('Hello')); // true
console.log("endsWith('!'):", text.endsWith('!')); // true
console.log("includes('World'):", text.includes('World')); // true

console.log("trim(' text '):", " text ".trim()); // "text"
console.log("split(','):", text.split(',')); // ["Hello", " World!"]
console.log("replace('World', 'JS'):", text.replace('World', 'JS')); // "Hello, JS!"
console.log("repeat(2):", "ab".repeat(2)); // "abab"

const name = "John";
console.log("Template literal:", `Hello, ${name}!`); // "Hello, John!"

// String methods on arrays
const arr3 = "hello".split('');
console.log("String to array:", arr3); // ['h', 'e', 'l', 'l', 'o']
console.log("Array to string:", arr3.join('')); // "hello"

// ============================================
// INTERVIEW QUESTIONS WITH DETAILED ANSWERS
// ============================================
console.log("\n=== INTERVIEW QUESTIONS WITH DETAILED ANSWERS ===");
console.log(`
Q1: What's the difference between slice and splice?
A:
  - slice(start, end): Returns shallow copy, does NOT mutate original
    const arr = [1, 2, 3, 4, 5];
    const sliced = arr.slice(1, 3); // [2, 3]
    console.log(arr); // [1, 2, 3, 4, 5] (unchanged)
    Characteristics:
    - Returns new array
    - Does not modify original
    - Negative indices count from end: arr.slice(-2) // [4, 5]
    - If end omitted, goes to end: arr.slice(2) // [3, 4, 5]
  - splice(start, deleteCount, item1, item2...): Mutates original array
    const arr = [1, 2, 3, 4, 5];
    const removed = arr.splice(1, 2, 'a', 'b'); // Returns deleted elements
    console.log(arr); // [1, 'a', 'b', 4, 5] (mutated!)
    console.log(removed); // [2, 3]
    Characteristics:
    - Modifies original array
    - Can insert new elements
    - Returns array of deleted elements
  - Summary:
    slice = safe, non-mutating copy
    splice = mutating, for insertion/deletion

Q2: How does map differ from forEach?
A:
  - map: Returns new array with transformed elements
    const arr = [1, 2, 3];
    const doubled = arr.map(x => x * 2);
    console.log(doubled); // [2, 4, 6]
    console.log(arr); // [1, 2, 3] (unchanged)
    Use when: You need to transform array
    Returns: New array
    Chainable: Yes, can chain with .filter(), .reduce(), etc
  - forEach: Executes function but returns nothing
    const arr = [1, 2, 3];
    arr.forEach(x => console.log(x * 2)); // Prints: 2, 4, 6
    const result = arr.forEach(x => x * 2);
    console.log(result); // undefined
    Use when: You need side effects (logging, updating UI, etc)
    Returns: undefined
    Chainable: No
  Key differences:
    map: Functional approach, returns new array, chain operations
    forEach: Imperative approach, no return, use for side effects
  Performance: Similar, map slightly slower (creates new array)
  Best practice: Use map for transformations, forEach for side effects

Q3: What does reduce do?
A:
  - Accumulates array into single value using accumulator function
  - Signature: array.reduce(callback(accumulator, currentValue), initialValue)
    const arr = [1, 2, 3, 4];
    const sum = arr.reduce((acc, num) => acc + num, 0);
    console.log(sum); // 10
    Step by step:
    acc=0, num=1 => acc+num = 1
    acc=1, num=2 => acc+num = 3
    acc=3, num=3 => acc+num = 6
    acc=6, num=4 => acc+num = 10
  - Common use cases:
    1. Sum: [1,2,3].reduce((a,b) => a+b, 0) // 6
    2. Product: [2,3,4].reduce((a,b) => a*b, 1) // 24
    3. Group: arr.reduce((acc, item) => {...}, {})
    4. Count: arr.reduce((acc, item) => acc + 1, 0) // length
    5. Flatten: [[1],[2],[3]].reduce((a,b) => a.concat(b), []) // [1,2,3]
  - Without initialValue: First element is accumulator
    [1,2,3,4].reduce((a,b) => a+b) // First acc=1, then acc=1+2=3, etc
  - Important: Always provide initialValue to be safe
    [].reduce((a,b) => a+b, 0) // 0 (safe)
    [].reduce((a,b) => a+b) // TypeError if no initialValue
  - Most powerful array method, can implement any operation

Q4: What's the difference between find and filter?
A:
  - find(): Returns FIRST element that matches condition
    const arr = [1, 5, 10, 15, 20];
    const found = arr.find(x => x > 10);
    console.log(found); // 15 (first match)
    Characteristics:
    - Returns single element (not array)
    - Returns undefined if no match found
    - Stops searching after first match (efficient)
    - Perfect for: Finding one item by criteria
  - filter(): Returns NEW array with ALL matching elements
    const filtered = arr.filter(x => x > 10);
    console.log(filtered); // [15, 20] (all matches)
    Characteristics:
    - Returns array (even if one match)
    - Returns empty array if no matches
    - Checks entire array
    - Perfect for: Getting all matching items
  - findIndex(): Returns INDEX of first match
    const index = arr.findIndex(x => x > 10); // 3
  - When to use:
    find: Get one item by criteria
    filter: Get multiple items by criteria
    findIndex: Need position of item
  - Performance:
    find: Faster (stops early)
    filter: Slower (checks all elements)

Q5: When is const better than let for arrays/objects?
A:
  - const prevents REASSIGNMENT, not MUTATION
  Arrays:
    const arr = [1, 2, 3];
    arr[0] = 10; // Works! Mutating is allowed
    arr.push(4); // Works! Adding elements
    console.log(arr); // [10, 2, 3, 4]
    // arr = []; // Error! Reassignment not allowed
  Objects:
    const obj = { x: 1 };
    obj.x = 10; // Works! Modifying property
    obj.y = 20; // Works! Adding property
    console.log(obj); // { x: 10, y: 20 }
    // obj = {}; // Error! Reassignment not allowed
  Why const is better:
    1. Signals immutability to other developers
    2. Prevents accidental reassignment
    3. Helps catch bugs
    4. Makes code easier to reason about
    5. Some minifiers optimize const better
  Best practice:
    - Use const by default
    - Use let only when reassignment needed
    - Never use var
    - Example:
      const user = { name: 'John' }; // Use const
      let counter = 0; // Use let (will be reassigned)
      const counter2 = { value: 0 }; // Use const (mutate property instead)

Q6: What does flat() do?
A:
  - Flattens nested arrays by specified depth (default 1)
  Basic usage:
    const arr = [1, [2, 3], [4, [5, 6]]];
    const flat1 = arr.flat(); // [1, 2, 3, 4, [5, 6]] (depth 1)
    const flat2 = arr.flat(2); // [1, 2, 3, 4, 5, 6] (depth 2)
    const flatAll = arr.flat(Infinity); // [1, 2, 3, 4, 5, 6] (all levels)
  - Common uses:
    1. Flatten API responses
    2. Combine results from multiple queries
    3. Remove array nesting for processing
  - Related: flatMap() combines map + flat
    [1, 2, 3].flatMap(x => [x, x*2]); // [1, 2, 2, 4, 3, 6]
  - Parameters:
    array.flat(depth) // depth defaults to 1
  - Removes empty slots:
    [1, , 3].flat(); // [1, 3] (empty slot removed)
  - Browser support: ES2019, but widely supported

Q7: What's destructuring and why use it?
A:
  - Destructuring: Extracting values from arrays/objects into variables
  Array destructuring:
    const [a, b, c] = [1, 2, 3];
    console.log(a, b, c); // 1, 2, 3
    Skip elements: const [first, , third] = [1, 2, 3];
    Rest elements: const [head, ...tail] = [1, 2, 3, 4];
  Object destructuring:
    const { name, age } = { name: 'John', age: 30 };
    console.log(name, age); // John, 30
    Rename: const { name: personName } = { name: 'John' };
    Defaults: const { role = 'user' } = {}; // role = 'user'
    Nested: const { user: { name } } = response;
  Function parameters:
    const greet = ({ name, greeting = 'Hello' }) => {
      return \`\${greeting}, \${name}\`;
    };
    greet({ name: 'Alice' }); // Hello, Alice
  Why use destructuring:
    1. Cleaner, more readable code
    2. Reduces repetitive accessing (obj.prop)
    3. Declares variables and extracts in one step
    4. Can set defaults easily
    5. Makes function signatures clearer
    6. More maintainable
  Example benefit:
    // Without destructuring
    const name = user.name;
    const email = user.email;
    const phone = user.phone;
    // With destructuring
    const { name, email, phone } = user;

Q8: What's the difference between shallow copy and deep copy?
A:
  - Shallow copy: Copies only the top level of an object/array
    - Primitive values are copied
    - References to nested objects/arrays are copied (not the objects themselves)
    - Modifying nested properties affects original
    Example:
      const original = { name: 'John', address: { city: 'NYC' } };
      const shallow = { ...original };
      shallow.name = 'Jane'; // Doesn't affect original
      shallow.address.city = 'LA'; // AFFECTS original!
    Methods:
      - Spread operator: { ...obj }
      - Object.assign(): Object.assign({}, obj)
      - Array.slice(): arr.slice()
      - Array.concat(): arr.concat()
  - Deep copy: Copies the entire structure recursively
    - All nested objects/arrays are also copied
    - Modifying copy doesn't affect original
    Example:
      const deepCopy = JSON.parse(JSON.stringify(original));
      deepCopy.address.city = 'Boston'; // Doesn't affect original
    Methods:
      1. JSON.parse(JSON.stringify(obj)):
         + Simple, works for plain objects
         - Loses functions, undefined, Symbols, Dates
      2. Recursive function:
         + Works with anything
         - More code, must handle all types
      3. structuredClone(obj) (modern, recommended):
         + Works with most types
         + Handles Dates, Maps, Sets, etc.
         - May be slower than JSON for simple objects
    When to use:
      - Shallow copy: When you only need top-level independence
      - Deep copy: When working with nested structures that must be completely independent

Q9: What are template literals and why use them?
A:
  - Template literals: String syntax using backticks (\`) instead of quotes
  - Allow expression interpolation and multiline strings
  Basic syntax:
    const name = 'Alice';
    const age = 25;
    const message = \`Hello, \${name}! You are \${age} years old.\`;
    // "Hello, Alice! You are 25 years old."
  Features:
    1. Expression evaluation in \${...}
       const sum = \`5 + 3 = \${5 + 3}\`; // "5 + 3 = 8"
    2. Multiline strings (preserve whitespace and newlines)
       const html = \`
         <div>
           <h1>\${title}</h1>
         </div>
       \`;
    3. Tagged templates (advanced)
       function emphasize(strings, ...values) {
         return strings.join('');
       }
  Comparison with concatenation:
    Old: "Hello " + name + ", you are " + age + " years old"
    New: \`Hello \${name}, you are \${age} years old\`
  Common uses:
    1. HTML building: \`<button>\${label}</button>\`
    2. SQL queries: \`SELECT * FROM users WHERE id = \${userId}\`
    3. Error messages: \`User \${username} not found\`
    4. Logging: \`Processed \${count} items\`
  Benefits:
    - Cleaner, more readable syntax
    - No escaping quotes needed
    - Easy multiline strings
    - Expression evaluation built-in
    - More intuitive than concatenation
  Escaping backticks: Use backslash before backtick
`);


// ============================================
// INTERVIEW QUESTIONS COMPLETE
// ============================================
