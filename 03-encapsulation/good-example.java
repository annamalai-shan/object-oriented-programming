/**
 * GOOD: Proper encapsulation with private properties and controlled access
 */

import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.Collections;
import java.util.List;

// Solution 1: Private fields with controlled access
class BankAccount {
    private String accountNumber;
    private double balance;
    private String pin;
    private List<Transaction> transactionHistory;

    public BankAccount(String accountNumber, double initialBalance, String pin) {
        if (initialBalance < 0) {
            throw new IllegalArgumentException("Initial balance cannot be negative");
        }
        if (!isValidPin(pin)) {
            throw new IllegalArgumentException("PIN must be 4 digits");
        }

        this.accountNumber = accountNumber;
        this.balance = initialBalance;
        this.pin = pin;
        this.transactionHistory = new ArrayList<>();
        addTransaction("Account opened", initialBalance);
    }

    // GOOD: Public method with validation
    public void deposit(double amount) {
        if (amount <= 0) {
            throw new IllegalArgumentException("Deposit amount must be positive");
        }
        balance += amount;
        addTransaction("Deposit", amount);
        System.out.println("Deposited $" + amount + ". New balance: $" + balance);
    }

    // GOOD: Public method with business logic and validation
    public boolean withdraw(double amount, String enteredPin) {
        if (!verifyPin(enteredPin)) {
            System.out.println("Invalid PIN");
            return false;
        }
        if (amount <= 0) {
            System.out.println("Withdrawal amount must be positive");
            return false;
        }
        if (amount > balance) {
            System.out.println("Insufficient funds");
            return false;
        }

        balance -= amount;
        addTransaction("Withdrawal", -amount);
        System.out.println("Withdrew $" + amount + ". New balance: $" + balance);
        return true;
    }

    // GOOD: Controlled read-only access
    public Double getBalance(String enteredPin) {
        if (!verifyPin(enteredPin)) {
            System.out.println("Invalid PIN - access denied");
            return null;
        }
        return balance;
    }

    // GOOD: Return unmodifiable copy
    public List<Transaction> getTransactionHistory(String enteredPin) {
        if (!verifyPin(enteredPin)) {
            System.out.println("Invalid PIN - access denied");
            return null;
        }
        return Collections.unmodifiableList(transactionHistory);
    }

    // GOOD: Read-only property
    public String getAccountNumber() {
        return accountNumber;
    }

    // GOOD: Allow PIN change with proper verification
    public boolean changePin(String oldPin, String newPin) {
        if (!verifyPin(oldPin)) {
            System.out.println("Invalid old PIN");
            return false;
        }
        if (!isValidPin(newPin)) {
            System.out.println("New PIN must be 4 digits");
            return false;
        }
        pin = newPin;
        addTransaction("PIN changed", 0);
        System.out.println("PIN changed successfully");
        return true;
    }

    // GOOD: Private helper methods
    private boolean verifyPin(String enteredPin) {
        return pin.equals(enteredPin);
    }

    private boolean isValidPin(String pin) {
        return pin.length() == 4 && pin.matches("\\d+");
    }

    private void addTransaction(String description, double amount) {
        transactionHistory.add(new Transaction(LocalDateTime.now(), description, amount, balance));
    }

    static class Transaction {
        private LocalDateTime date;
        private String description;
        private double amount;
        private double balance;

        public Transaction(LocalDateTime date, String description, double amount, double balance) {
            this.date = date;
            this.description = description;
            this.amount = amount;
            this.balance = balance;
        }

        @Override
        public String toString() {
            return date + ": " + description + " - $" + amount + " (Balance: $" + balance + ")";
        }
    }
}

// Solution 2: Validation in setters
class User {
    private String username;
    private String email;
    private String passwordHash;
    private int age;
    private boolean isAdmin;
    private int loginAttempts;

    public User(String username, String email, String password, int age) {
        validateUsername(username);
        validateEmail(email);
        validateAge(age);

        this.username = username;
        this.email = email;
        this.passwordHash = hashPassword(password);
        this.age = age;
        this.isAdmin = false;
        this.loginAttempts = 0;
    }

    // GOOD: Public getters (read-only access)
    public String getUsername() {
        return username;
    }

    public String getEmail() {
        return email;
    }

    public int getAge() {
        return age;
    }

    public boolean isAdmin() {
        return isAdmin;
    }

    // GOOD: Controlled setters with validation
    public void setEmail(String newEmail) {
        validateEmail(newEmail);
        email = newEmail;
        System.out.println("Email updated successfully");
    }

