# Polymorphism

## Definition
Polymorphism (Greek: "many forms") is the ability of objects of different types to be accessed through the same interface. It allows a single interface to represent different underlying forms (data types). The same method call can produce different behaviors depending on the object type.

## Why It Matters
- **Flexibility**: Write code that works with multiple types
- **Extensibility**: Add new types without changing existing code
- **Code Reuse**: Single interface, multiple implementations
- **Loose Coupling**: Depend on abstractions, not concrete classes
- **Simplified Code**: Treat different objects uniformly

## Types of Polymorphism

### 1. Compile-Time (Static) Polymorphism
- **Method Overloading**: Same method name, different parameters
- **Operator Overloading**: Not supported in TypeScript/JavaScript

### 2. Runtime (Dynamic) Polymorphism
- **Method Overriding**: Subclass provides different implementation
- **Interface Implementation**: Multiple classes implement same interface
- **Duck Typing**: If it walks like a duck and quacks like a duck...

## Key Concepts

### 1. Substitutability
Any subclass should be substitutable for its parent class.

### 2. Common Interface
Different classes share the same method signatures.

### 3. Different Behavior
Each class implements methods differently.

### 4. Dynamic Dispatch
Method calls resolved at runtime based on actual object type.

## Real-World Analogy

**Universal Remote Control**:
- One remote (interface) works with TV, DVD, Stereo (different types)
- "Power" button (method) works on all, but does different things internally
- TV: turns TV on/off
- DVD: turns DVD player on/off
- Stereo: turns stereo on/off

**Payment Methods**:
- `pay(amount)` works for credit card, PayPal, crypto
- Same interface, different implementations

## TypeScript Polymorphism Patterns

### Interface-Based Polymorphism
```typescript
interface Shape {
  draw(): void;
}

class Circle implements Shape {
  draw() { console.log('Drawing circle'); }
}

class Square implements Shape {
  draw() { console.log('Drawing square'); }
}

// Polymorphic usage
const shapes: Shape[] = [new Circle(), new Square()];
shapes.forEach(s => s.draw()); // Different behavior
```

### Inheritance-Based Polymorphism
```typescript
class Animal {
  makeSound() { console.log('Some sound'); }
}

class Dog extends Animal {
  makeSound() { console.log('Woof'); }
}

class Cat extends Animal {
  makeSound() { console.log('Meow'); }
}

const animals: Animal[] = [new Dog(), new Cat()];
animals.forEach(a => a.makeSound()); // Polymorphic calls
```

## Benefits

1. **Extensibility**: Add new types without modifying existing code
2. **Flexibility**: Single function handles multiple types
3. **Maintainability**: Changes localized to specific classes
4. **Testability**: Easy to mock with different implementations
5. **Code Clarity**: Clean, simple interfaces
6. **Loose Coupling**: Depend on abstractions

## When to Use

- Multiple classes share common behavior with different implementations
- Strategy Pattern (interchangeable algorithms)
- Factory Pattern (creating different types)
- Plugin architectures
- Framework/library design
- Collections of different types

## Polymorphism vs Other Concepts

| Concept | Focus | Example |
|---------|-------|---------|
| **Polymorphism** | Many forms | Shape: Circle, Square, Triangle |
| **Encapsulation** | Data hiding | Private fields, public methods |
| **Abstraction** | Hiding complexity | Interface without implementation |
| **Inheritance** | Code reuse | Dog extends Animal |

## Method Overriding Rules

1. **Same signature**: Name and parameters must match
2. **Same or broader access**: Can't reduce visibility
3. **Same or subtype return**: Covariant returns allowed
4. **Call super**: Optionally use parent implementation

## Common Patterns Using Polymorphism

### 1. Strategy Pattern
```typescript
interface SortStrategy {
  sort(data: number[]): number[];
}

class BubbleSort implements SortStrategy { /*...*/ }
class QuickSort implements SortStrategy { /*...*/ }
```

### 2. Factory Pattern
```typescript
interface Product { use(): void; }

class ConcreteProductA implements Product { /*...*/ }
class ConcreteProductB implements Product { /*...*/ }
```

### 3. Observer Pattern
```typescript
interface Observer {
  update(data: any): void;
}
```

## Design Principles

- **Open/Closed Principle**: Open for extension, closed for modification
- **Liskov Substitution**: Subclasses must be substitutable
- **Dependency Inversion**: Depend on abstractions
- **Interface Segregation**: Many specific interfaces

## Testing Benefits

```typescript
// Real implementation
class RealPaymentProcessor implements PaymentProcessor {
  process(amount: number) { /* API call */ }
}

// Mock for testing
class MockPaymentProcessor implements PaymentProcessor {
  process(amount: number) { return true; }
}

// Same interface - easy to swap
class OrderService {
  constructor(private processor: PaymentProcessor) {}
}
```

## Common Mistakes

```typescript
// ❌ BAD: Type checking defeats polymorphism
function process(shape: Shape) {
  if (shape instanceof Circle) {
    // Handle circle
  } else if (shape instanceof Square) {
    // Handle square
  }
  // Adding new shape requires modifying this function!
}

// ✅ GOOD: Let polymorphism handle it
function process(shape: Shape) {
  shape.draw(); // Each shape knows how to draw itself
}
```

## Runtime vs Compile-Time Polymorphism

| Runtime | Compile-Time |
|---------|--------------|
| Method overriding | Method overloading |
| Resolved at runtime | Resolved at compile-time |
| Inheritance/interfaces | Same class, different signatures |
| More flexible | More performant |

## Duck Typing in TypeScript

```typescript
// If it has draw(), it's drawable
interface Drawable {
  draw(): void;
}

// No need to explicitly implement interface
class Circle {
  draw() { console.log('Circle'); }
}

function render(obj: Drawable) {
  obj.draw();
}

render(new Circle()); // Works!
```

## Best Practices

1. **Program to interfaces**: Not concrete implementations
2. **Keep interfaces focused**: Single responsibility
3. **Use abstract classes**: For shared implementation
4. **Avoid type checking**: Let polymorphism work
5. **Follow LSP**: Subtypes must be substitutable
6. **Shallow hierarchies**: Avoid deep inheritance

## Red Flags (Broken Polymorphism)

- Checking types with `instanceof`
- Long if-else chains checking types
- Type casting everywhere
- Methods throwing "not supported"
- Subclasses radically different from parent

## Related Concepts

- Enables **Strategy Pattern**
- Supports **Open/Closed Principle**
- Requires **Liskov Substitution**
- Works with **Abstraction**
- Enhanced by **Interfaces**

## Real-World Examples

- **Shapes**: Circle, Rectangle, Triangle all implement draw()
- **Animals**: Dog, Cat, Bird all implement makeSound()
- **Payments**: CreditCard, PayPal, Crypto all implement pay()
- **Storage**: LocalStorage, S3, Azure all implement save()
- **Notifications**: Email, SMS, Push all implement send()
