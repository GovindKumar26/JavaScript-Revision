// ============================================
// QUICK REFERENCE: ESSENTIAL PATTERNS
// ============================================

console.log("=== ESSENTIAL JAVASCRIPT PATTERNS ===\n");

// ============================================
// 1. SINGLETON PATTERN
// ============================================
console.log("--- Singleton Pattern ---");

const DatabaseConnection = (function() {
  let instance;
  
  function create() {
    return {
      connect() { return "Connected to database"; }
    };
  }
  
  return {
    getInstance() {
      if (!instance) instance = create();
      return instance;
    }
  };
})();

const db1 = DatabaseConnection.getInstance();
const db2 = DatabaseConnection.getInstance();
console.log("Same instance?", db1 === db2); // true

// ============================================
// 2. FACTORY PATTERN
// ============================================
console.log("\n--- Factory Pattern ---");

function createShape(type) {
  switch(type) {
    case 'circle':
      return {
        name: 'Circle',
        area: (r) => Math.PI * r * r
      };
    case 'square':
      return {
        name: 'Square',
        area: (s) => s * s
      };
    case 'rectangle':
      return {
        name: 'Rectangle',
        area: (w, h) => w * h
      };
  }
}

const circle = createShape('circle');
console.log("Circle area (r=5):", circle.area(5).toFixed(2));

// ============================================
// 3. OBSERVER PATTERN
// ============================================
console.log("\n--- Observer Pattern ---");

class EventEmitter {
  constructor() {
    this.events = {};
  }
  
  on(event, callback) {
    if (!this.events[event]) {
      this.events[event] = [];
    }
    this.events[event].push(callback);
  }
  
  emit(event, data) {
    if (this.events[event]) {
      this.events[event].forEach(callback => callback(data));
    }
  }
  
  off(event, callback) {
    if (this.events[event]) {
      this.events[event] = this.events[event].filter(cb => cb !== callback);
    }
  }
}

const emitter = new EventEmitter();

emitter.on('userLogin', (user) => {
  console.log(`Welcome ${user}!`);
});

emitter.on('userLogin', (user) => {
  console.log(`Send email to ${user}`);
});

emitter.emit('userLogin', 'Alice');

// ============================================
// 4. DECORATOR PATTERN
// ============================================
console.log("\n--- Decorator Pattern ---");

function withLogging(fn) {
  return function(...args) {
    console.log(`Calling ${fn.name} with args:`, args);
    const result = fn(...args);
    console.log(`Result:`, result);
    return result;
  };
}

function withCaching(fn) {
  const cache = {};
  return function(...args) {
    const key = JSON.stringify(args);
    if (key in cache) {
      console.log("Returning cached result");
      return cache[key];
    }
    const result = fn(...args);
    cache[key] = result;
    return result;
  };
}

function add(a, b) {
  return a + b;
}

const cachedAdd = withCaching(add);
console.log(cachedAdd(2, 3)); // Computes
console.log(cachedAdd(2, 3)); // Cached

// ============================================
// 5. BUILDER PATTERN
// ============================================
console.log("\n--- Builder Pattern ---");

class QueryBuilder {
  constructor() {
    this.filters = [];
    this.orderBy = null;
    this.limit = null;
  }
  
  where(column, operator, value) {
    this.filters.push({ column, operator, value });
    return this;
  }
  
  sort(column, direction = 'ASC') {
    this.orderBy = { column, direction };
    return this;
  }
  
  take(count) {
    this.limit = count;
    return this;
  }
  
  build() {
    let query = "SELECT * FROM users";
    
    if (this.filters.length > 0) {
      const conditions = this.filters.map(
        f => `${f.column} ${f.operator} ${f.value}`
      ).join(" AND ");
      query += ` WHERE ${conditions}`;
    }
    
    if (this.orderBy) {
      query += ` ORDER BY ${this.orderBy.column} ${this.orderBy.direction}`;
    }
    
    if (this.limit) {
      query += ` LIMIT ${this.limit}`;
    }
    
    return query;
  }
}

const query = new QueryBuilder()
  .where('age', '>', 18)
  .where('status', '=', 'active')
  .sort('name')
  .take(10)
  .build();

console.log("Generated SQL:", query);

// ============================================
// 6. CHAIN OF RESPONSIBILITY
// ============================================
console.log("\n--- Chain of Responsibility ---");

class ValidationChain {
  constructor() {
    this.validations = [];
  }
  
  addValidator(validator) {
    this.validations.push(validator);
    return this;
  }
  
  validate(data) {
    for (let validator of this.validations) {
      const result = validator(data);
      if (!result.valid) {
        return result;
      }
    }
    return { valid: true, message: "All validations passed" };
  }
}

