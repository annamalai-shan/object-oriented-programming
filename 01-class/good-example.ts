// GOOD: Proper class design in TypeScript

// Solution 1: Proper constructor with initialization
console.log('=== Solution 1: Constructor with Initialization ===\n');

class Product {
  constructor(
    private name: string,
    private price: number,
    private quantity: number
  ) {
    // GOOD: Validation in constructor
    if (price < 0) throw new Error('Price cannot be negative');
    if (quantity < 0) throw new Error('Quantity cannot be negative');
  }

  display(): void {
    console.log(`${this.name}: $${this.price}, Qty: ${this.quantity}`);
  }

  getTotalValue(): number {
    return this.price * this.quantity;
  }

  restock(amount: number): void {
    if (amount > 0) {
      this.quantity += amount;
      console.log(`Restocked ${amount} units of ${this.name}`);
    }
  }
}

// GOOD: Object always created in valid state
const product1 = new Product('Laptop', 999, 5);
const product2 = new Product('Mouse', 25, 50);

product1.display();
product2.display();
console.log('Laptop total value:', product1.getTotalValue());
product2.restock(20);

// Benefits:
// - Objects always initialized properly
// - Validation on creation
// - Cannot create invalid objects
// - Clean, concise code

// ---------------------------------------------------------------------------

// Solution 2: Encapsulation with private properties
console.log('\n=== Solution 2: Proper Encapsulation ===\n');

class BankAccount {
  private balance: number;
  private readonly accountNumber: string;
  private pin: string;

  constructor(accountNumber: string, initialBalance: number, pin: string) {
    this.accountNumber = accountNumber;
    this.balance = initialBalance;
    this.pin = pin;
  }

  // GOOD: Controlled access with validation
  deposit(amount: number): void {
    if (amount > 0) {
      this.balance += amount;
      console.log(`Deposited $${amount}. New balance: $${this.balance}`);
    } else {
      console.log('Deposit amount must be positive');
    }
  }

  withdraw(amount: number, enteredPin: string): boolean {
    if (enteredPin !== this.pin) {
      console.log('Invalid PIN');
      return false;
    }
    if (amount > this.balance) {
      console.log('Insufficient funds');
      return false;
    }
    if (amount <= 0) {
      console.log('Withdrawal amount must be positive');
      return false;
    }

    this.balance -= amount;
    console.log(`Withdrew $${amount}. New balance: $${this.balance}`);
    return true;
  }

  // GOOD: Read-only access
  getBalance(enteredPin: string): number | null {
    if (enteredPin !== this.pin) {
      console.log('Invalid PIN');
      return null;
    }
    return this.balance;
  }

  getAccountNumber(): string {
    return this.accountNumber;
  }
}

const account = new BankAccount('123456', 1000, '1234');
console.log('Account:', account.getAccountNumber());
account.deposit(500);
account.withdraw(200, '1234');
console.log('Balance:', account.getBalance('1234'));

// GOOD: Cannot directly access private properties
// account.balance = -5000; // Error: Property 'balance' is private
// account.pin = '0000';     // Error: Property 'pin' is private

// Benefits:
// - Data protection
// - Validation on all operations
// - Cannot corrupt internal state
// - Security (PIN protected)

// ---------------------------------------------------------------------------

// Solution 3: Static methods for utility functions
console.log('\n=== Solution 3: Proper Use of Static Methods ===\n');

class MathUtils {
  // GOOD: Static methods for operations that don't need instance state
  static add(a: number, b: number): number {
    return a + b;
  }

  static subtract(a: number, b: number): number {
    return a - b;
  }

  static multiply(a: number, b: number): number {
    return a * b;
  }

  static divide(a: number, b: number): number {
    if (b === 0) throw new Error('Division by zero');
    return a / b;
  }

  static square(x: number): number {
    return x * x;
  }

  // GOOD: Static property for constants
  static readonly PI: number = 3.14159;
}

// GOOD: Use directly without creating objects
console.log('5 + 3 =', MathUtils.add(5, 3));
console.log('10 - 4 =', MathUtils.subtract(10, 4));
console.log('6 * 7 =', MathUtils.multiply(6, 7));
console.log('15 / 3 =', MathUtils.divide(15, 3));
console.log('4² =', MathUtils.square(4));
console.log('PI =', MathUtils.PI);

