// BAD: Poor class design

// Problem 1: Class with no constructor
console.log('=== Problem 1: No Constructor ===\n');

class Product {
  name: string;
  price: number;
  quantity: number;

  // BAD: No constructor - properties not initialized
  display(): void {
    console.log(`${this.name}: $${this.price}, Qty: ${this.quantity}`);
  }
}

const product1 = new Product();
// BAD: Properties are undefined!
console.log('Uninitialized product:', product1.name, product1.price); // undefined undefined

// Must manually set each property
product1.name = 'Laptop';
product1.price = 999;
product1.quantity = 5;
product1.display();

// Problems:
// - Objects created in invalid state
// - Easy to forget to set properties
// - No validation on creation
// - Cumbersome to use

// ---------------------------------------------------------------------------

// Problem 2: Public properties with no encapsulation
console.log('\n=== Problem 2: No Encapsulation ===\n');

class BankAccount {
  // BAD: Everything public - no data protection
  public accountNumber: string;
  public balance: number;
  public pin: string;

  constructor(accountNumber: string, balance: number, pin: string) {
    this.accountNumber = accountNumber;
    this.balance = balance;
    this.pin = pin;
  }
}

const account = new BankAccount('123456', 1000, '1234');

// BAD: Can directly modify anything!
account.balance = -5000; // Invalid balance allowed
account.pin = '0000'; // Anyone can change PIN
console.log('PIN exposed:', account.pin); // Security breach!
console.log('Invalid balance:', account.balance);

// Problems:
// - No data protection
// - No validation
// - Security risks
// - Anyone can corrupt data

// ---------------------------------------------------------------------------

// Problem 3: Methods that don't use class properties
console.log('\n=== Problem 3: Static Methods Used Incorrectly ===\n');

class Calculator {
  // BAD: Instance property never used
  calculatorId: string;

  constructor(id: string) {
    this.calculatorId = id;
  }

  // BAD: These should be static - don't use instance properties
  add(a: number, b: number): number {
    return a + b;
  }

  subtract(a: number, b: number): number {
    return a - b;
  }

  multiply(a: number, b: number): number {
    return a * b;
  }
}

// BAD: Must create object for no reason
const calc = new Calculator('calc1');
console.log('5 + 3 =', calc.add(5, 3));
console.log('10 - 4 =', calc.subtract(10, 4));

// Problems:
// - Unnecessary object creation
// - Methods don't need instance state
// - Should be static methods
// - Wastes memory

// ---------------------------------------------------------------------------

// Problem 4: God class - too many responsibilities
console.log('\n=== Problem 4: God Class ===\n');

class User {
  name: string;
  email: string;

  constructor(name: string, email: string) {
    this.name = name;
    this.email = email;
  }

  // BAD: Database operations (should be separate class)
  saveToDatabase(): void {
    console.log('Saving user to database...');
  }

  deleteFromDatabase(): void {
    console.log('Deleting user from database...');
  }

  // BAD: Email operations (should be separate class)
  sendWelcomeEmail(): void {
    console.log('Sending welcome email...');
  }

  sendPasswordResetEmail(): void {
    console.log('Sending password reset email...');
  }

  // BAD: Validation (should be separate)
  validateEmail(): boolean {
    return this.email.includes('@');
  }

  // BAD: Authentication (should be separate)
  authenticate(password: string): boolean {
    console.log('Authenticating user...');
    return true;
  }

  // BAD: Logging (should be separate)
  logActivity(activity: string): void {
    console.log(`Log: ${this.name} - ${activity}`);
  }

  // ... even more responsibilities!
}

const user = new User('John', 'john@example.com');
user.saveToDatabase();
user.sendWelcomeEmail();
user.authenticate('password');
user.logActivity('logged in');

// Problems:
// - Too many responsibilities (violates SRP)
// - Hard to maintain
// - Changes in one area affect others
// - Difficult to test
// - Should be split into multiple classes

// ---------------------------------------------------------------------------

// Problem 5: Not using 'this' correctly
console.log('\n=== Problem 5: Not Using "this" Correctly ===\n');

class Counter {
  count: number = 0;

  // BAD: Trying to use count without 'this'
  increment(): void {
    // count++; // BAD: Error: cannot find name 'count'
    console.log('Must use this.count, not count');
  }

