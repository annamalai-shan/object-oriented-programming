# Object

## Definition

**Object**: A concrete instance created from a class blueprint, with actual values. Objects are the fundamental building blocks of object-oriented programs.

## Key Concepts

- **Instance**: A specific realization of a class
- **State**: The current values of an object's properties
- **Behavior**: The methods an object can perform
- **Identity**: Each object is unique, even with identical values

## Creating Objects in Java

```java
// Define a class
public class Car {
  private String brand;
  private String model;

  public Car(String brand, String model) {
    this.brand = brand;
    this.model = model;
  }
}

// Create objects (instances)
Car car1 = new Car("Toyota", "Camry");
Car car2 = new Car("Honda", "Civic");
// car1 and car2 are separate objects
```

## Objects vs Classes

| Aspect | Class | Object |
|--------|-------|--------|
| **What** | Blueprint/template | Concrete instance |
| **When** | Defined once | Created many times |
| **Memory** | No memory allocation | Allocates memory |
| **Example** | `class Car { }` | `Car myCar = new Car()` |

## Benefits of Using Objects

1. **Encapsulation**: Group related data and behavior
2. **Reusability**: Create multiple instances from one class
3. **Modularity**: Objects are self-contained units
4. **State Management**: Each object maintains its own state
5. **Real-World Modeling**: Objects represent real entities

## Best Practices

- **Always initialize objects properly** using constructors
- **Group related data** into objects rather than scattered variables
- **Add behavior to objects** through methods, not just data
- **Manage object relationships** explicitly
- **Use meaningful variable names** for object references

## Common Mistakes

```java
// BAD: Not using objects - scattered data
String user1Name = "Alice";
int user1Age = 25;
String user2Name = "Bob";
int user2Age = 30;

// GOOD: Using objects
public class User {
  private String name;
  private int age;

  public User(String name, int age) {
    this.name = name;
    this.age = age;
  }
}

User user1 = new User("Alice", 25);
User user2 = new User("Bob", 30);
```

## Working with Multiple Objects

```java
// Collections of objects
List<Car> cars = new ArrayList<>();
cars.add(new Car("Toyota", "Camry"));
cars.add(new Car("Honda", "Civic"));
cars.add(new Car("Ford", "Mustang"));

// Process all objects
for (Car car : cars) {
  car.display();
}
```

## Summary

- **Objects** are instances created from classes
- Each object has its own **state** and **identity**
- Objects **encapsulate** data and behavior together
- Use objects to **model real-world entities**
- Proper object usage leads to **cleaner, more maintainable code**