// Benefits:
// - No unnecessary object creation
// - Clear that methods don't need state
// - Memory efficient
// - Easy to use

// ---------------------------------------------------------------------------

// Solution 4: Single Responsibility Principle
console.log('\n=== Solution 4: Single Responsibility ===\n');

// GOOD: User class - only user data and behavior
class UserEntity {
  constructor(
    private name: string,
    private email: string
  ) {}

  getName(): string {
    return this.name;
  }

  getEmail(): string {
    return this.email;
  }

  updateEmail(newEmail: string): void {
    this.email = newEmail;
  }
}

// GOOD: Separate class for database operations
class UserRepository {
  save(user: UserEntity): void {
    console.log(`Saving user ${user.getName()} to database`);
  }

  delete(user: UserEntity): void {
    console.log(`Deleting user ${user.getName()} from database`);
  }

  find(email: string): UserEntity | null {
    console.log(`Finding user with email ${email}`);
    return null;
  }
}

// GOOD: Separate class for email operations
class EmailService {
  sendWelcomeEmail(user: UserEntity): void {
    console.log(`Sending welcome email to ${user.getEmail()}`);
  }

  sendPasswordResetEmail(user: UserEntity): void {
    console.log(`Sending password reset email to ${user.getEmail()}`);
  }
}

// GOOD: Separate class for validation
class UserValidator {
  validateEmail(email: string): boolean {
    return email.includes('@') && email.includes('.');
  }

  validateName(name: string): boolean {
    return name.length >= 2;
  }
}

// GOOD: Usage - each class has one responsibility
const userEntity = new UserEntity('John', 'john@example.com');
const userRepo = new UserRepository();
const emailService = new EmailService();
const validator = new UserValidator();

if (validator.validateEmail(userEntity.getEmail())) {
  userRepo.save(userEntity);
  emailService.sendWelcomeEmail(userEntity);
}

// Benefits:
// - Each class has single responsibility
// - Easy to test each class independently
// - Changes isolated to specific classes
// - Better organization and maintainability

// ---------------------------------------------------------------------------

// Solution 5: Proper use of 'this' keyword
console.log('\n=== Solution 5: Correct Use of "this" ===\n');

class Counter {
  private count: number = 0;

  // GOOD: Always use 'this' to access properties
  increment(): void {
    this.count++;
    console.log(`Count incremented to ${this.count}`);
  }

  decrement(): void {
    this.count--;
    console.log(`Count decremented to ${this.count}`);
  }

  // GOOD: Different parameter name to avoid shadowing
  setValue(newValue: number): void {
    this.count = newValue;
    console.log(`Count set to ${this.count}`);
  }

  getValue(): number {
    return this.count;
  }

  reset(): void {
    this.count = 0;
    console.log('Counter reset to 0');
  }
}

const counter = new Counter();
counter.increment();
counter.increment();
counter.setValue(10);
counter.decrement();
console.log('Current value:', counter.getValue());
counter.reset();

// Benefits:
// - Properties accessed correctly
// - No confusion between parameters and properties
// - Code works as expected

// ---------------------------------------------------------------------------

// Solution 6: Meaningful names
console.log('\n=== Solution 6: Descriptive Naming ===\n');

class Customer {
  constructor(
    private customerId: string,
    private firstName: string,
    private lastName: string,
    private email: string,
    private phoneNumber: string,
    private isActive: boolean = true
  ) {}

  getFullName(): string {
    return `${this.firstName} ${this.lastName}`;
  }

  deactivate(): void {
    this.isActive = false;
    console.log(`Customer ${this.getFullName()} deactivated`);
  }

  reactivate(): void {
    this.isActive = true;
    console.log(`Customer ${this.getFullName()} reactivated`);
  }

  getContactInfo(): string {
    return `Email: ${this.email}, Phone: ${this.phoneNumber}`;
  }

  isActiveCustomer(): boolean {
    return this.isActive;
  }
}

const customer = new Customer(
  'C001',
  'Jane',
  'Smith',
  'jane.smith@example.com',
  '555-1234'
);

console.log('Customer:', customer.getFullName());
console.log('Contact:', customer.getContactInfo());
console.log('Active:', customer.isActiveCustomer());
customer.deactivate();

