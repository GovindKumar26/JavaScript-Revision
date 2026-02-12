// ============================================
// INTERMEDIATE: ASYNCHRONOUS JAVASCRIPT
// ============================================

console.log("=== ASYNCHRONOUS JAVASCRIPT ===\n");

// ============================================
// 1. CALLBACKS
// ============================================
console.log("--- Callbacks ---");

function fetchUser(id, callback) {
  console.log(`Fetching user ${id}...`);
  setTimeout(() => {
    const user = { id, name: `User${id}` };
    callback(null, user);
  }, 1000);
}

function fetchPosts(userId, callback) {
  console.log(`Fetching posts for user ${userId}...`);
  setTimeout(() => {
    const posts = [
      { id: 1, title: "Post 1", userId },
      { id: 2, title: "Post 2", userId }
    ];
    callback(null, posts);
  }, 1000);
}

// Using callback
fetchUser(1, (err, user) => {
  if (err) {
    console.log("Error:", err);
  } else {
    console.log("User fetched:", user);
    
    fetchPosts(user.id, (err, posts) => {
      if (err) {
        console.log("Error:", err);
      } else {
        console.log("Posts fetched:", posts);
      }
    });
  }
});

// ============================================
// 2. CALLBACK HELL
// ============================================
console.log("\n--- Callback Hell (Pyramid of Doom) ---");

// This demonstrates why callbacks can be problematic
console.log("(Avoid this pattern - use Promises or async/await instead)");

// Example: nested callbacks
// doSomething((error, result1) => {
//   if (error) handleError(error);
//   doSomethingElse(result1, (error2, result2) => {
//     if (error2) handleError(error2);
//     doThirdThing(result2, (error3, result3) => {
//       if (error3) handleError(error3);
//       // ... more nesting
//     });
//   });
// });

// ============================================
// 3. PROMISE BASICS
// ============================================
console.log("\n--- Promise Basics ---");

const promise1 = new Promise((resolve, reject) => {
  console.log("Promise created");
  
  setTimeout(() => {
    resolve("Success!");
  }, 1000);
});

// Promise states: pending → fulfilled/rejected
console.log("Promise:", promise1);

// Using then/catch
promise1
  .then(result => {
    console.log("Promise resolved:", result);
  })
  .catch(error => {
    console.log("Promise rejected:", error);
  });

// ============================================
// 4. PROMISE CHAINING
// ============================================
console.log("\n--- Promise Chaining ---");

function fetchUserPromise(id) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (id > 0) {
        resolve({ id, name: `User${id}` });
      } else {
        reject("Invalid user ID");
      }
    }, 500);
  });
}

function fetchPostsPromise(userId) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      resolve([
        { id: 1, title: "Post 1" },
        { id: 2, title: "Post 2" }
      ]);
    }, 500);
  });
}

// Chaining promises
fetchUserPromise(1)
  .then(user => {
    console.log("User:", user);
    return fetchPostsPromise(user.id); // Must return promise!
  })
  .then(posts => {
    console.log("Posts:", posts);
  })
  .catch(error => {
    console.log("Error:", error);
  });

// ============================================
// 5. PROMISE.ALL
// ============================================
console.log("\n--- Promise.all ---");

const promise2 = new Promise(resolve => {
  setTimeout(() => resolve("Promise 1 done"), 500);
});

const promise3 = new Promise(resolve => {
  setTimeout(() => resolve("Promise 2 done"), 800);
});

const promise4 = new Promise(resolve => {
  setTimeout(() => resolve("Promise 3 done"), 300);
});

// Executes in parallel, waits for all
Promise.all([promise2, promise3, promise4])
  .then(results => {
    console.log("All promises resolved:", results);
  })
  .catch(error => {
    console.log("One promise rejected:", error);
  });

// ============================================
// 6. PROMISE.RACE
// ============================================
console.log("\n--- Promise.race ---");

const promise5 = new Promise(resolve => {
  setTimeout(() => resolve("First promise"), 500);
});

const promise6 = new Promise(resolve => {
  setTimeout(() => resolve("Second promise"), 1000);
});

// Returns first to settle (resolve or reject)
Promise.race([promise5, promise6])
  .then(result => {
    console.log("First promise to settle:", result);
  });

