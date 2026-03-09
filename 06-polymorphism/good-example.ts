// GOOD: Proper polymorphism using interfaces and method overriding

// ✅ Solution 1: Interface-based polymorphism for shapes

interface Shape {
  getArea(): number;
  getPerimeter(): number;
  draw(): void;
}

class Circle implements Shape {
  constructor(private radius: number) {}

  getArea(): number {
    return Math.PI * this.radius ** 2;
  }

  getPerimeter(): number {
    return 2 * Math.PI * this.radius;
  }

  draw(): void {
    console.log(`Drawing circle with radius ${this.radius}`);
  }
}

class Rectangle implements Shape {
  constructor(private width: number, private height: number) {}

  getArea(): number {
    return this.width * this.height;
  }

  getPerimeter(): number {
    return 2 * (this.width + this.height);
  }

  draw(): void {
    console.log(`Drawing rectangle ${this.width}x${this.height}`);
  }
}

class Triangle implements Shape {
  constructor(private base: number, private height: number) {}

  getArea(): number {
    return (this.base * this.height) / 2;
  }

  getPerimeter(): number {
    // Simplified: assuming equilateral
    return this.base * 3;
  }

  draw(): void {
    console.log(`Drawing triangle base=${this.base}, height=${this.height}`);
  }
}

// ✅ GOOD: Single function works with all shapes
function displayShape(shape: Shape): void {
  shape.draw();
  console.log(`Area: ${shape.getArea().toFixed(2)}`);
  console.log(`Perimeter: ${shape.getPerimeter().toFixed(2)}`);
}

// ✅ Polymorphic array
function calculateTotalArea(shapes: Shape[]): number {
  return shapes.reduce((total, shape) => total + shape.getArea(), 0);
}

console.log('=== Solution 1: Interface-Based Polymorphism ===\n');

const circle = new Circle(5);
const rectangle = new Rectangle(4, 6);
const triangle = new Triangle(6, 8);

displayShape(circle);
console.log('');
displayShape(rectangle);
console.log('');
displayShape(triangle);

// ✅ Treat all shapes uniformly
const shapes: Shape[] = [circle, rectangle, triangle];
console.log(`\nTotal area: ${calculateTotalArea(shapes).toFixed(2)}`);

// ✅ Adding Pentagon just implements Shape interface - no existing code changes!
class Pentagon implements Shape {
  constructor(private sideLength: number) {}

  getArea(): number {
    return (5 * this.sideLength ** 2) / (4 * Math.tan(Math.PI / 5));
  }

  getPerimeter(): number {
    return 5 * this.sideLength;
  }

  draw(): void {
    console.log(`Drawing pentagon with side ${this.sideLength}`);
  }
}

const pentagon = new Pentagon(5);
shapes.push(pentagon);
console.log('--- Added Pentagon ---');
displayShape(pentagon); // Works without any changes!

// ---------------------------------------------------------------------------

// ✅ Solution 2: Proper notification system with polymorphism

interface Notifier {
  send(userId: string, message: string): Promise<void>;
  getName(): string;
}

class EmailNotifier implements Notifier {
  async send(userId: string, message: string): Promise<void> {
    console.log(`[Email] Sending to ${userId}: ${message}`);
  }

  getName(): string {
    return 'Email';
  }
}

class SMSNotifier implements Notifier {
  async send(userId: string, message: string): Promise<void> {
    console.log(`[SMS] Sending to ${userId}: ${message}`);
  }

  getName(): string {
    return 'SMS';
  }
}

class PushNotifier implements Notifier {
  async send(userId: string, message: string): Promise<void> {
    console.log(`[Push] Sending to ${userId}: ${message}`);
  }

  getName(): string {
    return 'Push';
  }
}

class SlackNotifier implements Notifier {
  async send(userId: string, message: string): Promise<void> {
    console.log(`[Slack] Sending to ${userId}: ${message}`);
  }

  getName(): string {
    return 'Slack';
  }
}

// ✅ GOOD: Works with any Notifier implementation
class NotificationService {
  private notifiers: Notifier[] = [];

  addNotifier(notifier: Notifier): void {
    this.notifiers.push(notifier);
    console.log(`Added ${notifier.getName()} notifier`);
  }

  async notifyUser(userId: string, message: string): Promise<void> {
    console.log(`\nNotifying ${userId}: "${message}"`);
    // ✅ Polymorphic calls - same method, different implementations
    for (const notifier of this.notifiers) {
      await notifier.send(userId, message);
    }
  }

  async notifyMultipleUsers(userIds: string[], message: string): Promise<void> {
    for (const userId of userIds) {
      await this.notifyUser(userId, message);
    }
  }
}