    public void setAge(int newAge) {
        validateAge(newAge);
        age = newAge;
    }

    // GOOD: Secure password verification (no exposure)
    public boolean verifyPassword(String password) {
        if (loginAttempts >= 3) {
            System.out.println("Account locked due to too many failed attempts");
            return false;
        }

        boolean isValid = hashPassword(password).equals(passwordHash);
        if (!isValid) {
            loginAttempts++;
            System.out.println("Invalid password. Attempts: " + loginAttempts + "/3");
        } else {
            loginAttempts = 0;  // Reset on successful login
        }
        return isValid;
    }

    // GOOD: Controlled privilege escalation
    public boolean promoteToAdmin(String adminPassword) {
        if (adminPassword.equals("superSecretAdminKey")) {
            isAdmin = true;
            System.out.println("User promoted to admin");
            return true;
        }
        System.out.println("Invalid admin credentials");
        return false;
    }

    // GOOD: Private validation methods
    private void validateUsername(String username) {
        if (username == null || username.length() < 3) {
            throw new IllegalArgumentException("Username must be at least 3 characters");
        }
    }

    private void validateEmail(String email) {
        if (!email.contains("@") || !email.contains(".")) {
            throw new IllegalArgumentException("Invalid email format");
        }
    }

    private void validateAge(int age) {
        if (age < 0 || age > 150) {
            throw new IllegalArgumentException("Age must be between 0 and 150");
        }
    }

    private String hashPassword(String password) {
        return "hashed_" + password;
    }

    public void displayProfile() {
        System.out.println("\n--- User Profile ---");
        System.out.println("Username: " + username);
        System.out.println("Email: " + email);
        System.out.println("Age: " + age);
        System.out.println("Admin: " + isAdmin);
    }
}

// Solution 3: Hiding implementation details
class Database {
    private String connectionString;

    public Database(String connectionString) {
        this.connectionString = connectionString;
    }

    // GOOD: High-level API - no SQL exposure
    public void saveUser(String username, String email) {
        System.out.println("Saving user: " + username);
        executeQuery("INSERT INTO users (username, email) VALUES ('" + username + "', '" + email + "')");
    }

    public void findUserByEmail(String email) {
        System.out.println("Finding user by email: " + email);
        executeQuery("SELECT * FROM users WHERE email = '" + email + "'");
    }

    public void deleteUser(String username) {
        System.out.println("Deleting user: " + username);
        executeQuery("DELETE FROM users WHERE username = '" + username + "'");
    }

    // GOOD: Private - implementation detail hidden
    private void executeQuery(String sql) {
        System.out.println("  [Internal] Executing: " + sql);
    }
}

// Solution 4: Returning defensive copies
class ShoppingCart {
    private List<String> items;

    public ShoppingCart() {
        this.items = new ArrayList<>();
    }

    public void addItem(String item) {
        items.add(item);
        System.out.println("Added: " + item);
    }

    public void removeItem(String item) {
        items.remove(item);
        System.out.println("Removed: " + item);
    }

    // GOOD: Returns unmodifiable view
    public List<String> getItems() {
        return Collections.unmodifiableList(items);
    }

    public int getItemCount() {
        return items.size();
    }

    public void clear() {
        items.clear();
        System.out.println("Cart cleared");
    }
}

// Solution 5: Proper encapsulation of business logic
class Product {
    private String name;
    private double price;
    private int stock;
    private static final double MAX_DISCOUNT = 0.5;  // 50%

    public Product(String name, double price, int stock) {
        if (price < 0) {
            throw new IllegalArgumentException("Price cannot be negative");
        }
        if (stock < 0) {
            throw new IllegalArgumentException("Stock cannot be negative");
        }
        this.name = name;
        this.price = price;
        this.stock = stock;
    }

    // GOOD: Calculated property
    public double getPriceWithDiscount(double discountPercent) {
        if (discountPercent < 0 || discountPercent > MAX_DISCOUNT) {
            throw new IllegalArgumentException("Discount must be between 0 and " + MAX_DISCOUNT);
        }
        return price * (1 - discountPercent);
    }

    // GOOD: Business logic encapsulated
    public boolean purchase(int quantity) {
        if (quantity <= 0) {
            System.out.println("Quantity must be positive");
            return false;
        }
        if (quantity > stock) {
            System.out.println("Insufficient stock. Available: " + stock);
            return false;
        }
        stock -= quantity;
        System.out.println("Purchased " + quantity + " " + name + "(s). Remaining stock: " + stock);
        return true;
    }

