// ============================================
// INTERMEDIATE: PROTOTYPES AND INHERITANCE
// ============================================

console.log("=== PROTOTYPES AND INHERITANCE ===\n");

// ============================================
// 1. CONSTRUCTOR FUNCTIONS
// ============================================
console.log("--- Constructor Functions ---");

function Person(name, age) {
  this.name = name;
  this.age = age;
}

// Add method to prototype
Person.prototype.greet = function() {
  return `Hello, I'm ${this.name}`;
};

const person1 = new Person("Alice", 30);
const person2 = new Person("Bob", 25);

console.log(person1.greet()); // "Hello, I'm Alice"
console.log(person2.greet()); // "Hello, I'm Bob"

// ============================================
// 2. PROTOTYPE CHAIN
// ============================================
console.log("\n--- Prototype Chain ---");

console.log("person1 instance of Person:", person1 instanceof Person); // true
console.log("person1.hasOwnProperty('name'):", person1.hasOwnProperty('name')); // true
console.log("person1.hasOwnProperty('greet'):", person1.hasOwnProperty('greet')); // false

// Check prototype
console.log("person1.__proto__ === Person.prototype:", person1.__proto__ === Person.prototype);
console.log("Person.prototype.constructor === Person:", Person.prototype.constructor === Person);

// Method lookup chain
console.log("person1.toString():", person1.toString()); // Inherited from Object.prototype

// ============================================
// 3. PROTOTYPE INHERITANCE
// ============================================
console.log("\n--- Prototype Inheritance ---");

function Animal(name) {
  this.name = name;
}

Animal.prototype.speak = function() {
  return `${this.name} makes a sound`;
};

function Dog(name, breed) {
  Animal.call(this, name); // Call parent constructor
  this.breed = breed;
}

// Set up prototype chain
Dog.prototype = Object.create(Animal.prototype);
Dog.prototype.constructor = Dog;

// Override method
Dog.prototype.speak = function() {
  return `${this.name} barks`;
};

Dog.prototype.getInfo = function() {
  return `${this.name} is a ${this.breed}`;
};

const dog = new Dog("Rex", "Labrador");
console.log(dog.speak()); // "Rex barks"
console.log(dog.getInfo()); // "Rex is a Labrador"
console.log(dog instanceof Dog); // true
console.log(dog instanceof Animal); // true

// ============================================
// 4. OBJECT.CREATE METHOD
// ============================================
console.log("\n--- Object.create ---");

const carProto = {
  honk() {
    return `${this.model} honks!`;
  }
};

const myCar = Object.create(carProto);
myCar.model = "Tesla";
console.log(myCar.honk()); // "Tesla honks!"
console.log(myCar.hasOwnProperty('honk')); // false
console.log(myCar.__proto__.hasOwnProperty('honk')); // true

// ============================================
// 5. ES6 CLASSES
// ============================================
console.log("\n--- ES6 Classes ---");

class Vehicle {
  constructor(brand) {
    this.brand = brand;
  }
  
  start() {
    return `${this.brand} is starting`;
  }
}

class Car extends Vehicle {
  constructor(brand, model) {
    super(brand); // Call parent constructor
    this.model = model;
  }
  
  start() {
    const parentStart = super.start(); // Call parent method
    return `${parentStart} - ${this.model} engine roaring`;
  }
  
  getInfo() {
    return `${this.brand} ${this.model}`;
  }
}

const myCar2 = new Car("BMW", "X5");
console.log(myCar2.start()); // "BMW is starting - X5 engine roaring"
console.log(myCar2.getInfo()); // "BMW X5"
console.log(myCar2 instanceof Car); // true
console.log(myCar2 instanceof Vehicle); // true

// ============================================
// 6. CLASS GETTERS AND SETTERS
// ============================================
console.log("\n--- Class Getters and Setters ---");

class Rectangle {
  constructor(width, height) {
    this._width = width;
    this._height = height;
  }
  
  get area() {
    return this._width * this._height;
  }
  
  get perimeter() {
    return 2 * (this._width + this._height);
  }
  
  set width(value) {
    if (value <= 0) {
      console.log("Width must be positive");
      return;
    }
    this._width = value;
  }
  
