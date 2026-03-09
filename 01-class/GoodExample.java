/**
 * GOOD: Proper class design in Java
 */

import java.util.ArrayList;
import java.util.List;

// Solution 1: Proper constructor with initialization
class Product {
    private String name;
    private double price;
    private int quantity;

    // GOOD: Validation in constructor
    public Product(String name, double price, int quantity) {
        if (price < 0) {
            throw new IllegalArgumentException("Price cannot be negative");
        }
        if (quantity < 0) {
            throw new IllegalArgumentException("Quantity cannot be negative");
        }
        this.name = name;
        this.price = price;
        this.quantity = quantity;
    }

    public void display() {
        System.out.println(name + ": $" + price + ", Qty: " + quantity);
    }

    public double getTotalValue() {
        return price * quantity;
    }

    public void restock(int amount) {
        if (amount > 0) {
            quantity += amount;
            System.out.println("Restocked " + amount + " units of " + name);
        }
    }
}

// Solution 2: Encapsulation with private properties
class BankAccount {
    private double balance;
    private String accountNumber;
    private String pin;

    public BankAccount(String accountNumber, double initialBalance, String pin) {
        this.accountNumber = accountNumber;
        this.balance = initialBalance;
        this.pin = pin;
    }

    // GOOD: Controlled access with validation
    public void deposit(double amount) {
        if (amount > 0) {
            balance += amount;
            System.out.println("Deposited $" + amount + ". New balance: $" + balance);
        } else {
            System.out.println("Deposit amount must be positive");
        }
    }

    public boolean withdraw(double amount, String enteredPin) {
        if (!pin.equals(enteredPin)) {
            System.out.println("Invalid PIN");
            return false;
        }
        if (amount > balance) {
            System.out.println("Insufficient funds");
            return false;
        }
        if (amount <= 0) {
            System.out.println("Withdrawal amount must be positive");
            return false;
        }

        balance -= amount;
        System.out.println("Withdrew $" + amount + ". New balance: $" + balance);
        return true;
    }

    // GOOD: Read-only access
    public Double getBalance(String enteredPin) {
        if (!pin.equals(enteredPin)) {
            System.out.println("Invalid PIN");
            return null;
        }
        return balance;
    }

    public String getAccountNumber() {
        return accountNumber;
    }
}

// Solution 3: Static methods for utility functions
class MathUtils {
    // GOOD: Class-level constant
    public static final double PI = 3.14159;

    // GOOD: Static methods for operations that don't need instance state
    public static double add(double a, double b) {
        return a + b;
    }

    public static double subtract(double a, double b) {
        return a - b;
    }

    public static double multiply(double a, double b) {
        return a * b;
    }

    public static double divide(double a, double b) {
        if (b == 0) {
            throw new ArithmeticException("Division by zero");
        }
        return a / b;
    }

    public static double square(double x) {
        return x * x;
    }
}

// Solution 4: Single Responsibility Principle
class UserEntity {
    private String name;
    private String email;

    public UserEntity(String name, String email) {
        this.name = name;
        this.email = email;
    }

    public String getName() {
        return name;
    }

    public String getEmail() {
        return email;
    }

    public void updateEmail(String newEmail) {
        this.email = newEmail;
    }
}

class UserRepository {
    public void save(UserEntity user) {
        System.out.println("Saving user " + user.getName() + " to database");
    }

    public void delete(UserEntity user) {
        System.out.println("Deleting user " + user.getName() + " from database");
    }

    public UserEntity find(String email) {
        System.out.println("Finding user with email " + email);
        return null;
    }
}

class EmailService {
    public void sendWelcomeEmail(UserEntity user) {
        System.out.println("Sending welcome email to " + user.getEmail());
    }

    public void sendPasswordResetEmail(UserEntity user) {
        System.out.println("Sending password reset email to " + user.getEmail());
    }
}

class UserValidator {
    public boolean validateEmail(String email) {
        return email.contains("@") && email.contains(".");
    }

    public boolean validateName(String name) {
        return name.length() >= 2;
    }
}

// Solution 5: Proper use of instance variables
class Counter {
    private int count;

    public Counter() {
        this.count = 0;
    }

    // GOOD: Always use instance variables
    public void increment() {
        count++;
        System.out.println("Count incremented to " + count);
    }

    public void decrement() {
        count--;
        System.out.println("Count decremented to " + count);
    }

    public void setValue(int newValue) {
        count = newValue;
        System.out.println("Count set to " + count);
    }

    public int getValue() {
        return count;
    }

    public void reset() {
        count = 0;
        System.out.println("Counter reset to 0");
    }
}

