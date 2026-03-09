# Object-Oriented Programming (OOP)

A comprehensive guide to Object-Oriented Programming concepts with practical examples in both **Python** and **TypeScript**.

## What is OOP?

Object-Oriented Programming is a programming paradigm based on the concept of "objects" that contain data (properties) and code (methods). OOP focuses on organizing code into reusable, modular structures that model real-world entities.

## Core OOP Concepts

1. **Class** - Blueprint and template for creating objects
2. **Object** - Instances created from class blueprints
3. **Encapsulation** - Bundling data and methods, hiding internal details
4. **Abstraction** - Hiding complexity, showing only essential features
5. **Inheritance** - Creating new classes from existing ones
6. **Polymorphism** - Objects taking multiple forms

## Directory Structure

```
object-oriented-programming/
├── 01-class/
│   ├── README.md        # Class concept explanation
│   ├── bad-example.py   # Python anti-patterns
│   ├── good-example.py  # Python proper implementation
│   ├── bad-example.ts   # TypeScript anti-patterns
│   └── good-example.ts  # TypeScript proper implementation
├── 02-object/
│   ├── README.md
│   ├── bad-example.py
│   ├── good-example.py
│   ├── bad-example.ts
│   └── good-example.ts
├── 03-encapsulation/
│   ├── README.md
│   ├── bad-example.py
│   ├── good-example.py
│   ├── bad-example.ts
│   └── good-example.ts
├── 04-abstraction/
│   ├── README.md
│   ├── bad-example.py
│   ├── good-example.py
│   ├── bad-example.ts
│   └── good-example.ts
├── 05-inheritance/
│   ├── README.md
│   ├── bad-example.py
│   ├── good-example.py
│   ├── bad-example.ts
│   └── good-example.ts
├── 06-polymorphism/
│   ├── README.md
│   ├── bad-example.py
│   ├── good-example.py
│   ├── bad-example.ts
│   └── good-example.ts
├── QUICK_REFERENCE.md   # Quick lookup guide
├── package.json         # NPM scripts (for TypeScript)
├── tsconfig.json        # TypeScript config
└── README.md            # This file
```

## How to Use This Guide

1. **Start with the concept folder** - Read the README to understand the principle
2. **Study bad-example.ts** - Learn what NOT to do and why
3. **Study good-example.ts** - See the proper implementation
4. **Run the examples** - Execute the code to see it in action

## Running the Examples

### Python Examples

```bash
# Python 3.8+ required (no additional dependencies needed)

# Run Python examples
python3 01-class/bad-example.py
python3 01-class/good-example.py
python3 02-object/good-example.py
python3 03-encapsulation/good-example.py
python3 04-abstraction/good-example.py
python3 05-inheritance/good-example.py
python3 06-polymorphism/good-example.py
```

### TypeScript Examples

```bash
# Install dependencies
npm install

# Install TypeScript and ts-node globally (if not already installed)
npm install -g typescript ts-node

# Run TypeScript examples using npm scripts
npm run class:bad
npm run class:good
npm run object:bad
npm run object:good
npm run encapsulation:bad
npm run encapsulation:good
npm run abstraction:good
npm run inheritance:good
npm run polymorphism:good

# Or run directly with ts-node
ts-node 01-class/good-example.ts
ts-node 02-object/good-example.ts
ts-node 03-encapsulation/good-example.ts
ts-node 04-abstraction/good-example.ts
ts-node 05-inheritance/good-example.ts
ts-node 06-polymorphism/good-example.ts
```

---

## Core Concepts Explained

### 1. Class
**"Blueprint and Template"**

A **class** is a template that defines properties and methods for creating objects.

**Key Benefits**:
- Define structure and behavior
- Organize related data and methods
- Provide constructor for initialization
- Support static and instance members

**Example**: A `Car` class defines what all cars have (brand, model, year) and what they can do (drive, honk).

---

### 2. Object
**"Concrete Instance"**

An **object** is a concrete instance created from a class blueprint, with actual values.

**Key Benefits**:
- Create multiple instances from one class
- Each object has independent state
- Objects can interact with each other
- Represent real-world entities

**Example**: `myCar` is a specific car object created from the `Car` class with values like "Toyota" and "Camry".

---

### 3. Encapsulation
**"Bundle data and methods together, hide internal details."**

Encapsulation is about keeping the internal state of an object private and providing controlled access through public methods (getters/setters). This protects data from unwanted access and modification.

**Key Benefits**:
- Data protection and validation
- Internal implementation can change without affecting external code
- Better control over how data is accessed and modified
- Reduces coupling between components

**Example**: A `BankAccount` class doesn't expose the balance directly. Instead, it provides `deposit()` and `withdraw()` methods with validation.

---

### 4. Abstraction
**"Hide complexity, show only what's necessary."**

