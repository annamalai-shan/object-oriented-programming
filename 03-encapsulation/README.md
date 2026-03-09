# Encapsulation

## Definition

**Encapsulation**: The bundling of data (fields) and methods that operate on that data within a single unit (class), while hiding internal implementation details and restricting direct access to some components.

## Key Concepts

- **Data Hiding**: Keep fields private
- **Controlled Access**: Provide public methods (getters/setters)
- **Validation**: Enforce business rules in methods
- **Information Hiding**: Hide implementation details

## Why Encapsulation Matters

1. **Data Protection**: Prevent invalid state
2. **Flexibility**: Change implementation without affecting users
3. **Security**: Hide sensitive data
4. **Maintainability**: Localize changes
5. **Validation**: Enforce business rules

## Java Encapsulation Example

```java
// BAD: No encapsulation
public class BankAccount {
  public double balance; // Anyone can modify!
  public String pin;     // Security breach!
}

// GOOD: Proper encapsulation
public class BankAccount {
  private double balance;  // Hidden
  private String pin;      // Hidden

  public void deposit(double amount) {
    if (amount > 0) {
      balance += amount;
    }
  }

  public boolean withdraw(double amount, String enteredPin) {
    if (!pin.equals(enteredPin)) return false;
    if (amount > balance) return false;
    balance -= amount;
    return true;
  }

  public double getBalance(String enteredPin) {
    if (!pin.equals(enteredPin)) return -1;
    return balance;
  }
}
```

## Access Modifiers in Java

| Modifier | Class | Package | Subclass | World |
|----------|-------|---------|----------|-------|
| **public** | ✓ | ✓ | ✓ | ✓ |
| **protected** | ✓ | ✓ | ✓ | ✗ |
| **default** | ✓ | ✓ | ✗ | ✗ |
| **private** | ✓ | ✗ | ✗ | ✗ |

## Getters and Setters

```java
public class User {
  private String name;
  private int age;

  // Getter - read-only access
  public String getName() {
    return name;
  }

  // Setter - controlled write access with validation
  public void setAge(int age) {
    if (age >= 0 && age <= 150) {
      this.age = age;
    }
  }
}
```

## Best Practices

1. **Make fields private** by default
2. **Provide public methods** for controlled access
3. **Validate input** in setters
4. **Return copies** of mutable objects to prevent external modification
5. **Hide implementation details** from users
6. **Use immutable objects** where appropriate

## Benefits

- **Security**: Sensitive data protected
- **Validation**: Invalid states prevented
- **Flexibility**: Implementation can change without breaking code
- **Debugging**: Easier to track data changes
- **Maintenance**: Changes localized to one place

## Summary

- **Encapsulation** = Data hiding + Controlled access
- Use **private fields** and **public methods**
- **Validate** data in setters
- **Protect** sensitive information
- **Change implementation** without affecting users