// Solution 6: Meaningful names
class Customer {
    private String customerId;
    private String firstName;
    private String lastName;
    private String email;
    private String phoneNumber;
    private boolean isActive;

    public Customer(String customerId, String firstName, String lastName,
                   String email, String phoneNumber) {
        this.customerId = customerId;
        this.firstName = firstName;
        this.lastName = lastName;
        this.email = email;
        this.phoneNumber = phoneNumber;
        this.isActive = true;
    }

    public String getFullName() {
        return firstName + " " + lastName;
    }

    public void deactivate() {
        isActive = false;
        System.out.println("Customer " + getFullName() + " deactivated");
    }

    public void reactivate() {
        isActive = true;
        System.out.println("Customer " + getFullName() + " reactivated");
    }

    public String getContactInfo() {
        return "Email: " + email + ", Phone: " + phoneNumber;
    }

    public boolean isActiveCustomer() {
        return isActive;
    }
}

// Solution 7: Proper instance vs class-level usage
class Employee {
    private static int totalEmployees = 0;
    public static final String COMPANY_NAME = "TechCorp";

    private String employeeId;
    private String name;
    private String department;

    public Employee(String employeeId, String name, String department) {
        this.employeeId = employeeId;
        this.name = name;
        this.department = department;
        totalEmployees++;
    }

    // GOOD: Instance method - works with instance data
    public void displayInfo() {
        System.out.println(name + " (" + employeeId + ") - " + department);
        System.out.println("Works at " + COMPANY_NAME);
    }

    public String getDepartment() {
        return department;
    }

    // GOOD: Static method - works with class-level data
    public static int getTotalEmployees() {
        return totalEmployees;
    }

    public static String getCompanyName() {
        return COMPANY_NAME;
    }
}

// Solution 8: Rich domain model with behavior
class Person {
    private static final int RETIREMENT_AGE = 65;
    private static final int ADULT_AGE = 18;

    private String name;
    private int age;
    private String email;

    public Person(String name, int age, String email) {
        validateAge(age);
        validateEmail(email);
        this.name = name;
        this.age = age;
        this.email = email;
    }

    private void validateAge(int age) {
        if (age < 0 || age > 150) {
            throw new IllegalArgumentException("Invalid age");
        }
    }

    private void validateEmail(String email) {
        if (!email.contains("@")) {
            throw new IllegalArgumentException("Invalid email");
        }
    }

    // GOOD: Behavior encapsulated in class
    public int calculateYearsToRetirement() {
        int years = RETIREMENT_AGE - age;
        return years > 0 ? years : 0;
    }

    public boolean isAdult() {
        return age >= ADULT_AGE;
    }

    public boolean isRetirementAge() {
        return age >= RETIREMENT_AGE;
    }

    public String getAgeCategory() {
        if (age < ADULT_AGE) return "Minor";
        if (age < RETIREMENT_AGE) return "Adult";
        return "Senior";
    }

    public void celebrateBirthday() {
        age++;
        System.out.println("Happy Birthday " + name + "! Now " + age + " years old.");
        System.out.println("Category: " + getAgeCategory());
    }

    public void display() {
        System.out.println("\nName: " + name);
        System.out.println("Age: " + age + " (" + getAgeCategory() + ")");
        System.out.println("Email: " + email);
        System.out.println("Is adult: " + isAdult());
        System.out.println("Years to retirement: " + calculateYearsToRetirement());
    }
}

