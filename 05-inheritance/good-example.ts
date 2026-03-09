// GOOD: Proper use of inheritance with true "is-a" relationships

// ✅ Solution 1: Proper animal hierarchy with clear "is-a" relationships

class Animal {
  constructor(protected name: string) {}

  eat(): void {
    console.log(`${this.name} is eating`);
  }

  sleep(): void {
    console.log(`${this.name} is sleeping`);
  }

  makeSound(): void {
    console.log(`${this.name} makes a sound`);
  }
}

// ✅ Dog IS an Animal
class Dog extends Animal {
  constructor(name: string) {
    super(name);
  }

  // Override with specific implementation
  makeSound(): void {
    console.log(`${this.name} barks: Woof!`);
  }

  // Add dog-specific behavior
  fetch(): void {
    console.log(`${this.name} is fetching the ball`);
  }
}

// ✅ Cat IS an Animal
class Cat extends Animal {
  constructor(name: string) {
    super(name);
  }

  makeSound(): void {
    console.log(`${this.name} meows: Meow!`);
  }

  scratch(): void {
    console.log(`${this.name} is scratching`);
  }
}

console.log('=== Solution 1: Proper Animal Hierarchy ===\n');

const dog = new Dog('Buddy');
dog.eat(); // Inherited from Animal
dog.sleep(); // Inherited from Animal
dog.makeSound(); // Overridden in Dog
dog.fetch(); // Dog-specific

console.log('');

const cat = new Cat('Whiskers');
cat.eat(); // Inherited from Animal
cat.makeSound(); // Overridden in Cat
cat.scratch(); // Cat-specific

// ✅ Polymorphism works correctly
const animals: Animal[] = [dog, cat];
console.log('\nPolymorphic behavior:');
animals.forEach(animal => animal.makeSound());

// ---------------------------------------------------------------------------

// ✅ Solution 2: Fix Bird hierarchy using proper abstraction

abstract class Bird {
  constructor(protected name: string) {}

  eat(): void {
    console.log(`${this.name} is eating`);
  }

  abstract move(): void; // Let subclasses define how they move
}

// ✅ Flying birds
class FlyingBird extends Bird {
  move(): void {
    console.log(`${this.name} is flying`);
  }
}

class Sparrow extends FlyingBird {
  constructor() {
    super('Sparrow');
  }
}

class Eagle extends FlyingBird {
  constructor() {
    super('Eagle');
  }

  hunt(): void {
    console.log('Eagle is hunting');
  }
}

// ✅ Non-flying birds
class FlightlessBird extends Bird {
  move(): void {
    console.log(`${this.name} is walking/swimming`);
  }
}

class Penguin extends FlightlessBird {
  constructor() {
    super('Penguin');
  }

  swim(): void {
    console.log('Penguin is swimming');
  }
}

class Ostrich extends FlightlessBird {
  constructor() {
    super('Ostrich');
  }

  run(): void {
    console.log('Ostrich is running fast');
  }
}

console.log('\n\n=== Solution 2: Proper Bird Hierarchy ===\n');

const sparrow = new Sparrow();
sparrow.move(); // Flying

const penguin = new Penguin();
penguin.move(); // Walking/swimming
penguin.swim(); // Specific behavior

// ✅ All birds can be treated uniformly through abstract base
const birds: Bird[] = [sparrow, penguin, new Eagle(), new Ostrich()];
console.log('\nAll birds moving:');
birds.forEach(bird => bird.move());

// ---------------------------------------------------------------------------

// ✅ Solution 3: Proper Shape hierarchy

abstract class Shape {
  constructor(protected color: string) {}

  abstract getArea(): number;
  abstract getPerimeter(): number;

  describe(): void {
    console.log(`${this.color} shape with area ${this.getArea().toFixed(2)}`);
  }
}

class Circle extends Shape {
  constructor(color: string, private radius: number) {
    super(color);
  }

  getArea(): number {
    return Math.PI * this.radius ** 2;
  }

  getPerimeter(): number {
    return 2 * Math.PI * this.radius;
  }
}

class Rectangle extends Shape {
  constructor(
    color: string,
    private width: number,
    private height: number
  ) {
    super(color);
  }

  getArea(): number {
    return this.width * this.height;
  }

  getPerimeter(): number {
    return 2 * (this.width + this.height);
  }
}

// ✅ Square as a special Rectangle (proper relationship)
class Square extends Rectangle {
  constructor(color: string, size: number) {
    super(color, size, size);
  }
}

console.log('\n\n=== Solution 3: Proper Shape Hierarchy ===\n');

const circle = new Circle('red', 5);
circle.describe();
console.log(`Perimeter: ${circle.getPerimeter().toFixed(2)}`);

const rectangle = new Rectangle('blue', 4, 6);
rectangle.describe();

const square = new Square('green', 5);
square.describe();

// ✅ Polymorphic array
const shapes: Shape[] = [circle, rectangle, square];
console.log('\nTotal area of all shapes:');
const totalArea = shapes.reduce((sum, shape) => sum + shape.getArea(), 0);
console.log(`Total: ${totalArea.toFixed(2)}`);

// ---------------------------------------------------------------------------

// ✅ Solution 4: Template Method Pattern (proper use of inheritance)

abstract class DataProcessor {
  // Template method defines the algorithm skeleton
  process(): void {
    this.loadData();
    this.validateData();
    this.transformData();
    this.saveData();
    console.log('Processing complete\n');
  }

  // Steps implemented by subclasses
  abstract loadData(): void;
  abstract transformData(): void;

  // Common implementation
  protected validateData(): void {
    console.log('Validating data...');
  }

