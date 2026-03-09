// GOOD: Proper object creation and usage in TypeScript

// Solution 1: Using classes to group related data and behavior
console.log('=== Solution 1: Proper Object Structure ===\n');

class User {
  constructor(
    private name: string,
    private email: string,
    private age: number
  ) {}

  // GOOD: Grouped data with related behavior
  displayInfo(): void {
    console.log(`Name: ${this.name}, Email: ${this.email}, Age: ${this.age}`);
  }

  isAdult(): boolean {
    return this.age >= 18;
  }

  getName(): string {
    return this.name;
  }
}

// GOOD: Creating multiple objects from the same class
const user1 = new User('Alice', 'alice@example.com', 25);
const user2 = new User('Bob', 'bob@example.com', 30);

user1.displayInfo();
user2.displayInfo();
console.log(`${user1.getName()} is adult:`, user1.isAdult());

// Benefits:
// - Related data grouped together
// - Behavior encapsulated with data
// - Easy to create multiple objects
// - Type-safe and maintainable

// ---------------------------------------------------------------------------

// Solution 2: All properties initialized
console.log('\n=== Solution 2: Complete Initialization ===\n');

class Vehicle {
  constructor(
    private brand: string,
    private model: string,
    private year: number,
    private color: string,
    private mileage: number = 0 // Default value
  ) {
    // GOOD: All properties initialized
    this.validateYear(year);
  }

  private validateYear(year: number): void {
    const currentYear = new Date().getFullYear();
    if (year < 1900 || year > currentYear + 1) {
      throw new Error('Invalid year');
    }
  }

  display(): void {
    console.log(`${this.year} ${this.brand} ${this.model} (${this.color})`);
    console.log(`Mileage: ${this.mileage} miles`);
  }

  drive(distance: number): void {
    this.mileage += distance;
    console.log(`Drove ${distance} miles. Total mileage: ${this.mileage}`);
  }

  getYear(): number {
    return this.year;
  }
}

const vehicle = new Vehicle('Toyota', 'Camry', 2020, 'Silver');
vehicle.display();
vehicle.drive(100);

// Benefits:
// - No undefined properties
// - Object always in valid state
// - Default values where appropriate
// - Validation on creation

// ---------------------------------------------------------------------------

// Solution 3: Proper validation on object creation
console.log('\n=== Solution 3: Validated Object Creation ===\n');

class Product {
  constructor(
    private name: string,
    private price: number,
    private quantity: number
  ) {
    // GOOD: Validation in constructor
    this.validateName(name);
    this.validatePrice(price);
    this.validateQuantity(quantity);
  }

  private validateName(name: string): void {
    if (!name || name.trim().length === 0) {
      throw new Error('Product name cannot be empty');
    }
  }

  private validatePrice(price: number): void {
    if (price < 0 || isNaN(price) || !isFinite(price)) {
      throw new Error('Price must be a valid positive number');
    }
  }

  private validateQuantity(quantity: number): void {
    if (quantity < 0 || isNaN(quantity) || !isFinite(quantity)) {
      throw new Error('Quantity must be a valid positive number');
    }
  }

  display(): void {
    console.log(`${this.name}: $${this.price}, Qty: ${this.quantity}`);
  }

  getTotalValue(): number {
    return this.price * this.quantity;
  }
}

// GOOD: Only valid objects can be created
try {
  const validProduct = new Product('Laptop', 999, 5);
  validProduct.display();

  // const invalidProduct = new Product('', -50, -10); // Throws error
} catch (error) {
  console.log('Error:', error);
}

// Benefits:
// - Only valid objects created
// - Validation enforced at creation
// - Clear error messages
// - Prevents bugs early

// ---------------------------------------------------------------------------

// Solution 4: Proper object cloning
console.log('\n=== Solution 4: Proper Object Cloning ===\n');

class Settings {
  constructor(
    public theme: string,
    public language: string
  ) {}

  // GOOD: Method to clone object
  clone(): Settings {
    return new Settings(this.theme, this.language);
  }

