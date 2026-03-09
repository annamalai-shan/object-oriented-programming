# Class

## Definition

**Class**: A blueprint or template that defines the structure and behavior of objects. It specifies what properties (data) and methods (functions) objects of that type will have.

## Analogy

Think of a **class** as a cookie cutter:
- **Class (Cookie Cutter)**: Defines the shape and pattern
- You can make many cookies (objects) from one cookie cutter (class)

Another analogy:
- **Class**: House blueprint/architectural plan
- Multiple houses can be built from that blueprint

## Key Concepts

A class defines:
- **Properties (Fields)**: Data that objects will hold
- **Constructor**: Special method to initialize objects
- **Methods**: Functions that define object behavior
- **Static Members**: Belong to the class itself, not instances

## TypeScript Class Syntax

```typescript
class ClassName {
  // Properties (fields)
  propertyName: type;

  // Constructor
  constructor(parameters) {
    // Initialize properties
  }

  // Methods
  methodName(): returnType {
    // Method body
  }

  // Static members
  static staticProperty: type;
  static staticMethod(): returnType {
    // Static method body
  }
}

// Creating objects (instantiation)
const obj1 = new ClassName(args);
const obj2 = new ClassName(args);
```

## Components of a Class

### 1. Properties (Fields/Attributes)
Variables that hold data for each object.

```typescript
class Person {
  name: string;
  age: number;
  email: string;
}
```

### 2. Constructor
Special method called when creating an object. Initializes properties.

```typescript
class Person {
  name: string;
  age: number;

  constructor(name: string, age: number) {
    this.name = name;
    this.age = age;
  }
}
```

### 3. Methods
Functions that define what objects can do.

```typescript
class Person {
  name: string;

  greet(): void {
    console.log(`Hello, I'm ${this.name}`);
  }
}
```

### 4. Static Members
Belong to the class itself, not to instances. Accessed via class name.

```typescript
class MathUtils {
  static PI: number = 3.14159;

  static square(x: number): number {
    return x * x;
  }
}

console.log(MathUtils.PI); // Access without creating object
console.log(MathUtils.square(5)); // Call without creating object
```

## The `this` Keyword

`this` refers to the current object instance.

```typescript
class Car {
  brand: string;

  constructor(brand: string) {
    this.brand = brand; // 'this' refers to the current object
  }

  display(): void {
    console.log(this.brand); // Access current object's property
  }
}
```

## Instance Members vs Static Members

### Instance Members
- Belong to each object
- Accessed through object reference
- Each object has its own copy
- Use `this` to access

```typescript
class Counter {
  count: number = 0; // Instance property

  increment(): void { // Instance method
    this.count++;
  }
}

const counter1 = new Counter();
const counter2 = new Counter();
counter1.increment(); // counter1.count = 1
counter2.increment(); // counter2.count = 1 (separate)
```

### Static Members
- Belong to the class itself
- Accessed through class name
- Shared across all instances
- Cannot use `this` to access instance members

```typescript
class Counter {
  static totalCounters: number = 0; // Static property

  constructor() {
    Counter.totalCounters++; // Access via class name
  }

  static getTotalCounters(): number { // Static method
    return Counter.totalCounters;
  }
}

const c1 = new Counter();
const c2 = new Counter();
console.log(Counter.getTotalCounters()); // 2 (shared)
```

## Access Modifiers

Control visibility of class members:

```typescript
class BankAccount {
  public accountNumber: string;    // Accessible everywhere
  private balance: number;          // Only within class
  protected transactionLog: string[]; // Within class and subclasses
  readonly createdDate: Date;       // Read-only after initialization

  constructor(accountNumber: string, balance: number) {
    this.accountNumber = accountNumber;
    this.balance = balance;
    this.transactionLog = [];
    this.createdDate = new Date();
  }
}
```

## Constructor Shorthand

TypeScript allows declaring and initializing properties in constructor:

```typescript
// Verbose way
class Person {
  name: string;
  age: number;

  constructor(name: string, age: number) {
    this.name = name;
    this.age = age;
  }
}

// Shorthand way (same result)
class Person {
  constructor(
    public name: string,
    public age: number
  ) {}
}
```

## Default Values

Properties can have default values:

```typescript
class User {
  name: string;
  isActive: boolean = true; // Default value
  loginCount: number = 0;

  constructor(name: string) {
    this.name = name;
  }
}
```

## Real-World Examples

### Example 1: Car Class
```typescript
class Car {
  constructor(
    public brand: string,
    public model: string,
    public year: number,
    private mileage: number = 0
  ) {}

  drive(distance: number): void {
    this.mileage += distance;
    console.log(`Drove ${distance} miles`);
  }

  getMileage(): number {
    return this.mileage;
  }
}
```

### Example 2: Student Class
```typescript
class Student {
  static totalStudents: number = 0;

  constructor(
    public name: string,
    public id: string,
    public grade: number
  ) {
    Student.totalStudents++;
  }

  study(): void {
    console.log(`${this.name} is studying`);
  }

  static getTotalStudents(): number {
    return Student.totalStudents;
  }
}
```

## Best Practices for Classes

1. **One Responsibility**: Each class should have one clear purpose
2. **Meaningful Names**: Use descriptive class and property names
3. **Encapsulation**: Keep data private, expose through methods
4. **Initialize Properly**: Set all properties in constructor
5. **Use Static Sparingly**: Only for truly class-level functionality
6. **Document**: Add comments for complex classes

## Common Mistakes

```typescript
// BAD: Not initializing properties
class User {
  name: string;
  email: string;
  // Constructor doesn't initialize - can be undefined
}

// GOOD: Initialize in constructor
class User {
  constructor(
    public name: string,
    public email: string
  ) {}
}

// BAD: Too many responsibilities
class GodClass {
  // Database operations
  // Email sending
  // File handling
  // Payment processing
  // ... (too much!)
}

// GOOD: Single responsibility
class UserRepository {
  // Only database operations for users
}

class EmailService {
  // Only email operations
}
```

## Summary

- **Class**: Blueprint/template for creating objects
- **Constructor**: Initializes object when created
- **Properties**: Store object data
- **Methods**: Define object behavior
- **Static Members**: Belong to class, not instances
- **`this`**: Refers to current object
- **Access Modifiers**: Control visibility of members