Abstraction means hiding complex implementation details and exposing only the essential features. It's about creating simple interfaces for complex systems.

**Key Benefits**:
- Reduces complexity for users of your code
- Separates "what" from "how"
- Makes systems easier to understand and use
- Allows implementation changes without affecting users

**Example**: A `Car` class with `start()` and `stop()` methods. Users don't need to know about the internal combustion engine, fuel injection, or electrical systems.

---

### 5. Inheritance
**"Create new classes based on existing ones."**

Inheritance allows a class (child/subclass) to inherit properties and methods from another class (parent/superclass). It enables code reuse and establishes relationships between classes.

**Key Benefits**:
- Code reuse and DRY principle
- Establishes "is-a" relationships
- Enables polymorphic behavior
- Creates logical hierarchies

**Example**: `Dog` and `Cat` classes inherit from `Animal` class. They get common features like `eat()` and `sleep()`, but can add their own specific behaviors like `bark()` or `meow()`.

**Warning**: Prefer composition over inheritance when possible to avoid tight coupling.

---

### 6. Polymorphism
**"Many forms of the same thing."**

Polymorphism allows objects of different types to be treated as objects of a common parent type. The same method call can behave differently based on the object type.

**Key Benefits**:
- Write flexible, extensible code
- Treat different objects uniformly
- Easy to add new types without changing existing code
- Enables strategy and factory patterns

**Example**: A `Shape` interface with `draw()` method. `Circle`, `Rectangle`, and `Triangle` all implement `draw()` differently, but can all be used interchangeably in a shapes array.

---

## Quick Comparison Table

| Concept | Key Question | Example |
|---------|-------------|---------|
| **Class** | Is data organized in blueprints? | `class Car` with properties and methods |
| **Object** | Are instances created from class? | `const myCar = new Car()` |
| **Encapsulation** | Is internal state protected? | Private properties with public getters/setters |
| **Abstraction** | Are complex details hidden? | Abstract classes/interfaces hiding implementation |
| **Inheritance** | Does it create an "is-a" relationship? | `Dog extends Animal` |
| **Polymorphism** | Can different types be used interchangeably? | `Shape[]` containing Circle, Square, Triangle |

---

## OOP Principles Summary

| Principle | Focuses On | Key Technique |
|-----------|-----------|---------------|
| **Class** | Structure definition | Class syntax with properties and methods |
| **Object** | Instance creation | Instantiation with `new` keyword |
| **Encapsulation** | Data hiding | Private/protected access modifiers |
| **Abstraction** | Complexity hiding | Abstract classes/interfaces |
| **Inheritance** | Code reuse | Extends keyword |
| **Polymorphism** | Flexibility | Interface implementation, method overriding |

---

## Real-World Analogies

| Concept | Analogy |
|---------|---------|
| **Class** | Cookie cutter that defines the shape |
| **Object** | Cookies made from the cookie cutter |
| **Encapsulation** | A TV remote - you press buttons without knowing the internal circuits |
| **Abstraction** | Driving a car - you use steering/pedals without knowing engine mechanics |
| **Inheritance** | Family tree - children inherit traits from parents |
| **Polymorphism** | A person can be a father, employee, and athlete - same person, different roles |

---

## Common Anti-Patterns

```typescript
// BAD: Not using classes
let userName = 'John';
let userAge = 25;
// Data scattered everywhere

// BAD: Breaking Encapsulation
class User {
  public password: string; // Never expose sensitive data!
}

// BAD: Leaking Abstraction
class Database {
  query(sql: string) { // Exposing SQL implementation detail
    // Users shouldn't need to know SQL
  }
}

// BAD: Inheritance Abuse
class Square extends Circle { // Square is NOT a Circle!
  // Wrong "is-a" relationship
}

// BAD: Breaking Polymorphism
class Bird {
  fly() { console.log('Flying'); }
}
class Penguin extends Bird {
  fly() { throw new Error('Cannot fly'); } // Violates substitutability
}
```

---

## Best Practices

### DO
- Use classes to organize related data and behavior
- Encapsulate by making fields private/protected
- Use interfaces for abstraction
- Keep inheritance hierarchies shallow (2-3 levels max)
- Design for polymorphism with interfaces
- Use meaningful class and method names
- Initialize all properties in constructor
- Validate data in setters

### DON'T
- Scatter related data across variables
- Expose internal state without protection
- Create deep inheritance chains
- Use inheritance just for code reuse
- Make everything public
- Create god classes that do everything

---

## Benefits of OOP

- **Modularity**: Code is organized into separate, independent units
- **Reusability**: Classes can be reused across projects
- **Maintainability**: Changes are localized and easier to manage
- **Scalability**: Easy to extend with new features
- **Security**: Encapsulation protects data
- **Code Organization**: Mirrors real-world relationships
- **Team Collaboration**: Clear boundaries between components

