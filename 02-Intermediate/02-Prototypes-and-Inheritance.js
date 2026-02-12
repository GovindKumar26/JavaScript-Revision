// ============================================
// INTERMEDIATE: PROTOTYPES AND INHERITANCE
// ============================================

console.log("=== PROTOTYPES AND INHERITANCE ===\n");

// ============================================
// 0. UNDERSTANDING PROTOTYPES FROM THE GROUND UP
// ============================================
console.log("--- PROTOTYPE FUNDAMENTALS ---\n");

/*
  WHAT IS A PROTOTYPE?
  ====================
  Every object in JavaScript has a hidden internal property called [[Prototype]]
  (accessible via __proto__ or Object.getPrototypeOf).
  
  This property points to another object - the "prototype" - from which it inherits properties.
  
  Think of it like this:
  - Every object has a "parent" object (its prototype)
  - If you ask an object for a property it doesn't have, JavaScript automatically 
    checks its parent (prototype) for that property
  - This creates a "chain" of lookups that continues until the property is found or we reach null
*/

console.log("=== 1. Every Object Has a Prototype ===");
const simpleObj = { name: "Alice" };
console.log("simpleObj:", simpleObj);
console.log("simpleObj's prototype:", Object.getPrototypeOf(simpleObj));
console.log("Is prototype Object.prototype?", Object.getPrototypeOf(simpleObj) === Object.prototype); // true

// Where does toString come from? The prototype!
console.log("simpleObj.toString():", simpleObj.toString()); // [object Object]
console.log("Does simpleObj have its own toString?", simpleObj.hasOwnProperty('toString')); // false
console.log("Does Object.prototype have toString?", Object.prototype.hasOwnProperty('toString')); // true

console.log("\n=== 2. The Prototype Chain (Property Lookup) ===");
/*
  PROPERTY LOOKUP MECHANISM:
  When you access a property (obj.property), JavaScript follows these steps:
  
  Step 1: Check if 'property' exists directly on obj
          → If YES: Return it ✓
          → If NO: Go to Step 2
  
  Step 2: Check obj's prototype (obj.__proto__)
          → If property exists there: Return it ✓
          → If NO: Go to Step 3
  
  Step 3: Check the prototype's prototype (obj.__proto__.__proto__)
          → Keep going up the chain...
  
  Step N: Eventually reach Object.prototype
          → If not found, check its prototype
  
  Step N+1: Object.prototype.__proto__ is null (end of chain)
          → Return undefined
*/

// Let's see this in action
const grandparent = {
  familyName: "Smith",
  heritage: "European"
};

const parent = Object.create(grandparent); // parent's __proto__ is grandparent
parent.hairColor = "brown";

const child = Object.create(parent); // child's __proto__ is parent
child.name = "Emily";
child.age = 10;

console.log("\nLookup demonstration:");
console.log("child.name:", child.name); // Found on child directly
console.log("child.hairColor:", child.hairColor); // Found on parent (child's prototype)
console.log("child.familyName:", child.familyName); // Found on grandparent (parent's prototype)
console.log("child.heritage:", child.heritage); // Found on grandparent

console.log("\nWhere are properties actually stored?");
console.log("child has own 'name':", child.hasOwnProperty('name')); // true
console.log("child has own 'hairColor':", child.hasOwnProperty('hairColor')); // false
console.log("parent has own 'hairColor':", parent.hasOwnProperty('hairColor')); // true
console.log("child has own 'familyName':", child.hasOwnProperty('familyName')); // false
console.log("grandparent has own 'familyName':", grandparent.hasOwnProperty('familyName')); // true

console.log("\nThe complete chain:");
console.log("child.__proto__ === parent:", Object.getPrototypeOf(child) === parent); // true
console.log("parent.__proto__ === grandparent:", Object.getPrototypeOf(parent) === grandparent); // true
console.log("grandparent.__proto__ === Object.prototype:", Object.getPrototypeOf(grandparent) === Object.prototype); // true
console.log("Object.prototype.__proto__:", Object.getPrototypeOf(Object.prototype)); // null (end!)

/*
  VISUALIZATION OF THE CHAIN:
  
  child
    └─ __proto__ → parent
                    └─ __proto__ → grandparent
                                    └─ __proto__ → Object.prototype
                                                    └─ __proto__ → null (END)
  
  When you do: child.familyName
  JavaScript checks:
    1. child object → not found
    2. parent object → not found
    3. grandparent object → FOUND! Return "Smith" ✓
*/

