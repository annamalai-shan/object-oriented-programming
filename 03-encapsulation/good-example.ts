// GOOD: Proper encapsulation with private properties and controlled access

class BankAccount {
  // ✅ Private properties - cannot be accessed directly
  private readonly accountNumber: string; // Immutable
  private balance: number;
  private pin: string; // Hidden for security
  private transactionHistory: Transaction[];

  constructor(accountNumber: string, initialBalance: number, pin: string) {
    if (initialBalance < 0) {
      throw new Error('Initial balance cannot be negative');
    }
    if (!this.isValidPin(pin)) {
      throw new Error('PIN must be 4 digits');
    }

    this.accountNumber = accountNumber;
    this.balance = initialBalance;
    this.pin = pin;
    this.transactionHistory = [];
    this.addTransaction('Account opened', initialBalance);
  }

  // ✅ Public method with validation
  deposit(amount: number): void {
    if (amount <= 0) {
      throw new Error('Deposit amount must be positive');
    }
    this.balance += amount;
    this.addTransaction('Deposit', amount);
    console.log(`Deposited $${amount}. New balance: $${this.balance}`);
  }

  // ✅ Public method with business logic and validation
  withdraw(amount: number, enteredPin: string): boolean {
    if (!this.verifyPin(enteredPin)) {
      console.log('Invalid PIN');
      return false;
    }
    if (amount <= 0) {
      console.log('Withdrawal amount must be positive');
      return false;
    }
    if (amount > this.balance) {
      console.log('Insufficient funds');
      return false;
    }

    this.balance -= amount;
    this.addTransaction('Withdrawal', -amount);
    console.log(`Withdrew $${amount}. New balance: $${this.balance}`);
    return true;
  }

  // ✅ Controlled read-only access
  getBalance(enteredPin: string): number | null {
    if (!this.verifyPin(enteredPin)) {
      console.log('Invalid PIN - access denied');
      return null;
    }
    return this.balance;
  }

  // ✅ Return copy to prevent external modification
  getTransactionHistory(enteredPin: string): readonly Transaction[] | null {
    if (!this.verifyPin(enteredPin)) {
      console.log('Invalid PIN - access denied');
      return null;
    }
    // Return readonly copy to prevent modification
    return [...this.transactionHistory];
  }

  // ✅ Read-only property (no setter)
  getAccountNumber(): string {
    return this.accountNumber;
  }

  // ✅ Allow PIN change with proper verification
  changePin(oldPin: string, newPin: string): boolean {
    if (!this.verifyPin(oldPin)) {
      console.log('Invalid old PIN');
      return false;
    }
    if (!this.isValidPin(newPin)) {
      console.log('New PIN must be 4 digits');
      return false;
    }
    this.pin = newPin;
    this.addTransaction('PIN changed', 0);
    console.log('PIN changed successfully');
    return true;
  }

  // ✅ Private helper methods
  private verifyPin(enteredPin: string): boolean {
    return this.pin === enteredPin;
  }

  private isValidPin(pin: string): boolean {
    return /^\d{4}$/.test(pin);
  }

  private addTransaction(description: string, amount: number): void {
    this.transactionHistory.push({
      date: new Date(),
      description,
      amount,
      balance: this.balance
    });
  }
}

// Supporting interface
interface Transaction {
  date: Date;
  description: string;
  amount: number;
  balance: number;
}

// ---------------------------------------------------------------------------

// Usage demonstration:

console.log('=== Bank Account Example ===\n');

const account = new BankAccount('123456', 1000, '1234');

// ✅ Cannot access private properties
// account.balance = -5000; // ❌ Error: Property 'balance' is private
// account.pin = '0000';     // ❌ Error: Property 'pin' is private
// console.log(account.pin); // ❌ Error: Property 'pin' is private

// ✅ Must use public methods with validation
account.deposit(500);
// Output: Deposited $500. New balance: $1500

// ✅ PIN required for sensitive operations
account.withdraw(200, '1234');
// Output: Withdrew $200. New balance: $1300

account.withdraw(200, 'wrong');
// Output: Invalid PIN

// ✅ Balance check requires authentication
const balance = account.getBalance('1234');
console.log(`Current balance: $${balance}`);

const unauthorized = account.getBalance('wrong');
// Output: Invalid PIN - access denied

// ✅ Account number is read-only
console.log(`Account: ${account.getAccountNumber()}`);

// ✅ Transaction history is protected
const history = account.getTransactionHistory('1234');
if (history) {
  console.log('\nTransaction History:');
  history.forEach(t => {
    console.log(`${t.date.toLocaleString()}: ${t.description} - $${t.amount}`);
  });
}

