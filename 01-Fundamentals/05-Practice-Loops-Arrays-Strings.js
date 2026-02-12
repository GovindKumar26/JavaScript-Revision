// ============================================
// PRACTICE: LOOPS, ARRAYS, STRINGS & METHODS
// ============================================
// Less theory, more practice!

// ============================================
// 1. VARIABLES QUICK RECAP
// ============================================

// var - function scoped, can redeclare, hoisted
var x = 10;
var x = 20; // OK

// let - block scoped, cannot redeclare, hoisted but not initialized
let y = 30;
// let y = 40; // Error

// const - block scoped, must initialize, cannot reassign
const z = 50;
// z = 60; // Error

console.log('\n=== VARIABLES ===');
console.log('var:', x, 'let:', y, 'const:', z);

// ============================================
// 2. LOOPS - ALL TYPES
// ============================================

console.log('\n=== FOR LOOP ===');
for (let i = 0; i < 5; i++) {
    console.log('i =', i);
}

console.log('\n=== WHILE LOOP ===');
let count = 0;
while (count < 3) {
    console.log('count =', count);
    count++;
}

console.log('\n=== DO-WHILE LOOP ===');
let num = 0;
do {
    console.log('num =', num);
    num++;
} while (num < 2);

console.log('\n=== FOR...OF (values) ===');
const colors = ['red', 'green', 'blue'];
for (const color of colors) {
    console.log(color);
}

console.log('\n=== FOR...IN (keys/indices) ===');
for (const index in colors) {
    console.log(index, ':', colors[index]);
}

// ============================================
// 3. ITERATING ARRAYS
// ============================================

const numbers = [1, 2, 3, 4, 5];

console.log('\n=== ARRAY.forEach() ===');
numbers.forEach((num, index) => {
    console.log(`Index ${index}: ${num}`);
});

console.log('\n=== ARRAY.map() - Transform ===');
const doubled = numbers.map(num => num * 2);
console.log('Original:', numbers);
console.log('Doubled:', doubled);

console.log('\n=== ARRAY.filter() - Filter ===');
const evens = numbers.filter(num => num % 2 === 0);
console.log('Evens:', evens);

console.log('\n=== ARRAY.reduce() - Accumulate ===');
const sum = numbers.reduce((acc, num) => acc + num, 0);
console.log('Sum:', sum);

console.log('\n=== ARRAY.find() - First Match ===');
const firstEven = numbers.find(num => num % 2 === 0);
console.log('First even:', firstEven);

console.log('\n=== ARRAY.findIndex() ===');
const index = numbers.findIndex(num => num > 3);
console.log('First index > 3:', index);

console.log('\n=== ARRAY.some() - At Least One ===');
const hasEven = numbers.some(num => num % 2 === 0);
console.log('Has even?', hasEven);

console.log('\n=== ARRAY.every() - All Must Match ===');
const allPositive = numbers.every(num => num > 0);
console.log('All positive?', allPositive);

// ============================================
// 4. ARRAY METHODS - ESSENTIAL
// ============================================

console.log('\n=== ARRAY METHODS ===');

// push/pop - end
const arr1 = [1, 2, 3];
arr1.push(4); // Add to end
console.log('After push(4):', arr1);
const popped = arr1.pop(); // Remove from end
console.log('After pop():', arr1, 'popped:', popped);

// unshift/shift - beginning
const arr2 = [1, 2, 3];
arr2.unshift(0); // Add to beginning
console.log('After unshift(0):', arr2);
const shifted = arr2.shift(); // Remove from beginning
console.log('After shift():', arr2, 'shifted:', shifted);

// splice - add/remove anywhere
const arr3 = [1, 2, 3, 4, 5];
arr3.splice(2, 2); // Remove 2 elements starting at index 2
console.log('After splice(2,2):', arr3);

const arr4 = [1, 2, 5];
arr4.splice(2, 0, 3, 4); // Insert 3,4 at index 2
console.log('After splice(2,0,3,4):', arr4);

