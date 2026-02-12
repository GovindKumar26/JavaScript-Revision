// ============================================
// PRACTICE EXERCISES - DO WHAT'S ASKED
// ============================================
// Complete each task below. Practice the exact operations!

// ============================================
// SECTION 1: LOOPS
// ============================================

console.log('=== SECTION 1: LOOPS ===\n');

// Task 1: Use a FOR loop to print numbers 0 to 4
console.log('Task 1: FOR loop (0 to 4)');

for(let i=0 ; i<5 ; i++){
    console.log(i);
}



// Task 2: Use a WHILE loop to print numbers 0 to 2
console.log('\nTask 2: WHILE loop (0 to 2)');
let i = 0;
while(i<3){
    console.log(i);
}


// Task 3: Use a DO-WHILE loop to print numbers 0 to 1
console.log('\nTask 3: DO-WHILE loop (0 to 1)');
let i =0;
do {
    console.log(i);
} while(i<2);


// Task 4: Use FOR...OF to iterate this array and print each color
console.log('\nTask 4: FOR...OF loop');
const colors = ['red', 'green', 'blue'];
for(const c of colors){
console.log(c);
}


// Task 5: Use FOR...IN to iterate this array and print index and value
console.log('\nTask 5: FOR...IN loop');
const fruits = ['apple', 'banana', 'orange'];
// Your code here
for(let i in fruits){
    console.log(i, fruits[i]);
}

// ============================================
// SECTION 2: ARRAY ITERATION METHODS
// ============================================

console.log('\n=== SECTION 2: ARRAY ITERATION METHODS ===\n');

const numbers = [1, 2, 3, 4, 5];

// Task 6: Use forEach to print each number with its index
console.log('Task 6: forEach - print index and value');
numbers.forEach((val, idx)=>{
    console.log(val, idx);
})


// Task 7: Use map to double each number, store in new array
console.log('\nTask 7: map - double each number');
const arr = numbers.map((n)=>n*2);


// Task 8: Use filter to get only even numbers
console.log('\nTask 8: filter - get even numbers');
const evenN = numbers.filter((n)=>n%2==0);


// Task 9: Use reduce to sum all numbers
console.log('\nTask 9: reduce - sum all numbers');
const sumN = numbers.reduce((acc, curr)=> acc+curr, 0);


// Task 10: Use find to get the first number greater than 3
console.log('\nTask 10: find - first number > 3');
const ele = numbers.find((n)=>n>3);


// Task 11: Use findIndex to get index of first number > 3
console.log('\nTask 11: findIndex - index of first > 3');
// Your code here
const ans1 = numbers.findIndex((n)=>n>3)


// Task 12: Use some to check if array has any even numbers
console.log('\nTask 12: some - has even numbers?');
const ans3 = numbers.some((n)=>n%2==0);


// Task 13: Use every to check if all numbers are positive
console.log('\nTask 13: every - all positive?');
// Your code here
const ans4 = numbers.every((n)=>n>0)


// ============================================
// SECTION 3: ARRAY METHODS - MUTATING
// ============================================

console.log('\n=== SECTION 3: ARRAY METHODS - MUTATING ===\n');

// Task 14: Use push to add 4 to the end of this array
console.log('Task 14: push');
const arr1 = [1, 2, 3];
// Your code here
arr1.push(4);
console.log('After push:', arr1);

// Task 15: Use pop to remove last element
console.log('\nTask 15: pop');
const arr2 = [1, 2, 3, 4];
const a = arr2.pop();
// Your code here and store the popped value
console.log('After pop:', arr2);

// Task 16: Use unshift to add 0 at the beginning
console.log('\nTask 16: unshift');
const arr3 = [1, 2, 3];
arr3.unshift(0);
// Your code here
console.log('After unshift:', arr3);

// Task 17: Use shift to remove first element
console.log('\nTask 17: shift');
const arr4 = [0, 1, 2, 3];
arr4.shift();
// Your code here and store the shifted value
console.log('After shift:', arr4);

