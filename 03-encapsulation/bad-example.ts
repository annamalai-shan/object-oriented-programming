// BAD: No encapsulation - all properties are public and directly accessible

class BankAccount {
  // ❌ Public properties - anyone can modify directly
  public accountNumber: string;
  public balance: number;
  public pin: string; // Security risk!
  public transactionHistory: string[];

  constructor(accountNumber: string, initialBalance: number, pin: string) {
    this.accountNumber = accountNumber;
    this.balance = initialBalance;
    this.pin = pin;
    this.transactionHistory = [];
  }

  // Method exists but properties can still be modified directly
  displayBalance(): void {
    console.log(`Balance: $${this.balance}`);
  }
}

// Problems in action:

const account = new BankAccount('123456', 1000, '1234');

// ❌ Problem 1: No validation - negative balance allowed
account.balance = -5000;
console.log('Balance set to:', account.balance); // -5000 (invalid!)

// ❌ Problem 2: Security breach - PIN is exposed
console.log('PIN is visible:', account.pin); // '1234' - should never be accessible!

// ❌ Problem 3: Direct manipulation bypasses business logic
account.balance = account.balance + 100; // No transaction record
account.balance = account.balance - 50;  // No validation or logging

// ❌ Problem 4: Transaction history can be tampered with
account.transactionHistory = []; // Erased all history!
account.transactionHistory.push('Fake transaction'); // Fraud!

// ❌ Problem 5: No type checking or validation
account.balance = null as any; // Runtime error waiting to happen

// ❌ Problem 6: Account number can be changed
account.accountNumber = '999999'; // Should be immutable!

console.log('\n--- Problems Summary ---');
console.log('1. Balance can be negative:', account.balance);
console.log('2. PIN is exposed:', account.pin);
console.log('3. No transaction logging');
console.log('4. Transaction history tampered:', account.transactionHistory);
console.log('5. Account number changed:', account.accountNumber);

// ---------------------------------------------------------------------------

// Another example: User class without encapsulation

class User {
  public username: string;
  public email: string;
  public password: string; // ❌ Never expose passwords!
  public age: number;
  public isAdmin: boolean;

  constructor(username: string, email: string, password: string, age: number) {
    this.username = username;
    this.email = email;
    this.password = password;
    this.age = age;
    this.isAdmin = false;
  }
}

const user = new User('john_doe', 'john@example.com', 'secret123', 25);

// ❌ Problem 1: Password is visible
console.log('\nUser password exposed:', user.password);

// ❌ Problem 2: No email validation
user.email = 'invalid-email'; // Should be rejected

// ❌ Problem 3: Age can be invalid
user.age = -5; // Impossible age
user.age = 1000; // Unrealistic age

// ❌ Problem 4: Privilege escalation vulnerability
user.isAdmin = true; // Anyone can make themselves admin!

// ❌ Problem 5: No consistency checks
user.username = ''; // Empty username allowed

console.log('\n--- User Problems Summary ---');
console.log('Password exposed:', user.password);
console.log('Invalid email:', user.email);
console.log('Invalid age:', user.age);
console.log('Unauthorized admin:', user.isAdmin);
console.log('Empty username:', user.username);

// ---------------------------------------------------------------------------

// Real-world consequences:

console.log('\n--- Real-World Impact ---');
console.log('1. Security breaches - sensitive data exposed');
console.log('2. Data corruption - invalid states allowed');
console.log('3. No audit trail - changes happen without logging');
console.log('4. Bugs hard to track - state changes from anywhere');
console.log('5. No validation - garbage in, garbage out');
console.log('6. Privilege escalation - unauthorized access');
console.log('7. Testing nightmare - can\'t control state changes');
console.log('8. Maintenance hell - changes break everything');
