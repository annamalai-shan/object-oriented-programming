# Inheritance

## Definition
Inheritance is a mechanism where a new class (child/subclass/derived class) is created from an existing class (parent/superclass/base class). The child class inherits properties and methods from the parent, allowing code reuse and establishing an "is-a" relationship.

## Why It Matters
- **Code Reuse**: Don't repeat common functionality
- **Hierarchical Classification**: Model real-world relationships
- **Polymorphism**: Enables treating objects of different types uniformly
- **Extensibility**: Build on existing functionality
- **Maintenance**: Fix bugs in one place

## Key Concepts

### 1. "Is-A" Relationship
Inheritance should represent a true "is-a" relationship.
- Dog **is a** Animal ✅
- Car **is a** Vehicle ✅
- Square **is a** Circle ❌ (wrong relationship)

### 2. Single Inheritance
TypeScript/JavaScript supports single inheritance (one parent class).

### 3. Method Overriding
Child classes can override parent methods to provide specific implementation.

### 4. Super Keyword
Access parent class constructor and methods from child class.

### 5. Protected Members
Members accessible in class and subclasses, but not outside.

## TypeScript Inheritance Syntax

```typescript
class Parent {
  protected name: string;

  constructor(name: string) {
    this.name = name;
  }

  greet(): void {
    console.log(`Hello from ${this.name}`);
  }
}

class Child extends Parent {
  constructor(name: string) {
    super(name); // Call parent constructor
  }

  greet(): void {
    super.greet(); // Call parent method
    console.log('Child says hi too!');
  }
}
```

## Real-World Analogy

**Animal Kingdom Hierarchy**:
```
Animal (base)
  ├── Mammal
  │     ├── Dog
  │     ├── Cat
  │     └── Human
  ├── Bird
  │     ├── Eagle
  │     └── Penguin
  └── Fish
        ├── Shark
        └── Goldfish
```

Each level inherits from above and adds specific features.

## When to Use Inheritance

### ✅ Good Use Cases
- Clear "is-a" relationship exists
- Shared behavior across multiple classes
- Natural hierarchies (Vehicle → Car, Shape → Circle)
- Framework/library base classes
- Template Method pattern

### ❌ When NOT to Use
- Just for code reuse (use composition instead)
- No clear "is-a" relationship
- Deep hierarchies (>3 levels)
- Would force inappropriate relationships
- When composition would be more flexible

## Inheritance vs Composition

| Inheritance | Composition |
|-------------|-------------|
| "is-a" relationship | "has-a" relationship |
| Car extends Vehicle | Car has Engine |
| Tightly coupled | Loosely coupled |
| Static at compile-time | Can change at runtime |
| Less flexible | More flexible |
| One parent only | Multiple components |

**Golden Rule**: **Favor composition over inheritance**

## Common Pitfalls

```typescript
// ❌ BAD: Wrong "is-a" relationship
class Square extends Circle {
  // Square is NOT a Circle!
}

// ❌ BAD: Inheriting for code reuse only
class Logger extends Database {
  // Logger is NOT a Database!
  // Just because both need save() doesn't mean inheritance
}

// ❌ BAD: Deep hierarchy
class Vehicle extends Thing extends Object extends Base {
  // Too deep - hard to understand and maintain
}

// ❌ BAD: Violating Liskov Substitution Principle
class Bird {
  fly() { console.log('Flying'); }
}
class Penguin extends Bird {
  fly() { throw new Error('Cannot fly'); }
  // Penguin cannot substitute Bird!
}
```

## Best Practices

```typescript
// ✅ GOOD: Clear "is-a" relationship
class Animal {
  eat() { console.log('Eating'); }
}
class Dog extends Animal {
  bark() { console.log('Woof'); }
}

// ✅ GOOD: Shallow hierarchy
Shape → Circle (2 levels)
Not: Thing → Entity → Shape → 2DShape → Circle (5 levels)

// ✅ GOOD: Use protected for inherited members
class Parent {
  protected data: string; // Accessible to children
}

// ✅ GOOD: Call super in constructor
class Child extends Parent {
  constructor(data: string) {
    super(data); // Always call parent constructor first
  }
}

// ✅ GOOD: Override for specialization
class Vehicle {
  move() { console.log('Moving'); }
}
class Car extends Vehicle {
  move() { console.log('Driving on road'); }
}
```

## Method Overriding Rules

1. **Same signature**: Method name and parameters must match
2. **Call super**: Optionally call parent implementation
3. **Covariant return**: Can return more specific type
4. **Access level**: Cannot reduce visibility (public → private)

## Abstract Classes for Inheritance

```typescript
abstract class Shape {
  abstract calculateArea(): number; // Must implement

  display(): void { // Can have implementation
    console.log(`Area: ${this.calculateArea()}`);
  }
}

class Circle extends Shape {
  constructor(private radius: number) {
    super();
  }

  calculateArea(): number {
    return Math.PI * this.radius ** 2;
  }
}
```

## Inheritance Depth Guidelines

- **1-2 levels**: Ideal
- **3 levels**: Maximum recommended
- **4+ levels**: Refactor to composition

## Benefits

1. **Code Reuse**: Write common code once
2. **Extensibility**: Easy to add new types
3. **Polymorphism**: Treat different types uniformly
4. **Logical Structure**: Models real-world hierarchies
5. **Maintenance**: Changes propagate to children

## Drawbacks

1. **Tight Coupling**: Changes to parent affect all children
2. **Fragile Base Class**: Parent changes can break children
3. **Inflexibility**: Hard to change hierarchy later
4. **Diamond Problem**: (Not in TS, but concept exists)
5. **Over-engineering**: Can create unnecessary complexity

## Testing with Inheritance

```typescript
// Parent tests ensure base functionality
describe('Animal', () => {
  it('should eat', () => {
    const animal = new Animal();
    animal.eat(); // Test base behavior
  });
});

// Child tests ensure inheritance + specific behavior
describe('Dog', () => {
  it('should inherit eat()', () => {
    const dog = new Dog();
    dog.eat(); // Inherited method works
  });

  it('should bark', () => {
    const dog = new Dog();
    dog.bark(); // Specific behavior works
  });
});
```

## Design Patterns Using Inheritance

- **Template Method**: Define algorithm skeleton in parent
- **Factory Method**: Parent declares factory, children implement
- **Strategy**: (Actually better with composition!)
- **Decorator**: Chain of inherited wrappers

## Alternatives to Inheritance

1. **Composition**: Combine objects
2. **Interfaces**: Define contracts without implementation
3. **Mixins**: Share behavior without hierarchy
4. **Delegation**: Forward calls to contained object
5. **Decorators**: Add behavior dynamically

## Related SOLID Principles

- **Liskov Substitution Principle**: Children must be substitutable for parent
- **Open/Closed**: Extend through inheritance, don't modify parent
- **Single Responsibility**: Each class in hierarchy has one responsibility

## Red Flags

- Describing class requires "and" (SRP violation)
- Child overrides most parent methods
- Empty method implementations (throw Error)
- Using inheritance for code reuse without "is-a"
- More than 3 levels deep
- Child classes very different from parent

## Modern Recommendation

**Prefer Composition Over Inheritance**

Instead of:
```typescript
class Logger extends Database {} // Inheritance for code reuse
```

Do:
```typescript
class Logger {
  constructor(private database: Database) {} // Composition
}
```