  display(): void {
    console.log(`Theme: ${this.theme}, Language: ${this.language}`);
  }
}

const defaultSettings = new Settings('dark', 'en');
const userSettings = defaultSettings.clone(); // GOOD: Create new object

// GOOD: Modifying userSettings doesn't affect defaultSettings
userSettings.theme = 'light';
userSettings.language = 'es';

console.log('Default settings:');
defaultSettings.display(); // Still: dark, en
console.log('User settings:');
userSettings.display(); // Changed: light, es

// Benefits:
// - Independent objects
// - No unexpected mutations
// - Clear intent
// - Easy to track changes

// ---------------------------------------------------------------------------

// Solution 5: Efficient object creation and reuse
console.log('\n=== Solution 5: Efficient Object Creation ===\n');

class Logger {
  constructor(private context: string) {}

  log(message: string): void {
    console.log(`[${this.context}] ${message}`);
  }
}

// GOOD: Create logger once, reuse multiple times
function processItems(items: string[]): void {
  const logger = new Logger('ItemProcessor'); // Created once

  for (const item of items) {
    logger.log(`Processing: ${item}`); // Reused
  }
}

processItems(['Item1', 'Item2', 'Item3', 'Item4', 'Item5']);

// Benefits:
// - Efficient memory usage
// - Object reuse
// - Better performance
// - Clear purpose

// ---------------------------------------------------------------------------

// Solution 6: Each object has its own state
console.log('\n=== Solution 6: Independent Object State ===\n');

class Configuration {
  constructor(
    private apiUrl: string,
    private timeout: number
  ) {}

  getApiUrl(): string {
    return this.apiUrl;
  }

  getTimeout(): number {
    return this.timeout;
  }

  setApiUrl(url: string): void {
    this.apiUrl = url;
  }

  displayConfig(): void {
    console.log(`API URL: ${this.apiUrl}, Timeout: ${this.timeout}ms`);
  }
}

// GOOD: Each object has its own state
const config1 = new Configuration('https://api1.example.com', 5000);
const config2 = new Configuration('https://api2.example.com', 3000);

config1.setApiUrl('https://api1.changed.com');

console.log('Config 1:');
config1.displayConfig(); // Changed
console.log('Config 2:');
config2.displayConfig(); // Not affected

// Benefits:
// - Independent object state
// - No shared mutable state
// - Predictable behavior
// - Easy to reason about

// ---------------------------------------------------------------------------

// Solution 7: Proper object lifecycle management
console.log('\n=== Solution 7: Proper Cleanup ===\n');

class EventSubscriber {
  private listeners: Array<() => void> = [];
  private isDisposed: boolean = false;

  constructor(public name: string) {
    console.log(`Subscriber ${name} created`);
  }

  subscribe(callback: () => void): void {
    if (this.isDisposed) {
      throw new Error('Cannot subscribe to disposed subscriber');
    }
    this.listeners.push(callback);
  }

  // GOOD: Cleanup method
  dispose(): void {
    if (!this.isDisposed) {
      console.log(`Cleaning up ${this.name}`);
      this.listeners = [];
      this.isDisposed = true;
    }
  }

  getListenerCount(): number {
    return this.listeners.length;
  }
}

const subscriber = new EventSubscriber('Sub1');
subscriber.subscribe(() => console.log('Event 1'));
subscriber.subscribe(() => console.log('Event 2'));
console.log('Listeners:', subscriber.getListenerCount());

// GOOD: Properly clean up
subscriber.dispose();
console.log('Listeners after dispose:', subscriber.getListenerCount());

// Benefits:
// - No memory leaks
// - Proper resource cleanup
// - Clear lifecycle
// - Prevents accidental usage after disposal

// ---------------------------------------------------------------------------

// Solution 8: Dependency injection
console.log('\n=== Solution 8: Dependency Injection ===\n');

interface EmailConfig {
  smtpServer: string;
  port: number;
  apiKey: string;
}