const arr5 = [1, 2, 3, 4, 5];
const removed = arr5.splice(1, 3, 'a', 'b'); // Remove 3, add 'a','b'
console.log('After splice(1,3,"a","b"):', arr5, 'removed:', removed);

// slice - copy portion (doesn't mutate)
const arr6 = [1, 2, 3, 4, 5];
const sliced = arr6.slice(1, 4); // From index 1 to 4 (exclusive)
console.log('Original:', arr6);
console.log('Sliced (1,4):', sliced);

// concat - merge arrays
const arr7 = [1, 2];
const arr8 = [3, 4];
const merged = arr7.concat(arr8, [5, 6]);
console.log('Concat:', merged);

// reverse - reverse in place (mutates!)
const arr9 = [1, 2, 3, 4, 5];
arr9.reverse();
console.log('Reversed:', arr9);

// sort - sorts in place (mutates!)
const arr10 = [3, 1, 4, 1, 5, 9, 2, 6];
arr10.sort((a, b) => a - b); // Ascending
console.log('Sorted ascending:', arr10);

const arr11 = [3, 1, 4, 1, 5, 9, 2, 6];
arr11.sort((a, b) => b - a); // Descending
console.log('Sorted descending:', arr11);

// join - array to string
const arr12 = ['Hello', 'World', '!'];
const joined = arr12.join(' ');
console.log('Joined:', joined);

// includes - check if exists
const arr13 = [1, 2, 3, 4, 5];
console.log('Includes 3?', arr13.includes(3));
console.log('Includes 10?', arr13.includes(10));

// indexOf/lastIndexOf
const arr14 = [1, 2, 3, 2, 1];
console.log('indexOf(2):', arr14.indexOf(2));
console.log('lastIndexOf(2):', arr14.lastIndexOf(2));

// flat - flatten nested arrays
const arr15 = [1, [2, 3], [4, [5, 6]]];
console.log('Flat(1):', arr15.flat(1));
console.log('Flat(2):', arr15.flat(2));

// fill - fill with value
const arr16 = [1, 2, 3, 4, 5];
arr16.fill(0, 2, 4); // Fill with 0 from index 2 to 4
console.log('After fill(0,2,4):', arr16);

// ============================================
// 5. STRING METHODS - ESSENTIAL
// ============================================

console.log('\n=== STRING METHODS ===');

const str = 'Hello World';

// Length
console.log('Length:', str.length);

// charAt / []
console.log('charAt(0):', str.charAt(0));
console.log('[0]:', str[0]);

// slice - extract substring
console.log('slice(0,5):', str.slice(0, 5));
console.log('slice(6):', str.slice(6));
console.log('slice(-5):', str.slice(-5)); // Last 5 chars

// substring - similar to slice (no negative indices)
console.log('substring(0,5):', str.substring(0, 5));

// substr - DEPRECATED (start, length)
console.log('substr(0,5):', str.substr(0, 5));

// toUpperCase / toLowerCase
console.log('Upper:', str.toUpperCase());
console.log('Lower:', str.toLowerCase());

// trim - remove whitespace
const str2 = '  Hello World  ';
console.log('Original:', `'${str2}'`);
console.log('Trimmed:', `'${str2.trim()}'`);
console.log('TrimStart:', `'${str2.trimStart()}'`);
console.log('TrimEnd:', `'${str2.trimEnd()}'`);

// split - string to array
const str3 = 'apple,banana,orange';
console.log('Split by comma:', str3.split(','));

const str4 = 'Hello World';
console.log('Split by space:', str4.split(' '));
console.log('Split to chars:', str4.split(''));

// replace / replaceAll
const str5 = 'Hello World World';
console.log('Replace first:', str5.replace('World', 'Earth'));
console.log('Replace all:', str5.replaceAll('World', 'Earth'));