console.log('\n\n=== Solution 2: Notification Polymorphism ===\n');

const service = new NotificationService();
service.addNotifier(new EmailNotifier());
service.addNotifier(new SMSNotifier());
service.addNotifier(new PushNotifier());

await service.notifyUser('user123', 'Your order has shipped!');

// ✅ Add Slack later - no code changes needed
service.addNotifier(new SlackNotifier());
await service.notifyUser('user456', 'New feature available!');

// ---------------------------------------------------------------------------

// ✅ Solution 3: Payment processing with polymorphism

interface PaymentMethod {
  processPayment(amount: number): Promise<boolean>;
  refund(transactionId: string): Promise<boolean>;
  getName(): string;
}

class CreditCardPayment implements PaymentMethod {
  async processPayment(amount: number): Promise<boolean> {
    console.log(`[CreditCard] Processing $${amount}`);
    // Credit card specific logic
    return true;
  }

  async refund(transactionId: string): Promise<boolean> {
    console.log(`[CreditCard] Refunding ${transactionId}`);
    return true;
  }

  getName(): string {
    return 'Credit Card';
  }
}

class PayPalPayment implements PaymentMethod {
  async processPayment(amount: number): Promise<boolean> {
    console.log(`[PayPal] Processing $${amount}`);
    // PayPal specific logic
    return true;
  }

  async refund(transactionId: string): Promise<boolean> {
    console.log(`[PayPal] Refunding ${transactionId}`);
    return true;
  }

  getName(): string {
    return 'PayPal';
  }
}

class CryptoPayment implements PaymentMethod {
  async processPayment(amount: number): Promise<boolean> {
    console.log(`[Crypto] Processing $${amount}`);
    // Crypto specific logic
    return true;
  }

  async refund(transactionId: string): Promise<boolean> {
    console.log(`[Crypto] Refunding ${transactionId}`);
    return true;
  }

  getName(): string {
    return 'Cryptocurrency';
  }
}

// ✅ GOOD: OrderService works with any PaymentMethod
class OrderService {
  async processOrder(
    paymentMethod: PaymentMethod,
    amount: number
  ): Promise<void> {
    console.log(`\nProcessing order with ${paymentMethod.getName()}`);
    const success = await paymentMethod.processPayment(amount);

    if (success) {
      console.log('Order completed successfully!');
    } else {
      console.log('Payment failed');
    }
  }

  async processMultipleOrders(
    orders: { method: PaymentMethod; amount: number }[]
  ): Promise<void> {
    for (const order of orders) {
      await this.processOrder(order.method, order.amount);
    }
  }
}

console.log('\n\n=== Solution 3: Payment Polymorphism ===');

const orderService = new OrderService();

await orderService.processOrder(new CreditCardPayment(), 99.99);
await orderService.processOrder(new PayPalPayment(), 149.99);
await orderService.processOrder(new CryptoPayment(), 199.99);

// ✅ Process multiple orders with different payment methods
const orders = [
  { method: new CreditCardPayment(), amount: 50 },
  { method: new PayPalPayment(), amount: 75 },
  { method: new CryptoPayment(), amount: 100 },
];
console.log('\n--- Processing Multiple Orders ---');
await orderService.processMultipleOrders(orders);

// ---------------------------------------------------------------------------

// ✅ Solution 4: Animal polymorphism with method overriding

abstract class Animal {
  constructor(protected name: string) {}

  // Abstract method - must be implemented
  abstract makeSound(): void;

  // Concrete method - shared behavior
  eat(): void {
    console.log(`${this.name} is eating`);
  }

  sleep(): void {
    console.log(`${this.name} is sleeping`);
  }
}

class Dog extends Animal {
  makeSound(): void {
    console.log(`${this.name} barks: Woof! Woof!`);
  }

  fetch(): void {
    console.log(`${this.name} is fetching the ball`);
  }
}

class Cat extends Animal {
  makeSound(): void {
    console.log(`${this.name} meows: Meow!`);
  }

  scratch(): void {
    console.log(`${this.name} is scratching the furniture`);
  }
}

class Cow extends Animal {
  makeSound(): void {
    console.log(`${this.name} moos: Moo!`);
  }
}

// ✅ GOOD: Works with any Animal
function makeAnimalSpeak(animal: Animal): void {
  animal.makeSound(); // Polymorphic call
}

function simulateDay(animals: Animal[]): void {
  console.log('\n--- A Day in the Life ---');
  animals.forEach(animal => {
    animal.makeSound();
    animal.eat();
    animal.sleep();
    console.log('');
  });
}

console.log('\n\n=== Solution 4: Inheritance-Based Polymorphism ===\n');

const dog = new Dog('Buddy');
const cat = new Cat('Whiskers');
const cow = new Cow('Bessie');

