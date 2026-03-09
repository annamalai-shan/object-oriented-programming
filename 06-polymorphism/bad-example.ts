// BAD: Not using polymorphism - type checking and code duplication

// ❌ Problem 1: Type checking instead of polymorphism
class Circle {
  type = 'circle';
  constructor(public radius: number) {}
}

class Rectangle {
  type = 'rectangle';
  constructor(public width: number, public height: number) {}
}

class Triangle {
  type = 'triangle';
  constructor(public base: number, public height: number) {}
}

// ❌ BAD: Using type checking instead of polymorphism
function calculateArea(shape: any): number {
  // If-else chains - adding new shape requires modifying this function!
  if (shape.type === 'circle') {
    return Math.PI * shape.radius ** 2;
  } else if (shape.type === 'rectangle') {
    return shape.width * shape.height;
  } else if (shape.type === 'triangle') {
    return (shape.base * shape.height) / 2;
  }
  return 0;
}

function drawShape(shape: any): void {
  if (shape.type === 'circle') {
    console.log(`Drawing circle with radius ${shape.radius}`);
  } else if (shape.type === 'rectangle') {
    console.log(`Drawing rectangle ${shape.width}x${shape.height}`);
  } else if (shape.type === 'triangle') {
    console.log(`Drawing triangle base=${shape.base}, height=${shape.height}`);
  }
}

console.log('=== Problem 1: Type Checking Instead of Polymorphism ===');
const circle = new Circle(5);
const rectangle = new Rectangle(4, 6);

console.log(`Circle area: ${calculateArea(circle)}`);
console.log(`Rectangle area: ${calculateArea(rectangle)}`);
drawShape(circle);
drawShape(rectangle);

// Problems:
// - Adding Pentagon requires modifying calculateArea() and drawShape()
// - Violates Open/Closed Principle
// - Code duplication in if-else chains
// - Error-prone (easy to forget updating all functions)
// - No compile-time type safety

// ---------------------------------------------------------------------------

// ❌ Problem 2: Duplicate code without polymorphism
class EmailNotifier {
  send(userId: string, message: string): void {
    console.log(`[Email] Sending to ${userId}: ${message}`);
    console.log('Connecting to SMTP...');
    console.log('Sending email...');
  }
}

class SMSNotifier {
  send(userId: string, message: string): void {
    console.log(`[SMS] Sending to ${userId}: ${message}`);
    console.log('Connecting to SMS gateway...');
    console.log('Sending SMS...');
  }
}

class PushNotifier {
  send(userId: string, message: string): void {
    console.log(`[Push] Sending to ${userId}: ${message}`);
    console.log('Connecting to push service...');
    console.log('Sending push notification...');
  }
}

// ❌ BAD: No polymorphism - must handle each type separately
class NotificationService {
  sendEmail(userId: string, message: string): void {
    const notifier = new EmailNotifier();
    notifier.send(userId, message);
  }

  sendSMS(userId: string, message: string): void {
    const notifier = new SMSNotifier();
    notifier.send(userId, message);
  }

  sendPush(userId: string, message: string): void {
    const notifier = new PushNotifier();
    notifier.send(userId, message);
  }

  // ❌ Must create separate method for each channel
  sendAll(userId: string, message: string): void {
    this.sendEmail(userId, message);
    this.sendSMS(userId, message);
    this.sendPush(userId, message);
    // Adding Slack requires adding sendSlack() and updating sendAll()!
  }
}

console.log('\n=== Problem 2: No Polymorphic Interface ===');
const notificationService = new NotificationService();
notificationService.sendEmail('user1', 'Hello');
notificationService.sendSMS('user1', 'Alert');

// ---------------------------------------------------------------------------

// ❌ Problem 3: Using instanceof instead of polymorphism
class CreditCard {
  process(amount: number): void {
    console.log(`Processing $${amount} with credit card`);
  }
}

class PayPal {
  processPayment(amount: number): void { // Different method name!
    console.log(`Processing $${amount} with PayPal`);
  }
}

class Bitcoin {
  pay(amount: number): void { // Different method name!
    console.log(`Processing $${amount} with Bitcoin`);
  }
}

// ❌ BAD: Type checking with instanceof
class PaymentProcessor {
  process(payment: any, amount: number): void {
    if (payment instanceof CreditCard) {
      payment.process(amount);
    } else if (payment instanceof PayPal) {
      payment.processPayment(amount); // Different method name
    } else if (payment instanceof Bitcoin) {
      payment.pay(amount); // Different method name
    }
    // Adding new payment method requires modifying this!
  }

  processMultiple(payments: any[], amount: number): void {
    // ❌ Must check each type
    for (const payment of payments) {
      if (payment instanceof CreditCard) {
        payment.process(amount);
      } else if (payment instanceof PayPal) {
        payment.processPayment(amount);
      } else if (payment instanceof Bitcoin) {
        payment.pay(amount);
      }
    }
  }
}

console.log('\n=== Problem 3: Using instanceof ===');
const processor = new PaymentProcessor();
processor.process(new CreditCard(), 100);
processor.process(new PayPal(), 200);