// Task 18: Use splice to remove 2 elements starting at index 2
console.log('\nTask 18: splice - remove');
const arr5 = [1, 2, 3, 4, 5];
arr5.splice(2, 2);
// Your code here
console.log('After splice:', arr5);

// Task 19: Use splice to insert 3, 4 at index 2
console.log('\nTask 19: splice - insert');
const arr6 = [1, 2, 5];

arr6.splice(2, 0, 3, 4);
// Your code here
console.log('After splice:', arr6);

// Task 20: Use splice to replace elements
console.log('\nTask 20: splice - replace');
const arr7 = [1, 2, 3, 4, 5];
// Use splice to remove 3 elements starting at index 1 and add 'a', 'b'
arr7.splice(1, 3, 'a','b');
// Your code here
console.log('After splice:', arr7);

// Task 21: Use reverse to reverse this array
console.log('\nTask 21: reverse');
const arr8 = [1, 2, 3, 4, 5];
// Your code here
arr8.reverse();
console.log('Reversed:', arr8);

// Task 22: Use sort to sort this array in ascending order
console.log('\nTask 22: sort - ascending');
const arr9 = [3, 1, 4, 1, 5, 9, 2, 6];
// Your code here (use compare function)
arr9.sort((a, b)=>a-b);
console.log('Sorted ascending:', arr9);

// Task 23: Use sort to sort this array in descending order
console.log('\nTask 23: sort - descending');
const arr10 = [3, 1, 4, 1, 5, 9, 2, 6];
arr9.sort((a,b)=> b-a);
// Your code here (use compare function)
console.log('Sorted descending:', arr10);

// Task 24: Use fill to fill indices 2 to 4 with 0
console.log('\nTask 24: fill');
const arr11 = [1, 2, 3, 4, 5];
// Your code here
arr11.fill(0, 2, 4);
console.log('After fill:', arr11);

// ============================================
// SECTION 4: ARRAY METHODS - NON-MUTATING
// ============================================

console.log('\n=== SECTION 4: ARRAY METHODS - NON-MUTATING ===\n');

// Task 25: Use slice to get elements from index 1 to 4
console.log('Task 25: slice');
const arr12 = [1, 2, 3, 4, 5];
const ab = arr12.slice(1, 4)
// Your code here
console.log('Original:', arr12);
// console.log('Sliced:', ...);

// Task 26: Use concat to merge these arrays
console.log('\nTask 26: concat');
const arr13 = [1, 2];
const arr14 = [3, 4];
const arr15 = [5, 6];
// Your code here - merge all three
const merged = arr13.concat(arr14).concat(arr15);
console.log('Merged:', /* your result */);

// Task 27: Use join to join array elements with ' - '
console.log('\nTask 27: join');
const arr16 = ['Hello', 'World', '!'];
// Your code here
arr16.join('-')
console.log('Joined:', /* your result */);

// Task 28: Use includes to check if 3 exists in array
console.log('\nTask 28: includes');
const arr17 = [1, 2, 3, 4, 5];
// Your code here
arr17.includes(3, 0)
console.log('Includes 3?', /* your result */);

// Task 29: Use indexOf to find index of 2
console.log('\nTask 29: indexOf');
const arr18 = [1, 2, 3, 2, 1];
// Your code here
const ans22 = arr18.indexOf(2);
console.log('indexOf(2):', /* your result */);

// Task 30: Use lastIndexOf to find last index of 2
console.log('\nTask 30: lastIndexOf');
const arr19 = [1, 2, 3, 2, 1];
// Your code here
arr19.lastIndexOf(2);
console.log('lastIndexOf(2):', /* your result */);

// Task 31: Use flat to flatten this nested array (depth 1)
console.log('\nTask 31: flat - depth 1');
const arr20 = [1, [2, 3], [4, [5, 6]]];
// Your code here
arr20.flat();
console.log('Flat(1):', /* your result */);