const chain = new ValidationChain()
  .addValidator(data => {
    if (!data.email) return { valid: false, message: "Email required" };
    return { valid: true };
  })
  .addValidator(data => {
    if (!data.email.includes('@')) return { valid: false, message: "Invalid email" };
    return { valid: true };
  })
  .addValidator(data => {
    if (data.password && data.password.length < 8) {
      return { valid: false, message: "Password too short" };
    }
    return { valid: true };
  });

console.log("Validation:", chain.validate({ email: "test@email.com", password: "pass123456" }));

// ============================================
// 7. STATE PATTERN
// ============================================
console.log("\n--- State Pattern ---");

class TrafficLight {
  constructor() {
    this.state = new RedLight(this);
  }
  
  setState(state) {
    this.state = state;
  }
  
  change() {
    this.state.change();
  }
  
  getColor() {
    return this.state.getColor();
  }
}

class RedLight {
  constructor(light) {
    this.light = light;
  }
  
  change() {
    console.log("Red → Green");
    this.light.setState(new GreenLight(this.light));
  }
  
  getColor() {
    return "Red";
  }
}

class GreenLight {
  constructor(light) {
    this.light = light;
  }
  
  change() {
    console.log("Green → Yellow");
    this.light.setState(new YellowLight(this.light));
  }
  
  getColor() {
    return "Green";
  }
}

class YellowLight {
  constructor(light) {
    this.light = light;
  }
  
  change() {
    console.log("Yellow → Red");
    this.light.setState(new RedLight(this.light));
  }
  
  getColor() {
    return "Yellow";
  }
}

const light = new TrafficLight();
console.log("Current:", light.getColor());
light.change();
console.log("Current:", light.getColor());

// ============================================
// 8. IMPORTANT TIPS FOR INTERVIEWS
// ============================================
console.log("\n=== INTERVIEW TIPS ===");
console.log(`
1. ALWAYS ask clarifying questions
   - "Can I assume positive numbers?"
   - "What about edge cases?"
   - "Any space/time constraints?"

2. Communicate your approach
   - Explain algorithm before coding
   - Discuss time/space complexity
   - Think out loud

3. Handle edge cases
   - Empty inputs
   - Null/undefined
   - Very large inputs
   - Single element

4. Test your code
   - Walk through with example
   - Try edge cases
   - Look for off-by-one errors

5. Optimize after correctness
   - Get working solution first
   - Then optimize if needed
   - Discuss tradeoffs

6. Common mistakes to avoid
   - Not initializing variables
   - Wrong loop conditions
   - Mutating input when shouldn't
   - Not returning value
   - Off-by-one errors

7. Data structure selection
   - Array: Fast access by index
   - Object: Fast lookup by key
   - Set: Unique values, fast membership
   - Map: Key-value pairs, ordered
   - Stack: LIFO
   - Queue: FIFO

8. Algorithm selection
   - Sort: O(n log n) with merge/quick
   - Search: O(log n) with binary if sorted
   - Tree problems: Usually recursion
   - Graph: BFS/DFS
   - Dynamic programming: Overlapping subproblems

9. Time complexity Red Flags
   - O(2^n): Exponential (avoid if possible)
   - O(n²): Nested loops (optimize?)
   - Unbounded recursion: Stack overflow
   - Large array multiplication

10. Communication phrases
    - "Let me think about this..."
    - "I would approach this by..."
    - "The time complexity is O(...)"
    - "Let me trace through with example..."
    - "What if the input was..."
`);

// ============================================
// 9. QUICK SNIPPETS
// ============================================
console.log("\n=== QUICK SNIPPETS ===");

// Swap variables
let a = 5, b = 10;
[a, b] = [b, a];
console.log("Swapped: a=" + a + ", b=" + b);

// Check if all same
const allSame = (arr) => arr.every(x => x === arr[0]);
console.log("All same [1,1,1]?", allSame([1,1,1])); // true

// Unique values
const unique = (arr) => [...new Set(arr)];
console.log("Unique [1,2,2,3,3,3]:", unique([1,2,2,3,3,3]));

// Sum array
const sum = (arr) => arr.reduce((a, b) => a + b, 0);
console.log("Sum [1,2,3,4,5]:", sum([1,2,3,4,5]));

// Average
const average = (arr) => sum(arr) / arr.length;
console.log("Average [2,4,6,8]:", average([2,4,6,8]));

// Group by property
const groupBy = (arr, key) => arr.reduce((acc, obj) => {
  const group = obj[key];
  acc[group] = acc[group] || [];
  acc[group].push(obj);
  return acc;
}, {});

// Flatten one level
const flatten = (arr) => arr.reduce((a, b) => a.concat(b), []);

// Transpose matrix
const transpose = (matrix) => matrix[0].map((_, i) => matrix.map(row => row[i]));

console.log("\n=== END OF PATTERNS ===");
console.log("Master these patterns and you'll be well-prepared for interviews!");
