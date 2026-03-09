// BAD: Misuse of inheritance - wrong relationships and poor design

// ❌ Problem 1: Wrong "is-a" relationship
class Rectangle {
  constructor(protected width: number, protected height: number) {}

  setWidth(width: number): void {
    this.width = width;
  }

  setHeight(height: number): void {
    this.height = height;
  }

  getArea(): number {
    return this.width * this.height;
  }
}

// ❌ Square is NOT a Rectangle in the programming sense
// Even though mathematically it is
class Square extends Rectangle {
  constructor(size: number) {
    super(size, size);
  }

  // ❌ Breaks parent contract - setting width should only affect width
  setWidth(width: number): void {
    this.width = width;
    this.height = width; // Violates Liskov Substitution
  }

  // ❌ Breaks parent contract
  setHeight(height: number): void {
    this.width = height;
    this.height = height; // Violates Liskov Substitution
  }
}

// This breaks substitutability:
function testRectangle(rect: Rectangle): void {
  rect.setWidth(5);
  rect.setHeight(10);
  console.log(`Expected area: 50, Got: ${rect.getArea()}`);
  // For Square, area would be 100, not 50!
}

console.log('=== Problem 1: Wrong Is-A Relationship ===');
const rect = new Rectangle(0, 0);
testRectangle(rect); // Works: Area = 50

const square = new Square(0);
testRectangle(square); // Breaks: Area = 100 (wrong!)
// Square cannot substitute Rectangle!

// ---------------------------------------------------------------------------

// ❌ Problem 2: Inheritance for code reuse (not "is-a")
class Database {
  save(data: any): void {
    console.log('Saving to database:', data);
  }

  find(id: string): any {
    console.log('Finding in database:', id);
    return { id, data: 'some data' };
  }
}

// ❌ Logger is NOT a Database!
// Inheriting just to reuse save() method
class Logger extends Database {
  log(message: string): void {
    // Misusing save() for logging
    this.save({ timestamp: Date.now(), message });
  }

  // ❌ Now Logger has find() method which makes no sense!
}

console.log('\n=== Problem 2: Inheritance for Code Reuse ===');
const logger = new Logger();
logger.log('Application started');
// ❌ Logger has database methods it shouldn't have
logger.find('123'); // This makes no sense for a Logger!

// ---------------------------------------------------------------------------

// ❌ Problem 3: Violating Liskov Substitution Principle
class Bird {
  fly(): void {
    console.log('Flying in the sky');
  }

  eat(): void {
    console.log('Eating food');
  }
}

class Sparrow extends Bird {
  // ✅ Can fly - good
}

// ❌ Penguin is a bird but can't fly
class Penguin extends Bird {
  fly(): void {
    throw new Error('Penguins cannot fly!');
    // Breaks parent contract - cannot substitute Bird
  }
}

class Ostrich extends Bird {
  fly(): void {
    throw new Error('Ostriches cannot fly!');
  }
}

function makeBirdFly(bird: Bird): void {
  bird.fly(); // Assumes all birds can fly
}

console.log('\n=== Problem 3: Violating LSP ===');
const sparrow = new Sparrow();
makeBirdFly(sparrow); // Works

const penguin = new Penguin();
try {
  makeBirdFly(penguin); // Crashes! Cannot substitute Bird
} catch (e: any) {
  console.log(`Error: ${e.message}`);
}

// ---------------------------------------------------------------------------

// ❌ Problem 4: Deep inheritance hierarchy (hard to understand/maintain)
class Entity {
  id: string;
  constructor(id: string) {
    this.id = id;
  }
}

class LivingThing extends Entity {
  isAlive: boolean = true;
}

class Organism extends LivingThing {
  cellType: string = 'eukaryotic';
}

class Animal extends Organism {
  canMove: boolean = true;
}

class Mammal extends Animal {
  hasHair: boolean = true;
}

class Carnivore extends Mammal {
  diet: string = 'meat';
}

class Feline extends Carnivore {
  hasRetractableClaws: boolean = true;
}

class Cat extends Feline {
  meow(): void {
    console.log('Meow!');
  }
}

// ❌ 8 levels deep! Nightmare to maintain
console.log('\n=== Problem 4: Deep Hierarchy ===');
const cat = new Cat('cat1');
cat.meow();
console.log('Inheritance chain: Entity → LivingThing → Organism → Animal → Mammal → Carnivore → Feline → Cat');
console.log('8 levels deep - extremely hard to maintain!');

