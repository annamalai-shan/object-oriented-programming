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

## Java Class Syntax

```java
public class ClassName {
  // Properties (fields)
  private String propertyName;
  private int anotherProperty;

  // Constructor
  public ClassName(String propertyName, int anotherProperty) {
    this.propertyName = propertyName;
    this.anotherProperty = anotherProperty;
  }

  // Methods
  public void methodName() {
    // Method body
  }

  // Static members
  public static String staticProperty = "value";

  public static void staticMethod() {
    // Static method body
  }
}

// Creating objects (instantiation)
ClassName obj1 = new ClassName("value", 10);
ClassName obj2 = new ClassName("value2", 20);
```

## Components of a Class

### 1. Properties (Fields/Attributes)
Variables that hold data for each object.

```java
public class Person {
  private String name;
  private int age;
  private String email;
}
```

### 2. Constructor
Special method called when creating an object. Initializes properties.

```java
public class Person {
  private String name;
  private int age;

  public Person(String name, int age) {
    this.name = name;
    this.age = age;
  }
}
```

### 3. Methods
Functions that define what objects can do.

```java
public class Person {
  private String name;

  public void greet() {
    System.out.println("Hello, I'm " + name);
  }
}
```

### 4. Static Members
Belong to the class itself, not to instances. Accessed via class name.

```java
public class MathUtils {
  public static final double PI = 3.14159;

  public static double square(double x) {
    return x * x;
  }
}

System.out.println(MathUtils.PI); // Access without creating object
System.out.println(MathUtils.square(5)); // Call without creating object
```

## The `this` Keyword

`this` refers to the current object instance.

```java
public class Car {
  private String brand;

  public Car(String brand) {
    this.brand = brand; // 'this' refers to the current object
  }

  public void display() {
    System.out.println(this.brand); // Access current object's property
  }
}
```

## Instance Members vs Static Members

### Instance Members
- Belong to each object
- Accessed through object reference
- Each object has its own copy
- Use `this` to access

```java
public class Counter {
  private int count = 0; // Instance property

  public void increment() { // Instance method
    this.count++;
  }
}

Counter counter1 = new Counter();
Counter counter2 = new Counter();
counter1.increment(); // counter1.count = 1
counter2.increment(); // counter2.count = 1 (separate)
```

### Static Members
- Belong to the class itself
- Accessed through class name
- Shared across all instances
- Cannot use `this` to access instance members

```java
public class Counter {
  private static int totalCounters = 0; // Static property

  public Counter() {
    Counter.totalCounters++; // Access via class name
  }

  public static int getTotalCounters() { // Static method
    return Counter.totalCounters;
  }
}

Counter c1 = new Counter();
Counter c2 = new Counter();
System.out.println(Counter.getTotalCounters()); // 2 (shared)
```

## Access Modifiers

Control visibility of class members:

```java
public class BankAccount {
  public String accountNumber;     // Accessible everywhere
  private double balance;          // Only within class
  protected String[] transactionLog; // Within class and subclasses

  public BankAccount(String accountNumber, double balance) {
    this.accountNumber = accountNumber;
    this.balance = balance;
    this.transactionLog = new String[100];
  }
}
```

## Default Values

Properties can have default values:

```java
public class User {
  private String name;
  private boolean isActive = true; // Default value
  private int loginCount = 0;      // Default value

  public User(String name) {
    this.name = name;
  }
}
```

## Real-World Examples

### Example 1: Car Class
```java
public class Car {
  private String brand;
  private String model;
  private int year;
  private double mileage;

  public Car(String brand, String model, int year) {
    this.brand = brand;
    this.model = model;
    this.year = year;
    this.mileage = 0;
  }

  public void drive(double distance) {
    this.mileage += distance;
    System.out.println("Drove " + distance + " miles");
  }

  public double getMileage() {
    return this.mileage;
  }
}
```

### Example 2: Student Class
```java
public class Student {
  private static int totalStudents = 0;

  private String name;
  private String id;
  private double grade;

  public Student(String name, String id, double grade) {
    this.name = name;
    this.id = id;
    this.grade = grade;
    Student.totalStudents++;
  }

  public void study() {
    System.out.println(this.name + " is studying");
  }

  public static int getTotalStudents() {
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

```java
// BAD: Not initializing properties
public class User {
  private String name;
  private String email;
  // Constructor doesn't initialize - will be null
}

// GOOD: Initialize in constructor
public class User {
  private String name;
  private String email;

  public User(String name, String email) {
    this.name = name;
    this.email = email;
  }
}

// BAD: Too many responsibilities
public class GodClass {
  // Database operations
  // Email sending
  // File handling
  // Payment processing
  // ... (too much!)
}

// GOOD: Single responsibility
public class UserRepository {
  // Only database operations for users
}

public class EmailService {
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
- **Access Modifiers**: Control visibility of members (public, private, protected)
