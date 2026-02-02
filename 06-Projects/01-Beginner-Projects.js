// ============================================
// PROJECTS: BEGINNER PROJECTS
// ============================================

console.log("=== BEGINNER PROJECTS ===\n");

// ============================================
// PROJECT 1: CALCULATOR
// ============================================
console.log("--- Project 1: Simple Calculator ---");

class SimpleCalculator {
  constructor(initialValue = 0) {
    this.result = initialValue;
  }
  
  add(num) {
    this.result += num;
    return this;
  }
  
  subtract(num) {
    this.result -= num;
    return this;
  }
  
  multiply(num) {
    this.result *= num;
    return this;
  }
  
  divide(num) {
    if (num === 0) {
      console.log("Cannot divide by zero");
      return this;
    }
    this.result /= num;
    return this;
  }
  
  clear() {
    this.result = 0;
    return this;
  }
  
  getResult() {
    return this.result;
  }
}

// Usage
const calc = new SimpleCalculator(10);
console.log("10 + 5 - 3 * 2 / 1 =", calc.add(5).subtract(3).multiply(2).divide(1).getResult()); // 24

// ============================================
// PROJECT 2: TODO LIST
// ============================================
console.log("\n--- Project 2: Todo List Manager ---");

class TodoList {
  constructor() {
    this.todos = [];
    this.nextId = 1;
  }
  
  addTodo(title, description = "") {
    const todo = {
      id: this.nextId++,
      title,
      description,
      completed: false,
      createdAt: new Date()
    };
    this.todos.push(todo);
    return todo;
  }
  
  removeTodo(id) {
    this.todos = this.todos.filter(todo => todo.id !== id);
  }
  
  completeTodo(id) {
    const todo = this.todos.find(t => t.id === id);
    if (todo) todo.completed = true;
  }
  
  updateTodo(id, updates) {
    const todo = this.todos.find(t => t.id === id);
    if (todo) {
      Object.assign(todo, updates);
    }
  }
  
  getTodos() {
    return this.todos;
  }
  
  getActiveTodos() {
    return this.todos.filter(t => !t.completed);
  }
  
  getCompletedTodos() {
    return this.todos.filter(t => t.completed);
  }
  
  getStats() {
    return {
      total: this.todos.length,
      completed: this.todos.filter(t => t.completed).length,
      active: this.todos.filter(t => !t.completed).length
    };
  }
}

// Usage
const todoList = new TodoList();
todoList.addTodo("Learn JavaScript", "Master all concepts");
todoList.addTodo("Build Projects");
todoList.addTodo("Prepare for Interview");

todoList.completeTodo(1);
console.log("Todo stats:", todoList.getStats()); // { total: 3, completed: 1, active: 2 }

// ============================================
// PROJECT 3: STUDENT GRADING SYSTEM
// ============================================
console.log("\n--- Project 3: Student Grading System ---");

class GradingSystem {
  constructor() {
    this.students = new Map();
  }
  
  addStudent(id, name) {
    this.students.set(id, {
      id,
      name,
      grades: [],
      assignments: []
    });
  }
  
  addGrade(studentId, grade, subject) {
    const student = this.students.get(studentId);
    if (student) {
      student.grades.push({ grade, subject, date: new Date() });
    }
  }
  
  calculateAverage(studentId) {
    const student = this.students.get(studentId);
    if (!student || student.grades.length === 0) return 0;
    
    const sum = student.grades.reduce((acc, g) => acc + g.grade, 0);
    return sum / student.grades.length;
  }
  
  getLetterGrade(percentage) {
    if (percentage >= 90) return 'A';
    if (percentage >= 80) return 'B';
    if (percentage >= 70) return 'C';
    if (percentage >= 60) return 'D';
    return 'F';
  }
  
  getStudentReport(studentId) {
    const student = this.students.get(studentId);
    if (!student) return null;
    
    const average = this.calculateAverage(studentId);
    const letterGrade = this.getLetterGrade(average);
    
    return {
      id: student.id,
      name: student.name,
      average: average.toFixed(2),
      letterGrade,
      totalGrades: student.grades.length
    };
  }
}

// Usage
const grading = new GradingSystem();
grading.addStudent(1, "Alice");
grading.addStudent(2, "Bob");

grading.addGrade(1, 85, "Math");
grading.addGrade(1, 90, "English");
grading.addGrade(1, 78, "Science");

console.log("Alice's report:", grading.getStudentReport(1));

// ============================================
// PROJECT 4: BANK ACCOUNT SIMULATOR
// ============================================
console.log("\n--- Project 4: Bank Account Simulator ---");

class BankAccount {
  #balance = 0;
  #transactionHistory = [];
  
  constructor(accountHolder, initialBalance = 0) {
    this.accountHolder = accountHolder;
    this.accountNumber = this.generateAccountNumber();
    this.#balance = initialBalance;
    this.#recordTransaction('INITIAL', initialBalance);
  }
  
  generateAccountNumber() {
    return 'ACC' + Math.random().toString(36).substr(2, 9).toUpperCase();
  }
  
