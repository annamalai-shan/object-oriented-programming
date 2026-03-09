# OOP Quick Reference Guide

A condensed cheat sheet for Object-Oriented Programming concepts in TypeScript.

---

## The Four Pillars of OOP

| Pillar | Definition | Key Question | Example |
|--------|-----------|--------------|---------|
| **Encapsulation** | Bundle data and methods, hide internals | Are properties protected? | `private balance: number` |
| **Abstraction** | Hide complexity, show essentials | Can users use it without knowing how? | `interface Database` |
| **Inheritance** | Create classes from existing ones | Is it truly "is-a"? | `Dog extends Animal` |
| **Polymorphism** | Many forms of same interface | Can different types be used uniformly? | `Shape[] = [circle, square]` |

---

## Encapsulation

```typescript
class BankAccount {
  private balance: number = 0;        // ✅ Private

  deposit(amount: number): void {      // ✅ Controlled access
    if (amount > 0) this.balance += amount;
  }

  getBalance(): number {               // ✅ Getter
    return this.balance;
  }
}
```

**Key Points**:
- Make fields `private` or `protected`
- Use getters/setters for controlled access
- Validate in methods, not external code
- Hide implementation details

**Red Flags**: `public password`, direct property access, no validation

---

## Abstraction

```typescript
// ✅ Define WHAT, not HOW
interface Database {
  save(data: any): Promise<void>;
  find(id: string): Promise<any>;
}

// Multiple implementations
class MySQLDatabase implements Database { /*...*/ }
class MongoDatabase implements Database { /*...*/ }

// Use abstraction
class Service {
  constructor(private db: Database) {} // Depends on interface
}
```

**Key Points**:
- Program to interfaces, not implementations
- Hide complex internals
- Use abstract classes for partial implementation
- Depend on abstractions (DIP)

**Red Flags**: Exposing SQL queries, implementation details in interface, no abstraction layer

---

## Inheritance

```typescript
abstract class Animal {
  constructor(protected name: string) {}

  abstract makeSound(): void;  // Must implement

  eat(): void {                // Shared behavior
    console.log('Eating');
  }
}

class Dog extends Animal {
  makeSound(): void {          // Override
    console.log('Woof');
  }

  fetch(): void {              // Extend
    console.log('Fetching');
  }
}
```

**Key Points**:
- True "is-a" relationships only
- Keep hierarchies shallow (1-3 levels max)
- Use `abstract` for enforcing contracts
- Call `super()` in constructor
- **Favor composition over inheritance**

**Red Flags**: Deep hierarchies, inheritance for code reuse only, Square extends Circle

---

## Polymorphism

```typescript
interface Shape {
  getArea(): number;
  draw(): void;
}

class Circle implements Shape { /*...*/ }
class Square implements Shape { /*...*/ }

// ✅ Polymorphic usage
const shapes: Shape[] = [new Circle(), new Square()];
shapes.forEach(s => s.draw()); // Different behavior, same interface
```

**Key Points**:
- Same interface, different implementations
- Avoid `instanceof` and type checking
- Enable Open/Closed Principle
- Use for Strategy Pattern

**Red Flags**: If-else chains checking types, type casting everywhere, switch on type enum

---

## Composition

```typescript
// ✅ "Has-a" relationship
class Car {
  constructor(
    private engine: Engine,      // Inject dependencies
    private wheels: Wheels
  ) {}

  drive(): void {
    this.engine.start();
    this.wheels.rotate();
  }
}
```

**Key Points**:
- **Favor over inheritance**
- Build complex from simple
- Inject dependencies
- Runtime flexibility
- Loose coupling

**When to Use**: When no clear "is-a", need flexibility, avoid deep hierarchies

---

## Class Relationships

| Relationship | Symbol | Meaning | Example | Parts Survive? |
|--------------|--------|---------|---------|----------------|
| **Association** | → | Uses-a | Teacher teaches Student | Yes |
| **Aggregation** | ◇→ | Has-a (weak) | Library has Books | Yes |
| **Composition** | ◆→ | Has-a (strong) | House has Rooms | No |
| **Inheritance** | ──▷ | Is-a | Dog is Animal | N/A |

**Coupling**: Dependency < Association < Aggregation < Composition < Inheritance

**Prefer**: Weaker relationships for flexibility

---

## TypeScript Access Modifiers

| Modifier | Class | Subclass | Outside |
|----------|-------|----------|---------|
| `public` | ✅ | ✅ | ✅ |
| `protected` | ✅ | ✅ | ❌ |
| `private` | ✅ | ❌ | ❌ |
| `readonly` | ✅ (read only) | ✅ (read only) | ✅ (read only) |

---

## Common Patterns

### Strategy Pattern (Polymorphism)
```typescript
interface Strategy {
  execute(): void;
}
class Context {
  constructor(private strategy: Strategy) {}
}
```

### Template Method (Inheritance)
```typescript
abstract class Template {
  execute(): void {
    this.step1();
    this.step2();
  }
  abstract step1(): void;
  abstract step2(): void;
}
```

