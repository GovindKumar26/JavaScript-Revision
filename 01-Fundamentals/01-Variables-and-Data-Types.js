// ============================================
// 01. VARIABLES AND DATA TYPES
// ============================================

console.log("=== VARIABLES AND DATA TYPES ===\n");

// ============================================
// 1. DECLARING VARIABLES
// ============================================
console.log("--- Variable Declaration ---");

// var (old way - avoid in modern JS)
var name1 = "John";
console.log("var:", name1);

// let (block-scoped, can be reassigned)
let age = 25;
console.log("let:", age);
age = 26; // ✓ Can reassign
console.log("After reassign:", age);

// const (block-scoped, cannot be reassigned)
const email = "john@example.com";
console.log("const:", email);
// email = "new@example.com"; // ✗ Error: Assignment to constant variable

// ============================================
// 2. PRIMITIVE DATA TYPES
// ============================================
console.log("\n--- Primitive Data Types ---");

// Number (integers and floats)
const integer = 42;
const float = 3.14;
const negative = -10;
const scientific = 1e3; // 1000
console.log("Numbers:", integer, float, negative, scientific);

// String
const str1 = "Double quotes";
const str2 = 'Single quotes';
const str3 = `Backticks (template literals)`;
console.log("Strings:", str1, str2, str3);

// Boolean
const isActive = true;
const isEmpty = false;
console.log("Booleans:", isActive, isEmpty);

// null (intentional absence)
let value = null;
console.log("null:", value, typeof value); // typeof null = "object" (quirk!)

// undefined (uninitialized variable)
let notDefined;
console.log("undefined:", notDefined, typeof notDefined);

// Symbol (unique identifier)
const sym1 = Symbol("id");
const sym2 = Symbol("id");
console.log("Symbols:", sym1, sym2, sym1 === sym2); // false (unique)

// BigInt (numbers larger than MAX_SAFE_INTEGER)
const bigNum = 9007199254740991n; // Add 'n' at the end
console.log("BigInt:", bigNum);

// ============================================
// 3. COMPLEX DATA TYPES (Objects)
// ============================================
console.log("\n--- Complex Data Types ---");

// Object
const user = {
  name: "Alice",
  age: 30,
  email: "alice@example.com",
  isActive: true
};
console.log("Object:", user);
console.log("Accessing properties:", user.name, user["age"]);

// Array
const numbers = [1, 2, 3, 4, 5];
const mixed = [1, "string", true, { id: 1 }, [1, 2]];
console.log("Arrays:", numbers, mixed);
console.log("Accessing array:", numbers[0], numbers.length);

// Function
const greet = function(name) {
  return `Hello, ${name}!`;
};
console.log("Function result:", greet("Bob"));

// Date
const now = new Date();
console.log("Date:", now);

// ============================================
// 4. TYPEOF OPERATOR
// ============================================
console.log("\n--- Typeof Operator ---");

console.log(typeof 42);           // "number"
console.log(typeof "hello");      // "string"
console.log(typeof true);         // "boolean"
console.log(typeof undefined);    // "undefined"
console.log(typeof Symbol("x"));  // "symbol"
console.log(typeof 42n);          // "bigint"
console.log(typeof {});           // "object"
console.log(typeof []);           // "object" (arrays are objects)
console.log(typeof null);         // "object" (quirk!)
console.log(typeof function(){}); // "function"

// ============================================
// 5. TYPE COERCION
// ============================================
console.log("\n--- Type Coercion ---");

// Implicit coercion
console.log("5" + 3);           // "53" (string concatenation)
console.log(5 + "3");           // "53" (number converted to string)
console.log("5" - 3);           // 2 (string converted to number)
console.log(true + 1);          // 2 (true → 1)
console.log(false + 1);         // 1 (false → 0)
console.log(null + 1);          // 1 (null → 0)
console.log(undefined + 1);     // NaN

// Explicit coercion
console.log(String(42));        // "42"
console.log(Number("42"));      // 42
console.log(Boolean(0));        // false
console.log(Boolean("hello"));  // true
console.log(Boolean(""));       // false

// ============================================
// 6. TRUTHY AND FALSY VALUES
// ============================================
console.log("\n--- Truthy vs Falsy ---");

// Falsy values: false, 0, "", null, undefined, NaN
const falsy = [false, 0, "", null, undefined, NaN];