// Benefits:
// - Clear purpose and meaning
// - Self-documenting code
// - Easy to understand and use
// - Professional and maintainable

// ---------------------------------------------------------------------------

// Solution 7: Proper instance vs static usage
console.log('\n=== Solution 7: Instance vs Static Done Right ===\n');

class Employee {
  private static totalEmployees: number = 0;
  private static readonly companyName: string = 'TechCorp';

  constructor(
    private employeeId: string,
    private name: string,
    private department: string
  ) {
    Employee.totalEmployees++;
  }

  // GOOD: Instance method - works with instance data
  displayInfo(): void {
    console.log(`${this.name} (${this.employeeId}) - ${this.department}`);
    console.log(`Works at ${Employee.companyName}`);
  }

  getDepartment(): string {
    return this.department;
  }

  // GOOD: Static method - works with static data only
  static getTotalEmployees(): number {
    return Employee.totalEmployees;
  }

  static getCompanyName(): string {
    return Employee.companyName;
  }
}

const emp1 = new Employee('E001', 'Alice', 'Engineering');
const emp2 = new Employee('E002', 'Bob', 'Sales');
const emp3 = new Employee('E003', 'Charlie', 'Marketing');

emp1.displayInfo();
emp2.displayInfo();

console.log(`\nTotal employees: ${Employee.getTotalEmployees()}`);
console.log(`Company: ${Employee.getCompanyName()}`);

// Benefits:
// - Clear separation of instance and static
// - Static for shared/class-level data
// - Instance for object-specific data
// - No confusion

// ---------------------------------------------------------------------------

// Solution 8: Rich domain model with behavior
console.log('\n=== Solution 8: Rich Domain Model ===\n');

class Person {
  private static readonly RETIREMENT_AGE: number = 65;
  private static readonly ADULT_AGE: number = 18;

  constructor(
    private name: string,
    private age: number,
    private email: string
  ) {
    this.validateAge(age);
    this.validateEmail(email);
  }

  private validateAge(age: number): void {
    if (age < 0 || age > 150) {
      throw new Error('Invalid age');
    }
  }

  private validateEmail(email: string): void {
    if (!email.includes('@')) {
      throw new Error('Invalid email');
    }
  }

  // GOOD: Behavior encapsulated in class
  calculateYearsToRetirement(): number {
    const years = Person.RETIREMENT_AGE - this.age;
    return years > 0 ? years : 0;
  }

  isAdult(): boolean {
    return this.age >= Person.ADULT_AGE;
  }

  isRetirementAge(): boolean {
    return this.age >= Person.RETIREMENT_AGE;
  }

  getAgeCategory(): string {
    if (this.age < Person.ADULT_AGE) return 'Minor';
    if (this.age < Person.RETIREMENT_AGE) return 'Adult';
    return 'Senior';
  }

  celebrateBirthday(): void {
    this.age++;
    console.log(`Happy Birthday ${this.name}! Now ${this.age} years old.`);
    console.log(`Category: ${this.getAgeCategory()}`);
  }

  display(): void {
    console.log(`\nName: ${this.name}`);
    console.log(`Age: ${this.age} (${this.getAgeCategory()})`);
    console.log(`Email: ${this.email}`);
    console.log(`Is adult: ${this.isAdult()}`);
    console.log(`Years to retirement: ${this.calculateYearsToRetirement()}`);
  }
}

const person = new Person('John', 30, 'john@example.com');
person.display();
person.celebrateBirthday();

// Benefits:
// - Behavior belongs to the class
// - Self-contained logic
// - True object-oriented design
// - Easy to test and maintain

// ---------------------------------------------------------------------------

console.log('\n\n=== Benefits of Proper Class Design ===');
console.log('GOOD: Data and behavior grouped together');
console.log('GOOD: Objects always in valid state');
console.log('GOOD: Encapsulation protects data');
console.log('GOOD: Clear separation of concerns');
console.log('GOOD: Proper use of static vs instance');
console.log('GOOD: Meaningful, descriptive names');
console.log('GOOD: All properties initialized');
console.log('GOOD: Rich domain models with behavior');
console.log('GOOD: Maintainable and testable code');
console.log('GOOD: Leverages OOP principles properly');