// ============================================
// 7. PROMISE.ALLSETTLED
// ============================================
console.log("\n--- Promise.allSettled ---");

const promise7 = Promise.resolve("Success");
const promise8 = Promise.reject("Error");
const promise9 = new Promise(resolve => setTimeout(() => resolve("Done"), 100));

// Waits for all, includes status
Promise.allSettled([promise7, promise8, promise9])
  .then(results => {
    console.log("All settled:", results);
    // [
    //   { status: 'fulfilled', value: 'Success' },
    //   { status: 'rejected', reason: 'Error' },
    //   { status: 'fulfilled', value: 'Done' }
    // ]
  });
 
// ============================================
// 8. ASYNC/AWAIT
// ============================================
console.log("\n--- Async/Await ---");

async function getUserWithPosts(userId) {
  try {
    const user = await fetchUserPromise(userId);
    console.log("User (async):", user);
    
    const posts = await fetchPostsPromise(user.id);
    console.log("Posts (async):", posts);
    
    return { user, posts };
  } catch (error) {
    console.log("Error (async):", error);
  }
}

// Calling async function
getUserWithPosts(1)
  .then(result => {
    console.log("Final result:", result);
  });

// ============================================
// 9. ASYNC/AWAIT PARALLEL EXECUTION
// ============================================
console.log("\n--- Async/Await Parallel ---");

async function parallelFetch(userId) {
  // Sequential (slower)
  // const posts = await fetchPostsPromise(userId);
  // const comments = await fetchPostsPromise(userId); // Waits for posts

  // Parallel (faster)
  const [posts, comments] = await Promise.all([
    fetchPostsPromise(userId),
    fetchPostsPromise(userId)
  ]);
  
  console.log("Parallel posts:", posts);
  return { posts, comments };
}

// ============================================
// 10. ERROR HANDLING IN PROMISES
// ============================================
console.log("\n--- Error Handling ---");

function fetchWithError(shouldError) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (shouldError) {
        reject(new Error("Something went wrong!"));
      } else {
        resolve("Success");
      }
    }, 500);
  });
}

fetchWithError(false)
  .then(result => {
    console.log("Then:", result);
    throw new Error("Manual error");
  })
  .catch(error => {
    console.log("Caught error:", error.message);
  })
  .finally(() => {
    console.log("Finally: cleanup happens here");
  });

// ============================================
// 11. CREATING PROMISES FROM CALLBACKS
// ============================================
console.log("\n--- Promisifying ---");

// Promisify callback-based function
function promisify(fn) {
  return function(...args) {
    return new Promise((resolve, reject) => {
      fn(...args, (err, result) => {
        if (err) reject(err);
        else resolve(result);
      });
    });
  };
}

// Usage
const fetchUserPromisified = promisify(fetchUser);

// Now can use with async/await
// async function test() {
//   const user = await fetchUserPromisified(1);
// }