  #recordTransaction(type, amount, description = '') {
    this.#transactionHistory.push({
      type,
      amount,
      description,
      timestamp: new Date(),
      balanceAfter: this.#balance
    });
  }
  
  deposit(amount, description = 'Deposit') {
    if (amount <= 0) {
      console.log("Deposit amount must be positive");
      return false;
    }
    this.#balance += amount;
    this.#recordTransaction('DEPOSIT', amount, description);
    console.log(`Deposited $${amount}. New balance: $${this.#balance}`);
    return true;
  }
  
  withdraw(amount, description = 'Withdrawal') {
    if (amount <= 0) {
      console.log("Withdrawal amount must be positive");
      return false;
    }
    if (amount > this.#balance) {
      console.log("Insufficient funds");
      return false;
    }
    this.#balance -= amount;
    this.#recordTransaction('WITHDRAWAL', amount, description);
    console.log(`Withdrew $${amount}. New balance: $${this.#balance}`);
    return true;
  }
  
  getBalance() {
    return this.#balance;
  }
  
  getAccountInfo() {
    return {
      accountHolder: this.accountHolder,
      accountNumber: this.accountNumber,
      balance: this.#balance,
      transactionCount: this.#transactionHistory.length
    };
  }
  
  getTransactionHistory() {
    return this.#transactionHistory;
  }
}

// Usage
const account = new BankAccount("John Doe", 1000);
account.deposit(500, "Salary");
account.withdraw(200, "ATM withdrawal");
console.log("Account info:", account.getAccountInfo());

// ============================================
// PROJECT 5: PASSWORD VALIDATOR
// ============================================
console.log("\n--- Project 5: Password Validator ---");

class PasswordValidator {
  static rules = {
    minLength: (pwd) => pwd.length >= 8,
    hasUppercase: (pwd) => /[A-Z]/.test(pwd),
    hasLowercase: (pwd) => /[a-z]/.test(pwd),
    hasNumbers: (pwd) => /[0-9]/.test(pwd),
    hasSpecialChar: (pwd) => /[!@#$%^&*]/.test(pwd),
    noSpaces: (pwd) => !/\s/.test(pwd)
  };
  
  static validate(password) {
    const results = {};
    for (let rule in this.rules) {
      results[rule] = this.rules[rule](password);
    }
    return results;
  }
  
  static isStrong(password) {
    const results = this.validate(password);
    return Object.values(results).every(r => r);
  }
  
  static getStrength(password) {
    const results = this.validate(password);
    const passed = Object.values(results).filter(r => r).length;
    
    if (passed <= 2) return { level: 'Weak', score: 1 };
    if (passed <= 4) return { level: 'Medium', score: 2 };
    if (passed === 6) return { level: 'Strong', score: 3 };
  }
  
  static getSuggestions(password) {
    const results = this.validate(password);
    const suggestions = [];
    
    if (!results.minLength) suggestions.push("Use at least 8 characters");
    if (!results.hasUppercase) suggestions.push("Add uppercase letters (A-Z)");
    if (!results.hasLowercase) suggestions.push("Add lowercase letters (a-z)");
    if (!results.hasNumbers) suggestions.push("Add numbers (0-9)");
    if (!results.hasSpecialChar) suggestions.push("Add special characters (!@#$%^&*)");
    if (!results.noSpaces) suggestions.push("Remove spaces");
    
    return suggestions;
  }
}

// Usage
console.log("Password 'abc123':");
console.log("  Validation:", PasswordValidator.validate("abc123"));
console.log("  Strength:", PasswordValidator.getStrength("abc123"));
console.log("  Suggestions:", PasswordValidator.getSuggestions("abc123"));

console.log("\nPassword 'SecureP@ss123':");
console.log("  Is Strong?", PasswordValidator.isStrong("SecureP@ss123"));

// ============================================
// PROJECT 6: WEATHER TRACKER (SIMULATED)
// ============================================
console.log("\n--- Project 6: Weather Tracker ---");

class WeatherTracker {
  constructor() {
    this.readings = [];
  }
  
  addReading(date, temperature, humidity, condition) {
    this.readings.push({
      date,
      temperature,
      humidity,
      condition,
      timestamp: new Date()
    });
  }
  
  getAverageTemperature() {
    if (this.readings.length === 0) return 0;
    const sum = this.readings.reduce((acc, r) => acc + r.temperature, 0);
    return sum / this.readings.length;
  }
  
  getHighestTemperature() {
    if (this.readings.length === 0) return null;
    return Math.max(...this.readings.map(r => r.temperature));
  }
  
  getLowestTemperature() {
    if (this.readings.length === 0) return null;
    return Math.min(...this.readings.map(r => r.temperature));
  }
  
  getMostCommonCondition() {
    if (this.readings.length === 0) return null;
    
    const conditions = {};
    this.readings.forEach(r => {
      conditions[r.condition] = (conditions[r.condition] || 0) + 1;
    });
    
    return Object.keys(conditions).reduce((a, b) => 
      conditions[a] > conditions[b] ? a : b
    );
  }
  
  getWeatherStats() {
    return {
      totalReadings: this.readings.length,
      averageTemp: this.getAverageTemperature().toFixed(1),
      highestTemp: this.getHighestTemperature(),
      lowestTemp: this.getLowestTemperature(),
      mostCommon: this.getMostCommonCondition()
    };
  }
}

// Usage
const weather = new WeatherTracker();
weather.addReading("2024-01-01", 22, 65, "Sunny");
weather.addReading("2024-01-02", 20, 70, "Cloudy");
weather.addReading("2024-01-03", 18, 75, "Rainy");
weather.addReading("2024-01-04", 25, 60, "Sunny");

console.log("Weather stats:", weather.getWeatherStats());

console.log("\n=== END OF BEGINNER PROJECTS ===");
console.log("Try modifying and extending these projects with new features!");
