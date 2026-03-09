# Object

## Definition

**Object**: An instance of a class. It's a concrete entity created from the class blueprint, with actual values for the properties defined in the class.

## Analogy

Think of an **object** as the actual cookie:
- **Class (Cookie Cutter)**: Defines the shape and pattern
- **Object (Cookie)**: The actual cookie made from that cutter
- You can make many cookies (objects) from one cookie cutter (class)

Another analogy:
- **Class**: House blueprint/architectural plan
- **Object**: Actual houses built from that blueprint

## Key Concepts

An object has:
- **State**: Actual values of properties (unique to each object)
- **Behavior**: Methods it can execute
- **Identity**: Each object is unique, even with same values

## Instantiation

The process of creating an object from a class using the `new` keyword.

```typescript
// Define class
class Dog {
  name: string;
  age: number;

  constructor(name: string, age: number) {
    this.name = name;
    this.age = age;
  }

  bark(): void {
    console.log(`${this.name} says: Woof!`);
  }
}

// Create objects (instantiation)
const dog1 = new Dog('Buddy', 3);
const dog2 = new Dog('Max', 5);

// Each object has its own state
console.log(dog1.name); // 'Buddy'
console.log(dog2.name); // 'Max'

// Both can execute methods
dog1.bark(); // 'Buddy says: Woof!'
dog2.bark(); // 'Max says: Woof!'
```

## Class vs Object

| Aspect | Class | Object |
|--------|-------|--------|
| **Definition** | Blueprint/Template | Instance of class |
| **Creation** | Defined with `class` keyword | Created with `new` keyword |
| **Memory** | No memory allocated | Memory allocated |
| **Existence** | Logical entity | Physical entity |
| **Count** | One per type | Multiple instances possible |
| **Example** | `class Car` | `const myCar = new Car()` |

## Object Creation and Usage

```typescript
// Define class
class Book {
  constructor(
    public title: string,
    public author: string,
    public pages: number
  ) {}

  getInfo(): string {
    return `${this.title} by ${this.author} (${this.pages} pages)`;
  }
}

// Create multiple objects from same class
const book1 = new Book('1984', 'George Orwell', 328);
const book2 = new Book('To Kill a Mockingbird', 'Harper Lee', 324);
const book3 = new Book('The Great Gatsby', 'F. Scott Fitzgerald', 180);

// Each object is independent
console.log(book1.getInfo());
console.log(book2.getInfo());
console.log(book3.getInfo());
```

## Multiple Objects from Same Class

Each object created from a class:
- Has its own independent state
- Can have different property values
- Shares the same methods defined in the class
- Exists independently in memory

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

const car1 = new Car('Toyota', 'Camry', 2020);
const car2 = new Car('Honda', 'Civic', 2021);

car1.drive(100);
car2.drive(50);

console.log(car1.getMileage()); // 100
console.log(car2.getMileage()); // 50
```

## Object Comparison

Objects are compared by reference, not by value:

```typescript
class Point {
  constructor(public x: number, public y: number) {}
}

const p1 = new Point(5, 10);
const p2 = new Point(5, 10);
const p3 = p1;

console.log(p1 === p2); // false (different objects)
console.log(p1 === p3); // true (same reference)

// Even with same values, objects are different
```

## Object Identity

Each object has a unique identity:
- Two objects are only equal if they reference the same instance
- Objects with identical property values are still different objects
- This is called "reference equality"

```typescript
class Person {
  constructor(public name: string, public age: number) {}
}

const person1 = new Person('Alice', 30);
const person2 = new Person('Alice', 30);

// Different objects, even with same values
console.log(person1 === person2); // false

// Same reference
const person3 = person1;
console.log(person1 === person3); // true
```

## Real-World Examples

### Example 1: Multiple Car Objects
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

const car1 = new Car('Toyota', 'Camry', 2020);
const car2 = new Car('Honda', 'Civic', 2021);

car1.drive(100);
car2.drive(50);

console.log(car1.getMileage()); // 100
console.log(car2.getMileage()); // 50
```

### Example 2: Multiple Student Objects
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

const student1 = new Student('Alice', 'S001', 10);
const student2 = new Student('Bob', 'S002', 11);
const student3 = new Student('Charlie', 'S003', 10);

console.log(Student.getTotalStudents()); // 3
student1.study();
student2.study();
```

## Object State Management

Objects maintain their own state independently:

```typescript
class Counter {
  count: number = 0;

  increment(): void {
    this.count++;
  }

  decrement(): void {
    this.count--;
  }

  getCount(): number {
    return this.count;
  }
}

const counter1 = new Counter();
const counter2 = new Counter();

counter1.increment();
counter1.increment();
counter1.increment();

counter2.increment();

console.log(counter1.getCount()); // 3
console.log(counter2.getCount()); // 1
```

## Benefits of Objects

1. **Organization**: Group related data and behavior
2. **Reusability**: Create multiple objects from one class
3. **Modularity**: Each object handles specific functionality
4. **Independence**: Objects operate independently
5. **Encapsulation**: Bundle data with methods that operate on it
6. **Real-world modeling**: Objects represent real entities

## Best Practices for Objects

1. **Initialize Properly**: Always set initial values in constructor
2. **Maintain Valid State**: Ensure object state is always valid
3. **Independent Objects**: Each object should be self-contained
4. **Use Methods**: Modify state through methods, not direct access
5. **Avoid God Objects**: Keep objects focused on single responsibility

## Common Mistakes

```typescript
// BAD: Uninitialized object
const user = new User(); // Properties undefined
user.name.toUpperCase(); // Error!

// GOOD: Properly initialized
const user = new User('Alice', 'alice@example.com');
user.name.toUpperCase(); // Works!

// BAD: Shared mutable state
class Config {
  static settings = { theme: 'dark' };
}
// All objects share same settings object - can cause bugs

// GOOD: Each object has its own state
class UserSettings {
  constructor(public theme: string = 'dark') {}
}
const user1Settings = new UserSettings();
const user2Settings = new UserSettings();
```

## Summary

- **Object**: Instance of a class with actual values
- **Instantiation**: Creating objects with `new` keyword
- **State**: Actual values of properties (unique to each object)
- **Behavior**: Methods the object can execute
- **Identity**: Each object is unique, even with same values
- **Independence**: Objects operate independently from each other
- **Reference Equality**: Objects are compared by reference, not value

Objects are the concrete entities that bring classes to life, representing actual data and functionality in your application!
