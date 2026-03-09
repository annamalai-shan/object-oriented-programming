# Abstraction

## Definition

**Abstraction**: The practice of hiding complex implementation details and showing only the essential features of an object. It focuses on what an object does rather than how it does it.

## Key Concepts

- **Interfaces**: Define what an object can do
- **Abstract Classes**: Partial implementations with abstract methods
- **Implementation Hiding**: Hide the "how", show the "what"
- **Simplification**: Provide simple interfaces for complex systems

## Why Abstraction Matters

1. **Reduces Complexity**: Users don't need to understand internals
2. **Loose Coupling**: Implementation can change without affecting users
3. **Easier to Use**: Simple interface for complex functionality
4. **Maintainability**: Changes isolated to implementation
5. **Flexibility**: Easy to swap implementations

## Java Abstraction with Interfaces

```java
// Define contract
public interface PaymentProcessor {
  boolean processPayment(double amount);
}

// Different implementations
public class CreditCard implements PaymentProcessor {
  public boolean processPayment(double amount) {
    // Credit card logic hidden
    return true;
  }
}

public class PayPal implements PaymentProcessor {
  public boolean processPayment(double amount) {
    // PayPal logic hidden
    return true;
  }
}

// Use without knowing implementation
public class Checkout {
  public void pay(PaymentProcessor processor, double amount) {
    processor.processPayment(amount);
  }
}
```

## Abstract Classes

```java
public abstract class Shape {
  protected String color;

  public Shape(String color) {
    this.color = color;
  }

  // Abstract method - must be implemented by subclasses
  public abstract double getArea();

  // Concrete method - shared implementation
  public void display() {
    System.out.println(color + " shape with area: " + getArea());
  }
}

public class Circle extends Shape {
  private double radius;

  public Circle(String color, double radius) {
    super(color);
    this.radius = radius;
  }

  @Override
  public double getArea() {
    return Math.PI * radius * radius;
  }
}
```

## Interfaces vs Abstract Classes

| Feature | Interface | Abstract Class |
|---------|-----------|----------------|
| **Methods** | Abstract (default until Java 8) | Abstract and concrete |
| **Fields** | public static final only | Any access modifier |
| **Constructor** | No | Yes |
| **Multiple Inheritance** | Yes (implements multiple) | No (extends one) |
| **When to Use** | Define contract | Share common code |

## Real-World Example

```java
// High-level abstraction
public class Car {
  private Engine engine;  // Implementation hidden

  public void start() {
    engine.ignite();
    engine.startFuelPump();
    engine.initialize();
    System.out.println("Car started");
  }

  public void stop() {
    engine.shutdown();
    System.out.println("Car stopped");
  }

  // User doesn't need to know engine internals!
}
```

## Best Practices

1. **Define interfaces** for contracts
2. **Use abstract classes** for shared implementation
3. **Hide implementation details** behind interfaces
4. **Keep interfaces focused** (Interface Segregation)
5. **Program to interfaces**, not implementations
6. **Create simple APIs** for complex systems

## Benefits

- **Simplicity**: Easy-to-use interfaces
- **Flexibility**: Easy to change implementations
- **Maintainability**: Implementation changes don't affect users
- **Testability**: Easy to mock interfaces
- **Extensibility**: Easy to add new implementations

## Common Patterns

- **Strategy Pattern**: Different algorithms via interfaces
- **Factory Pattern**: Create objects without exposing creation logic
- **Template Method**: Define algorithm skeleton in abstract class

## Summary

- **Abstraction** = Hiding complexity + Showing essentials
- Use **interfaces** to define contracts
- Use **abstract classes** for partial implementations
- **Hide implementation details** from users
- **Create simple interfaces** for complex systems
- **Program to interfaces**, not concrete classes
