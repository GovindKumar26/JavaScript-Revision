// ============================================
// DATA STRUCTURES: ARRAYS AND STRINGS
// ============================================

console.log("=== DATA STRUCTURES: ARRAYS AND STRINGS ===\n");

// ============================================
// 1. ARRAY PROBLEMS
// ============================================
console.log("--- Array Problems ---");

// Problem 1: Two Sum - find two numbers that add to target
function twoSum(arr, target) {
  const seen = new Map();
  for (let num of arr) {
    const complement = target - num;
    if (seen.has(complement)) {
      return [seen.get(complement), arr.indexOf(num)];
    }
    seen.set(num, arr.indexOf(num));
  }
  return null;
}
console.log("Two sum [2,7,11,15], target 9:", twoSum([2,7,11,15], 9)); // [0, 1]

// Problem 2: Reverse array
function reverseArray(arr) {
  return arr.reverse();
}
function reverseArrayManual(arr) {
  let left = 0, right = arr.length - 1;
  while (left < right) {
    [arr[left], arr[right]] = [arr[right], arr[left]];
    left++;
    right--;
  }
  return arr;
}
console.log("Reverse [1,2,3,4]:", reverseArrayManual([1,2,3,4])); // [4,3,2,1]

// Problem 3: Remove duplicates (keep original order)
function removeDuplicatesKeepOrder(arr) {
  return [...new Set(arr)];
}
console.log("Remove duplicates [1,2,2,3,1,4]:", removeDuplicatesKeepOrder([1,2,2,3,1,4]));

// Problem 4: Find maximum subarray sum (Kadane's algorithm)
function maxSubarraySum(arr) {
  let maxSum = arr[0];
  let currentSum = arr[0];
  
  for (let i = 1; i < arr.length; i++) {
    currentSum = Math.max(arr[i], currentSum + arr[i]);
    maxSum = Math.max(maxSum, currentSum);
  }
  
  return maxSum;
}
console.log("Max subarray sum [-2,1,-3,4,-1,2,1,-5,4]:", 
  maxSubarraySum([-2,1,-3,4,-1,2,1,-5,4])); // 6 ([4,-1,2,1])

// Problem 5: Rotate array
function rotateArray(arr, k) {
  k = k % arr.length; // Handle k > length
  arr.unshift(...arr.splice(-k)); // Remove last k, add to front
  return arr;
}
console.log("Rotate [1,2,3,4,5] by 2:", rotateArray([1,2,3,4,5], 2)); // [4,5,1,2,3]

// Problem 6: Move zeros to end
function moveZeros(arr) {
  let writePos = 0;
  for (let i = 0; i < arr.length; i++) {
    if (arr[i] !== 0) {
      arr[writePos] = arr[i];
      writePos++;
    }
  }
  while (writePos < arr.length) {
    arr[writePos] = 0;
    writePos++;
  }
  return arr;
}
console.log("Move zeros [0,1,0,3,12]:", moveZeros([0,1,0,3,12])); // [1,3,12,0,0]

// ============================================
// 2. STRING PROBLEMS
// ============================================
console.log("\n--- String Problems ---");

// Problem 1: Reverse string
function reverseString(str) {
  return str.split('').reverse().join('');
}
console.log("Reverse 'hello':", reverseString('hello')); // "olleh"

// Problem 2: Check palindrome
function isPalindrome(str) {
  const cleaned = str.toLowerCase().replace(/[^a-z0-9]/g, '');
  return cleaned === cleaned.split('').reverse().join('');
}
console.log("Is 'A man a plan a canal Panama' palindrome?", 
  isPalindrome('A man a plan a canal Panama')); // true

// Problem 3: Longest substring without repeating characters
function longestSubstring(str) {
  let maxLen = 0;
  let charIndex = {};
  let start = 0;
  
  for (let i = 0; i < str.length; i++) {
    const char = str[i];
    
    if (char in charIndex && charIndex[char] >= start) {
      start = charIndex[char] + 1;
    }
    
    charIndex[char] = i;
    maxLen = Math.max(maxLen, i - start + 1);
  }
  
  return maxLen;
}
console.log("Longest substring without repeats 'abcabcbb':", 
  longestSubstring('abcabcbb')); // 3 ("abc")

// Problem 4: Anagram check
function isAnagram(str1, str2) {
  const normalize = str => str.toLowerCase().split('').sort().join('');
  return normalize(str1) === normalize(str2);
}
console.log("Is 'listen' anagram of 'silent'?", isAnagram('listen', 'silent')); // true

// Problem 5: Count character frequency
function countCharFrequency(str) {
  return str.split('').reduce((acc, char) => {
    acc[char] = (acc[char] || 0) + 1;
    return acc;
  }, {});
}
console.log("Character frequency of 'aabbcc':", countCharFrequency('aabbcc')); // {a:2, b:2, c:2}

// ============================================
// 3. SORTING ALGORITHMS
// ============================================
console.log("\n--- Sorting Algorithms ---");