  protected saveData(): void {
    console.log('Saving data...');
  }
}

class CSVProcessor extends DataProcessor {
  loadData(): void {
    console.log('Loading CSV file...');
  }

  transformData(): void {
    console.log('Transforming CSV to objects...');
  }
}

class JSONProcessor extends DataProcessor {
  loadData(): void {
    console.log('Loading JSON file...');
  }

  transformData(): void {
    console.log('Parsing JSON...');
  }
}

class XMLProcessor extends DataProcessor {
  loadData(): void {
    console.log('Loading XML file...');
  }

  transformData(): void {
    console.log('Parsing XML...');
  }

  // Override optional step
  protected validateData(): void {
    console.log('Validating XML schema...');
  }
}

console.log('\n=== Solution 4: Template Method Pattern ===\n');

console.log('--- CSV Processing ---');
const csvProcessor = new CSVProcessor();
csvProcessor.process();

console.log('--- JSON Processing ---');
const jsonProcessor = new JSONProcessor();
jsonProcessor.process();

console.log('--- XML Processing ---');
const xmlProcessor = new XMLProcessor();
xmlProcessor.process();

// ---------------------------------------------------------------------------

// ✅ Solution 5: Proper Worker interfaces (fix forced implementation)

interface Workable {
  work(): void;
}

interface Eatable {
  eat(): void;
}

interface Sleepable {
  sleep(): void;
}

interface Payable {
  getSalary(): number;
}

// ✅ Human implements all interfaces
class HumanWorker implements Workable, Eatable, Sleepable, Payable {
  work(): void {
    console.log('Human working 8 hours');
  }

  eat(): void {
    console.log('Human eating lunch');
  }

  sleep(): void {
    console.log('Human sleeping 8 hours');
  }

  getSalary(): number {
    return 50000;
  }
}

// ✅ Robot only implements relevant interfaces
class RobotWorker implements Workable {
  work(): void {
    console.log('Robot working 24/7');
  }

  charge(): void {
    console.log('Robot charging battery');
  }
}

console.log('=== Solution 5: Interface Segregation ===\n');

const human = new HumanWorker();
human.work();
human.eat();
human.sleep();
console.log(`Salary: $${human.getSalary()}`);

console.log('');

const robot = new RobotWorker();
robot.work();
robot.charge();
// ✅ No forced eat() or sleep() methods!

// ---------------------------------------------------------------------------

// ✅ Solution 6: Shallow hierarchy with composition

class Engine {
  start(): void {
    console.log('Engine started');
  }

  stop(): void {
    console.log('Engine stopped');
  }
}

class Vehicle {
  constructor(
    protected brand: string,
    protected engine: Engine // Composition!
  ) {}

  start(): void {
    console.log(`${this.brand} starting...`);
    this.engine.start();
  }

  stop(): void {
    this.engine.stop();
    console.log(`${this.brand} stopped`);
  }
}

// ✅ Simple one-level inheritance
class Car extends Vehicle {
  constructor(brand: string, private doors: number) {
    super(brand, new Engine());
  }

  openTrunk(): void {
    console.log('Trunk opened');
  }
}

class Motorcycle extends Vehicle {
  constructor(brand: string) {
    super(brand, new Engine());
  }

  doWheelie(): void {
    console.log('Doing a wheelie!');
  }
}

console.log('\n\n=== Solution 6: Shallow Hierarchy + Composition ===\n');

const car = new Car('Toyota', 4);
car.start();
car.openTrunk();
car.stop();

console.log('');

const motorcycle = new Motorcycle('Harley');
motorcycle.start();
motorcycle.doWheelie();
motorcycle.stop();

// ---------------------------------------------------------------------------

// ✅ Solution 7: Using protected for proper encapsulation

class BankAccount {
  protected balance: number;

  constructor(initialBalance: number) {
    this.balance = initialBalance;
  }

  deposit(amount: number): void {
    this.balance += amount;
    console.log(`Deposited $${amount}`);
  }

  getBalance(): number {
    return this.balance;
  }

  protected calculateInterest(): number {
    return this.balance * 0.01; // 1% interest
  }
}

class SavingsAccount extends BankAccount {
  applyInterest(): void {
    // ✅ Can access protected method from parent
    const interest = this.calculateInterest();
    this.balance += interest;
    console.log(`Interest applied: $${interest.toFixed(2)}`);
  }

  // Add specific behavior
  withdraw(amount: number): boolean {
    if (this.balance - amount < 100) {
      console.log('Minimum balance $100 required');
      return false;
    }
    this.balance -= amount;
    console.log(`Withdrawn $${amount}`);
    return true;
  }
}

console.log('\n\n=== Solution 7: Protected Members ===\n');

const savings = new SavingsAccount(1000);
console.log(`Initial balance: $${savings.getBalance()}`);
savings.deposit(500);
savings.applyInterest();
savings.withdraw(200);
console.log(`Final balance: $${savings.getBalance()}`);

// ---------------------------------------------------------------------------

console.log('\n\n=== Benefits of Proper Inheritance ===');
console.log('✅ True "is-a" relationships');
console.log('✅ Code reuse without duplication');
console.log('✅ Polymorphic behavior works correctly');
console.log('✅ Shallow hierarchies (1-2 levels)');
console.log('✅ No forced implementations');
console.log('✅ Liskov Substitution Principle respected');
console.log('✅ Combined with composition for flexibility');
console.log('✅ Protected members for controlled access');
console.log('✅ Abstract classes enforce contracts');
console.log('✅ Easy to understand and maintain');