console.log("\n=== 3. Constructor Functions and Prototypes ===");
/*
  CONSTRUCTOR FUNCTIONS CREATE THE PROTOTYPE PATTERN
  
  When you write:
    function Person(name) {
      this.name = name;
    }
  
  JavaScript automatically creates:
    - Person.prototype (an object)
    - Person.prototype.constructor (points back to Person)
  
  When you write:
    const person1 = new Person("Alice");
  
  JavaScript does:
    1. Creates new empty object: {}
    2. Sets the object's __proto__ to Person.prototype
    3. Calls Person() with 'this' bound to new object
    4. Returns the new object
  
  Result: person1.__proto__ === Person.prototype
  
  This means ALL instances created with 'new Person()' share the SAME prototype!
*/

function Animal(species) {
  this.species = species; // Instance property (unique to each object)
  console.log(`Creating ${species}`);
}

// Add method to prototype (shared by ALL instances)
Animal.prototype.describe = function() {
  return `This is a ${this.species}`;
};

Animal.prototype.habitat = "Earth"; // Shared property

const animalDog = new Animal("Dog");
const animalCat = new Animal("Cat");

console.log("\nInstance properties (unique to each):");
console.log("animalDog.species:", animalDog.species); // "Dog"
console.log("animalCat.species:", animalCat.species); // "Cat"

console.log("\nPrototype properties (shared by all):");
console.log("animalDog.describe():", animalDog.describe()); // Uses shared method
console.log("animalCat.describe():", animalCat.describe()); // Same method object!
console.log("Same describe method?", animalDog.describe === animalCat.describe); // true ✓

console.log("\nPrototype link:");
console.log("animalDog.__proto__ === Animal.prototype:", Object.getPrototypeOf(animalDog) === Animal.prototype); // true
console.log("animalCat.__proto__ === Animal.prototype:", Object.getPrototypeOf(animalCat) === Animal.prototype); // true
console.log("animalDog.__proto__ === animalCat.__proto__:", Object.getPrototypeOf(animalDog) === Object.getPrototypeOf(animalCat)); // true ✓

console.log("\n=== 4. Inheritance via Prototypes ===");
/*
  CREATING INHERITANCE HIERARCHIES
  
  To make one constructor inherit from another:
  1. Set Child.prototype = Object.create(Parent.prototype)
  2. Restore Child.prototype.constructor = Child
  3. Call Parent constructor inside Child with Parent.call(this, ...)
  
  This creates a chain: child → Child.prototype → Parent.prototype → Object.prototype → null
*/

function VehicleConstructor(type) {
  this.type = type;
  console.log(`Creating vehicle: ${type}`);
}

VehicleConstructor.prototype.move = function() {
  return `${this.type} is moving`;
};

function CarConstructor(type, brand) {
  VehicleConstructor.call(this, type); // Call parent constructor (inherit properties)
  this.brand = brand;
}

// Set up inheritance chain (inherit methods)
CarConstructor.prototype = Object.create(VehicleConstructor.prototype); // CarConstructor.prototype.__proto__ = VehicleConstructor.prototype
CarConstructor.prototype.constructor = CarConstructor; // Restore constructor reference

// Add CarConstructor-specific method
CarConstructor.prototype.honk = function() {
  return `${this.brand} honks!`;
};

const myFirstCar = new CarConstructor("Car", "Toyota");

console.log("\nInheritance in action:");
console.log("myFirstCar.brand:", myFirstCar.brand); // Own property
console.log("myFirstCar.type:", myFirstCar.type); // From VehicleConstructor constructor
console.log("myFirstCar.move():", myFirstCar.move()); // From VehicleConstructor.prototype
console.log("myFirstCar.honk():", myFirstCar.honk()); // From CarConstructor.prototype

console.log("\nChecking the chain:");
console.log("myFirstCar instanceof CarConstructor:", myFirstCar instanceof CarConstructor); // true
console.log("myFirstCar instanceof VehicleConstructor:", myFirstCar instanceof VehicleConstructor); // true
console.log("myFirstCar instanceof Object:", myFirstCar instanceof Object); // true

