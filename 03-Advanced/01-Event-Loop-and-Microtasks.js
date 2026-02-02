// ============================================
// ADVANCED: EVENT LOOP AND MICROTASKS
// ============================================

console.log("=== EVENT LOOP AND MICROTASKS ===\n");

// ============================================
// 1. UNDERSTANDING THE EVENT LOOP
// ============================================
console.log("--- Event Loop Visualization ---");

console.log("Start");

// Macrotask (setTimeout)
setTimeout(() => {
  console.log("Timeout 1");
}, 0);

// Microtask (Promise)
Promise.resolve()
  .then(() => {
    console.log("Promise 1");
  })
  .then(() => {
    console.log("Promise 2");
  });

// Macrotask (another setTimeout)
setTimeout(() => {
  console.log("Timeout 2");
}, 0);

// Synchronous
console.log("End");

// Expected output:
// Start
// End
// Promise 1
// Promise 2
// Timeout 1
// Timeout 2

console.log("\n--- Why? ---");
console.log(`
1. Call Stack: Execute synchronous code first (Start, End)
2. Microtask Queue: Execute all microtasks (Promises, queueMicrotask)
3. Render (if needed)
4. Macrotask Queue: Execute one macrotask (setTimeout)
5. Repeat from step 2

Microtasks have HIGHER priority than macrotasks!
`);

// ============================================
// 2. QUEUING MICROTASKS
// ============================================
console.log("\n--- Queuing Microtasks ---");

console.log("Main start");

// queueMicrotask (explicit microtask)
queueMicrotask(() => {
  console.log("Microtask from queueMicrotask");
});

Promise.resolve()
  .then(() => console.log("Microtask from Promise"))
  .catch(() => console.log("This won't run"));

console.log("Main end");

// ============================================
// 3. COMPLEX EVENT LOOP EXAMPLE
// ============================================
console.log("\n--- Complex Event Loop Example ---");

console.log("Script start");

setTimeout(() => {
  console.log("setTimeout 1");
  Promise.resolve().then(() => console.log("Promise in setTimeout"));
}, 0);

Promise.resolve()
  .then(() => {
    console.log("Promise 1");
    setTimeout(() => {
      console.log("setTimeout in Promise");
    }, 0);
  })
  .then(() => {
    console.log("Promise 2");
  });

console.log("Script end");

// Output:
// Script start
// Script end
// Promise 1
// Promise 2
// setTimeout 1
// Promise in setTimeout
// setTimeout in Promise

// ============================================
// 4. REQUESTANIMATIONFRAME
// ============================================
console.log("\n--- RequestAnimationFrame ---");

console.log(`
requestAnimationFrame (rAF) runs AFTER microtasks but BEFORE painting
Execution order:
1. Macrotask
2. Microtasks (all of them)
3. Rendering
4. Next macrotask
5. Repeat
`);

// ============================================
// 5. PRACTICAL IMPLICATIONS
// ============================================
console.log("\n--- Practical Implications ---");

// Problem: Why does this happen?
console.log("DOM update example:");

let element = { innerHTML: "Initial" };

Promise.resolve()
  .then(() => {
    console.log("Promise: DOM is", element.innerHTML);
    element.innerHTML = "Updated";
  });

setTimeout(() => {
  console.log("setTimeout: DOM is", element.innerHTML);
}, 0);

console.log("Sync: DOM is", element.innerHTML);

// ============================================
// 6. PERFORMANCE IMPLICATIONS
// ============================================
console.log("\n--- Performance Tips ---");

console.log(`
1. Use Promise/Microtasks for immediate follow-up actions
   - More responsive
   - Executes before rendering

2. Use setTimeout/Macrotasks for batch operations
   - Allows browser to render
   - Less blocking

3. Use requestAnimationFrame for DOM animations
   - Synced with browser rendering
   - Optimal for smooth animations

4. Batch microtasks for better performance
   - Multiple synchronous state updates
   - Single render cycle

5. Avoid blocking the main thread
   - Use Web Workers for heavy computation
   - Break long tasks into chunks
`);