// includes / startsWith / endsWith
const str6 = 'JavaScript is awesome';
console.log('Includes "is"?', str6.includes('is'));
console.log('Starts with "Java"?', str6.startsWith('Java'));
console.log('Ends with "some"?', str6.endsWith('some'));

// indexOf / lastIndexOf
const str7 = 'Hello World World';
console.log('indexOf("World"):', str7.indexOf('World'));
console.log('lastIndexOf("World"):', str7.lastIndexOf('World'));
console.log('indexOf("xyz"):', str7.indexOf('xyz')); // -1 if not found

// repeat
const str8 = 'Ha';
console.log('Repeat 3:', str8.repeat(3));

// padStart / padEnd
const str9 = '5';
console.log('PadStart:', str9.padStart(3, '0')); // "005"
console.log('PadEnd:', str9.padEnd(3, '0'));     // "500"

// match - regex
const str10 = 'The year is 2026';
console.log('Match digits:', str10.match(/\d+/));

// search - find position
console.log('Search for "year":', str10.search('year'));

// concat
const str11 = 'Hello';
console.log('Concat:', str11.concat(' ', 'World', '!'));

// ============================================
// 6. ITERATING STRINGS
// ============================================

console.log('\n=== ITERATING STRINGS ===');

const text = 'Hello';

console.log('For loop:');
for (let i = 0; i < text.length; i++) {
    console.log(text[i]);
}

console.log('\nFor...of:');
for (const char of text) {
    console.log(char);
}

console.log('\nSplit + forEach:');
text.split('').forEach((char, i) => {
    console.log(`${i}: ${char}`);
});

// ============================================
// 7. ITERATING OBJECTS
// ============================================

console.log('\n=== ITERATING OBJECTS ===');

const person = {
    name: 'John',
    age: 30,
    city: 'New York'
};

console.log('For...in (keys):');
for (const key in person) {
    console.log(`${key}: ${person[key]}`);
}

console.log('\nObject.keys():');
Object.keys(person).forEach(key => {
    console.log(`${key}: ${person[key]}`);
});

console.log('\nObject.values():');
Object.values(person).forEach(value => {
    console.log(value);
});

console.log('\nObject.entries():');
Object.entries(person).forEach(([key, value]) => {
    console.log(`${key}: ${value}`);
});

// ============================================
// 8. PRACTICE EXERCISES
// ============================================

console.log('\n=== PRACTICE EXERCISES ===');

// Exercise 1: Reverse a string
function reverseString(str) {
    return str.split('').reverse().join('');
}
console.log('Reverse "Hello":', reverseString('Hello'));

// Exercise 2: Palindrome check
function isPalindrome(str) {
    const reversed = str.split('').reverse().join('');
    return str === reversed;
}
console.log('Is "racecar" palindrome?', isPalindrome('racecar'));
console.log('Is "hello" palindrome?', isPalindrome('hello'));

// Exercise 3: Count vowels
function countVowels(str) {
    const vowels = 'aeiouAEIOU';
    let count = 0;
    for (const char of str) {
        if (vowels.includes(char)) count++;
    }
    return count;
}
console.log('Vowels in "Hello World":', countVowels('Hello World'));

// Exercise 4: Remove duplicates from array
function removeDuplicates(arr) {
    return [...new Set(arr)];
}
console.log('Remove duplicates [1,2,2,3,3,3]:', removeDuplicates([1, 2, 2, 3, 3, 3]));

// Exercise 5: Find max in array
function findMax(arr) {
    return Math.max(...arr);
}
console.log('Max of [3,7,2,9,1]:', findMax([3, 7, 2, 9, 1]));

// Exercise 6: Chunk array
function chunkArray(arr, size) {
    const result = [];
    for (let i = 0; i < arr.length; i += size) {
        result.push(arr.slice(i, i + size));
    }
    return result;
}
console.log('Chunk [1,2,3,4,5,6,7,8] by 3:', chunkArray([1, 2, 3, 4, 5, 6, 7, 8], 3));