console.log("\nWhere are methods stored?");
console.log("myFirstCar has own 'honk':", myFirstCar.hasOwnProperty('honk')); // false
console.log("CarConstructor.prototype has 'honk':", CarConstructor.prototype.hasOwnProperty('honk')); // true
console.log("CarConstructor.prototype has 'move':", CarConstructor.prototype.hasOwnProperty('move')); // false
console.log("VehicleConstructor.prototype has 'move':", VehicleConstructor.prototype.hasOwnProperty('move')); // true

/*
  THE COMPLETE INHERITANCE CHAIN:
  
  myFirstCar (instance)
    ├─ brand: "Toyota" (own property)
    ├─ type: "Car" (own property from Vehicle constructor)
    └─ __proto__ → CarConstructor.prototype
                    ├─ constructor: CarConstructor
                    ├─ honk: function
                    └─ __proto__ → VehicleConstructor.prototype
                                    ├─ constructor: VehicleConstructor
                                    ├─ move: function
                                    └─ __proto__ → Object.prototype
                                                    ├─ toString: function
                                                    ├─ hasOwnProperty: function
                                                    └─ __proto__ → null
  
  When you call myFirstCar.move():
  1. Check myFirstCar → not found
  2. Check CarConstructor.prototype → not found
  3. Check VehicleConstructor.prototype → FOUND! ✓
*/

console.log("\n=== 5. Property Shadowing ===");
/*
  SHADOWING: When an object has its own property with same name as prototype property
  The object's own property "shadows" (hides) the prototype property
*/

function Person(name) {
  this.name = name;
}

Person.prototype.greet = function() {
  return `Hello, I'm ${this.name}`;
};

Person.prototype.role = "Unknown"; // Default role on prototype

const shadowPerson1 = new Person("Alice");
const shadowPerson2 = new Person("Bob");

console.log("\nBefore shadowing:");
console.log("shadowPerson1.role:", shadowPerson1.role); // "Unknown" (from prototype)
console.log("shadowPerson2.role:", shadowPerson2.role); // "Unknown" (from prototype)

// Give shadowPerson1 its own 'role' property (shadows prototype)
shadowPerson1.role = "Developer";

console.log("\nAfter shadowing:");
console.log("shadowPerson1.role:", shadowPerson1.role); // "Developer" (own property shadows prototype)
console.log("shadowPerson2.role:", shadowPerson2.role); // "Unknown" (still uses prototype)
console.log("Person.prototype.role:", Person.prototype.role); // "Unknown" (unchanged)

console.log("\nChecking ownership:");
console.log("shadowPerson1 has own 'role':", shadowPerson1.hasOwnProperty('role')); // true
console.log("shadowPerson2 has own 'role':", shadowPerson2.hasOwnProperty('role')); // false

console.log("\n=== 6. Why Use Prototypes? ===");
/*
  MEMORY EFFICIENCY
  
  Without prototypes: Each instance gets its own copy of every method
  With prototypes: All instances share the same method (stored once)
*/

// BAD: Methods defined in constructor (each instance gets a copy)
function InefficientPerson(name) {
  this.name = name;
  this.greet = function() { // ❌ New function created for EACH instance
    return `Hello, I'm ${this.name}`;
  };
}

// GOOD: Methods on prototype (shared by all instances)
function EfficientPerson(name) {
  this.name = name;
}
EfficientPerson.prototype.greet = function() { // ✓ One function shared by ALL
  return `Hello, I'm ${this.name}`;
};

const inefficient1 = new InefficientPerson("Alice");
const inefficient2 = new InefficientPerson("Bob");
const efficient1 = new EfficientPerson("Alice");
const efficient2 = new EfficientPerson("Bob");

console.log("\nMemory comparison:");
console.log("Inefficient: Same function?", inefficient1.greet === inefficient2.greet); // false ❌ (different objects!)
console.log("Efficient: Same function?", efficient1.greet === efficient2.greet); // true ✓ (shared!)