// ============================================
// INTERVIEW QUESTIONS WITH DETAILED ANSWERS
// ============================================
console.log("\n=== INTERVIEW QUESTIONS WITH DETAILED ANSWERS ===");
console.log(`
Q1: What is the event loop?
A:
  - Continuously monitors the call stack and queues
  - If stack empty, processes microtasks first
  - Then renders if needed (repaints screen)
  - Then processes one macrotask
  - Repeats
  Order of execution:
    1. Execute all synchronous code (call stack)
    2. Microtasks (Promises, queueMicrotask)
    3. Rendering (repaint screen)
    4. One macrotask (setTimeout, setInterval)
    5. Back to step 2
  Example:
    console.log('1'); // Stack
    Promise.resolve().then(() => console.log('2')); // Microtask
    setTimeout(() => console.log('3'), 0); // Macrotask
    console.log('4'); // Stack
    // Output: 1, 4, 2, 3

Q2: Difference between macrotask and microtask?
A:
  - Microtask: Higher priority, runs before rendering
    - Promises (.then, .catch, .finally)
    - queueMicrotask()
    - MutationObserver
    - Process.nextTick (Node.js)
  - Macrotask: Lower priority, runs after rendering
    - setTimeout, setInterval
    - setImmediate (Node.js)
    - I/O operations
    - UI events (click, scroll)
  Execution order within event loop:
    1. All microtasks complete first (even if new ones added)
    2. Rendering happens
    3. One macrotask runs
    4. Check for new microtasks
  Example:
    setTimeout(() => console.log('A'), 0); // Macrotask
    Promise.resolve()
      .then(() => console.log('B')) // Microtask
      .then(() => console.log('C')); // Microtask
    // Output: B, C, A (all microtasks before any macrotask)

Q3: Why does setTimeout with 0 delay not execute immediately?
A:
  - setTimeout is a macrotask, goes to macrotask queue
  - Even with 0 delay, still waits for:
    1. All synchronous code to execute
    2. All microtasks to complete
    3. Rendering to occur
  Example:
    console.log('start');
    setTimeout(() => console.log('timeout'), 0);
    console.log('end');
    // Output: start, end, timeout
    // timeout doesn't run until call stack empty + microtasks done
  Timeline:
    - 0ms: setTimeout called, scheduled
    - immediately: console.log('start')
    - immediately: console.log('end')
    - Then: setTimeout callback runs
  Minimum delay: Browsers typically have 1-4ms minimum delay
    setTimeout(() => {}, 0); // Actual delay ~1-4ms not 0

Q4: What happens with nested setTimeout?
A:
  - Each setTimeout schedules the next macrotask
  - They run one at a time after microtasks/rendering
  Example:
    setTimeout(() => {
      console.log('A');
      setTimeout(() => console.log('B'), 0);
    }, 0);
    Promise.resolve().then(() => console.log('C'));
    
    Timeline:
    1. Execute sync code
    2. Run all microtasks: 'C' logs
    3. Run one macrotask: outer setTimeout, 'A' logs, inner setTimeout scheduled
    4. No new microtasks
    5. Run one macrotask: inner setTimeout, 'B' logs
    Output: C, A, B

Q5: How to run code after rendering?
A:
  - requestAnimationFrame: Runs after rendering before next macrotask
  - Or use Promise in setTimeout
  Example 1 - requestAnimationFrame:
    setTimeout(() => {
      requestAnimationFrame(() => {
        console.log('After rendering');
      });
    });
  Example 2 - Promise after setTimeout:
    setTimeout(() => {
      Promise.resolve().then(() => {
        console.log('After rendering');
      });
    });
  Order:
    setTimeout (schedule macrotask) →
    Rendering →
    requestAnimationFrame (runs before next macrotask) →
    Next macrotask
  Use case: Update DOM and let it render

Q6: Why do Promises run before setTimeout?
A:
  - Promises are microtasks, setTimeout is macrotask
  - Microtasks always run before macrotasks
  - ALL microtasks complete before any macrotask
  Example:
    setTimeout(() => console.log('A'), 0);
    Promise.resolve().then(() => console.log('B'));
    // Output: B, A
    // Even though setTimeout is "first" in code
  Why this design:
    - Microtasks must complete for consistency
    - If new microtasks added while processing, they all run
    - More efficient execution
    - Promises need to run soon after completion
  With multiple delays:
    setTimeout(() => console.log('A'), 10);
    setTimeout(() => console.log('B'), 0);
    Promise.resolve().then(() => console.log('C'));
    // Output: C, B, A
    // All microtasks first, then macrotasks by delay time

Q7: Can you have infinite microtasks?
A:
  - YES, but it blocks rendering and macrotasks
  - Dangerous - can freeze UI
  Example of infinite microtask loop:
    function infiniteLoop() {
      Promise.resolve().then(infiniteLoop); // Schedules itself
    }
    infiniteLoop(); // Browser freezes!
  What happens:
    1. Microtask runs, schedules another microtask
    2. Event loop processes it, schedules another
    3. Repeat forever...
    4. Never reaches rendering or macrotasks
    5. UI appears frozen
  Why it's bad:
    - Browser can't render
    - No macrotasks (setTimeout, events) run
    - User input unresponsive
  Break the loop:
    let count = 0;
    function safeLopop() {
      if (count++ < 1000) {
        Promise.resolve().then(safeLoop);
      }
    }
    Or add a macrotask:
    function withBreak() {
      Promise.resolve().then(() => {
        setTimeout(withBreak, 0); // Allows rendering
      });
    }
`);
