/**
 * BAD: Poor class design in Java
 */

// Problem 1: No constructor - properties not initialized
class Product {
    // BAD: Public fields with no initialization
    public String name;
    public double price;
    public int quantity;

    // BAD: No constructor
    public void display() {
        // This will print null/0 if properties aren't set
        System.out.println(name + ": $" + price + ", Qty: " + quantity);
    }
}

// Problem 2: No encapsulation - everything public
class BankAccount {
    // BAD: Everything public - no data protection
    public String accountNumber;
    public double balance;
    public String pin;  // Security breach!

    public BankAccount(String accountNumber, double balance, String pin) {
        this.accountNumber = accountNumber;
        this.balance = balance;
        this.pin = pin;
    }
}

// Problem 3: Methods that should be static
class Calculator {
    private String calculatorId;

    public Calculator(String calculatorId) {
        this.calculatorId = calculatorId;  // Never used!
    }

    // BAD: These should be static - don't use instance properties
    public int add(int a, int b) {
        return a + b;
    }

    public int subtract(int a, int b) {
        return a - b;
    }
}

// Problem 4: God class - too many responsibilities
class User {
    private String name;
    private String email;

    public User(String name, String email) {
        this.name = name;
        this.email = email;
    }

    // BAD: Database operations (should be separate)
    public void saveToDatabase() {
        System.out.println("Saving to database...");
    }

    // BAD: Email operations (should be separate)
    public void sendWelcomeEmail() {
        System.out.println("Sending welcome email...");
    }

    // BAD: Validation (should be separate)
    public boolean validateEmail() {
        return email.contains("@");
    }
}

// Problem 5: Not using instance variables correctly
class Counter {
    // BAD: Static variable, not instance variable!
    public static int count = 0;

    public void increment() {
        // BAD: All instances share the same count
        Counter.count++;
    }
}

// Problem 6: Meaningless names
class Data {
    public String val1;
    public int val2;
    public boolean val3;

    public Data(String v1, int v2, boolean v3) {
        this.val1 = v1;
        this.val2 = v2;
        this.val3 = v3;
    }

    public void doStuff() {
        System.out.println("Doing something...");
    }
}

public class BadExample {
    public static void main(String[] args) {
        System.out.println("=== Problem 1: No Constructor ===\n");

        Product product1 = new Product();
        // BAD: Must manually set each property
        product1.name = "Laptop";
        product1.price = 999;
        product1.quantity = 5;
        product1.display();

        System.out.println("\nProblems:");
        System.out.println("- Objects created in invalid state");
        System.out.println("- Easy to forget to set properties");
        System.out.println("- No validation on creation");
        System.out.println("- Error-prone");

        // ---------------------------------------------------------------------------

        System.out.println("\n=== Problem 2: No Encapsulation ===\n");

        BankAccount account = new BankAccount("123456", 1000, "1234");

        // BAD: Can directly modify anything!
        account.balance = -5000;  // Invalid balance allowed
        account.pin = "0000";  // Anyone can change PIN
        System.out.println("PIN exposed: " + account.pin);
        System.out.println("Invalid balance: " + account.balance);

        System.out.println("\nProblems:");
        System.out.println("- No data protection");
        System.out.println("- No validation");
        System.out.println("- Security risks");

        // ---------------------------------------------------------------------------

        System.out.println("\n=== Problem 3: Methods Used Incorrectly ===\n");

        // BAD: Must create object for no reason
        Calculator calc = new Calculator("calc1");
        System.out.println("5 + 3 = " + calc.add(5, 3));

        System.out.println("\nProblems:");
        System.out.println("- Unnecessary object creation");
        System.out.println("- Methods don't need instance state");
        System.out.println("- Wastes memory");

        // ---------------------------------------------------------------------------

        System.out.println("\n=== Problem 4: God Class ===\n");

        User user = new User("John", "john@example.com");
        user.saveToDatabase();
        user.sendWelcomeEmail();

        System.out.println("\nProblems:");
        System.out.println("- Too many responsibilities (violates SRP)");
        System.out.println("- Hard to maintain");
        System.out.println("- Difficult to test");

        // ---------------------------------------------------------------------------

        System.out.println("\n=== Problem 5: Not Using Instance Variables Correctly ===\n");

        Counter counter1 = new Counter();
        Counter counter2 = new Counter();
        counter1.increment();
        counter2.increment();
        System.out.println("Counter1: " + counter1.count);  // 2 (shared!)
        System.out.println("Counter2: " + counter2.count);  // 2 (shared!)

        System.out.println("\nProblems:");
        System.out.println("- All instances share the same count");
        System.out.println("- Not using instance variables correctly");

        // ---------------------------------------------------------------------------

        System.out.println("\n=== Problem 6: Poor Naming ===\n");

        Data data = new Data("test", 42, true);
        data.doStuff();

        System.out.println("\nProblems:");
        System.out.println("- No clear purpose");
        System.out.println("- Hard to understand");
        System.out.println("- No semantic meaning");

        // ---------------------------------------------------------------------------

        System.out.println("\n\n=== Summary of Class Design Problems ===");
        System.out.println("BAD: No constructor - uninitialized objects");
        System.out.println("BAD: No encapsulation - everything public");
        System.out.println("BAD: Instance methods that should be static");
        System.out.println("BAD: God class - too many responsibilities");
        System.out.println("BAD: Not using instance variables correctly");
        System.out.println("BAD: Poor naming - meaningless names");
    }
}
