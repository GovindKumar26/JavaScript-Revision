// ============================================
// 02. OPERATORS AND CONTROL FLOW
// ============================================

console.log("=== OPERATORS AND CONTROL FLOW ===\n");

// ============================================
// 1. ARITHMETIC OPERATORS
// ============================================
console.log("--- Arithmetic Operators ---");

const a = 10;
const b = 3;

console.log("Addition:", a + b);          // 13
console.log("Subtraction:", a - b);      // 7
console.log("Multiplication:", a * b);   // 30
console.log("Division:", a / b);         // 3.333...
console.log("Modulo (remainder):", a % b); // 1
console.log("Exponentiation:", a ** b);  // 1000 (10^3)

// ============================================
// 2. INCREMENT/DECREMENT OPERATORS
// ============================================
console.log("\n--- Increment/Decrement ---");

let x = 5;
console.log("x++:", x++); // 5 (post-increment)
console.log("x after:", x); // 6

let y = 5;
console.log("++y:", ++y); // 6 (pre-increment)
console.log("y after:", y); // 6

let z = 5;
console.log("z--:", z--); // 5 (post-decrement)
console.log("z after:", z); // 4

// ============================================
// 3. ASSIGNMENT OPERATORS
// ============================================
console.log("\n--- Assignment Operators ---");

let num = 10;
num += 5;    // num = num + 5 → 15
console.log("After +=:", num);

num -= 3;    // num = num - 3 → 12
console.log("After -=:", num);

num *= 2;    // num = num * 2 → 24
console.log("After *=:", num);

num /= 4;    // num = num / 4 → 6
console.log("After /=:", num);

num %= 4;    // num = num % 4 → 2
console.log("After %=:", num);

// ============================================
// 4. COMPARISON OPERATORS
// ============================================
console.log("\n--- Comparison Operators ---");

console.log("5 > 3:", 5 > 3);        // true
console.log("5 < 3:", 5 < 3);        // false
console.log("5 >= 5:", 5 >= 5);      // true
console.log("5 <= 5:", 5 <= 5);      // true
console.log("5 == 5:", 5 == 5);      // true
console.log("5 == '5':", 5 == '5');  // true (coercion)
console.log("5 === '5':", 5 === '5'); // false (strict)
console.log("5 != 3:", 5 != 3);      // true
console.log("5 !== '5':", 5 !== '5'); // true

// ============================================
// 5. LOGICAL OPERATORS
// ============================================
console.log("\n--- Logical Operators ---");

// AND (&&)
console.log("true && true:", true && true);     // true
console.log("true && false:", true && false);   // false
console.log("5 > 3 && 2 < 4:", 5 > 3 && 2 < 4); // true

// OR (||)
console.log("true || false:", true || false);   // true
console.log("false || false:", false || false); // false
console.log("5 > 10 || 2 < 4:", 5 > 10 || 2 < 4); // true

// NOT (!)
console.log("!true:", !true);        // false
console.log("!false:", !false);      // true
console.log("!0:", !0);              // true
console.log("!1:", !1);              // false

// Short-circuit evaluation
console.log("\nShort-circuit evaluation:");
let result = 0 && (result = 5); // Right side not evaluated
console.log("0 && (result = 5):", result); // 0 (result not changed)

result = 1 || (result = 5); // Right side not evaluated
console.log("1 || (result = 5):", result); // 1 (result not changed)

// ============================================
// 6. CONDITIONAL (TERNARY) OPERATOR
// ============================================
console.log("\n--- Ternary Operator ---");

const age = 18;
const status = age >= 18 ? "Adult" : "Minor";
console.log("Status:", status); // "Adult"

// Nested ternary
{const score = 75;
const grade = score >= 90 ? "A" : score >= 80 ? "B" : score >= 70 ? "C" : "F";
console.log("Grade:", grade); // "C"
}

// ============================================
// 7. IF/ELSE STATEMENTS
// ============================================
console.log("\n--- If/Else Statements ---");

const temperature = 30;

if (temperature > 30) {
  console.log("It's hot!");
} else if (temperature > 20) {
  console.log("It's warm");
} else if (temperature > 10) {
  console.log("It's cool");
} else {
  console.log("It's cold!");
}

// ============================================
// 8. SWITCH STATEMENTS
// ============================================
console.log("\n--- Switch Statements ---");

const day = 3;
let dayName;

switch(day) {
  case 1:
    dayName = "Monday";
    break;
  case 2:
    dayName = "Tuesday";
    break;
  case 3:
    dayName = "Wednesday";
    break;
  case 4:
    dayName = "Thursday";
    break;
  case 5:
    dayName = "Friday";
    break;
  case 6:
  case 7:
    dayName = "Weekend";
    break;
  default:
    dayName = "Invalid";
}
console.log("Day:", dayName); // "Wednesday"

// ============================================
// 9. FOR LOOP
// ============================================
console.log("\n--- For Loop ---");

// Traditional for loop
console.log("Traditional for loop:");
for (let i = 0; i < 5; i++) {
  console.log("i:", i);
}

// For loop with break
console.log("\nFor loop with break:");
for (let i = 0; i < 10; i++) {
  if (i === 3) break;
  console.log(i);
}

// For loop with continue
console.log("\nFor loop with continue:");
for (let i = 0; i < 5; i++) {
  if (i === 2) continue;
  console.log(i);
}