  // BAD: Parameter shadows property
  setValue(count: number): void {
    count = count; // BAD: Sets parameter to itself, not property!
    console.log('this.count not updated, still:', this.count);
  }
}

const counter = new Counter();
counter.increment();
counter.setValue(10);
console.log('Counter value:', counter.count); // Still 0!

// Problems:
// - Forgetting 'this' keyword
// - Parameter names shadow properties
// - Properties not updated correctly

// ---------------------------------------------------------------------------

// Problem 6: Meaningless class and property names
console.log('\n=== Problem 6: Poor Naming ===\n');

class Data {
  // BAD: Vague, meaningless names
  val1: string;
  val2: number;
  val3: boolean;

  constructor(v1: string, v2: number, v3: boolean) {
    this.val1 = v1;
    this.val2 = v2;
    this.val3 = v3;
  }

  doStuff(): void {
    console.log('Doing something...');
  }

  process(): void {
    console.log('Processing...');
  }
}

const data = new Data('test', 42, true);
data.doStuff();
// What does this class do? What are val1, val2, val3?

// Problems:
// - No clear purpose
// - Can't understand what class represents
// - Hard to use and maintain
// - No semantic meaning

// ---------------------------------------------------------------------------

// Problem 7: Mixing instance and static incorrectly
console.log('\n=== Problem 7: Mixing Instance and Static ===\n');

class Employee {
  static companyName: string = 'TechCorp';
  name: string;

  constructor(name: string) {
    this.name = name;
  }

  // BAD: Static method trying to access instance property
  static displayEmployee(): void {
    // console.log(this.name); // BAD: Error: 'this' in static context
    console.log('Cannot access instance property from static method');
  }

  // BAD: Instance method modifying static property
  changeCompanyName(newName: string): void {
    Employee.companyName = newName; // BAD: instance changing shared data
  }
}

const emp1 = new Employee('Alice');
const emp2 = new Employee('Bob');

// BAD: One instance changes company name for ALL instances
emp1.changeCompanyName('NewCorp');
console.log('Company name changed by instance:', Employee.companyName);

// Problems:
// - Confusion between instance and static
// - Static methods can't access instance properties
// - Instance methods shouldn't change class-level data
// - Unexpected behavior

// ---------------------------------------------------------------------------

// Problem 8: Objects with no behavior (anemic model)
console.log('\n=== Problem 8: Anemic Model ===\n');

class Person {
  name: string;
  age: number;
  email: string;

  constructor(name: string, age: number, email: string) {
    this.name = name;
    this.age = age;
    this.email = email;
  }

  // BAD: Only getters and setters, no real behavior
  getName(): string {
    return this.name;
  }

  setName(name: string): void {
    this.name = name;
  }

  getAge(): number {
    return this.age;
  }

  setAge(age: number): void {
    this.age = age;
  }
}

// BAD: All logic outside the class
function calculateRetirementAge(person: Person): number {
  return 65 - person.getAge();
}

function isAdult(person: Person): boolean {
  return person.getAge() >= 18;
}

const person = new Person('John', 30, 'john@example.com');
console.log('Years to retirement:', calculateRetirementAge(person));
console.log('Is adult:', isAdult(person));

// Problems:
// - Class is just a data container
// - Behavior scattered in external functions
// - Not true OOP (procedural with classes)
// - Should encapsulate behavior in class

// ---------------------------------------------------------------------------

console.log('\n\n=== Summary of Class Design Problems ===');
console.log('BAD: No constructor - uninitialized objects');
console.log('BAD: No encapsulation - everything public');
console.log('BAD: Instance methods that should be static');
console.log('BAD: God class - too many responsibilities');
console.log('BAD: Not using "this" correctly');
console.log('BAD: Poor naming - meaningless names');
console.log('BAD: Mixing instance and static incorrectly');
console.log('BAD: Anemic model - no behavior in class');

console.log('\n=== Real-World Impact ===');
console.log('1. Code is hard to understand and maintain');
console.log('2. No data protection or validation');
console.log('3. Difficult to test and debug');
console.log('4. Poor organization and structure');
console.log('5. Not leveraging OOP benefits');