// ---------------------------------------------------------------------------

// ❌ Problem 5: Inheriting unnecessary methods
interface Worker {
  work(): void;
  eat(): void;
  sleep(): void;
  getSalary(): number;
}

class HumanWorker implements Worker {
  work(): void {
    console.log('Human working');
  }

  eat(): void {
    console.log('Human eating');
  }

  sleep(): void {
    console.log('Human sleeping');
  }

  getSalary(): number {
    return 50000;
  }
}

// ❌ Robot doesn't eat or sleep, but forced to implement
class RobotWorker implements Worker {
  work(): void {
    console.log('Robot working 24/7');
  }

  eat(): void {
    throw new Error('Robots don\'t eat!'); // Forced to implement
  }

  sleep(): void {
    throw new Error('Robots don\'t sleep!'); // Forced to implement
  }

  getSalary(): number {
    return 0; // Robots don't get paid
  }
}

console.log('\n=== Problem 5: Forced Implementation ===');
const human = new HumanWorker();
human.eat(); // Makes sense

const robot = new RobotWorker();
try {
  robot.eat(); // Makes no sense!
} catch (e: any) {
  console.log(`Error: ${e.message}`);
}

// ---------------------------------------------------------------------------

// ❌ Problem 6: Fragile base class
class BaseUser {
  private password: string;

  constructor(password: string) {
    this.password = password;
  }

  authenticate(inputPassword: string): boolean {
    return this.password === inputPassword;
  }

  // ❌ Later developer adds validation
  validatePassword(): boolean {
    if (this.password.length < 8) {
      console.log('Password too short!');
      return false;
    }
    return true;
  }
}

class AdminUser extends BaseUser {
  constructor(password: string) {
    super(password);
    // ❌ Doesn't know parent added validation
    // Short passwords still get through
  }

  grantAccess(): void {
    console.log('Admin access granted');
  }
}

console.log('\n=== Problem 6: Fragile Base Class ===');
const admin = new AdminUser('123'); // Short password
admin.grantAccess(); // Granted! But validation says it's invalid
admin.validatePassword(); // Too short!
console.log('Base class changes broke child class expectations');

// ---------------------------------------------------------------------------

// ❌ Problem 7: Inappropriate hierarchy
class List {
  private items: any[] = [];

  add(item: any): void {
    this.items.push(item);
  }

  size(): number {
    return this.items.length;
  }
}

// ❌ Stack is NOT a List (violates encapsulation)
class Stack extends List {
  push(item: any): void {
    this.add(item); // OK
  }

  pop(): any {
    // Stack should use pop(), but it inherits List
  }
}

console.log('\n=== Problem 7: Inappropriate Hierarchy ===');
const stack = new Stack();
stack.push('first');
stack.push('second');
// ❌ Stack inherits add() which breaks stack semantics
stack.add('should not be allowed'); // Can bypass push()!
console.log('Stack size:', stack.size());
console.log('Stack inherited methods that break its contract!');

// ---------------------------------------------------------------------------

console.log('\n\n=== Summary of Inheritance Problems ===');
console.log('❌ Wrong "is-a" relationships (Square → Rectangle)');
console.log('❌ Inheritance for code reuse (Logger → Database)');
console.log('❌ Violating Liskov Substitution (Penguin → Bird)');
console.log('❌ Deep hierarchies (8+ levels)');
console.log('❌ Forced implementation (Robot forced to eat/sleep)');
console.log('❌ Fragile base class (changes break children)');
console.log('❌ Inappropriate hierarchies (Stack → List)');
console.log('❌ Tight coupling between parent and children');
console.log('❌ Hard to change hierarchy later');
console.log('❌ Children inherit baggage they don\'t need');

console.log('\n=== Real-World Impact ===');
console.log('1. Bugs appear when substituting parent with child');
console.log('2. Deep hierarchies impossible to understand');
console.log('3. Changes to parent break all children');
console.log('4. Forced to implement methods that don\'t make sense');
console.log('5. Code is rigid and hard to refactor');
console.log('6. Testing becomes complex and brittle');
console.log('7. New requirements break existing hierarchy');
console.log('8. Composition would have been better!');