console.log("\n" + "=".repeat(60));
console.log("KEY TAKEAWAYS:");
console.log("=".repeat(60));
console.log(`
1. PROTOTYPE = Object that stores shared properties/methods
2. __proto__ = Link from instance to its prototype
3. CHAIN = Series of prototype links (obj → prototype → prototype → ... → null)
4. LOOKUP = JavaScript searches up the chain until property found or null reached
5. INHERITANCE = Child.prototype points to Parent.prototype
6. SHADOWING = Own property hides prototype property with same name
7. MEMORY = Prototypes save memory by sharing methods across instances
8. DYNAMIC = Can add to prototype anytime, all instances get new properties
`);
console.log("=".repeat(60) + "\n");

// ============================================
// 1. CONSTRUCTOR FUNCTIONS (Practical Examples)
// ============================================
console.log("--- Constructor Functions (Practical) ---");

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
console.log("person1.hasOwnProperty('greet'):", person1.hasOwnProperty('greet')); // false (not on instance)

// Where is greet actually?
console.log("Person.hasOwnProperty('greet'):", Person.hasOwnProperty('greet')); // false (not on function)
console.log("Person.prototype.hasOwnProperty('greet'):", Person.prototype.hasOwnProperty('greet')); // true ✓

// Check prototype
console.log("person1.__proto__ === Person.prototype:", person1.__proto__ === Person.prototype); //true
console.log("Person.prototype.constructor === Person:", Person.prototype.constructor === Person); //true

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

const inheritanceDog = new Dog("Rex", "Labrador");
console.log(inheritanceDog.speak()); // "Rex barks"
console.log(inheritanceDog.getInfo()); // "Rex is a Labrador"
console.log(inheritanceDog instanceof Dog); // true
console.log(inheritanceDog instanceof Animal); // true

// ============================================
// 4. OBJECT.CREATE METHOD
// ============================================
console.log("\n--- Object.create ---");

const carProto = {
  honk() {
    return `${this.model} honks!`;
  }
};

const myTeslaCar = Object.create(carProto);
myTeslaCar.model = "Tesla";
console.log(myTeslaCar.honk()); // "Tesla honks!"
console.log(myTeslaCar.hasOwnProperty('honk')); // false
console.log(myTeslaCar.__proto__.hasOwnProperty('honk')); // true

// ============================================
// 5. ES6 CLASSES & INHERITANCE - DETAILED
// ============================================
console.log("\n=== ES6 CLASSES & INHERITANCE ===");

/*
  ES6 CLASSES: Syntactic sugar over JavaScript's prototype-based inheritance
  
  KEY POINTS:
  1. Classes are just "special functions" under the hood
  2. class syntax provides cleaner, more familiar OOP syntax
  3. Still uses prototypes internally - just hidden from you
  4. class declarations are NOT hoisted (unlike function declarations)
  5. Code inside class automatically runs in strict mode
*/

// ============================================
// 5.1 BASIC CLASS SYNTAX
// ============================================
console.log("\n--- 5.1 Basic Class Syntax ---");

class Vehicle {
  // constructor: Special method called when creating new instance
  constructor(brand) {
    // 'this' refers to the new instance being created
    this.brand = brand;
    console.log(`Creating a ${brand} vehicle`);
  }
  
  // Method: Automatically added to Vehicle.prototype
  start() {
    return `${this.brand} is starting`;
  }
  
  stop() {
    return `${this.brand} has stopped`;
  }
}

const bike = new Vehicle("Honda");
console.log("bike.start():", bike.start());
console.log("bike.stop():", bike.stop());

console.log("\nUnder the hood:");
console.log("typeof Vehicle:", typeof Vehicle); // "function" - classes are functions!
console.log("bike.start === Vehicle.prototype.start:", bike.start === Vehicle.prototype.start); // true
console.log("bike.__proto__ === Vehicle.prototype:", bike.__proto__ === Vehicle.prototype); // true

// ============================================
// 5.2 CLASS INHERITANCE WITH 'extends'
// ============================================
console.log("\n--- 5.2 Class Inheritance with 'extends' ---");

/*
  THE 'extends' KEYWORD:
  - Creates inheritance relationship between classes
  - Child class inherits ALL properties and methods from parent
  - Sets up prototype chain automatically: Child.prototype.__proto__ = Parent.prototype
  
  Syntax: class Child extends Parent { ... }
*/

class Car extends Vehicle {
  constructor(brand, model) {
    // MUST call super() before using 'this' in child constructor
    super(brand); // Calls parent constructor (Vehicle)
    
    // Now we can add child-specific properties
    this.model = model;
  }
  
