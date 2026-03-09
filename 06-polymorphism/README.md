# Polymorphism

## Definition

**Polymorphism**: The ability of objects of different types to be treated as objects of a common parent type, allowing the same method call to behave differently based on the actual object type. "Poly" = many, "morph" = forms.

## Key Concepts

- **Compile-time Polymorphism**: Method overloading
- **Runtime Polymorphism**: Method overriding
- **Interfaces**: Define common contract
- **Substitutability**: Use subclass where superclass expected
- **Dynamic Binding**: Method resolution at runtime

## Why Polymorphism Matters

1. **Flexibility**: Write code that works with multiple types
2. **Extensibility**: Add new types without changing existing code
3. **Maintainability**: No type checking or switch statements
4. **Open/Closed Principle**: Open for extension, closed for modification
5. **Cleaner Code**: Eliminate conditional logic

## Runtime Polymorphism (Method Overriding)

```java
public interface Shape {
  double getArea();
  void draw();
}

public class Circle implements Shape {
  private double radius;

  public Circle(double radius) {
    this.radius = radius;
  }

  @Override
  public double getArea() {
    return Math.PI * radius * radius;
  }

  @Override
  public void draw() {
    System.out.println("Drawing circle");
  }
}

public class Rectangle implements Shape {
  private double width, height;

  public Rectangle(double width, double height) {
    this.width = width;
    this.height = height;
  }

  @Override
  public double getArea() {
    return width * height;
  }

  @Override
  public void draw() {
    System.out.println("Drawing rectangle");
  }
}

// Polymorphic usage
Shape[] shapes = {new Circle(5), new Rectangle(4, 6)};
for (Shape shape : shapes) {
  shape.draw();  // Different behavior for each shape!
}
```

## Compile-time Polymorphism (Method Overloading)

```java
public class Calculator {
  // Same method name, different parameters
  public int add(int a, int b) {
    return a + b;
  }

  public double add(double a, double b) {
    return a + b;
  }

  public int add(int a, int b, int c) {
    return a + b + c;
  }
}

Calculator calc = new Calculator();
calc.add(5, 3);        // Calls int version
calc.add(5.5, 3.2);    // Calls double version
calc.add(1, 2, 3);     // Calls three-parameter version
```

## Polymorphism with Inheritance

```java
public abstract class Animal {
  protected String name;

  public Animal(String name) {
    this.name = name;
  }

  public abstract void makeSound();
}

public class Dog extends Animal {
  public Dog(String name) {
    super(name);
  }

  @Override
  public void makeSound() {
    System.out.println(name + " says Woof!");
  }
}

public class Cat extends Animal {
  public Cat(String name) {
    super(name);
  }

  @Override
  public void makeSound() {
    System.out.println(name + " says Meow!");
  }
}

// Polymorphic method
public void makeAnimalSpeak(Animal animal) {
  animal.makeSound();  // Calls appropriate method
}

makeAnimalSpeak(new Dog("Buddy"));  // Woof!
makeAnimalSpeak(new Cat("Whiskers")); // Meow!
```

## Bad Practice vs Good Practice

```java
// BAD: Type checking with instanceof
public void processShape(Shape shape) {
  if (shape instanceof Circle) {
    Circle circle = (Circle) shape;
    // Circle-specific code
  } else if (shape instanceof Rectangle) {
    Rectangle rect = (Rectangle) shape;
    // Rectangle-specific code
  }
}

// GOOD: Polymorphism
public void processShape(Shape shape) {
  shape.draw();  // Polymorphic call
  double area = shape.getArea();
  System.out.println("Area: " + area);
}
```

## Collections with Polymorphism

```java
List<Animal> animals = new ArrayList<>();
animals.add(new Dog("Buddy"));
animals.add(new Cat("Whiskers"));
animals.add(new Dog("Max"));

// Process all polymorphically
for (Animal animal : animals) {
  animal.makeSound();
}
```

## Strategy Pattern Example

```java
public interface PaymentStrategy {
  void pay(double amount);
}

public class CreditCard implements PaymentStrategy {
  public void pay(double amount) {
    System.out.println("Paid $" + amount + " with credit card");
  }
}

public class PayPal implements PaymentStrategy {
  public void pay(double amount) {
    System.out.println("Paid $" + amount + " with PayPal");
  }
}

public class ShoppingCart {
  private PaymentStrategy paymentStrategy;

  public void setPaymentStrategy(PaymentStrategy strategy) {
    this.paymentStrategy = strategy;
  }

  public void checkout(double amount) {
    paymentStrategy.pay(amount);  // Polymorphic!
  }
}

// Switch payment methods at runtime
ShoppingCart cart = new ShoppingCart();
cart.setPaymentStrategy(new CreditCard());
cart.checkout(100);

cart.setPaymentStrategy(new PayPal());
cart.checkout(200);
```

## Benefits

1. **No type checking**: Eliminate if/instanceof chains
2. **Extensible**: Add new types without modifying existing code
3. **Maintainable**: Changes localized to specific classes
4. **Testable**: Easy to mock interfaces
5. **Flexible**: Change behavior at runtime

## Best Practices

1. **Program to interfaces**, not implementations
2. **Avoid type checking** (instanceof, switch on type)
3. **Use method overriding** for runtime polymorphism
4. **Follow Open/Closed Principle**
5. **Keep interfaces focused** and cohesive
6. **Use abstract classes** for shared behavior

## Common Patterns

- **Strategy Pattern**: Interchangeable algorithms
- **Factory Pattern**: Create objects polymorphically
- **Observer Pattern**: Notify multiple subscribers
- **Template Method**: Define algorithm skeleton

## Summary

- **Polymorphism** = Many forms of the same interface
- **Runtime polymorphism** via method overriding
- **Compile-time polymorphism** via method overloading
- Use **interfaces** and **abstract classes** for contracts
- **Eliminate type checking** with polymorphic design
- **Open/Closed Principle**: Add types without changing code
- Enables **flexible, extensible** designs