public class GoodExample {
    public static void main(String[] args) {
        System.out.println("=== Solution 1: Constructor with Initialization ===\n");

        // GOOD: Object always created in valid state
        Product product1 = new Product("Laptop", 999, 5);
        Product product2 = new Product("Mouse", 25, 50);

        product1.display();
        product2.display();
        System.out.println("Laptop total value: " + product1.getTotalValue());
        product2.restock(20);

        System.out.println("\nBenefits:");
        System.out.println("- Objects always initialized properly");
        System.out.println("- Validation on creation");
        System.out.println("- Cannot create invalid objects");
        System.out.println("- Clean, concise code");

        // ---------------------------------------------------------------------------

        System.out.println("\n=== Solution 2: Proper Encapsulation ===\n");

        BankAccount account = new BankAccount("123456", 1000, "1234");
        System.out.println("Account: " + account.getAccountNumber());
        account.deposit(500);
        account.withdraw(200, "1234");
        System.out.println("Balance: " + account.getBalance("1234"));

        System.out.println("\nBenefits:");
        System.out.println("- Data protection");
        System.out.println("- Validation on all operations");
        System.out.println("- Cannot corrupt internal state");
        System.out.println("- Security (PIN protected)");

        // ---------------------------------------------------------------------------

        System.out.println("\n=== Solution 3: Proper Use of Static Methods ===\n");

        // GOOD: Use directly without creating objects
        System.out.println("5 + 3 = " + MathUtils.add(5, 3));
        System.out.println("10 - 4 = " + MathUtils.subtract(10, 4));
        System.out.println("6 * 7 = " + MathUtils.multiply(6, 7));
        System.out.println("15 / 3 = " + MathUtils.divide(15, 3));
        System.out.println("4² = " + MathUtils.square(4));
        System.out.println("PI = " + MathUtils.PI);

        System.out.println("\nBenefits:");
        System.out.println("- No unnecessary object creation");
        System.out.println("- Clear that methods don't need state");
        System.out.println("- Memory efficient");
        System.out.println("- Easy to use");

        // ---------------------------------------------------------------------------

        System.out.println("\n=== Solution 4: Single Responsibility ===\n");

        UserEntity userEntity = new UserEntity("John", "john@example.com");
        UserRepository userRepo = new UserRepository();
        EmailService emailService = new EmailService();
        UserValidator validator = new UserValidator();

        if (validator.validateEmail(userEntity.getEmail())) {
            userRepo.save(userEntity);
            emailService.sendWelcomeEmail(userEntity);
        }

        System.out.println("\nBenefits:");
        System.out.println("- Each class has single responsibility");
        System.out.println("- Easy to test each class independently");
        System.out.println("- Changes isolated to specific classes");
        System.out.println("- Better organization and maintainability");

        // ---------------------------------------------------------------------------

        System.out.println("\n=== Solution 5: Correct Use of Instance Variables ===\n");

        Counter counter = new Counter();
        counter.increment();
        counter.increment();
        counter.setValue(10);
        counter.decrement();
        System.out.println("Current value: " + counter.getValue());
        counter.reset();

        System.out.println("\nBenefits:");
        System.out.println("- Properties accessed correctly");
        System.out.println("- No confusion between variables");
        System.out.println("- Code works as expected");

        // ---------------------------------------------------------------------------

        System.out.println("\n=== Solution 6: Descriptive Naming ===\n");

        Customer customer = new Customer("C001", "Jane", "Smith",
                                        "jane.smith@example.com", "555-1234");

        System.out.println("Customer: " + customer.getFullName());
        System.out.println("Contact: " + customer.getContactInfo());
        System.out.println("Active: " + customer.isActiveCustomer());
        customer.deactivate();

        System.out.println("\nBenefits:");
        System.out.println("- Clear purpose and meaning");
        System.out.println("- Self-documenting code");
        System.out.println("- Easy to understand and use");
        System.out.println("- Professional and maintainable");

        // ---------------------------------------------------------------------------

        System.out.println("\n=== Solution 7: Instance vs Class-Level Done Right ===\n");

        Employee emp1 = new Employee("E001", "Alice", "Engineering");
        Employee emp2 = new Employee("E002", "Bob", "Sales");
        Employee emp3 = new Employee("E003", "Charlie", "Marketing");

        emp1.displayInfo();
        emp2.displayInfo();

        System.out.println("\nTotal employees: " + Employee.getTotalEmployees());
        System.out.println("Company: " + Employee.getCompanyName());

        System.out.println("\nBenefits:");
        System.out.println("- Clear separation of instance and class-level");
        System.out.println("- Class-level for shared/class data");
        System.out.println("- Instance for object-specific data");
        System.out.println("- No confusion");

        // ---------------------------------------------------------------------------

        System.out.println("\n=== Solution 8: Rich Domain Model ===\n");

        Person person = new Person("John", 30, "john@example.com");
        person.display();
        person.celebrateBirthday();

        System.out.println("\nBenefits:");
        System.out.println("- Behavior belongs to the class");
        System.out.println("- Self-contained logic");
        System.out.println("- True object-oriented design");
        System.out.println("- Easy to test and maintain");

        // ---------------------------------------------------------------------------

        System.out.println("\n\n=== Benefits of Proper Class Design ===");
        System.out.println("GOOD: Data and behavior grouped together");
        System.out.println("GOOD: Objects always in valid state");
        System.out.println("GOOD: Encapsulation protects data");
        System.out.println("GOOD: Clear separation of concerns");
        System.out.println("GOOD: Proper use of class-level vs instance");
        System.out.println("GOOD: Meaningful, descriptive names");
        System.out.println("GOOD: All properties initialized");
        System.out.println("GOOD: Rich domain models with behavior");
        System.out.println("GOOD: Maintainable and testable code");
        System.out.println("GOOD: Leverages OOP principles properly");
    }
}