// ---------------------------------------------------------------------------

// Another example: User class with proper encapsulation

class User {
  private username: string;
  private email: string;
  private passwordHash: string; // ✅ Store hash, never plain text
  private age: number;
  private isAdmin: boolean;
  private loginAttempts: number = 0;
  private readonly createdAt: Date;

  constructor(username: string, email: string, password: string, age: number) {
    this.validateUsername(username);
    this.validateEmail(email);
    this.validateAge(age);

    this.username = username;
    this.email = email;
    this.passwordHash = this.hashPassword(password);
    this.age = age;
    this.isAdmin = false;
    this.createdAt = new Date();
  }

  // ✅ Public getters (read-only access)
  getUsername(): string {
    return this.username;
  }

  getEmail(): string {
    return this.email;
  }

  getAge(): number {
    return this.age;
  }

  isUserAdmin(): boolean {
    return this.isAdmin;
  }

  // ✅ Controlled setters with validation
  setEmail(newEmail: string): void {
    this.validateEmail(newEmail);
    this.email = newEmail;
    console.log('Email updated successfully');
  }

  setAge(newAge: number): void {
    this.validateAge(newAge);
    this.age = newAge;
  }

  // ✅ Secure password verification (no exposure)
  verifyPassword(password: string): boolean {
    if (this.loginAttempts >= 3) {
      console.log('Account locked due to too many failed attempts');
      return false;
    }

    const isValid = this.hashPassword(password) === this.passwordHash;
    if (!isValid) {
      this.loginAttempts++;
      console.log(`Invalid password. Attempts: ${this.loginAttempts}/3`);
    } else {
      this.loginAttempts = 0; // Reset on successful login
    }
    return isValid;
  }

  // ✅ Controlled privilege escalation
  promoteToAdmin(adminPassword: string): boolean {
    // In real app, this would verify admin credentials
    if (adminPassword === 'superSecretAdminKey') {
      this.isAdmin = true;
      console.log('User promoted to admin');
      return true;
    }
    console.log('Invalid admin credentials');
    return false;
  }

  // ✅ Private validation methods
  private validateUsername(username: string): void {
    if (!username || username.trim().length === 0) {
      throw new Error('Username cannot be empty');
    }
    if (username.length < 3) {
      throw new Error('Username must be at least 3 characters');
    }
  }

  private validateEmail(email: string): void {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      throw new Error('Invalid email format');
    }
  }

  private validateAge(age: number): void {
    if (age < 0 || age > 150) {
      throw new Error('Age must be between 0 and 150');
    }
  }

  private hashPassword(password: string): string {
    // Simplified hash (use bcrypt in production!)
    return `hashed_${password}`;
  }

  // ✅ Display safe information
  displayProfile(): void {
    console.log('\n--- User Profile ---');
    console.log(`Username: ${this.username}`);
    console.log(`Email: ${this.email}`);
    console.log(`Age: ${this.age}`);
    console.log(`Admin: ${this.isAdmin}`);
    console.log(`Member since: ${this.createdAt.toLocaleDateString()}`);
  }
}

// ---------------------------------------------------------------------------

console.log('\n\n=== User Example ===\n');

const user = new User('john_doe', 'john@example.com', 'secret123', 25);

// ✅ Password is never exposed
// console.log(user.passwordHash); // ❌ Error: Property 'passwordHash' is private

// ✅ Can only verify password, not read it
user.verifyPassword('wrong'); // Invalid password
user.verifyPassword('secret123'); // Valid

// ✅ Validation prevents invalid data
try {
  user.setEmail('invalid-email'); // Throws error
} catch (e: any) {
  console.log(`Validation error: ${e.message}`);
}

user.setEmail('newemail@example.com'); // Success

// ✅ Cannot directly change admin status
// user.isAdmin = true; // ❌ Error: Property 'isAdmin' is private

// ✅ Must use controlled method
user.promoteToAdmin('wrong'); // Invalid
user.promoteToAdmin('superSecretAdminKey'); // Success

user.displayProfile();

// ---------------------------------------------------------------------------

console.log('\n\n=== Benefits of Encapsulation ===');
console.log('✅ Data protection - sensitive info hidden');
console.log('✅ Validation - invalid states prevented');
console.log('✅ Security - passwords hashed, PINs required');
console.log('✅ Audit trail - all changes logged');
console.log('✅ Business logic - enforced through methods');
console.log('✅ Flexibility - implementation can change');
console.log('✅ Debugging - controlled access points');
console.log('✅ Testing - predictable behavior');