### Dependency Injection (Composition)
```typescript
class Service {
  constructor(private db: Database) {} // Injected
}
```

---

## SOLID Principles & OOP

| SOLID | OOP Connection |
|-------|---------------|
| **S**RP | Encapsulation - one responsibility |
| **O**CP | Polymorphism - extend, don't modify |
| **L**SP | Inheritance - substitutability |
| **I**SP | Abstraction - focused interfaces |
| **D**IP | Composition - depend on abstractions |

---

## Quick Decision Tree

### Inheritance vs Composition?
```
Is there a true "is-a" relationship?
├─ YES → Is hierarchy shallow (1-2 levels)?
│   ├─ YES → Consider Inheritance
│   └─ NO → Use Composition
└─ NO → Use Composition
```

### Which Relationship?
```
What relationship do you need?
├─ Is it "is-a"? → Inheritance
├─ Just using temporarily? → Association
├─ Has, parts exist independently? → Aggregation
└─ Has, parts owned exclusively? → Composition
```

---

## Code Smells

| Smell | Problem | Solution |
|-------|---------|----------|
| `public password` | No encapsulation | Make private, add methods |
| `if (obj instanceof Type)` | No polymorphism | Use interfaces |
| Deep hierarchy (5+ levels) | Inheritance abuse | Use composition |
| Square extends Circle | Wrong "is-a" | Rethink hierarchy |
| Exposing SQL queries | No abstraction | Create repository interface |
| `new MySQLDatabase()` everywhere | Tight coupling | Inject interface |

---

## Best Practices Checklist

### Encapsulation
- [ ] All sensitive data is private
- [ ] Validation in setters
- [ ] Controlled access through methods
- [ ] No direct property access

### Abstraction
- [ ] Interfaces define contracts
- [ ] Implementation details hidden
- [ ] Depend on abstractions
- [ ] Simple, focused interfaces

### Inheritance
- [ ] True "is-a" relationship
- [ ] Shallow hierarchy (max 3 levels)
- [ ] Subclasses substitutable (LSP)
- [ ] Call super() in constructor

### Polymorphism
- [ ] Same interface, different implementations
- [ ] No instanceof checks
- [ ] Easy to add new types
- [ ] Uniform treatment of objects

### Composition
- [ ] Dependencies injected
- [ ] Loose coupling
- [ ] Runtime flexibility
- [ ] Preferred over inheritance

---

## Common Mistakes

```typescript
// ❌ BAD
class User {
  public password: string; // Exposed!
}

if (shape instanceof Circle) { // Type checking
  // Handle circle
}

class Square extends Circle {} // Wrong "is-a"

class Logger extends Database {} // Inheritance for reuse

// ✅ GOOD
class User {
  private password: string; // Hidden
  setPassword(pwd: string) { /*validate*/ }
}

shapes.forEach(s => s.draw()); // Polymorphism

class Square implements Shape {} // Proper interface

class Logger {
  constructor(private db: Database) {} // Composition
}
```

---

## Testing Guidelines

| Concept | Testing Approach |
|---------|-----------------|
| Encapsulation | Test through public methods |
| Abstraction | Mock interfaces easily |
| Inheritance | Test parent and child separately |
| Polymorphism | Test with different implementations |
| Composition | Inject mocks for dependencies |

---

## Quick Syntax Reference

```typescript
// Class with encapsulation
class MyClass {
  private field: string;
  protected inheritableField: string;
  public publicField: string;

  constructor(field: string) {
    this.field = field;
  }

  public method(): void {}
  protected inheritableMethod(): void {}
  private helperMethod(): void {}
}

// Interface (abstraction)
interface MyInterface {
  method(): void;
}

// Abstract class (partial implementation)
abstract class MyAbstractClass {
  abstract abstractMethod(): void;
  concreteMethod(): void {}
}

// Inheritance
class Child extends Parent {
  constructor() {
    super(); // Call parent constructor
  }

  override method(): void {
    super.method(); // Call parent method
  }
}

// Interface implementation (polymorphism)
class MyClass implements Interface1, Interface2 {
  // Must implement all interface methods
}

// Composition
class Container {
  constructor(
    private component1: Component1,
    private component2: Component2
  ) {}
}
```

---

## Key Takeaways

1. **Encapsulation**: Hide data, expose methods
2. **Abstraction**: Hide complexity, show essentials
3. **Inheritance**: True "is-a" only, keep shallow
4. **Polymorphism**: Same interface, many forms
5. **Composition > Inheritance**: More flexible
6. **Weak coupling**: Prefer loose relationships
7. **SOLID principles**: Guide OOP design
8. **Test-driven**: Design for testability

---

## Resources

- Main README.md for detailed explanations
- Each concept folder for examples
- Run examples: `ts-node [concept]/good-example.ts`
- Compare: bad-example.ts vs good-example.ts

---

**Remember**: Good OOP is about managing complexity, enabling change, and writing maintainable code! 🚀