// Exercise 7: Flatten array
function flattenArray(arr) {
    return arr.flat(Infinity);
}
console.log('Flatten [1,[2,[3,[4]]]]:', flattenArray([1, [2, [3, [4]]]]));

// Exercise 8: Title case
function titleCase(str) {
    return str.split(' ')
        .map(word => word[0].toUpperCase() + word.slice(1).toLowerCase())
        .join(' ');
}
console.log('Title case "hello world":', titleCase('hello world'));

// Exercise 9: Anagram check
function areAnagrams(str1, str2) {
    const normalize = str => str.toLowerCase().split('').sort().join('');
    return normalize(str1) === normalize(str2);
}
console.log('Are "listen" & "silent" anagrams?', areAnagrams('listen', 'silent'));

// Exercise 10: Find longest word
function findLongestWord(str) {
    const words = str.split(' ');
    return words.reduce((longest, current) => 
        current.length > longest.length ? current : longest
    );
}
console.log('Longest word in "The quick brown fox":', findLongestWord('The quick brown fox'));

// Exercise 11: Sum of array
function sumArray(arr) {
    return arr.reduce((sum, num) => sum + num, 0);
}
console.log('Sum of [1,2,3,4,5]:', sumArray([1, 2, 3, 4, 5]));

// Exercise 12: Capitalize first letter
function capitalizeFirst(str) {
    return str.charAt(0).toUpperCase() + str.slice(1);
}
console.log('Capitalize "hello":', capitalizeFirst('hello'));

// Exercise 13: Reverse words in sentence
function reverseWords(str) {
    return str.split(' ').reverse().join(' ');
}
console.log('Reverse words "Hello World":', reverseWords('Hello World'));

// Exercise 14: Count occurrences
function countOccurrences(arr, value) {
    return arr.filter(item => item === value).length;
}
console.log('Count 2 in [1,2,3,2,2,4]:', countOccurrences([1, 2, 3, 2, 2, 4], 2));

// Exercise 15: Get unique characters
function uniqueChars(str) {
    return [...new Set(str)].join('');
}
console.log('Unique chars in "hello":', uniqueChars('hello'));

// ============================================
// 9. ADVANCED ARRAY OPERATIONS
// ============================================

console.log('\n=== ADVANCED ARRAY OPERATIONS ===');

// Array destructuring
const [first, second, ...rest] = [1, 2, 3, 4, 5];
console.log('First:', first, 'Second:', second, 'Rest:', rest);

// Spread operator - copy array
const original = [1, 2, 3];
const copy = [...original];
console.log('Copy:', copy);

// Spread operator - merge arrays
const arr21 = [1, 2];
const arr22 = [3, 4];
const combined = [...arr21, ...arr22];
console.log('Combined:', combined);

// Array.from - create from iterable
const str12 = 'Hello';
console.log('Array.from string:', Array.from(str12));

const range = Array.from({ length: 5 }, (_, i) => i + 1);
console.log('Range 1-5:', range);

// Array.isArray
console.log('Is [1,2,3] array?', Array.isArray([1, 2, 3]));
console.log('Is "hello" array?', Array.isArray('hello'));

// ============================================
// 10. STRING + ARRAY COMBO OPERATIONS
// ============================================

console.log('\n=== STRING + ARRAY COMBOS ===');

// CSV parsing
const csv = 'name,age,city\nJohn,30,NYC\nJane,25,LA';
const rows = csv.split('\n').map(row => row.split(','));
console.log('Parsed CSV:', rows);

// Join array with different separator
const words = ['Hello', 'World', 'JavaScript'];
console.log('Join with -:', words.join(' - '));

// Split and reverse each word
const sentence = 'Hello World';
const reversedWords = sentence.split(' ')
    .map(word => word.split('').reverse().join(''))
    .join(' ');
