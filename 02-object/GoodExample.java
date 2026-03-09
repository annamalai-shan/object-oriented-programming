/**
 * GOOD: Proper object usage in Java
 */

import java.util.ArrayList;
import java.util.List;

public class GoodExample {

    // Solution 1: Using objects to group related data
    static class User {
        private String name;
        private int age;
        private String email;

        public User(String name, int age, String email) {
            this.name = name;
            this.age = age;
            this.email = email;
        }

        public void display() {
            System.out.println(name + " - " + age + " years old - " + email);
        }

        public String getName() {
            return name;
        }
    }

    static class GroupedDataSolution {
        public static void demonstrate() {
            System.out.println("=== Solution 1: Using Objects to Group Data ===\n");

            // GOOD: Data grouped in objects
            User user1 = new User("Alice", 25, "alice@example.com");
            User user2 = new User("Bob", 30, "bob@example.com");
            User user3 = new User("Charlie", 35, "charlie@example.com");

            user1.display();
            user2.display();
            user3.display();

            System.out.println("\nBenefits:");
            System.out.println("- Related data grouped together");
            System.out.println("- Easy to pass objects around");
            System.out.println("- Maintainable and organized");
            System.out.println("- Can add behavior to objects");
        }
    }

    // Solution 2: Rich objects with behavior
    static class Rectangle {
        private double width;
        private double height;

        public Rectangle(double width, double height) {
            this.width = width;
            this.height = height;
        }

        // GOOD: Behavior encapsulated in object
        public double getArea() {
            return width * height;
        }

        public double getPerimeter() {
            return 2 * (width + height);
        }

        public boolean isSquare() {
            return width == height;
        }

        public void display() {
            System.out.println("Rectangle: " + width + "x" + height);
            System.out.println("Area: " + getArea());
            System.out.println("Perimeter: " + getPerimeter());
            System.out.println("Is Square: " + isSquare());
        }
    }

    static class RichObjectsSolution {
        public static void demonstrate() {
            System.out.println("\n=== Solution 2: Rich Objects with Behavior ===\n");

            Rectangle rect1 = new Rectangle(5, 10);
            Rectangle rect2 = new Rectangle(7, 7);

            rect1.display();
            System.out.println();
            rect2.display();

            System.out.println("\nBenefits:");
            System.out.println("- Behavior encapsulated in object");
            System.out.println("- No external calculations needed");
            System.out.println("- Easy to use and maintain");
            System.out.println("- Self-contained business logic");
        }
    }

    // Solution 3: Objects with proper initialization
    static class Car {
        private String brand;
        private String model;
        private int year;
        private double mileage;

        // GOOD: Constructor ensures valid state
        public Car(String brand, String model, int year) {
            this.brand = brand;
            this.model = model;
            this.year = year;
            this.mileage = 0;
        }

        public void drive(double distance) {
            mileage += distance;
            System.out.println("Drove " + distance + " miles");
        }

        public void display() {
            System.out.println(brand + " " + model + " (" + year + ") - " + mileage + " miles");
        }
    }

    static class ProperInitializationSolution {
        public static void demonstrate() {
            System.out.println("\n=== Solution 3: Proper Object Initialization ===\n");

            // GOOD: Clean initialization with constructor
            Car car1 = new Car("Toyota", "Camry", 2020);
            Car car2 = new Car("Honda", "Civic", 2021);
            Car car3 = new Car("Ford", "Mustang", 2019);

            car1.drive(150);
            car2.drive(200);

            car1.display();
            car2.display();
            car3.display();

            System.out.println("\nBenefits:");
            System.out.println("- Clean initialization");
            System.out.println("- Always valid state");
            System.out.println("- Less code, fewer errors");
            System.out.println("- Can't forget to set properties");
        }
    }

    // Solution 4: Rich domain objects with encapsulated behavior
    static class BankAccount {
        private String accountNumber;
        private double balance;
        private List<String> transactionHistory;

        public BankAccount(String accountNumber, double initialBalance) {
            this.accountNumber = accountNumber;
            this.balance = initialBalance;
            this.transactionHistory = new ArrayList<>();
            addTransaction("Account opened with $" + initialBalance);
        }

        // GOOD: Behavior encapsulated
        public void deposit(double amount) {
            if (amount <= 0) {
                System.out.println("Deposit amount must be positive");
                return;
            }
            balance += amount;
            addTransaction("Deposited $" + amount);
            System.out.println("Deposited $" + amount + ". New balance: $" + balance);
        }

        public boolean withdraw(double amount) {
            if (amount <= 0) {
                System.out.println("Withdrawal amount must be positive");
                return false;
            }
            if (amount > balance) {
                System.out.println("Insufficient funds. Current balance: $" + balance);
                return false;
            }

            balance -= amount;
            addTransaction("Withdrew $" + amount);
            System.out.println("Withdrew $" + amount + ". New balance: $" + balance);
            return true;
        }

        public double getBalance() {
            return balance;
        }

        public void printHistory() {
            System.out.println("\nTransaction History for Account " + accountNumber + ":");
            for (String transaction : transactionHistory) {
                System.out.println("- " + transaction);
            }
        }

        private void addTransaction(String description) {
            transactionHistory.add(description);
        }
    }

