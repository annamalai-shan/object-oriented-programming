# Encapsulation

## Definition
Encapsulation is the bundling of data (properties) and methods that operate on that data within a single unit (class), while restricting direct access to some of the object's components. It's about hiding the internal state and requiring all interaction to be performed through an object's methods.

## Why It Matters
- **Data Protection**: Prevents unauthorized or invalid modifications
- **Validation**: Control how data is set and retrieved
- **Flexibility**: Internal implementation can change without affecting external code
- **Reduced Coupling**: Other classes don't depend on internal details
- **Better Maintenance**: Changes are localized within the class

## Key Principles

### 1. Data Hiding
Keep internal state private and expose only what's necessary through public methods.

### 2. Controlled Access
Use getters and setters to control how properties are accessed and modified.

### 3. Validation
Validate data before accepting it into the object's state.

### 4. Information Hiding
Hide implementation details; expose only the interface.

## TypeScript Access Modifiers

- **public**: Accessible from anywhere (default)
- **private**: Only accessible within the class
- **protected**: Accessible within the class and subclasses
- **readonly**: Can only be set during initialization

## Real-World Analogy

Think of a car's gas tank:
- You can't directly access the tank to put gas in (private)
- You use the fuel cap opening (public interface)
- The car ensures only proper fuel goes in (validation)
- The internal tank structure can change without affecting how you fill it

## Common Violations

```typescript
// ❌ BAD: Direct property access
class User {
  public email: string;
  public password: string; // Security risk!
}

// ❌ BAD: No validation
class BankAccount {
  public balance: number;
}
account.balance = -1000; // Should not be allowed!

// ❌ BAD: Exposing internal structure
class ShoppingCart {
  public items: Item[]; // Direct array manipulation
}
```

## Best Practices

```typescript
// ✅ GOOD: Private properties with controlled access
class User {
  private email: string;
  private password: string;

  setEmail(email: string): void {
    if (this.isValidEmail(email)) {
      this.email = email;
    }
  }

  private isValidEmail(email: string): boolean {
    return email.includes('@');
  }
}

// ✅ GOOD: Validation in setters
class BankAccount {
  private balance: number = 0;

  deposit(amount: number): void {
    if (amount > 0) {
      this.balance += amount;
    }
  }

  withdraw(amount: number): boolean {
    if (amount > 0 && amount <= this.balance) {
      this.balance -= amount;
      return true;
    }
    return false;
  }

  getBalance(): number {
    return this.balance;
  }
}

// ✅ GOOD: Hiding internal structure
class ShoppingCart {
  private items: Item[] = [];

  addItem(item: Item): void {
    this.items.push(item);
  }

  getItemCount(): number {
    return this.items.length;
  }

  getItems(): readonly Item[] {
    return [...this.items]; // Return copy, not reference
  }
}
```

## Benefits

1. **Security**: Sensitive data stays protected
2. **Integrity**: Data validation ensures correctness
3. **Maintainability**: Internal changes don't break external code
4. **Debugging**: Easier to track where state changes occur
5. **Encapsulation**: Clear boundaries between public API and internal implementation

## When to Use

- **Always** - Encapsulation is a fundamental OOP principle
- Especially when dealing with sensitive data
- When state requires validation
- When you need to maintain invariants
- When you want to log or track property changes

## Related Concepts

- Works hand-in-hand with **Abstraction**
- Enables **Information Hiding**
- Supports **Single Responsibility Principle** (SOLID)
- Foundation for **Data Integrity**