// ---------------------------------------------------------------------------

// ❌ Problem 4: Breaking Liskov Substitution (bad polymorphism)
class FileReader {
  read(filename: string): string {
    console.log(`Reading file: ${filename}`);
    return 'file content';
  }
}

class SecureFileReader extends FileReader {
  read(filename: string): string {
    throw new Error('Use readWithPassword() instead!');
    // ❌ Cannot substitute parent - breaks polymorphism
  }

  readWithPassword(filename: string, password: string): string {
    console.log(`Reading secure file: ${filename}`);
    return 'encrypted content';
  }
}

function processFile(reader: FileReader, filename: string): void {
  // Expects read() to work
  const content = reader.read(filename);
  console.log('Processing:', content);
}

console.log('\n=== Problem 4: Breaking LSP ===');
const normalReader = new FileReader();
processFile(normalReader, 'data.txt'); // Works

const secureReader = new SecureFileReader();
try {
  processFile(secureReader, 'secure.txt'); // Crashes!
} catch (e: any) {
  console.log(`Error: ${e.message}`);
}

// ---------------------------------------------------------------------------

// ❌ Problem 5: Switch statements defeating polymorphism
enum VehicleType {
  CAR,
  TRUCK,
  MOTORCYCLE
}

class Vehicle {
  constructor(public type: VehicleType, public name: string) {}
}

// ❌ BAD: Switch on type instead of polymorphism
class VehicleManager {
  startVehicle(vehicle: Vehicle): void {
    switch (vehicle.type) {
      case VehicleType.CAR:
        console.log(`Starting car: ${vehicle.name}`);
        console.log('Turn key, press brake, shift to drive');
        break;
      case VehicleType.TRUCK:
        console.log(`Starting truck: ${vehicle.name}`);
        console.log('Air brake check, turn key, warm up diesel');
        break;
      case VehicleType.MOTORCYCLE:
        console.log(`Starting motorcycle: ${vehicle.name}`);
        console.log('Clutch in, turn key, kickstand up');
        break;
      // Adding bicycle requires updating this switch!
    }
  }

  getFuelType(vehicle: Vehicle): string {
    switch (vehicle.type) {
      case VehicleType.CAR: return 'gasoline';
      case VehicleType.TRUCK: return 'diesel';
      case VehicleType.MOTORCYCLE: return 'gasoline';
      default: return 'unknown';
    }
  }

  // ❌ Every new method needs switch statement
  getMaintenanceCost(vehicle: Vehicle): number {
    switch (vehicle.type) {
      case VehicleType.CAR: return 500;
      case VehicleType.TRUCK: return 2000;
      case VehicleType.MOTORCYCLE: return 300;
      default: return 0;
    }
  }
}

console.log('\n=== Problem 5: Switch Statements ===');
const manager = new VehicleManager();
const car = new Vehicle(VehicleType.CAR, 'Toyota');
const truck = new Vehicle(VehicleType.TRUCK, 'Volvo');

manager.startVehicle(car);
manager.startVehicle(truck);
console.log(`Car fuel: ${manager.getFuelType(car)}`);
console.log(`Truck maintenance: $${manager.getMaintenanceCost(truck)}`);

// ---------------------------------------------------------------------------

// ❌ Problem 6: Forced casting breaks polymorphism
class Animal {
  name: string;
  constructor(name: string) {
    this.name = name;
  }
}

class Dog extends Animal {
  bark(): void {
    console.log('Woof!');
  }
}

class Cat extends Animal {
  meow(): void {
    console.log('Meow!');
  }
}

// ❌ BAD: Forced casting
function makeSound(animal: Animal): void {
  if (animal instanceof Dog) {
    (animal as Dog).bark(); // Manual casting
  } else if (animal instanceof Cat) {
    (animal as Cat).meow(); // Manual casting
  }
  // No polymorphic method!
}

console.log('\n=== Problem 6: Type Casting ===');
const dog = new Dog('Buddy');
const cat = new Cat('Whiskers');
makeSound(dog);
makeSound(cat);

// ---------------------------------------------------------------------------

console.log('\n\n=== Summary of Polymorphism Problems ===');
console.log('❌ If-else/switch chains checking types');
console.log('❌ Using instanceof everywhere');
console.log('❌ Type casting to access methods');
console.log('❌ Different method names for same behavior');
console.log('❌ Cannot treat different types uniformly');
console.log('❌ Adding new type requires modifying existing code');
console.log('❌ Violates Open/Closed Principle');
console.log('❌ No compile-time type safety');
console.log('❌ Code duplication across functions');
console.log('❌ Hard to extend and maintain');

console.log('\n=== Real-World Impact ===');
console.log('1. Every new type requires updating multiple functions');
console.log('2. Easy to miss updating one function (bugs!)');
console.log('3. No unified interface for similar objects');
console.log('4. Testing requires testing all type branches');
console.log('5. Code becomes longer and more complex');
console.log('6. Violates SOLID principles');
console.log('7. Refactoring is painful and risky');
console.log('8. Cannot leverage polymorphic collections');