    static class DomainObjectsSolution {
        public static void demonstrate() {
            System.out.println("\n=== Solution 4: Rich Domain Objects ===\n");

            BankAccount account = new BankAccount("123456", 1000);
            account.deposit(500);
            account.withdraw(200);
            account.withdraw(2000);  // Will fail
            System.out.println("Final balance: $" + account.getBalance());
            account.printHistory();

            System.out.println("\nBenefits:");
            System.out.println("- All behavior encapsulated");
            System.out.println("- Validation built-in");
            System.out.println("- Self-contained business logic");
            System.out.println("- Transaction history tracking");
        }
    }

    // Solution 5: Objects with relationships
    static class Customer {
        private String customerId;
        private String name;
        private String email;

        public Customer(String customerId, String name, String email) {
            this.customerId = customerId;
            this.name = name;
            this.email = email;
        }

        public String getCustomerId() {
            return customerId;
        }

        public String getName() {
            return name;
        }

        public void display() {
            System.out.println("Customer: " + name + " (" + customerId + ") - " + email);
        }
    }

    static class OrderItem {
        private String name;
        private double price;
        private int quantity;

        public OrderItem(String name, double price, int quantity) {
            this.name = name;
            this.price = price;
            this.quantity = quantity;
        }

        public double getTotalPrice() {
            return price * quantity;
        }

        public void display() {
            System.out.println("  - " + name + " x" + quantity + " @ $" + price + " = $" + getTotalPrice());
        }
    }

    static class Order {
        private String orderId;
        private Customer customer;  // GOOD: Object relationship
        private List<OrderItem> items;

        public Order(String orderId, Customer customer) {
            this.orderId = orderId;
            this.customer = customer;
            this.items = new ArrayList<>();
        }

        public void addItem(String name, double price, int quantity) {
            OrderItem item = new OrderItem(name, price, quantity);
            items.add(item);
            System.out.println("Added " + quantity + "x " + name + " to order");
        }

        public double getTotalAmount() {
            double total = 0;
            for (OrderItem item : items) {
                total += item.getTotalPrice();
            }
            return total;
        }

        public void display() {
            System.out.println("\n=== Order " + orderId + " ===");
            customer.display();
            System.out.println("\nItems:");
            for (OrderItem item : items) {
                item.display();
            }
            System.out.println("\nTotal: $" + getTotalAmount());
        }
    }

    static class ObjectRelationshipsSolution {
        public static void demonstrate() {
            System.out.println("\n=== Solution 5: Objects with Relationships ===\n");

            Customer customer = new Customer("CUST001", "John Doe", "john@example.com");
            Order order = new Order("ORD001", customer);

            order.addItem("Laptop", 999, 1);
            order.addItem("Mouse", 25, 2);
            order.addItem("Keyboard", 75, 1);

            order.display();

            System.out.println("\nBenefits:");
            System.out.println("- Clear object relationships");
            System.out.println("- Type-safe connections");
            System.out.println("- Easy to navigate between objects");
            System.out.println("- Encapsulated related data");
        }
    }

    // Solution 6: Working with collections of objects
    static class Product {
        private String name;
        private String category;
        private double price;

        public Product(String name, String category, double price) {
            this.name = name;
            this.category = category;
            this.price = price;
        }

        public void display() {
            System.out.println(name + " (" + category + ") - $" + price);
        }

        public String getCategory() {
            return category;
        }

        public double getPrice() {
            return price;
        }
    }

    static class ShoppingCart {
        private List<Product> products;

        public ShoppingCart() {
            this.products = new ArrayList<>();
        }

        public void addProduct(Product product) {
            products.add(product);
            System.out.println("Added to cart: " + product.name);
        }

        public int getItemCount() {
            return products.size();
        }

        public double getTotalPrice() {
            double total = 0;
            for (Product product : products) {
                total += product.getPrice();
            }
            return total;
        }

        public void displayAll() {
            System.out.println("\n=== Shopping Cart ===");
            for (Product product : products) {
                product.display();
            }
            System.out.println("\nTotal items: " + getItemCount());
            System.out.println("Total price: $" + getTotalPrice());
        }
    }

    static class CollectionsSolution {
        public static void demonstrate() {
            System.out.println("\n=== Solution 6: Collections of Objects ===\n");

            ShoppingCart cart = new ShoppingCart();
            cart.addProduct(new Product("Laptop", "Electronics", 1299));
            cart.addProduct(new Product("Java Book", "Books", 45));
            cart.addProduct(new Product("T-Shirt", "Clothing", 25));

            cart.displayAll();

            System.out.println("\nBenefits:");
            System.out.println("- Easy to work with multiple objects");
            System.out.println("- Type-safe collections");
            System.out.println("- Can perform aggregate operations");
            System.out.println("- Clean and maintainable");
        }
    }

    public static void main(String[] args) {
        GroupedDataSolution.demonstrate();
        RichObjectsSolution.demonstrate();
        ProperInitializationSolution.demonstrate();
        DomainObjectsSolution.demonstrate();
        ObjectRelationshipsSolution.demonstrate();
        CollectionsSolution.demonstrate();

        System.out.println("\n\n=== Benefits of Proper Object Usage ===");
        System.out.println("GOOD: Data and behavior grouped together");
        System.out.println("GOOD: Objects encapsulate business logic");
        System.out.println("GOOD: Easy to create and manage");
        System.out.println("GOOD: Clear relationships between objects");
        System.out.println("GOOD: Type-safe and maintainable");
        System.out.println("GOOD: Reusable and extensible");
        System.out.println("GOOD: Models real-world entities");
        System.out.println("GOOD: Self-contained with validation");
    }
}