// Task 32: Use flat to completely flatten this array (depth 2)
console.log('\nTask 32: flat - depth 2');
const arr21 = [1, [2, 3], [4, [5, 6]]];
// Your code here
arr21.flat(2);
console.log('Flat(2):', /* your result */);

// ============================================
// SECTION 5: STRING METHODS
// ============================================

console.log('\n=== SECTION 5: STRING METHODS ===\n');

const str = 'Hello World';

// Task 33: Get the length of the string
console.log('Task 33: length');
// Your code here
str.lengths;
// Task 34: Use charAt to get character at index 0
console.log('\nTask 34: charAt');
// Your code here
str.charAt(0)
// Task 35: Use bracket notation to get character at index 6
console.log('\nTask 35: bracket notation');
// Your code here
str[6]

// Task 36: Use slice to get 'Hello' (first 5 chars)
console.log('\nTask 36: slice - first 5');
// Your code here
str.slice(0, 5);

// Task 37: Use slice to get 'World' (from index 6)
console.log('\nTask 37: slice - from index 6');
// Your code here
str.slice(6, 11)

// Task 38: Use slice with negative index to get last 5 chars
console.log('\nTask 38: slice - last 5');
// Your code here
str.slice(-5)

// Task 39: Use toUpperCase to convert to uppercase
console.log('\nTask 39: toUpperCase');
// Your code here

str.toUpperCase();

// Task 40: Use toLowerCase to convert to lowercase
console.log('\nTask 40: toLowerCase');
// Your code here
str.toLowerCase()

// Task 41: Use trim to remove whitespace from this string
console.log('\nTask 41: trim');
const str2 = '  Hello World  ';
// Your code here
str.trim();

// Task 42: Use split to split by space into array
console.log('\nTask 42: split by space');
const str3 = 'Hello World';
// Your code here
str3.split(" ");

// Task 43: Use split to split this CSV string by comma
console.log('\nTask 43: split by comma');
const str4 = 'apple,banana,orange';
// Your code here
str4.split(',');

// Task 44: Use split to convert string to array of characters
console.log('\nTask 44: split to chars');
const str5 = 'Hello';
str5.split('');
// Your code here

// Task 45: Use replace to replace 'World' with 'Earth'
console.log('\nTask 45: replace');
const str6 = 'Hello World';
// Your code here
str6.replace('World', 'Earth')

// Task 46: Use replaceAll to replace all 'World' with 'Earth'
console.log('\nTask 46: replaceAll');
const str7 = 'Hello World World';
str7.replaceAll('World', 'Earth');
// Your code here

// Task 47: Use includes to check if string contains 'is'
console.log('\nTask 47: includes');
const str8 = 'JavaScript is awesome';
// Your code here
str8.includes('is')

// Task 48: Use startsWith to check if starts with 'Java'
console.log('\nTask 48: startsWith');
const str9 = 'JavaScript';
// Your code here
str9.startsWith('Java');

// Task 49: Use endsWith to check if ends with 'some'
console.log('\nTask 49: endsWith');
const str10 = 'awesome';
// Your code here
str10.endsWith('some')

// Task 50: Use indexOf to find position of 'World'
console.log('\nTask 50: indexOf');
const str11 = 'Hello World';
// Your code here
str11.indexOf('World')

// Task 51: Use repeat to repeat 'Ha' 3 times
console.log('\nTask 51: repeat');
const str12 = 'Ha';
// Your code here
str12.repeat(3);

// Task 52: Use padStart to pad '5' to length 3 with '0'
console.log('\nTask 52: padStart');
const str13 = '5';
str13.padStart(3, '0')

// Your code here (result should be '005')

// Task 53: Use padEnd to pad '5' to length 3 with '0'
console.log('\nTask 53: padEnd');
const str14 = '5';
str14.padEnd(3, '0');
// Your code here (result should be '500')

