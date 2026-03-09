// BAD: Poor object creation and usage

// Problem 1: Not using classes - procedural programming
console.log('=== Problem 1: Not Using Classes ===\n');

let user1Name = 'Alice';
let user1Email = 'alice@example.com';
let user1Age = 25;

let user2Name = 'Bob';
let user2Email = 'bob@example.com';
let user2Age = 30;

// BAD: Function operates on scattered variables
function displayUserInfo(name: string, email: string, age: number): void {
  console.log(`Name: ${name}, Email: ${email}, Age: ${age}`);
}

displayUserInfo(user1Name, user1Email, user1Age);
displayUserInfo(user2Name, user2Email, user2Age);

// Problems:
// - Related data scattered across variables
// - No grouping of data and behavior
// - Hard to maintain and scale
// - No type safety for "user" concept
// - Easy to pass wrong arguments

// ---------------------------------------------------------------------------

// Problem 2: Not initializing all properties
console.log('\n=== Problem 2: Partially Initialized Object ===\n');

class Car {
  brand: string;
  model: string;
  year: number;
  color?: string; // Optional but not initialized
  owner?: string; // Optional but not initialized

  constructor(brand: string, model: string) {
    this.brand = brand;
    this.model = model;
    // BAD: Forgot to initialize year!
    // year is undefined
  }

  display(): void {
    console.log(`${this.brand} ${this.model} (${this.year})`);
  }
}

const car = new Car('Toyota', 'Camry');
car.display(); // Shows: Toyota Camry (undefined)

// Problems:
// - Object in invalid state
// - Undefined properties cause bugs
// - Must remember which properties to initialize
// - Runtime errors

// ---------------------------------------------------------------------------

// Problem 3: Objects created without proper validation
console.log('\n=== Problem 3: No Validation on Creation ===\n');

class Product {
  name: string;
  price: number;
  quantity: number;

  constructor(name: string, price: number, quantity: number) {
    // BAD: No validation - accepts invalid values
    this.name = name;
    this.price = price;
    this.quantity = quantity;
  }

  display(): void {
    console.log(`${this.name}: $${this.price}, Qty: ${this.quantity}`);
  }
}

// BAD: Can create invalid objects
const invalidProduct1 = new Product('', -50, -10); // Empty name, negative values
const invalidProduct2 = new Product('Laptop', NaN, Infinity); // Invalid numbers

invalidProduct1.display(); // : $-50, Qty: -10
invalidProduct2.display(); // Laptop: $NaN, Qty: Infinity

// Problems:
// - Objects created with invalid state
// - No data validation
// - Leads to bugs and errors
// - Hard to debug

// ---------------------------------------------------------------------------

// Problem 4: Confusing object references
console.log('\n=== Problem 4: Unexpected Object Mutation ===\n');

class Settings {
  constructor(public theme: string, public language: string) {}
}

const defaultSettings = new Settings('dark', 'en');
const userSettings = defaultSettings; // BAD: Just copying reference!

// BAD: Modifying userSettings also modifies defaultSettings
userSettings.theme = 'light';
userSettings.language = 'es';

console.log('Default theme:', defaultSettings.theme); // 'light' - UNEXPECTED!
console.log('Default language:', defaultSettings.language); // 'es' - UNEXPECTED!

// Problems:
// - Shared references cause unexpected mutations
// - Changing one object affects another
// - Hard to track bugs
// - Should create new object or clone

// ---------------------------------------------------------------------------

// Problem 5: Creating objects in loops without proper management
console.log('\n=== Problem 5: Inefficient Object Creation ===\n');

class Logger {
  constructor(public message: string) {
    console.log(`Logger created: ${message}`);
  }
}

// BAD: Creating unnecessary objects in loop
function processItems(items: string[]): void {
  for (const item of items) {
    const logger = new Logger(item); // BAD: New object each iteration
    // Logger not reused or stored
  }
}

processItems(['Item1', 'Item2', 'Item3', 'Item4', 'Item5']);

// Problems:
// - Wasteful object creation
// - Memory inefficiency
// - Objects created and immediately discarded
// - Could reuse single instance

// ---------------------------------------------------------------------------

// Problem 6: Objects with shared mutable state
console.log('\n=== Problem 6: Shared Mutable State ===\n');

class Config {
  static settings: { apiUrl: string; timeout: number } = {
    apiUrl: 'https://api.example.com',
    timeout: 5000
  };

  displayConfig(): void {
    console.log('API URL:', Config.settings.apiUrl);
    console.log('Timeout:', Config.settings.timeout);
  }
}

const config1 = new Config();
const config2 = new Config();

// BAD: One instance modifies shared state
Config.settings.apiUrl = 'https://api.changed.com';

config1.displayConfig(); // Changed!
config2.displayConfig(); // Changed!

// Problems:
// - Shared mutable state is dangerous
// - One instance affects all others
// - Hard to track changes
// - Unexpected behavior

// ---------------------------------------------------------------------------

// Problem 7: Not handling object lifecycle
console.log('\n=== Problem 7: Memory Leaks - Not Cleaning Up ===\n');

class EventSubscriber {
  private listeners: Array<() => void> = [];

  constructor(public name: string) {
    console.log(`Subscriber ${name} created`);
  }

  subscribe(callback: () => void): void {
    this.listeners.push(callback);
  }

  // BAD: No cleanup method
  // Listeners remain in memory even after object should be disposed
}

let subscriber1 = new EventSubscriber('Sub1');
subscriber1.subscribe(() => console.log('Event 1'));
subscriber1.subscribe(() => console.log('Event 2'));
subscriber1.subscribe(() => console.log('Event 3'));

// BAD: No way to clean up listeners
subscriber1 = null as any; // Listeners still in memory!

// Problems:
// - Memory leaks
// - Objects not properly cleaned up
// - Resources not released
// - Should implement cleanup method

// ---------------------------------------------------------------------------

// Problem 8: Creating objects without considering dependencies
console.log('\n=== Problem 8: Missing Dependencies ===\n');

class EmailSender {
  constructor(public recipient: string) {}

  send(message: string): void {
    // BAD: Assumes config exists somewhere
    console.log(`Sending to ${this.recipient}: ${message}`);
    // But how do we get SMTP settings? API keys? etc.
  }
}

// BAD: Object created without required dependencies
const emailer = new EmailSender('user@example.com');
emailer.send('Hello'); // Works but doesn't actually send - missing config!

// Problems:
// - Objects created without required dependencies
// - Hidden dependencies
// - Hard to test
// - Unclear requirements

// ---------------------------------------------------------------------------

console.log('\n\n=== Summary of Object Creation Problems ===');
console.log('BAD: Not using classes (procedural code)');
console.log('BAD: Not initializing all properties');
console.log('BAD: No validation on object creation');
console.log('BAD: Confusing object references');
console.log('BAD: Inefficient object creation');
console.log('BAD: Shared mutable state between objects');
console.log('BAD: Not handling object cleanup');
console.log('BAD: Creating objects without dependencies');

console.log('\n=== Real-World Impact ===');
console.log('1. Objects in invalid states cause bugs');
console.log('2. Memory leaks and performance issues');
console.log('3. Unexpected mutations and side effects');
console.log('4. Hard to test and debug');
console.log('5. Poor organization and maintainability');