console.log('Reversed words:', reversedWords);

// Character frequency
function charFrequency(str) {
    const freq = {};
    for (const char of str) {
        freq[char] = (freq[char] || 0) + 1;
    }
    return freq;
}
console.log('Char frequency "hello":', charFrequency('hello'));

// Group by length
function groupByLength(words) {
    return words.reduce((groups, word) => {
        const len = word.length;
        groups[len] = groups[len] || [];
        groups[len].push(word);
        return groups;
    }, {});
}
console.log('Group by length:', groupByLength(['a', 'bb', 'ccc', 'dd', 'e']));

// ============================================
// 11. COMMON LOOP PATTERNS
// ============================================

console.log('\n=== COMMON LOOP PATTERNS ===');

// Pattern 1: Iterate with index
const fruits = ['apple', 'banana', 'orange'];
fruits.forEach((fruit, index) => {
    console.log(`${index + 1}. ${fruit}`);
});

// Pattern 2: Iterate in reverse
console.log('\nReverse iteration:');
for (let i = fruits.length - 1; i >= 0; i--) {
    console.log(fruits[i]);
}

// Pattern 3: Skip elements
console.log('\nSkip even indices:');
for (let i = 0; i < fruits.length; i += 2) {
    console.log(fruits[i]);
}

// Pattern 4: Early exit with break
console.log('\nFind first fruit with "a":');
for (const fruit of fruits) {
    if (fruit.includes('a')) {
        console.log('Found:', fruit);
        break;
    }
}

// Pattern 5: Skip with continue
console.log('\nSkip fruits with "a":');
for (const fruit of fruits) {
    if (fruit.includes('a')) continue;
    console.log(fruit);
}

// Pattern 6: Nested loops
console.log('\nNested loops (multiplication table):');
for (let i = 1; i <= 3; i++) {
    let row = '';
    for (let j = 1; j <= 3; j++) {
        row += `${i * j} `;
    }
    console.log(row);
}

// ============================================
// 12. QUICK CHALLENGES
// ============================================

console.log('\n=== QUICK CHALLENGES ===');

// Challenge 1: FizzBuzz
console.log('FizzBuzz (1-15):');
for (let i = 1; i <= 15; i++) {
    if (i % 15 === 0) console.log('FizzBuzz');
    else if (i % 3 === 0) console.log('Fizz');
    else if (i % 5 === 0) console.log('Buzz');
    else console.log(i);
}

// Challenge 2: Sum of even numbers in array
const nums = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
const evenSum = nums.filter(n => n % 2 === 0).reduce((sum, n) => sum + n, 0);
console.log('\nSum of even numbers:', evenSum);

// Challenge 3: Find duplicates
function findDuplicates(arr) {
    const seen = new Set();
    const duplicates = new Set();
    for (const item of arr) {
        if (seen.has(item)) {
            duplicates.add(item);
        }
        seen.add(item);
    }
    return [...duplicates];
}
console.log('Duplicates in [1,2,2,3,3,4]:', findDuplicates([1, 2, 2, 3, 3, 4]));

// Challenge 4: Rotate array
function rotateArray(arr, positions) {
    const pos = positions % arr.length;
    return [...arr.slice(pos), ...arr.slice(0, pos)];
}
console.log('Rotate [1,2,3,4,5] by 2:', rotateArray([1, 2, 3, 4, 5], 2));

// Challenge 5: Missing number in sequence
function findMissingNumber(arr) {
    const n = arr.length + 1;
    const expectedSum = (n * (n + 1)) / 2;
    const actualSum = arr.reduce((sum, num) => sum + num, 0);
    return expectedSum - actualSum;
}
console.log('Missing number in [1,2,3,5,6]:', findMissingNumber([1, 2, 3, 5, 6]));

console.log('\n=== PRACTICE COMPLETE! ===');
console.log('Run this file to see all examples in action!');
console.log('Modify values and experiment!');