  // Override parent method
  start() {
    const parentStart = super.start(); // Call parent's start() method
    return `${parentStart} - ${this.model} engine roaring`;
  }
  
  // New method specific to Car
  getInfo() {
    return `${this.brand} ${this.model}`;
  }
}

const myCar2 = new Car("BMW", "X5");
console.log("\nCalling methods:");
console.log("myCar2.start():", myCar2.start()); // Uses Car's overridden start()
console.log("myCar2.stop():", myCar2.stop()); // Inherited from Vehicle
console.log("myCar2.getInfo():", myCar2.getInfo()); // Car's own method

console.log("\nInstance checks:");
console.log("myCar2 instanceof Car:", myCar2 instanceof Car); // true
console.log("myCar2 instanceof Vehicle:", myCar2 instanceof Vehicle); // true
console.log("myCar2 instanceof Object:", myCar2 instanceof Object); // true

// ============================================
// 5.3 THE 'super' KEYWORD - DETAILED
// ============================================
console.log("\n--- 5.3 The 'super' Keyword - DETAILED ---");

/*
  WHAT IS 'super'?
  
  'super' is a keyword that refers to the PARENT CLASS
  
  It has TWO different uses depending on context:
  
  1. IN CONSTRUCTOR: super() calls the parent's constructor
     - MUST be called before using 'this' in child constructor
     - Passes arguments to parent constructor
     - Initializes parent's properties
  
  2. IN METHODS: super.methodName() calls parent's method
     - Access parent's methods even if you've overridden them
     - Useful for extending (not replacing) parent behavior
*/

class Animal {
  constructor(name, type) {
    this.name = name;
    this.type = type;
    console.log(`  → Animal constructor: Creating ${type} named ${name}`);
  }
  
  speak() {
    return `${this.name} makes a sound`;
  }
  
  describe() {
    return `${this.name} is a ${this.type}`;
  }
}

class Dog extends Animal {
  constructor(name, breed) {
    console.log("→ Dog constructor called");
    
    // super() MUST be called FIRST before using 'this'
    // This calls Animal's constructor with ("Buddy", "Dog")
    super(name, "Dog"); // Pass name and hardcode type as "Dog"
    
    // Now we can use 'this' to add Dog-specific properties
    this.breed = breed;
    console.log(`  → Dog constructor: Added breed ${breed}`);
  }
  
  // Override parent method
  speak() {
    // Call parent's speak() first using super
    const parentSound = super.speak(); // Gets "Buddy makes a sound"
    return `${parentSound} - Woof! Woof!`; // Extend the behavior
  }
  
  // New method
  fetch() {
    return `${this.name} is fetching the ball`;
  }
}

console.log("\nCreating a Dog instance:");
const myDog = new Dog("Buddy", "Golden Retriever");

console.log("\nCalling methods:");
console.log("myDog.speak():", myDog.speak()); // Uses Dog's overridden speak()
console.log("myDog.describe():", myDog.describe()); // Inherited from Animal (not overridden)
console.log("myDog.fetch():", myDog.fetch()); // Dog's own method

console.log("\nAccessing properties:");
console.log("myDog.name:", myDog.name); // Set by Animal constructor via super()
console.log("myDog.type:", myDog.type); // Set by Animal constructor via super()
console.log("myDog.breed:", myDog.breed); // Set by Dog constructor

// ============================================
// 5.4 super() RULES AND ERRORS
// ============================================
console.log("\n--- 5.4 super() Rules and Common Errors ---");

/*
  CRITICAL RULES FOR super():
  
  1. ✓ Must call super() BEFORE accessing 'this' in child constructor
  2. ✓ Can only use super() in a constructor of a class that extends another
  3. ✓ Must pass required arguments that parent constructor expects
  4. ✓ super.method() can only be used in methods, not in constructor for methods
  5. ✓ Cannot use super() in a class that doesn't extend anything
*/

// Example of proper super() usage
class Parent {
  constructor(x, y) {
    this.x = x;
    this.y = y;
  }
}

class Child extends Parent {
  constructor(x, y, z) {
    // ✓ CORRECT: Call super() first
    super(x, y); // Pass required parent arguments
    this.z = z; // Now we can use 'this'
  }
}