// Bubble Sort (O(n²))
function bubbleSort(arr) {
  const n = arr.length;
  for (let i = 0; i < n - 1; i++) {
    for (let j = 0; j < n - i - 1; j++) {
      if (arr[j] > arr[j + 1]) {
        [arr[j], arr[j + 1]] = [arr[j + 1], arr[j]];
      }
    }
  }
  return arr;
}
console.log("Bubble Sort [64,34,25,12,22]:", bubbleSort([64,34,25,12,22]));

// Merge Sort (O(n log n))
function mergeSort(arr) {
  if (arr.length <= 1) return arr;
  
  const mid = Math.floor(arr.length / 2);
  const left = mergeSort(arr.slice(0, mid));
  const right = mergeSort(arr.slice(mid));
  
  return merge(left, right);
}

function merge(left, right) {
  const result = [];
  let i = 0, j = 0;
  
  while (i < left.length && j < right.length) {
    if (left[i] <= right[j]) {
      result.push(left[i]);
      i++;
    } else {
      result.push(right[j]);
      j++;
    }
  }
  
  return [...result, ...left.slice(i), ...right.slice(j)];
}
console.log("Merge Sort [64,34,25,12,22]:", mergeSort([64,34,25,12,22]));

// Quick Sort (O(n log n) average)
function quickSort(arr) {
  if (arr.length <= 1) return arr;
  
  const pivot = arr[0];
  const left = arr.slice(1).filter(x => x <= pivot);
  const right = arr.slice(1).filter(x => x > pivot);
  
  return [...quickSort(left), pivot, ...quickSort(right)];
}
console.log("Quick Sort [64,34,25,12,22]:", quickSort([64,34,25,12,22]));

// ============================================
// 4. SEARCHING ALGORITHMS
// ============================================
console.log("\n--- Searching Algorithms ---");

// Linear Search (O(n))
function linearSearch(arr, target) {
  for (let i = 0; i < arr.length; i++) {
    if (arr[i] === target) return i;
  }
  return -1;
}
console.log("Linear Search [1,3,5,7,9], target 5:", linearSearch([1,3,5,7,9], 5)); // 2

// Binary Search (O(log n)) - works on sorted arrays
function binarySearch(arr, target) {
  let left = 0, right = arr.length - 1;
  
  while (left <= right) {
    const mid = Math.floor((left + right) / 2);
    
    if (arr[mid] === target) return mid;
    if (arr[mid] < target) left = mid + 1;
    else right = mid - 1;
  }
  
  return -1;
}
console.log("Binary Search [1,3,5,7,9], target 7:", binarySearch([1,3,5,7,9], 7)); // 3

// ============================================
// 5. RECURSION PROBLEMS
// ============================================
console.log("\n--- Recursion Problems ---");

// Problem 1: Factorial
function factorial(n) {
  if (n <= 1) return 1;
  return n * factorial(n - 1);
}
console.log("Factorial of 5:", factorial(5)); // 120

// Problem 2: Fibonacci
function fibonacci(n) {
  if (n <= 1) return n;
  return fibonacci(n - 1) + fibonacci(n - 2);
}
console.log("Fibonacci 6:", fibonacci(6)); // 8

// Memoized Fibonacci (better performance)
function fibonacciMemo(n, memo = {}) {
  if (n <= 1) return n;
  if (n in memo) return memo[n];
  
  memo[n] = fibonacciMemo(n - 1, memo) + fibonacciMemo(n - 2, memo);
  return memo[n];
}
console.log("Fibonacci memo 6:", fibonacciMemo(6)); // 8

// Problem 3: Power function
function power(base, exp) {
  if (exp === 0) return 1;
  if (exp === 1) return base;
  
  if (exp % 2 === 0) {
    const half = power(base, exp / 2);
    return half * half;
  } else {
    return base * power(base, exp - 1);
  }
}
console.log("Power 2^10:", power(2, 10)); // 1024

// Problem 4: Sum array recursively
function sumArray(arr) {
  if (arr.length === 0) return 0;
  return arr[0] + sumArray(arr.slice(1));
}
console.log("Sum array [1,2,3,4,5]:", sumArray([1,2,3,4,5])); // 15

// ============================================
// 6. COMPLEXITY ANALYSIS
// ============================================
console.log("\n--- Big O Complexity ---");
console.log(`
O(1) - Constant Time
  - Array access arr[i]
  - Object property access
  
O(log n) - Logarithmic
  - Binary search
  - Balanced tree operations
  
O(n) - Linear Time
  - Simple loop through array
  - Linear search
  
O(n log n) - Linearithmic
  - Merge sort, Quick sort
  - Heap operations
  
O(n²) - Quadratic
  - Nested loops
  - Bubble sort, Selection sort
  
O(2^n) - Exponential
  - Recursive problems without memoization
  - Fibonacci naive
  
O(n!) - Factorial
  - Generating all permutations
`);

console.log("\n=== END OF DATA STRUCTURES ===");