---

## When to Use Each Concept

### Use Classes
- **Always** - Foundation of OOP
- Defining structure and behavior
- Creating reusable templates
- Organizing code into logical units

### Use Objects
- **Always** - To work with actual data
- Creating instances from classes
- Representing specific entities
- Managing state and behavior

### Use Encapsulation
- **Always** - It's fundamental to good OOP
- Protect sensitive data (passwords, credit cards)
- Control how data is modified
- Add validation logic

### Use Abstraction
- Creating libraries or frameworks
- Building APIs
- Defining contracts between systems
- Hiding complex algorithms

### Use Inheritance
- Clear "is-a" relationships exist
- Sharing common behavior
- Creating type hierarchies
- **Caution**: Only for 2-3 levels deep

### Use Polymorphism
- Multiple implementations of same behavior
- Strategy pattern implementations
- Plugin architectures
- Type-safe collections of different types

---

## Language Comparison for OOP

### Python Advantages
1. **Simple Syntax**: Clean, readable code
2. **Duck Typing**: Flexible, dynamic typing
3. **Multiple Inheritance**: Supports multiple parent classes
4. **Properties**: Built-in @property decorator
5. **ABC Module**: Abstract base classes
6. **Magic Methods**: `__init__`, `__str__`, etc.
7. **No Compilation**: Run directly

### TypeScript Advantages
1. **Strong Typing**: Catch errors at compile time
2. **Interfaces**: Define contracts explicitly
3. **Access Modifiers**: public, private, protected, readonly
4. **Abstract Classes**: Enforce subclass implementation
5. **Generics**: Type-safe polymorphism
6. **Decorators**: Meta-programming capabilities
7. **Type Guards**: Runtime type checking

---

## Learning Path

**Recommended Order**:
1. **Class** - Understanding blueprints and templates
2. **Object** - Creating and using instances
3. **Encapsulation** - Protecting data
4. **Abstraction** - Understanding interfaces and abstract classes
5. **Inheritance** - Building class hierarchies
6. **Polymorphism** - Flexible, extensible code

---

## Testing Your Understanding

Ask yourself:

1. **Class**: Is my data and behavior organized into well-structured classes?
2. **Object**: Are my objects properly initialized and managed?
3. **Encapsulation**: Are my class internals protected from direct access?
4. **Abstraction**: Can users of my class use it without knowing implementation details?
5. **Inheritance**: Is this truly an "is-a" relationship, not just code reuse?
6. **Polymorphism**: Can I substitute different implementations without breaking code?

---

## Design Principles Connection

OOP concepts support SOLID principles:

- **Class** → Foundation for all SOLID principles
- **Object** → Enables proper instantiation and dependency injection
- **Encapsulation** → Enables Single Responsibility
- **Abstraction** → Enables Dependency Inversion
- **Inheritance** → Must follow Liskov Substitution
- **Polymorphism** → Enables Open/Closed Principle

---

## Additional Resources

- **QUICK_REFERENCE.md** - Condensed cheat sheet
- Each concept folder contains detailed examples
- All examples include explanatory comments
- TypeScript official documentation: https://www.typescriptlang.org/docs/

---

## Code Example Preview

```typescript
// Class and Object
class Car {
  constructor(
    private brand: string,
    private model: string
  ) {}

  drive(): void {
    console.log(`Driving ${this.brand} ${this.model}`);
  }
}

const myCar = new Car('Toyota', 'Camry');
myCar.drive();

// Encapsulation: Private data with controlled access
class BankAccount {
  private balance: number = 0;

  deposit(amount: number): void {
    if (amount > 0) this.balance += amount;
  }

  getBalance(): number {
    return this.balance;
  }
}

// Abstraction: Interface hides implementation
interface PaymentProcessor {
  processPayment(amount: number): void;
}

// Inheritance: Shared behavior
class Animal {
  eat(): void { console.log('Eating'); }
}
class Dog extends Animal {
  bark(): void { console.log('Woof!'); }
}

// Polymorphism: Same interface, different behavior
class CreditCard implements PaymentProcessor {
  processPayment(amount: number) { /* Credit card logic */ }
}
class PayPal implements PaymentProcessor {
  processPayment(amount: number) { /* PayPal logic */ }
}
```

---

## Why Both Languages?

### Python
- Beginner-friendly syntax
- Popular in education, data science, and backend
- Great for learning OOP concepts quickly
- No compilation step needed

### TypeScript
- Strong typing catches OOP design errors early
- Interfaces and abstract classes are first-class citizens
- Access modifiers enforce encapsulation
- Popular in modern web development
- Excellent tooling and IDE support

Both languages demonstrate the same OOP principles with their own idioms!

---

**Happy learning! Master OOP to write clean, maintainable, and scalable code.**