const child = new Child(1, 2, 3);
console.log("child.x:", child.x, "child.y:", child.y, "child.z:", child.z);

/*
  COMMON ERRORS:
  
  ❌ ERROR 1: Using 'this' before super()
  class BadChild extends Parent {
    constructor(x, y, z) {
      this.z = z;      // ❌ ReferenceError: Must call super() first
      super(x, y);
    }
  }
  
  ❌ ERROR 2: Forgetting to call super() when you have a constructor
  class BadChild extends Parent {
    constructor(x, y, z) {
      this.z = z;      // ❌ ReferenceError: Must call super() first
    }
  }
  
  ✓ CORRECT: No constructor = auto calls super()
  class GoodChild extends Parent {
    // No constructor defined
    // JavaScript automatically calls: super(...args)
  }
  
  ❌ ERROR 3: Using super() in non-extending class
  class Standalone {
    constructor() {
      super();         // ❌ SyntaxError: no parent class to call
    }
  }
*/

// ============================================
// 5.5 METHOD OVERRIDING & super.method()
// ============================================
console.log("\n--- 5.5 Method Overriding & super.method() ---");

class Shape {
  constructor(color) {
    this.color = color;
  }
  
  draw() {
    return `Drawing a ${this.color} shape`;
  }
  
  describe() {
    return `This is a ${this.color} shape`;
  }
}

class Circle extends Shape {
  constructor(color, radius) {
    super(color);
    this.radius = radius;
  }
  
  // Override: Completely replace parent method
  draw() {
    return `Drawing a ${this.color} circle with radius ${this.radius}`;
  }
  
  // Extend: Use parent method and add to it
  describe() {
    const parentDesc = super.describe(); // Get parent's description
    return `${parentDesc} with radius ${this.radius}`; // Add more info
  }
  
  area() {
    return Math.PI * this.radius * this.radius;
  }
}

const circle = new Circle("red", 5);
console.log("circle.draw():", circle.draw()); // Overridden version
console.log("circle.describe():", circle.describe()); // Extended version
console.log("circle.area():", circle.area().toFixed(2)); // Circle-only method

// ============================================
// 5.6 MULTI-LEVEL INHERITANCE
// ============================================
console.log("\n--- 5.6 Multi-Level Inheritance ---");

class LivingBeing {
  constructor(name) {
    this.name = name;
  }
  
  breathe() {
    return `${this.name} is breathing`;
  }
}

class Mammal extends LivingBeing {
  constructor(name, furColor) {
    super(name);
    this.furColor = furColor;
  }
  
  feedMilk() {
    return `${this.name} is feeding milk to babies`;
  }
}

class Cat extends Mammal {
  constructor(name, furColor, lives = 9) {
    super(name, furColor);
    this.lives = lives;
  }
  
  meow() {
    return `${this.name} says: Meow!`;
  }
}

const animalCat = new Cat("Whiskers", "orange");
console.log("\nMulti-level inheritance:");
console.log("animalCat.breathe():", animalCat.breathe()); // From LivingBeing
console.log("animalCat.feedMilk():", animalCat.feedMilk()); // From Mammal
console.log("animalCat.meow():", animalCat.meow()); // From Cat
console.log("animalCat instanceof Cat:", animalCat instanceof Cat); // true
console.log("animalCat instanceof Mammal:", animalCat instanceof Mammal); // true
console.log("animalCat instanceof LivingBeing:", animalCat instanceof LivingBeing); // true

console.log("\nPrototype chain:");
console.log("Cat → Mammal → LivingBeing → Object");
/*
  animalCat (instance)
    └─ __proto__ → Cat.prototype
                    └─ __proto__ → Mammal.prototype
                                    └─ __proto__ → LivingBeing.prototype
                                                    └─ __proto__ → Object.prototype
                                                                    └─ __proto__ → null
*/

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
    
    const exampleDog = new Dog();
    exampleDog.sound(); // 'woof'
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
    
    const myDog = new Dog('Rex', 'canine');
    myDog.type; // 'canine' (from parent)
    myDog.sound(); // 'woof' (from Dog)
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
    
    const classDog = new Dog('Rex', 'canine');
  Key points:
    - Call parent constructor with call() or super()
    - Set up prototype chain
    - Restore constructor reference
    - Can override methods
    - Parent methods accessible through prototype chain
`);