// ============================================
// INTERVIEW QUESTIONS WITH DETAILED ANSWERS
// ============================================
console.log("\n=== INTERVIEW QUESTIONS WITH DETAILED ANSWERS ===");
console.log(`
Q1: What is callback hell and how to avoid it?
A:
  - Also called "pyramid of doom"
  - Deeply nested callbacks that are hard to read and maintain
  Example of callback hell:
    getUser(userId, function(err, user) {
      if (err) {
        handleError(err);
      } else {
        getOrders(user.id, function(err, orders) {
          if (err) {
            handleError(err);
          } else {
            getOrderDetails(orders[0].id, function(err, details) {
              if (err) {
                handleError(err);
              } else {
                console.log(details);
              }
            });
          }
        });
      }
    });
  How to avoid it:
    1. Use Promises:
       getUser(userId)
         .then(user => getOrders(user.id))
         .then(orders => getOrderDetails(orders[0].id))
         .then(details => console.log(details))
         .catch(handleError);
    2. Use async/await (cleanest):
       try {
         const user = await getUser(userId);
         const orders = await getOrders(user.id);
         const details = await getOrderDetails(orders[0].id);
         console.log(details);
       } catch (err) {
         handleError(err);
       }
  - Promises chain horizontally
  - Async/await looks like synchronous code

Q2: What are promise states?
A:
  - Pending: Initial state, operation not yet completed
    const p = new Promise((resolve, reject) => {
      // Promise starts in pending state
    });
  - Fulfilled: Operation completed successfully, value available
    const p = new Promise((resolve) => {
      resolve('success'); // Now fulfilled
    });
    p.then(value => console.log(value)); // 'success'
  - Rejected: Operation failed, error available
    const p = new Promise((resolve, reject) => {
      reject(new Error('failed')); // Now rejected
    });
    p.catch(err => console.log(err.message)); // 'failed'
  Key points:
    - Once settled (fulfilled or rejected), cannot change
    - State change is permanent
    - Multiple .then() calls all see same value
    const p = Promise.resolve(5);
    p.then(x => console.log(x)); // 5
    p.then(x => console.log(x)); // 5
    // Both see the same resolved value

Q3: Difference between Promise.all and Promise.race?
A:
  - Promise.all: Waits for ALL promises to complete
    - Returns array of all results in same order
    - If any rejects, whole thing rejects (fast-fail)
    Promise.all([
      Promise.resolve(1),
      Promise.resolve(2),
      Promise.resolve(3)
    ]).then(results => console.log(results)); // [1, 2, 3]
    
    // If any rejects:
    Promise.all([
      Promise.resolve(1),
      Promise.reject('error'),
      Promise.resolve(3)
    ]).catch(err => console.log(err)); // 'error'
    
    Use case: Fetch multiple resources, need all before proceeding
  - Promise.race: Returns FIRST promise to settle
    - Whatever completes first (resolve or reject) wins
    - Other promises continue but ignored
    Promise.race([
      new Promise(r => setTimeout(() => r(1), 100)),
      new Promise(r => setTimeout(() => r(2), 50))
    ]).then(result => console.log(result)); // 2 (completed first)
    
    Use case: Timeout implementation
    Promise.race([
      fetchUser(id),
      new Promise((_, reject) => 
        setTimeout(() => reject('Timeout'), 5000)
      )
    ]).catch(err => console.log(err));
  - Promise.allSettled: Like all() but waits for all regardless of rejection
    Promise.allSettled([
      Promise.resolve(1),
      Promise.reject('error'),
      Promise.resolve(3)
    ]).then(results => {
      // results = [
      //   { status: 'fulfilled', value: 1 },
      //   { status: 'rejected', reason: 'error' },
      //   { status: 'fulfilled', value: 3 }
      // ]
    });

Q4: What is async/await?
A:
  - Syntactic sugar built on top of Promises
  - Makes asynchronous code look and feel synchronous
  - async keyword: Declares function returns Promise
  - await keyword: Pauses execution until Promise settles
  Example:
    // With .then()
    function getUser(id) {
      return fetch(\`/users/\${id}\`)
        .then(res => res.json());
    }
    
    // With async/await
    async function getUser(id) {
      const res = await fetch(\`/users/\${id}\`);
      return res.json();
    }
    
    // Usage (same for both)
    getUser(1).then(user => console.log(user));
  Key behaviors:
    - await only works inside async function
    - async function always returns Promise
    - await pauses until Promise settles
    - Can use try/catch for errors
    async function example() {
      try {
        const result = await somePromise();
        console.log(result);
      } catch (err) {
        console.log('Error:', err);
      }
    }

Q5: How to handle errors with async/await?
A:
  - Use try/catch block (like synchronous code)
    async function fetchData() {
      try {
        const response = await fetch('/api/data');
        const data = await response.json();
        return data;
      } catch (error) {
        console.error('Fetch failed:', error);
        // Handle error
      }
    }
  - Finally block for cleanup:
    async function withCleanup() {
      try {
        return await somePromise();
      } catch (err) {
        console.log('Error handled');
      } finally {
        console.log('Cleanup always runs');
      }
    }
  - Multiple awaits:
    async function sequential() {
      try {
        const user = await getUser(1);
        const posts = await getPosts(user.id);
        const comments = await getComments(posts[0].id);
        return { user, posts, comments };
      } catch (err) {
        console.log('Any step failed:', err);
      }
    }
  - Each await rejection is caught by catch
  - More readable than Promise .catch() chain

Q6: What is the difference between callbacks, promises, and async/await?
A:
  - Callbacks: Functions passed as arguments
    function fetchData(onSuccess, onError) {
      // Later...
      if (success) onSuccess(data);
      else onError(error);
    }
    fetchData(
      data => console.log(data),
      err => console.error(err)
    );
    Pros: Simple, flexible
    Cons: Callback hell, hard to read, error handling tricky
  - Promises: Objects representing future value
    function fetchData() {
      return new Promise((resolve, reject) => {
        // Later...
        if (success) resolve(data);
        else reject(error);
      });
    }
    fetchData()
      .then(data => console.log(data))
      .catch(err => console.error(err));
    Pros: Better composability, error handling, chainable
    Cons: Still involves .then() chains, not intuitive for some
  - Async/await: Synchronous-looking code
    async function fetchData() {
      try {
        const data = await promiseReturningFunction();
        console.log(data);
      } catch (err) {
        console.error(err);
      }
    }
    Pros: Looks like sync code, easy to read, try/catch works
    Cons: Requires understanding Promises underneath
  Evolution: Callbacks → Promises → Async/Await
  Modern best practice: Async/await for new code

Q7: Can you await non-promise values?
A:
  - YES! Non-promise values automatically wrapped in resolved Promise
  Example:
    async function test() {
      const result = await 5; // Wrapped as Promise.resolve(5)
      console.log(result); // 5
      
      const str = await 'hello'; // Wrapped as Promise.resolve('hello')
      console.log(str); // 'hello'
      
      const obj = await { x: 1 }; // Wrapped in resolved Promise
      console.log(obj); // { x: 1 }
    }
  - Equivalent to:
    Promise.resolve(5).then(val => console.log(val)); // 5
  - Useful for consistent code:
    async function getData(idOrPromise) {
      const id = await idOrPromise; // Works if id or Promise
      return fetchUser(id);
    }
  - Can simplify conditions:
    async function process(valueOrPromise) {
      const value = await valueOrPromise; // Always works
      return value * 2;
    }

Q8: What does finally do in promises?
A:
  - Runs after then/catch regardless of outcome
  - Used for cleanup (closing connections, cleanup resources)
  - Receives no arguments
  Example:
    fetch('/data')
      .then(res => res.json())
      .then(data => console.log(data))
      .catch(err => console.error(err))
      .finally(() => console.log('Request complete')); // Always runs
  With async/await:
    async function getData() {
      try {
        return await fetch('/data');
      } catch (err) {
        console.error(err);
      } finally {
        console.log('Cleanup'); // Always runs
      }
    }
  Real-world cleanup:
    async function withSpinner() {
      try {
        showSpinner();
        const result = await fetch('/data');
        return result;
      } finally {
        hideSpinner(); // Always hides, even if error
      }
    }
  Important: finally doesn't change the result
    Promise.resolve(5)
      .finally(() => console.log('cleanup'))
      .then(x => console.log(x)); // Still prints 5

Q9: How to promisify callback functions?
A:
  - Wrap in new Promise, call callback, resolve/reject based on result
  Simple example:
    // Original callback-based function
    function readFile(path, callback) {
      // ...read file...
      if (error) callback(error);
      else callback(null, data);
    }
    
    // Promisified version
    function readFilePromise(path) {
      return new Promise((resolve, reject) => {
        readFile(path, (err, data) => {
          if (err) reject(err);
          else resolve(data);
        });
      });
    }
    
    // Usage
    readFilePromise('file.txt')
      .then(data => console.log(data))
      .catch(err => console.error(err));
  General promisify utility:
    function promisify(fn) {
      return function(...args) {
        return new Promise((resolve, reject) => {
          fn(...args, (err, result) => {
            if (err) reject(err);
            else resolve(result);
          });
        });
      };
    }
    
    const readFileAsync = promisify(readFile);
    const data = await readFileAsync('file.txt');
  Node.js has util.promisify:
    const fs = require('fs');
    const fsPromises = require('fs').promises;
    // Or use util.promisify
    const { promisify } = require('util');
    const readFile = promisify(fs.readFile);
`);
