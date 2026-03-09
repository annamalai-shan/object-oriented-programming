/**
 * BAD: Poor encapsulation - exposing internal details
 */

import java.util.ArrayList;
import java.util.List;

// Problem 1: Everything public - no data protection
class BankAccountBad {
    // BAD: All fields public
    public String accountNumber;
    public double balance;
    public String pin;  // Security disaster!
    public List<String> transactionHistory;

    public BankAccountBad(String accountNumber, double balance, String pin) {
        this.accountNumber = accountNumber;
        this.balance = balance;
        this.pin = pin;
        this.transactionHistory = new ArrayList<>();
    }
}

// Problem 2: No validation
class UserBad {
    public String username;
    public String email;
    public int age;

    // BAD: No validation in constructor or setters
    public UserBad(String username, String email, int age) {
        this.username = username;
        this.email = email;
        this.age = age;
    }
}

// Problem 3: Returning mutable internal state
class ShoppingCartBad {
    private List<String> items;  // Private but...

    public ShoppingCartBad() {
        this.items = new ArrayList<>();
    }

    public void addItem(String item) {
        items.add(item);
    }

    // BAD: Returns direct reference to internal list
    public List<String> getItems() {
        return items;  // External code can modify!
    }
}

// Problem 4: Leaking implementation details
class DatabaseBad {
    private String connectionString;

    public DatabaseBad(String connectionString) {
        this.connectionString = connectionString;
    }

    // BAD: Exposing SQL implementation detail
    public void query(String sql) {
        System.out.println("Executing SQL: " + sql);
        // Users need to know SQL!
    }
}

// Problem 5: No getters/setters - direct field access
class ProductBad {
    public String name;
    public double price;
    public int stock;

    public ProductBad(String name, double price, int stock) {
        this.name = name;
        this.price = price;
        this.stock = stock;
    }
}

// Problem 6: Setters without validation
class EmployeeBad {
    private String name;
    private double salary;
    private int age;

    public EmployeeBad(String name, double salary, int age) {
        this.name = name;
        this.salary = salary;
        this.age = age;
    }

    // BAD: No validation
    public void setSalary(double salary) {
        this.salary = salary;  // Can set negative!
    }

    public void setAge(int age) {
        this.age = age;  // Can set 500!
    }

    public double getSalary() {
        return salary;
    }

    public int getAge() {
        return age;
    }
}

public class BadExample {
    public static void main(String[] args) {
        System.out.println("=== Problem 1: Everything Public ===\n");

        BankAccountBad account = new BankAccountBad("123456", 1000, "1234");

        // BAD: Can directly modify anything!
        account.balance = -5000;  // Invalid balance
        account.pin = "0000";  // Anyone can change PIN
        account.transactionHistory.clear();  // Delete history!

        System.out.println("Balance: $" + account.balance);
        System.out.println("PIN: " + account.pin);

        System.out.println("\nProblems:");
        System.out.println("- No data protection");
        System.out.println("- No validation");
        System.out.println("- Security vulnerabilities");
        System.out.println("- Can corrupt data easily");

        // ---------------------------------------------------------------------------

        System.out.println("\n=== Problem 2: No Validation ===\n");

        UserBad user = new UserBad("ab", "invalid-email", -5);

        // BAD: Can set invalid data
        user.age = 500;
        user.email = "not-an-email";
        user.username = "";

        System.out.println("Username: " + user.username);
        System.out.println("Email: " + user.email);
        System.out.println("Age: " + user.age);

        System.out.println("\nProblems:");
        System.out.println("- No validation");
        System.out.println("- Invalid state allowed");
        System.out.println("- Data integrity issues");

        // ---------------------------------------------------------------------------

        System.out.println("\n=== Problem 3: Returning Mutable State ===\n");

        ShoppingCartBad cart = new ShoppingCartBad();
        cart.addItem("Laptop");
        cart.addItem("Mouse");
        cart.addItem("Keyboard");

        // BAD: Can modify internal list!
        List<String> items = cart.getItems();
        items.clear();  // Oops! Cleared the cart
        items.add("Hacked Item");

        System.out.println("Cart items: " + cart.getItems());

        System.out.println("\nProblems:");
        System.out.println("- Internal state exposed");
        System.out.println("- External code can break object");
        System.out.println("- No control over modifications");

        // ---------------------------------------------------------------------------

        System.out.println("\n=== Problem 4: Leaking Implementation Details ===\n");

        DatabaseBad db = new DatabaseBad("localhost:5432");

        // BAD: Users need to know SQL
        db.query("SELECT * FROM users WHERE id = 1");

        System.out.println("\nProblems:");
        System.out.println("- Implementation details exposed");
        System.out.println("- Hard to change implementation");
        System.out.println("- Users need technical knowledge");

        // ---------------------------------------------------------------------------

        System.out.println("\n=== Problem 5: Direct Field Access ===\n");

        ProductBad product = new ProductBad("Laptop", 999, 10);

        // BAD: Direct field access - no control
        product.price = -500;  // Invalid!
        product.stock = -10;  // Invalid!

        System.out.println("Product: " + product.name);
        System.out.println("Price: $" + product.price);
        System.out.println("Stock: " + product.stock);

        System.out.println("\nProblems:");
        System.out.println("- No validation");
        System.out.println("- No control over access");
        System.out.println("- Can't add business logic");

        // ---------------------------------------------------------------------------

        System.out.println("\n=== Problem 6: Setters Without Validation ===\n");

        EmployeeBad employee = new EmployeeBad("John", 50000, 30);

        // BAD: Can set invalid values
        employee.setSalary(-10000);
        employee.setAge(500);

        System.out.println("Salary: $" + employee.getSalary());
        System.out.println("Age: " + employee.getAge());

        System.out.println("\nProblems:");
        System.out.println("- Setters allow invalid data");
        System.out.println("- No validation logic");
        System.out.println("- Object in invalid state");

        // ---------------------------------------------------------------------------

        System.out.println("\n\n=== Summary of Encapsulation Problems ===");
        System.out.println("BAD: Public fields - no protection");
        System.out.println("BAD: No validation - invalid states");
        System.out.println("BAD: Returning mutable state");
        System.out.println("BAD: Leaking implementation details");
        System.out.println("BAD: Direct field access");
        System.out.println("BAD: Setters without validation");
    }
}