    public void restock(int quantity) {
        if (quantity > 0) {
            stock += quantity;
            System.out.println("Restocked " + quantity + " " + name + "(s). New stock: " + stock);
        }
    }

    // GOOD: Read-only access
    public String getName() {
        return name;
    }

    public double getPrice() {
        return price;
    }

    public int getStock() {
        return stock;
    }

    public boolean isInStock() {
        return stock > 0;
    }
}

public class GoodExample {
    public static void main(String[] args) {
        System.out.println("=== Bank Account Example ===\n");

        BankAccount account = new BankAccount("123456", 1000, "1234");

        // GOOD: Cannot access private properties
        // account.balance = -5000;  // Compile error!
        // account.pin = "0000";     // Compile error!

        // GOOD: Must use public methods with validation
        account.deposit(500);

        // GOOD: PIN required for sensitive operations
        account.withdraw(200, "1234");
        account.withdraw(200, "wrong");

        // GOOD: Balance check requires authentication
        Double balance = account.getBalance("1234");
        if (balance != null) {
            System.out.println("Current balance: $" + balance);
        }

        account.getBalance("wrong");

        // GOOD: Account number is read-only
        System.out.println("Account: " + account.getAccountNumber());

        System.out.println("\nBenefits:");
        System.out.println("- Data protection - sensitive info hidden");
        System.out.println("- Validation - invalid states prevented");
        System.out.println("- Security - passwords hashed, PINs required");
        System.out.println("- Business logic - enforced through methods");

        // ---------------------------------------------------------------------------

        System.out.println("\n\n=== User Example ===\n");

        User user = new User("john_doe", "john@example.com", "secret123", 25);

        // GOOD: Password is never exposed
        user.verifyPassword("wrong");
        user.verifyPassword("secret123");

        // GOOD: Validation prevents invalid data
        try {
            user.setEmail("invalid-email");
        } catch (IllegalArgumentException e) {
            System.out.println("Validation error: " + e.getMessage());
        }

        user.setEmail("newemail@example.com");
        user.promoteToAdmin("wrong");
        user.promoteToAdmin("superSecretAdminKey");
        user.displayProfile();

        // ---------------------------------------------------------------------------

        System.out.println("\n\n=== Database Example ===\n");

        Database db = new Database("localhost:5432");

        // GOOD: High-level API - no SQL knowledge needed
        db.saveUser("alice", "alice@example.com");
        db.findUserByEmail("alice@example.com");
        db.deleteUser("alice");

        System.out.println("\nBenefits:");
        System.out.println("- Implementation details hidden");
        System.out.println("- Easy to use");
        System.out.println("- Can change implementation without affecting users");

        // ---------------------------------------------------------------------------

        System.out.println("\n\n=== Shopping Cart Example ===\n");

        ShoppingCart cart = new ShoppingCart();
        cart.addItem("Laptop");
        cart.addItem("Mouse");
        cart.addItem("Keyboard");

        // GOOD: Cannot modify internal list
        List<String> items = cart.getItems();
        try {
            items.clear();  // Throws exception!
        } catch (UnsupportedOperationException e) {
            System.out.println("Cannot modify cart directly - protected!");
        }

        System.out.println("Cart items: " + cart.getItems());
        System.out.println("Item count: " + cart.getItemCount());

        // ---------------------------------------------------------------------------

        System.out.println("\n\n=== Product Example ===\n");

        Product product = new Product("Laptop", 999, 10);

        System.out.println("Product: " + product.getName());
        System.out.println("Price: $" + product.getPrice());
        System.out.println("Stock: " + product.getStock());
        System.out.println("In stock: " + product.isInStock());

        System.out.println("Price with 20% discount: $" + product.getPriceWithDiscount(0.2));

        product.purchase(3);
        product.purchase(20);  // Will fail
        product.restock(15);

        // ---------------------------------------------------------------------------

        System.out.println("\n\n=== Benefits of Encapsulation ===");
        System.out.println("GOOD: Data protection - sensitive info hidden");
        System.out.println("GOOD: Validation - invalid states prevented");
        System.out.println("GOOD: Security - passwords hashed, PINs required");
        System.out.println("GOOD: Business logic - enforced through methods");
        System.out.println("GOOD: Flexibility - implementation can change");
        System.out.println("GOOD: Control - managed access to data");
    }
}