// ============================================
// 10. WHILE AND DO-WHILE LOOPS
// ============================================
console.log("\n--- While Loops ---");

let i = 0;
while (i < 3) {
  console.log("While:", i);
  i++;
}

// Do-while (executes at least once)
console.log("\nDo-while:");
let j = 0;
do {
  console.log("Do-while:", j);
  j++;
} while (j < 3);

// ============================================
// 11. FOR-IN LOOP (for object keys)
// ============================================
console.log("\n--- For-In Loop ---");

const person = {
  name: "John",
  age: 30,
  city: "NYC"
};

for (let key in person) {
  console.log(`${key}: ${person[key]}`);
}

// ============================================
// 12. FOR-OF LOOP (for array/iterable values)
// ============================================
console.log("\n--- For-Of Loop ---");

const numbers = [10, 20, 30];
for (let num of numbers) {
  console.log("Number:", num);
}

const str = "Hi";
for (let char of str) {
  console.log("Char:", char);
}

// ============================================
// 13. LOGICAL OPERATORS USAGE PATTERNS
// ============================================
console.log("\n--- Logical Operators Usage Patterns ---");

// Default value with ||
const userName = null;
const displayName = userName || "Guest";
console.log("Display name:", displayName); // "Guest"

// Default value with ?? (nullish coalescing)
const score = 0;
const defaultScore = score ?? 100;
console.log("Default score:", defaultScore); // 0 (not replaced)

// Conditional execution with &&
const isAdmin = true;
isAdmin && console.log("Admin menu shown");

// ============================================
// INTERVIEW QUESTIONS WITH DETAILED ANSWERS
// ============================================
console.log("\n=== INTERVIEW QUESTIONS WITH DETAILED ANSWERS ===");
console.log(`
Q1: What's the difference between = == and ===?
A:
  - = (Assignment): Assigns value to variable
    const x = 5; // Assigns 5 to x
  - == (Loose Equality): Compares values with type coercion
    5 == '5' // true (string converted to number)
    0 == false // true (false converted to 0)
    null == undefined // true
  - === (Strict Equality): Compares value AND type, no coercion
    5 === '5' // false (different types)
    0 === false // false
    null === undefined // false
  - Best practice: Always use === to avoid unexpected coercion bugs

Q2: What does short-circuit evaluation mean?
A:
  - && (AND) stops when first falsy value found
    true && true && false && alert('never runs'); // alert never executes
    Benefits: Can use for conditional execution
    Example: user && console.log(user.name); // Logs only if user exists
  - || (OR) stops when first truthy value found
    false || 0 || null || 'default' || alert(); // Returns 'default', alert never runs
    Use case: const name = userInput || 'Guest';
  - Provides performance optimization by not evaluating unnecessary code

Q3: What's the difference between break and continue?
A:
  - break: Immediately exits the entire loop
    for (let i = 0; i < 5; i++) {
      if (i === 3) break; // Loop exits completely
      console.log(i); // Prints: 0, 1, 2
    }
  - continue: Skips current iteration, continues to next
    for (let i = 0; i < 5; i++) {
      if (i === 2) continue; // Skips just this iteration
      console.log(i); // Prints: 0, 1, 3, 4
    }
  - Both work in loops (for, while, do-while)
  - Cannot use outside of loops (will throw error)

Q4: When would you use for-in vs for-of?
A:
  - for-in: Iterates over object keys (and enumerable properties)
    const obj = { a: 1, b: 2, c: 3 };
    for (let key in obj) console.log(key); // Prints: a, b, c
    const arr = ['x', 'y', 'z'];
    for (let index in arr) console.log(index); // Prints: 0, 1, 2 (as strings!)
  - for-of: Iterates over iterable values (arrays, strings, etc)
    const arr = ['x', 'y', 'z'];
    for (let value of arr) console.log(value); // Prints: x, y, z
    const str = 'hi';
    for (let char of str) console.log(char); // Prints: h, i
  - for-in includes inherited properties (use hasOwnProperty to filter)
  - Use for-in for objects, for-of for arrays/iterables

Q5: What's the difference between null coalescing (??) and OR (||)?
A:
  - ?? (Nullish Coalescing): Returns right side only if left is null/undefined
    const x = 0 ?? 'default'; // x = 0 (0 is valid, not nullish)
    const y = null ?? 'default'; // y = 'default'
    const z = undefined ?? 'default'; // z = 'default'
  - || (Logical OR): Returns right side if left is any falsy value
    const x = 0 || 'default'; // x = 'default' (0 is falsy)
    const y = '' || 'default'; // y = 'default' (empty string is falsy)
    const z = false || 'default'; // z = 'default'
  - Use ?? for intentional null/undefined checks
  - Use || for general falsy checks or default values
  - ?? is more specific and usually safer for defaults

Q6: Can switch use non-exact comparison?
A:
  - NO! Switch ALWAYS uses strict equality (===)
    switch (value) {
      case 5: // Matches ONLY with ===
        console.log('five');
      case '5': // Different case (string, not number)
        console.log('five string');
    }
    switch (5) {
      case 5: console.log('matched'); // This executes
      case '5': console.log('also matched?'); // This does NOT execute
    }
  - Cannot change comparison behavior
  - If you need loose comparison, use if statements
  - This is a common gotcha - switch uses === not ==
  - Always remember: switch is strict comparison only
`);