makeAnimalSpeak(dog);
makeAnimalSpeak(cat);
makeAnimalSpeak(cow);

// ✅ Polymorphic array
const animals: Animal[] = [dog, cat, cow];
simulateDay(animals);

// ---------------------------------------------------------------------------

// ✅ Solution 5: Strategy Pattern (polymorphic algorithms)

interface SortStrategy {
  sort(data: number[]): number[];
  getName(): string;
}

class BubbleSort implements SortStrategy {
  sort(data: number[]): number[] {
    console.log('Sorting with Bubble Sort');
    const arr = [...data];
    // Simplified bubble sort
    for (let i = 0; i < arr.length; i++) {
      for (let j = 0; j < arr.length - 1; j++) {
        if (arr[j] > arr[j + 1]) {
          [arr[j], arr[j + 1]] = [arr[j + 1], arr[j]];
        }
      }
    }
    return arr;
  }

  getName(): string {
    return 'Bubble Sort';
  }
}

class QuickSort implements SortStrategy {
  sort(data: number[]): number[] {
    console.log('Sorting with Quick Sort');
    // Using built-in sort (simplified)
    return [...data].sort((a, b) => a - b);
  }

  getName(): string {
    return 'Quick Sort';
  }
}

class MergeSort implements SortStrategy {
  sort(data: number[]): number[] {
    console.log('Sorting with Merge Sort');
    // Using built-in sort (simplified)
    return [...data].sort((a, b) => a - b);
  }

  getName(): string {
    return 'Merge Sort';
  }
}

// ✅ GOOD: Context uses strategy polymorphically
class DataSorter {
  constructor(private strategy: SortStrategy) {}

  setStrategy(strategy: SortStrategy): void {
    this.strategy = strategy;
  }

  sortData(data: number[]): number[] {
    console.log(`Using ${this.strategy.getName()}`);
    return this.strategy.sort(data);
  }
}

console.log('=== Solution 5: Strategy Pattern Polymorphism ===\n');

const data = [64, 34, 25, 12, 22, 11, 90];
console.log('Original data:', data);

const sorter = new DataSorter(new BubbleSort());
console.log('Sorted:', sorter.sortData(data));

// ✅ Change strategy at runtime
sorter.setStrategy(new QuickSort());
console.log('Sorted:', sorter.sortData(data));

sorter.setStrategy(new MergeSort());
console.log('Sorted:', sorter.sortData(data));

// ---------------------------------------------------------------------------

// ✅ Solution 6: Logger with polymorphism

interface Logger {
  log(message: string): void;
  error(message: string): void;
}

class ConsoleLogger implements Logger {
  log(message: string): void {
    console.log(`[Console] ${message}`);
  }

  error(message: string): void {
    console.error(`[Console Error] ${message}`);
  }
}

class FileLogger implements Logger {
  log(message: string): void {
    console.log(`[File] Writing to log.txt: ${message}`);
  }

  error(message: string): void {
    console.log(`[File] Writing to error.txt: ${message}`);
  }
}

class RemoteLogger implements Logger {
  log(message: string): void {
    console.log(`[Remote] Sending to server: ${message}`);
  }

  error(message: string): void {
    console.log(`[Remote] Sending error to server: ${message}`);
  }
}

// ✅ Application uses logger polymorphically
class Application {
  constructor(private logger: Logger) {}

  run(): void {
    this.logger.log('Application started');
    try {
      this.doWork();
    } catch (e: any) {
      this.logger.error(`Error occurred: ${e.message}`);
    }
    this.logger.log('Application finished');
  }

  private doWork(): void {
    this.logger.log('Doing some work...');
  }
}

console.log('\n\n=== Solution 6: Logger Polymorphism ===\n');

console.log('--- Console Logger ---');
const app1 = new Application(new ConsoleLogger());
app1.run();

console.log('\n--- File Logger ---');
const app2 = new Application(new FileLogger());
app2.run();

console.log('\n--- Remote Logger ---');
const app3 = new Application(new RemoteLogger());
app3.run();

// ---------------------------------------------------------------------------

console.log('\n\n=== Benefits of Polymorphism ===');
console.log('✅ Single interface, multiple implementations');
console.log('✅ No type checking or instanceof needed');
console.log('✅ Easy to add new types without modifying existing code');
console.log('✅ Treat different objects uniformly');
console.log('✅ Follows Open/Closed Principle');
console.log('✅ Clean, maintainable code');
console.log('✅ Runtime flexibility');
console.log('✅ Easy to test with mocks');
console.log('✅ Polymorphic collections work seamlessly');
console.log('✅ Strategy Pattern and other patterns enabled');