console.log("Falsy values:");
falsy.forEach(val => {
  console.log(val, "→", Boolean(val));
});

// Everything else is truthy
console.log("\nTruthy examples:");
console.log(Boolean(1));        // true
console.log(Boolean("hello"));  // true
console.log(Boolean([]));       // true (even empty array!)
console.log(Boolean({}));       // true (even empty object!)

// ============================================
// 7. IMMUTABILITY OF PRIMITIVES
// ============================================
console.log("\n--- Immutability of Primitives ---");

let a = 10;
let b = a;
b = 20;
console.log("a:", a, "b:", b); // a stays 10

{let str = "hello";
let str2 = str;
str2 = "world";
console.log("str:", str, "str2:", str2); // str stays "hello"
}

// But objects are mutable (reference types)
let obj1 = { value: 10 };
let obj2 = obj1;
obj2.value = 20;
console.log("obj1:", obj1, "obj2:", obj2); // Both show value: 20

// ============================================
// 8. SPECIAL NUMBERS
// ============================================
console.log("\n--- Special Numbers ---");

console.log(typeof NaN);           // "number" (quirk!)
console.log(NaN === NaN);          // false (special case!)
console.log(isNaN(NaN));           // true
console.log(Number.isNaN(NaN));    // true (better way)

console.log(Infinity);             // Infinity
console.log(-Infinity);            // -Infinity
console.log(1 / 0);                // Infinity
console.log(-1 / 0);               // -Infinity
console.log(0 / 0);                // NaN

// MAX_SAFE_INTEGER
console.log(Number.MAX_SAFE_INTEGER);  // 9007199254740991
console.log(Number.MIN_SAFE_INTEGER);  // -9007199254740991

// ============================================
// INTERVIEW QUESTIONS WITH DETAILED ANSWERS
// ============================================
console.log("\n=== INTERVIEW QUESTIONS WITH DETAILED ANSWERS ===");
console.log(`
Q1: What's the difference between let and const?
A: 
  - let: Block-scoped, can be reassigned and re-declared (in different blocks)
  - const: Block-scoped, cannot be reassigned, but object contents can be mutated
  - Both have Temporal Dead Zone (TDZ) unlike var
  - Use const by default, let when reassignment needed, avoid var
  Example:
    const obj = { x: 1 }; // Cannot reassign obj, but can modify properties
    obj.x = 2; // This works
    obj = {}; // This throws error

Q2: Why does typeof null return "object"?
A:
  - This is a historical bug in JavaScript's original implementation
  - Null was represented as all zeros in memory, similar to object pointers
  - Cannot be fixed without breaking existing code
  - typeof null === 'object' is technically wrong but remains for compatibility
  - To check for null: use === null or Object.is(value, null)

Q3: What is the difference between == and ===?
A:
  - ===: Strict equality (no type coercion)
    - Compares both value AND type
    - 5 === '5' returns false
    - null === undefined returns false
    - 0 === false returns false
  - ==: Loose equality (with type coercion)
    - Converts both sides to same type first
    - 5 == '5' returns true (string converted to number)
    - null == undefined returns true
    - 0 == false returns true
  - Best practice: Always use === for predictable behavior

Q4: What is NaN and how to check for it?
A:
  - NaN stands for "Not-a-Number"
  - typeof NaN returns 'number' (quirk!)
  - Unique property: NaN !== NaN (it's not equal to itself!)
  - Ways to check:
    1. Number.isNaN(value) - BEST (checks if actually NaN)
    2. Object.is(value, NaN) - Also good
    3. isNaN(value) - Avoid (does type coercion: isNaN('text') is true)
  - Created by: 0/0, undefined operations, Number('invalid')

Q5: What's the difference between undefined and null?
A:
  - undefined:
    - Means variable declared but not assigned
    - Default return value of functions without return statement
    - Function parameter not provided
    - Object property that doesn't exist
    - typeof undefined === 'undefined'
    - Unintentional absence of value
  - null:
    - Explicitly assigned absence of value
    - Programmer intentionally sets to null
    - typeof null === 'object' (quirk)
    - Must be explicitly set
  - Comparison: null == undefined (true), null === undefined (false)
  - Use null for intentional "no value"
  - undefined happens automatically in many cases
`);