  set height(value) {
    if (value <= 0) {
      console.log("Height must be positive");
      return;
    }
    this._height = value;
  }
}

const rect = new Rectangle(5, 10);
console.log("Area:", rect.area); // 50
console.log("Perimeter:", rect.perimeter); // 30

rect.width = 8;
console.log("New area:", rect.area); // 80

// ============================================
// 7. STATIC METHODS AND PROPERTIES
// ============================================
console.log("\n--- Static Methods and Properties ---");

class MathUtils {
  static PI = 3.14159;
  
  static calculateCircleArea(radius) {
    return this.PI * radius * radius;
  }
  
  static calculateCircleCircumference(radius) {
    return 2 * this.PI * radius;
  }
}

console.log("Static property PI:", MathUtils.PI);
console.log("Circle area (r=5):", MathUtils.calculateCircleArea(5)); // 78.53975
console.log("Circle circumference (r=5):", MathUtils.calculateCircleCircumference(5)); // 31.4159

// Static methods are NOT on instances
const utils = new MathUtils();
console.log("utils.calculateCircleArea:", typeof utils.calculateCircleArea); // undefined

// ============================================
// 8. PRIVATE FIELDS (ES2022)
// ============================================
console.log("\n--- Private Fields ---");

class BankAccount {
  #balance = 0; // Private field (can't be accessed from outside)
  
  constructor(initialBalance) {
    this.#balance = initialBalance;
  }
  
  deposit(amount) {
    if (amount > 0) {
      this.#balance += amount;
      return `Deposited ${amount}. New balance: ${this.#balance}`;
    }
  }
  
  withdraw(amount) {
    if (amount > 0 && amount <= this.#balance) {
      this.#balance -= amount;
      return `Withdrew ${amount}. New balance: ${this.#balance}`;
    }
  }
  
  getBalance() {
    return this.#balance;
  }
}

const account = new BankAccount(1000);
console.log(account.deposit(500)); // "Deposited 500. New balance: 1500"
console.log(account.withdraw(200)); // "Withdrew 200. New balance: 1300"
console.log("Public method balance:", account.getBalance()); // 1300
// console.log(account.#balance); // Error: Private field

// ============================================
// 9. MIXINS
// ============================================
console.log("\n--- Mixins ---");

// Mixin objects
const canEat = {
  eat() {
    return `${this.name} is eating`;
  }
};

const canWalk = {
  walk() {
    return `${this.name} is walking`;
  }
};

const canFly = {
  fly() {
    return `${this.name} is flying`;
  }
};

class Bird {
  constructor(name) {
    this.name = name;
  }
}

// Apply mixins
Object.assign(Bird.prototype, canEat, canWalk, canFly);

const eagle = new Bird("Eagle");
console.log(eagle.eat()); // "Eagle is eating"
console.log(eagle.walk()); // "Eagle is walking"
console.log(eagle.fly()); // "Eagle is flying"

// ============================================
// 10. PROPERTY DESCRIPTORS
// ============================================
console.log("\n--- Property Descriptors ---");

const obj = {};

Object.defineProperty(obj, 'name', {
  value: 'John',
  writable: true,      // Can be modified
  enumerable: true,    // Shows in for...in loop
  configurable: true   // Can be reconfigured
});

console.log(obj.name); // "John"
obj.name = "Jane";
console.log(obj.name); // "Jane"

// Read-only property
Object.defineProperty(obj, 'id', {
  value: 123,
  writable: false,
  enumerable: true,
  configurable: true
});

console.log(obj.id); // 123
// obj.id = 456; // Error in strict mode, silent fail in non-strict

// Hidden property (non-enumerable)
Object.defineProperty(obj, 'secret', {
  value: 'hidden',
  writable: true,
  enumerable: false,
  configurable: true
});

console.log("Object keys:", Object.keys(obj)); // ['name', 'id']
console.log("Secret value:", obj.secret); // "hidden" (accessible but not enumerable)