// Task 54: Use concat to join these strings
console.log('\nTask 54: concat');
const str15 = 'Hello';
// Your code here - concat ' ', 'World', '!'
str15.concat(' ', 'World', '!');
// ============================================
// SECTION 6: ITERATING STRINGS
// ============================================

console.log('\n=== SECTION 6: ITERATING STRINGS ===\n');

const text = 'Hello';

// Task 55: Use FOR loop to print each character
console.log('Task 55: FOR loop over string');
// Your code here
for(let i = 0; i<text.length ; i++){
    console.log(text[i]);
}

// Task 56: Use FOR...OF to print each character
console.log('\nTask 56: FOR...OF over string');
// Your code here
for(const s of text){
    console.log(s);
}


// Task 57: Use split + forEach to print each character with index
console.log('\nTask 57: split + forEach');
// Your code here
text.split("").forEach((val, idx)=>{
    console.log(idx, val)
})


// ============================================
// SECTION 7: ITERATING OBJECTS
// ============================================

console.log('\n=== SECTION 7: ITERATING OBJECTS ===\n');

const person = {
    name: 'John',
    age: 30,
    city: 'New York'
};

// Task 58: Use FOR...IN to print each key and value
console.log('Task 58: FOR...IN');
// Your code here
for(x in person){
    console.log(x, person[x]);
}


// Task 59: Use Object.keys() + forEach to print key and value
console.log('\nTask 59: Object.keys()');
// Your code here
Object.keys(person).forEach((key)=>{
    console.log(key, person[key]);
})


// Task 60: Use Object.values() + forEach to print all values
console.log('\nTask 60: Object.values()');
// Your code here
Object.values(person).forEach(val=>
    console.log(val)
)


// Task 61: Use Object.entries() + forEach to print key-value pairs
console.log('\nTask 61: Object.entries()');
// Your code here
Object.entries(person).forEach((val)=>{
    console.log(val[0], val[1]);
})


// ============================================
// SECTION 8: PRACTICAL EXERCISES
// ============================================

console.log('\n=== SECTION 8: PRACTICAL EXERCISES ===\n');

// Task 62: Reverse "Hello" using split, reverse, join
console.log('Task 62: Reverse string');
const word1 = 'Hello';
// Your code here
word1.split('').reverse().join('');


// Task 63: Check if "racecar" is palindrome (compare with reversed)
console.log('\nTask 63: Palindrome check');
const word2 = 'racecar';
// Your code here



// Task 64: Count vowels in "Hello World"
console.log('\nTask 64: Count vowels');
const sentence1 = 'Hello World';
// Your code here (use loop and includes)


// Task 65: Remove duplicates from [1, 2, 2, 3, 3, 3] using Set + spread
console.log('\nTask 65: Remove duplicates');
const numbers2 = [1, 2, 2, 3, 3, 3];
// Your code here
const unique3 = [...new Set(numbers2)];



// Task 66: Find max in [3, 7, 2, 9, 1] using Math.max + spread
console.log('\nTask 66: Find max');
const numbers3 = [3, 7, 2, 9, 1];
// Your code here
const ans = Math.max(...numbers3)


// Task 67: Chunk [1,2,3,4,5,6,7,8] into groups of 3 using loop + slice
console.log('\nTask 67: Chunk array');
const numbers4 = [1, 2, 3, 4, 5, 6, 7, 8];
// Your code here (use for loop and slice)
for(let i=0  ; i<numbers4.length ; i=i+3){
    numbers4.slice(i, i+3);
}


// Task 68: Convert "hello world" to title case using split, map, join
console.log('\nTask 68: Title case');
const sentence2 = 'hello world';
// Your code here


// Task 69: Find longest word in "The quick brown fox" using split + reduce
console.log('\nTask 69: Longest word');
const sentence3 = 'The quick brown fox';
// Your code here


// Task 70: Sum [1,2,3,4,5] using reduce
console.log('\nTask 70: Sum array');
const numbers5 = [1, 2, 3, 4, 5];
// Your code here


