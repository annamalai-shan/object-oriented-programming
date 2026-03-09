# Object-Oriented Programming (OOP)

A comprehensive guide to Object-Oriented Programming concepts with practical examples in **Java**.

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
│   ├── README.md          # Class concept explanation
│   ├── bad-example.java   # Java anti-patterns
│   └── GoodExample.java   # Java proper implementation
├── 02-object/
│   ├── BadExample.java
│   └── GoodExample.java
├── 03-encapsulation/
│   ├── README.md
│   ├── bad-example.java
│   └── good-example.java
├── 04-abstraction/
│   ├── README.md
│   ├── bad-example.java
│   └── good-example.java
├── 05-inheritance/
│   ├── README.md
│   ├── bad-example.java
│   └── good-example.java
├── 06-polymorphism/
│   ├── README.md
│   ├── bad-example.java
│   └── good-example.java
├── QUICK_REFERENCE.md     # Quick lookup guide
└── README.md              # This file
```

## How to Use This Guide

1. **Start with the concept folder** - Read the README to understand the principle
2. **Study bad-example.java** - Learn what NOT to do and why
3. **Study GoodExample.java** - See the proper implementation
4. **Run the examples** - Execute the code to see it in action

## Running the Examples

### Java Examples

```bash
# Java 8+ required (no additional dependencies needed)

# Compile and run examples
javac 01-class/bad-example.java && java -cp 01-class BadExample
javac 01-class/GoodExample.java && java -cp 01-class GoodExample

javac 02-object/BadExample.java && java -cp 02-object BadExample
javac 02-object/GoodExample.java && java -cp 02-object GoodExample

javac 03-encapsulation/bad-example.java && java -cp 03-encapsulation BadExample
javac 03-encapsulation/good-example.java && java -cp 03-encapsulation GoodExample

javac 04-abstraction/bad-example.java && java -cp 04-abstraction BadExample
javac 04-abstraction/good-example.java && java -cp 04-abstraction GoodExample

javac 05-inheritance/bad-example.java && java -cp 05-inheritance BadExample
javac 05-inheritance/good-example.java && java -cp 05-inheritance GoodExample

javac 06-polymorphism/bad-example.java && java -cp 06-polymorphism BadExample
javac 06-polymorphism/good-example.java && java -cp 06-polymorphism GoodExample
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
| **Object** | Are instances created from class? | `Car myCar = new Car()` |
| **Encapsulation** | Is internal state protected? | Private fields with public getters/setters |
| **Abstraction** | Are complex details hidden? | Abstract classes/interfaces hiding implementation |
| **Inheritance** | Does it create an "is-a" relationship? | `class Dog extends Animal` |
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

```java
// BAD: Not using classes
String userName = "John";
int userAge = 25;
// Data scattered everywhere

// BAD: Breaking Encapsulation
class User {
  public String password; // Never expose sensitive data!
}

// BAD: Leaking Abstraction
class Database {
  public void query(String sql) { // Exposing SQL implementation detail
    // Users shouldn't need to know SQL
  }
}

// BAD: Inheritance Abuse
class Square extends Circle { // Square is NOT a Circle!
  // Wrong "is-a" relationship
}

// BAD: Breaking Polymorphism
class Bird {
  public void fly() { System.out.println("Flying"); }
}
class Penguin extends Bird {
  public void fly() { throw new UnsupportedOperationException("Cannot fly"); } // Violates substitutability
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

## Java for OOP

### Java Advantages
1. **Strong Typing**: Catch errors at compile time
2. **Interfaces**: Define contracts explicitly with clear syntax
3. **Access Modifiers**: public, private, protected, default
4. **Abstract Classes**: Enforce subclass implementation
5. **Generics**: Type-safe polymorphism
6. **Rich Standard Library**: Extensive built-in functionality
7. **Platform Independent**: Write once, run anywhere (JVM)
8. **Industry Standard**: Widely used in enterprise applications
9. **Excellent Tooling**: IDEs like IntelliJ IDEA, Eclipse
10. **Strong OOP Foundation**: Designed with OOP principles from the ground up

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
- Java official documentation: https://docs.oracle.com/javase/tutorial/java/
- Effective Java by Joshua Bloch (recommended reading)

---

## Code Example Preview

```java
// Class and Object
class Car {
  private String brand;
  private String model;

  public Car(String brand, String model) {
    this.brand = brand;
    this.model = model;
  }

  public void drive() {
    System.out.println("Driving " + brand + " " + model);
  }
}

Car myCar = new Car("Toyota", "Camry");
myCar.drive();

// Encapsulation: Private data with controlled access
class BankAccount {
  private double balance = 0;

  public void deposit(double amount) {
    if (amount > 0) balance += amount;
  }

  public double getBalance() {
    return balance;
  }
}

// Abstraction: Interface hides implementation
interface PaymentProcessor {
  void processPayment(double amount);
}

// Inheritance: Shared behavior
class Animal {
  public void eat() { System.out.println("Eating"); }
}
class Dog extends Animal {
  public void bark() { System.out.println("Woof!"); }
}

// Polymorphism: Same interface, different behavior
class CreditCard implements PaymentProcessor {
  public void processPayment(double amount) { /* Credit card logic */ }
}
class PayPal implements PaymentProcessor {
  public void processPayment(double amount) { /* PayPal logic */ }
}
```

---

## Why Java?

### Perfect for Learning OOP
- **OOP-First Language**: Java was designed from the ground up with OOP principles
- **Explicit and Clear**: Everything must be declared, making concepts more visible
- **Strong Type Safety**: Catch OOP design mistakes at compile time
- **Industry Standard**: Most widely used language in enterprise and Android development
- **Comprehensive**: All OOP features (classes, interfaces, abstract classes, inheritance, polymorphism)
- **Excellent Learning Resources**: Vast ecosystem of tutorials, documentation, and community support
- **Professional Skills**: Learning Java OOP directly translates to job-ready skills

### Java's OOP Strengths
- **Interfaces**: First-class support for defining contracts
- **Abstract Classes**: Clear separation of interface and partial implementation
- **Encapsulation**: Strong access modifiers (public, private, protected)
- **Inheritance**: Single class inheritance with multiple interface implementation
- **Polymorphism**: Method overloading and overriding with clear syntax
- **Static Typing**: Prevents many OOP design errors before runtime

---

**Happy learning! Master OOP with Java to write clean, maintainable, and scalable code.**