// ============================================
// INTERVIEW QUESTIONS WITH DETAILED ANSWERS
// ============================================
console.log("\n=== INTERVIEW QUESTIONS WITH DETAILED ANSWERS ===");
console.log(`
Q1: What is a prototype?
A:
  - Object that stores methods and properties shared by all instances
  - Every function has a 'prototype' property (object)
  - Every object has internal link (__proto__) to a prototype
  Example:
    function Person(name) { this.name = name; }
    Person.prototype.greet = function() { return \`Hello, \${this.name}\`; };
    
    const john = new Person('John');
    console.log(john.greet()); // Works! Looks up chain to prototype
    console.log(john.hasOwnProperty('greet')); // false - it's on prototype
    console.log(Person.prototype.hasOwnProperty('greet')); // true
  Benefits:
    - Memory efficient (methods shared, not duplicated)
    - Dynamic (add methods and all instances see them)
    - Inheritance model of JavaScript

Q2: How does prototype inheritance work?
A:
  - Property lookup happens in specific order:
    1. Check object itself
    2. Check object's prototype (__proto__)
    3. Check prototype's prototype
    4. Continue up chain until null
  Example:
    const obj = {};
    obj.__proto__.customMethod = () => 'found it';
    obj.customMethod(); // 'found it'
    
    // More realistic with constructors
    function Animal(type) { this.type = type; }
    Animal.prototype.sound = () => 'generic sound';
    
    function Dog(name) { 
      Animal.call(this, 'dog');
      this.name = name; 
    }
    Dog.prototype = Object.create(Animal.prototype);
    Dog.prototype.sound = () => 'woof';
    
    const myDog = new Dog('Rex');
    console.log(myDog.sound()); // 'woof' (found on Dog.prototype)
    console.log(myDog.type); // 'dog' (found on instance)
  Chain visualization:
    myDog -> Dog.prototype -> Animal.prototype -> Object.prototype -> null

Q3: Difference between __proto__ and prototype?
A:
  - prototype (on functions):
    - Every function has this property
    - Points to object used as prototype for instances
    - Used for inheritance setup
    function Foo() {}
    Foo.prototype.bar = 1;
    const obj = new Foo();
    obj.bar; // 1
  - __proto__ (on objects):
    - Every object has this (internal property [[Prototype]])
    - Points to the actual prototype object
    - Should not be used directly (use Object.getPrototypeOf)
    const obj = {};
    console.log(obj.__proto__ === Object.prototype); // true
  Relationship:
    - When you do new Foo(), the new object's __proto__ is set to Foo.prototype
    const obj = new Foo();
    obj.__proto__ === Foo.prototype; // true
  Important distinction:
    Foo.prototype = function's prototype property
    obj.__proto__ = obj's link to prototype (same as Foo.prototype if created by Foo)
  Modern approach (don't use __proto__):
    const proto = Object.getPrototypeOf(obj);
    const newProto = Object.create(proto);

Q4: What does Object.create() do?
A:
  - Creates new object with specified prototype
  - More explicit than using 'new' operator
  Syntax: Object.create(proto, propertiesObject)
  Example:
    const parent = { greeting: 'Hello' };
    const child = Object.create(parent);
    console.log(child.greeting); // 'Hello' (inherited)
    child.greeting = 'Hi'; // Shadows parent's property
    console.log(child.greeting); // 'Hi'
    console.log(parent.greeting); // 'Hello' (unchanged)
  Inheritance pattern:
    function Animal() {}
    Animal.prototype.sound = () => 'generic';
    
    function Dog() {}
    Dog.prototype = Object.create(Animal.prototype);
    Dog.prototype.sound = () => 'woof';
    
    const dog = new Dog();
    dog.sound(); // 'woof'
  Create object with null prototype (no inheritance):
    const obj = Object.create(null);
    console.log(obj.toString); // undefined (no Object.prototype methods)
    // Useful for dictionaries/maps

Q5: Difference between constructor function and class?
A:
  - Constructor function (ES5):
    function Person(name) { this.name = name; }
    Person.prototype.greet = function() { return this.name; };
    const john = new Person('John');
  - Class (ES6):
    class Person {
      constructor(name) { this.name = name; }
      greet() { return this.name; }
    }
    const john = new Person('John');
  Key differences:
    1. Syntax: Class is cleaner and more familiar
    2. Hoisting: Functions hoisted, classes not
    3. Strict mode: Classes always in strict mode
    4. Methods: Class methods non-enumerable by default
    5. Inheritance: class syntax is cleaner (extends)
  They're equivalent under the hood:
    typeof Person; // 'function' (class is still function)
    Person.prototype.greet; // Both have this
  Benefits of classes:
    - Cleaner syntax
    - Inheritance with extends/super
    - Getter/setter support
    - Static methods clearly defined
    - Private fields support

Q6: What are static methods?
A:
  - Methods on class itself, not on instances
  - Called directly on class name, not on objects
  Example:
    class MathHelper {
      static add(a, b) { return a + b; }
      static multiply(a, b) { return a * b; }
    }
    MathHelper.add(2, 3); // 5 (call on class)
    const helper = new MathHelper();
    helper.add(2, 3); // TypeError (not on instance)
  Constructor function equivalent:
    function MathHelper() {}
    MathHelper.add = (a, b) => a + b; // Directly on function
  Use cases:
    1. Utility functions related to class
    2. Factory methods
    3. Configuration methods
    class Database {
      static instance = null;
      static getInstance() {
        if (!this.instance) {
          this.instance = new Database();
        }
        return this.instance;
      }
    }
  Note: 'this' in static method refers to class, not instance

Q7: What are private fields?
A:
  - Fields prefixed with # that cannot be accessed from outside class
  - True encapsulation (not just convention)
  - ES2022 feature
  Example:
    class BankAccount {
      #balance = 0; // Private field
      name; // Public field
      
      constructor(name, initial) {
        this.name = name;
        this.#balance = initial;
      }
      
      deposit(amount) {
        this.#balance += amount;
      }
      
      getBalance() {
        return this.#balance; // Can access in class
      }
    }
    const account = new BankAccount('John', 100);
    account.getBalance(); // 100
    account.#balance; // SyntaxError - cannot access outside
    account.balance; // undefined (not same as #balance)
  Benefits:
    - True privacy (not just convention)
    - Cannot be accessed or modified from outside
    - Different from 'private by convention' (using underscore)
    - Better for security-sensitive data
  Private methods:
    class SecureClass {
      #privateMethod() { return 'secret'; }
      publicMethod() { return this.#privateMethod(); }
    }

Q8: What is instanceof operator?
A:
  - Checks if object was created by (or inherits from) constructor
  - Tests prototype chain
  Example:
    class Animal {}
    class Dog extends Animal {}
    
    const dog = new Dog();
    dog instanceof Dog; // true
    dog instanceof Animal; // true
    dog instanceof Object; // true
    dog instanceof Array; // false
  How it works:
    - Checks if constructor.prototype appears in object's prototype chain
    - Equivalent to: Object.getPrototypeOf(obj) === Constructor.prototype (simplified)
  Edge cases:
    [] instanceof Array; // true
    [] instanceof Object; // true
    {} instanceof Object; // true
    {} instanceof Array; // false
  With null prototype:
    const obj = Object.create(null);
    obj instanceof Object; // false
  Best practice for type checking:
    - Use instanceof for class hierarchies
    - Use Array.isArray(x) for arrays
    - Use typeof for primitives

Q9: How to implement inheritance?
A:
  - Set child prototype to Object.create(parent prototype)
  - Call parent constructor with call()
  Example with constructor functions:
    function Animal(type) {
      this.type = type;
    }
    Animal.prototype.sound = () => 'generic';
    
    function Dog(name, type) {
      Animal.call(this, type); // Call parent constructor
      this.name = name;
    }
    Dog.prototype = Object.create(Animal.prototype); // Set prototype chain
    Dog.prototype.constructor = Dog; // Restore constructor reference
    Dog.prototype.sound = () => 'woof'; // Override method
    
    const dog = new Dog('Rex', 'canine');
    dog.type; // 'canine' (from parent)
    dog.sound(); // 'woof' (from Dog)
  With ES6 classes (simpler):
    class Animal {
      constructor(type) { this.type = type; }
      sound() { return 'generic'; }
    }
    
    class Dog extends Animal {
      constructor(name, type) {
        super(type); // Call parent constructor
        this.name = name;
      }
      sound() { return 'woof'; }
    }
    
    const dog = new Dog('Rex', 'canine');
  Key points:
    - Call parent constructor with call() or super()
    - Set up prototype chain
    - Restore constructor reference
    - Can override methods
    - Parent methods accessible through prototype chain
`);