// Task 71: Capitalize first letter of "hello" using charAt + slice
console.log('\nTask 71: Capitalize first');
const word3 = 'hello';
// Your code here


// Task 72: Count how many times 2 appears in [1,2,3,2,2,4] using filter
console.log('\nTask 72: Count occurrences');
const numbers6 = [1, 2, 3, 2, 2, 4];
// Your code here


// ============================================
// SECTION 9: ADVANCED OPERATIONS
// ============================================

console.log('\n=== SECTION 9: ADVANCED OPERATIONS ===\n');

// Task 73: Destructure first, second, and rest from this array
console.log('Task 73: Array destructuring');
const arr22 = [1, 2, 3, 4, 5];
// Your code here (const [first, second, ...rest] = ...)


// Task 74: Use spread to copy this array
console.log('\nTask 74: Spread - copy');
const original = [1, 2, 3];
// Your code here


// Task 75: Use spread to merge these arrays
console.log('\nTask 75: Spread - merge');
const arr23 = [1, 2];
const arr24 = [3, 4];
// Your code here


// Task 76: Use Array.from to convert "Hello" to array
console.log('\nTask 76: Array.from string');
const str16 = 'Hello';
// Your code here


// Task 77: Use Array.from to create range [1,2,3,4,5]
console.log('\nTask 77: Array.from range');
// Your code here (hint: { length: 5 }, (_, i) => i + 1)


// Task 78: Use Array.isArray to check if [1,2,3] is array
console.log('\nTask 78: Array.isArray');
// Your code here


// ============================================
// SECTION 10: LOOP PATTERNS
// ============================================

console.log('\n=== SECTION 10: LOOP PATTERNS ===\n');

// Task 79: Loop in reverse through ['a', 'b', 'c']
console.log('Task 79: Reverse iteration');
const letters = ['a', 'b', 'c'];
// Your code here (for loop from length-1 to 0)


// Task 80: Loop with step of 2 through [0,1,2,3,4,5,6,7,8,9]
console.log('\nTask 80: Skip even indices');
const nums = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9];
// Your code here (i += 2)


// Task 81: Use break to find first number > 5 in [1,3,6,2,8,4]
console.log('\nTask 81: Break on condition');
const nums2 = [1, 3, 6, 2, 8, 4];
// Your code here


// Task 82: Use continue to skip numbers <= 5 in [1,6,3,7,2,9]
console.log('\nTask 82: Continue to skip');
const nums3 = [1, 6, 3, 7, 2, 9];
// Your code here


// Task 83: Nested loops - create 3x3 multiplication table
console.log('\nTask 83: Nested loops');
// Your code here (two nested for loops)


// ============================================
// SECTION 11: QUICK CHALLENGES
// ============================================

console.log('\n=== SECTION 11: CHALLENGES ===\n');

// Task 84: FizzBuzz from 1 to 15
console.log('Task 84: FizzBuzz');
// Your code here (for loop with if/else)


// Task 85: Sum only even numbers from [1,2,3,4,5,6,7,8,9,10]
console.log('\nTask 85: Sum of evens');
const nums4 = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
// Your code here (filter + reduce)


// Task 86: Find duplicates in [1,2,2,3,3,4]
console.log('\nTask 86: Find duplicates');
const nums5 = [1, 2, 2, 3, 3, 4];
// Your code here (use Set or object)


// Task 87: Rotate [1,2,3,4,5] by 2 positions (result: [3,4,5,1,2])
console.log('\nTask 87: Rotate array');
const nums6 = [1, 2, 3, 4, 5];
// Your code here (use slice and spread)


// Task 88: Character frequency of "hello"
console.log('\nTask 88: Character frequency');
const word4 = 'hello';
// Your code here (use object and for...of)


console.log('\n=== PRACTICE COMPLETE! ===');
console.log('Complete each task and run the file to test!');
