# Inheritance

## Definition

**Inheritance**: A mechanism where a new class (subclass/child) inherits properties and methods from an existing class (superclass/parent), enabling code reuse and establishing "is-a" relationships.

## Key Concepts

- **Superclass/Parent**: The class being inherited from
- **Subclass/Child**: The class that inherits
- **extends keyword**: Java keyword for inheritance
- **Method Overriding**: Subclass provides specific implementation
- **super keyword**: Access parent class members

## Why Inheritance Matters

1. **Code Reuse**: Don't repeat common functionality
2. **Hierarchies**: Model real-world relationships
3. **Polymorphism**: Treat subclasses as parent type
4. **Extensibility**: Add features to existing classes
5. **DRY Principle**: Don't Repeat Yourself

## Java Inheritance Example

```java
// Parent class
public class Animal {
  protected String name;

  public Animal(String name) {
    this.name = name;
  }

  public void eat() {
    System.out.println(name + " is eating");
  }
}

// Child class
public class Dog extends Animal {
  public Dog(String name) {
    super(name);  // Call parent constructor
  }

  // Add new method
  public void bark() {
    System.out.println(name + " says Woof!");
  }

  // Override parent method
  @Override
  public void eat() {
    System.out.println(name + " is eating dog food");
  }
}

// Usage
Dog dog = new Dog("Buddy");
dog.eat();   // Uses overridden method
dog.bark();  // Uses own method
```

## Method Overriding

```java
public class Parent {
  public void greet() {
    System.out.println("Hello from Parent");
  }
}

public class Child extends Parent {
  @Override  // Good practice - compiler checks
  public void greet() {
    super.greet();  // Call parent implementation
    System.out.println("Hello from Child");
  }
}
```

## The Liskov Substitution Principle (LSP)

**Rule**: Subclasses should be substitutable for their parent classes without breaking functionality.

```java
// GOOD: Proper "is-a" relationship
Animal animal = new Dog("Buddy");
animal.eat();  // Works correctly

// BAD: Violates LSP
public class Bird {
  public void fly() { }
}

public class Penguin extends Bird {
  @Override
  public void fly() {
    throw new UnsupportedOperationException("Can't fly!");
  }
}
// Penguin breaks the contract of Bird!
```

## Composition Over Inheritance

**Prefer** "has-a" relationships over "is-a" when appropriate.

```java
// BAD: Inheritance for code reuse
public class Logger extends Database {
  // Logger is NOT a Database!
}

// GOOD: Composition
public class Logger {
  private Database database;  // Logger HAS-A Database

  public Logger(Database database) {
    this.database = database;
  }

  public void log(String message) {
    database.save(message);
  }
}
```

## Access in Inheritance

```java
public class Parent {
  public int publicField = 1;      // Accessible everywhere
  protected int protectedField = 2; // Accessible in subclasses
  private int privateField = 3;     // NOT inherited

  protected void protectedMethod() {
    // Accessible in subclasses
  }
}

public class Child extends Parent {
  public void test() {
    System.out.println(publicField);    // ✓ OK
    System.out.println(protectedField); // ✓ OK
    // System.out.println(privateField); // ✗ Error!
  }
}
```

## Best Practices

1. **Use inheritance for "is-a" relationships only**
2. **Keep hierarchies shallow** (2-3 levels max)
3. **Prefer composition over inheritance**
4. **Follow Liskov Substitution Principle**
5. **Use @Override annotation**
6. **Don't inherit just for code reuse**
7. **Make classes final** if not designed for inheritance

## When to Use Inheritance

✅ **USE when:**
- Clear "is-a" relationship exists
- Subclass is truly a specialized version
- Shared behavior makes sense for all subclasses

❌ **DON'T USE when:**
- Just want to reuse code (use composition)
- Relationship might change
- Creating deep hierarchies

## Common Pitfalls

```java
// BAD: Wrong relationship
public class Square extends Rectangle {
  // Square is NOT a Rectangle (LSP violation)
}

// BAD: Deep hierarchy
public class A { }
public class B extends A { }
public class C extends B { }
public class D extends C { }
public class E extends D { }  // Too deep!

// GOOD: Shallow hierarchy
public abstract class Shape { }
public class Circle extends Shape { }
public class Rectangle extends Shape { }
```

## Multiple Inheritance

Java doesn't support multiple class inheritance, but allows multiple interface implementation:

```java
public interface Flyable {
  void fly();
}

public interface Swimmable {
  void swim();
}

// Can implement multiple interfaces
public class Duck extends Animal implements Flyable, Swimmable {
  public void fly() { }
  public void swim() { }
}
```

## Summary

- **Inheritance** enables code reuse through "is-a" relationships
- Use **extends** keyword for class inheritance
- Use **super** to access parent members
- **Override** methods with @Override annotation
- Follow **Liskov Substitution Principle**
- **Prefer composition** over inheritance when appropriate
- Keep hierarchies **shallow** (2-3 levels max)
- Java supports **single class inheritance**, **multiple interface implementation**