class EmailService {
  constructor(private config: EmailConfig) {
    // GOOD: Dependencies passed in constructor
    console.log(`Email service configured with ${config.smtpServer}`);
  }

  send(recipient: string, message: string): void {
    console.log(`Sending via ${this.config.smtpServer}:${this.config.port}`);
    console.log(`To: ${recipient}`);
    console.log(`Message: ${message}`);
  }

  getConfig(): EmailConfig {
    return { ...this.config }; // Return copy
  }
}

// GOOD: Create object with all required dependencies
const emailConfig: EmailConfig = {
  smtpServer: 'smtp.example.com',
  port: 587,
  apiKey: 'secret-key-123'
};

const emailService = new EmailService(emailConfig);
emailService.send('user@example.com', 'Hello!');

// Benefits:
// - All dependencies explicit
// - Easy to test (can inject mocks)
// - Clear requirements
// - Flexible configuration

// ---------------------------------------------------------------------------

// Solution 9: Factory pattern for complex object creation
console.log('\n=== Solution 9: Factory Pattern ===\n');

class Database {
  constructor(
    private host: string,
    private port: number,
    private username: string,
    private password: string
  ) {}

  connect(): void {
    console.log(`Connecting to ${this.host}:${this.port} as ${this.username}`);
  }
}

// GOOD: Factory to simplify object creation
class DatabaseFactory {
  static createDevelopmentDB(): Database {
    return new Database('localhost', 5432, 'dev_user', 'dev_pass');
  }

  static createProductionDB(): Database {
    return new Database('prod.example.com', 5432, 'prod_user', 'secure_pass');
  }

  static createTestDB(): Database {
    return new Database('localhost', 5433, 'test_user', 'test_pass');
  }
}

// GOOD: Easy to create pre-configured objects
const devDB = DatabaseFactory.createDevelopmentDB();
const prodDB = DatabaseFactory.createProductionDB();

devDB.connect();
prodDB.connect();

// Benefits:
// - Simplified object creation
// - Encapsulated configuration
// - Easy to maintain
// - Clear intent

// ---------------------------------------------------------------------------

// Solution 10: Multiple objects working together
console.log('\n=== Solution 10: Multiple Objects Collaboration ===\n');

class Order {
  constructor(
    public orderId: string,
    public items: string[],
    public total: number
  ) {}

  display(): void {
    console.log(`Order ${this.orderId}: ${this.items.join(', ')} - $${this.total}`);
  }
}

class Customer {
  private orders: Order[] = [];

  constructor(
    public customerId: string,
    public name: string
  ) {}

  placeOrder(order: Order): void {
    this.orders.push(order);
    console.log(`${this.name} placed order ${order.orderId}`);
  }

  getOrderCount(): number {
    return this.orders.length;
  }

  displayOrders(): void {
    console.log(`\nOrders for ${this.name}:`);
    this.orders.forEach(order => order.display());
  }
}

// GOOD: Multiple objects working together
const customer = new Customer('C001', 'Alice');

const order1 = new Order('O001', ['Laptop', 'Mouse'], 1024);
const order2 = new Order('O002', ['Keyboard', 'Monitor'], 450);

customer.placeOrder(order1);
customer.placeOrder(order2);

customer.displayOrders();
console.log(`Total orders: ${customer.getOrderCount()}`);

// Benefits:
// - Clear relationships
// - Objects collaborate properly
// - Maintainable design
// - Models real-world scenarios

// ---------------------------------------------------------------------------

console.log('\n\n=== Benefits of Proper Object Usage ===');
console.log('GOOD: Objects created in valid state');
console.log('GOOD: All properties properly initialized');
console.log('GOOD: Validation enforced at creation');
console.log('GOOD: Independent object state');
console.log('GOOD: Efficient object creation and reuse');
console.log('GOOD: Proper lifecycle management');
console.log('GOOD: Clear dependencies');
console.log('GOOD: Objects collaborate effectively');
console.log('GOOD: Memory efficient');
console.log('GOOD: Maintainable and testable');
