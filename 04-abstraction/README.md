# Abstraction

## Definition
Abstraction is the process of hiding complex implementation details and showing only the essential features of an object. It focuses on WHAT an object does rather than HOW it does it. Abstraction creates a simple interface for complex systems.

## Why It Matters
- **Reduces Complexity**: Users don't need to understand internal workings
- **Separation of Concerns**: Interface separate from implementation
- **Flexibility**: Implementation can change without affecting users
- **Focus**: Users focus on what they need, not how it works
- **Maintainability**: Changes to implementation don't break external code

## Key Concepts

### 1. Abstract Classes
Classes that cannot be instantiated and may contain abstract methods that must be implemented by subclasses.

### 2. Interfaces
Contracts that define what methods a class must implement, without specifying how.

### 3. Implementation Hiding
Internal details are hidden; only necessary methods are exposed.

### 4. Contract Definition
Defines WHAT must be done, not HOW to do it.

## Abstraction vs Encapsulation

| Abstraction | Encapsulation |
|-------------|---------------|
| Hides complexity | Hides data |
| Focuses on design (what) | Focuses on implementation (how) |
| Uses abstract classes/interfaces | Uses access modifiers |
| Solves problems at design level | Solves problems at implementation level |

## Real-World Analogy

Think of driving a car:
- **Abstraction**: You have a simple interface (steering wheel, pedals, gear shift)
- **Implementation**: You don't need to know about engine combustion, transmission mechanics, or fuel injection
- **Interface**: start(), accelerate(), brake(), steer()
- **Hidden Complexity**: Thousands of parts working together

Another example - a coffee machine:
- **Interface**: Insert pod → Press button → Get coffee
- **Hidden**: Water heating, pressure pumping, brewing process

## TypeScript Tools for Abstraction

### 1. Abstract Classes
```typescript
abstract class Shape {
  abstract calculateArea(): number; // Must be implemented

  describe(): void { // Can have implementation
    console.log('This is a shape');
  }
}
```

### 2. Interfaces
```typescript
interface Drawable {
  draw(): void;
}
```

### 3. Type Aliases
```typescript
type PaymentMethod = {
  processPayment(amount: number): Promise<boolean>;
}
```

## Common Violations

```typescript
// ❌ BAD: No abstraction - exposing implementation
class DatabaseConnection {
  public sqlQuery: string; // Exposing SQL implementation
  public connectionString: string;

  executeRawSQL(sql: string) {
    // Users need to know SQL
  }
}

// ❌ BAD: Tight coupling to concrete implementation
class OrderService {
  private mysql = new MySQLDatabase(); // No abstraction layer

  saveOrder(order: Order) {
    this.mysql.query('INSERT INTO...'); // Directly coupled to MySQL
  }
}
```

## Best Practices

```typescript
// ✅ GOOD: Abstract interface
interface Database {
  save(data: any): Promise<void>;
  find(id: string): Promise<any>;
  // Users don't know if it's MySQL, MongoDB, or PostgreSQL
}

// ✅ GOOD: Multiple implementations of same abstraction
class MySQLDatabase implements Database {
  async save(data: any): Promise<void> {
    // MySQL-specific implementation
  }

  async find(id: string): Promise<any> {
    // MySQL-specific implementation
  }
}

class MongoDatabase implements Database {
  async save(data: any): Promise<void> {
    // MongoDB-specific implementation
  }

  async find(id: string): Promise<any> {
    // MongoDB-specific implementation
  }
}

// ✅ GOOD: Service depends on abstraction, not concrete class
class OrderService {
  constructor(private database: Database) {} // Abstraction!

  async saveOrder(order: Order): Promise<void> {
    await this.database.save(order);
    // Doesn't care if it's MySQL or MongoDB
  }
}
```

## Levels of Abstraction

### High-Level Abstraction
```typescript
// Simple, user-friendly interface
emailService.send('user@example.com', 'Hello');
```

### Low-Level Implementation
```typescript
// Complex internal details
- Establish SMTP connection
- Authenticate with server
- Format MIME message
- Handle attachments
- Retry on failure
- Log transaction
- Close connection
```

## Benefits

1. **Simplicity**: Complex systems become easy to use
2. **Flexibility**: Swap implementations without changing users
3. **Maintenance**: Implementation changes don't affect interface
4. **Testing**: Easy to mock abstract interfaces
5. **Code Reuse**: Multiple implementations of same interface
6. **Design Clarity**: Clear contracts between components

## When to Use

- Creating APIs or libraries
- Building plugin systems
- Designing frameworks
- Defining system boundaries
- Working with multiple implementations
- Hiding complex algorithms
- Decoupling components

## Design Patterns Using Abstraction

- **Strategy Pattern**: Define family of algorithms with same interface
- **Factory Pattern**: Create objects through abstract interface
- **Repository Pattern**: Abstract data access layer
- **Adapter Pattern**: Adapt interfaces to work together
- **Template Method**: Define algorithm skeleton in abstract class

## Red Flags (Missing Abstraction)

- Users need to know implementation details to use your code
- Changing database requires changing all services
- Testing requires real database, email server, etc.
- If-else chains checking concrete types
- Exposing SQL queries, file paths, or connection strings
- Hard-coded dependencies (new ConcreteClass())

## Abstraction Principles

1. **Program to an interface, not an implementation**
2. **Depend on abstractions, not concretions** (Dependency Inversion Principle)
3. **Keep interfaces simple and focused**
4. **Hide implementation details**
5. **Expose only what's necessary**

## Testing Benefits

```typescript
// Without abstraction - hard to test
class Service {
  private db = new RealDatabase(); // Always uses real DB

  save(data: any) {
    this.db.query('INSERT...'); // Requires real DB in tests
  }
}

// With abstraction - easy to test
class Service {
  constructor(private db: Database) {} // Abstract!

  save(data: any) {
    this.db.save(data);
  }
}

// In tests:
const mockDb = new MockDatabase(); // Test implementation
const service = new Service(mockDb);
```

## Related Concepts

- Works with **Dependency Inversion Principle** (SOLID)
- Enables **Polymorphism**
- Complements **Encapsulation**
- Foundation for **Design Patterns**
- Supports **Open/Closed Principle**
