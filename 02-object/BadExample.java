/**
 * BAD: Poor object usage in Java
 */

public class BadExample {

    // Problem 1: Not using objects at all - scattered data
    static class ScatteredDataProblem {
        public static void demonstrate() {
            System.out.println("=== Problem 1: Not Using Objects - Scattered Data ===\n");

            // BAD: Data scattered across unrelated variables
            String user1Name = "Alice";
            int user1Age = 25;
            String user1Email = "alice@example.com";

            String user2Name = "Bob";
            int user2Age = 30;
            String user2Email = "bob@example.com";

            String user3Name = "Charlie";
            int user3Age = 35;
            String user3Email = "charlie@example.com";

            // BAD: Hard to manage, no encapsulation
            System.out.println(user1Name + " - " + user1Age + " - " + user1Email);
            System.out.println(user2Name + " - " + user2Age + " - " + user2Email);
            System.out.println(user3Name + " - " + user3Age + " - " + user3Email);

            System.out.println("\nProblems:");
            System.out.println("- Data scattered everywhere");
            System.out.println("- No grouping of related data");
            System.out.println("- Hard to maintain and pass around");
            System.out.println("- Can't add behavior to data");
            System.out.println("- Error-prone with many variables");
        }
    }

    // Problem 2: Creating objects but not using them properly
    static class UnusedObjectsProblem {
        static class User {
            String name;
            String email;

            User(String name, String email) {
                this.name = name;
                this.email = email;
            }
        }

        public static void demonstrate() {
            System.out.println("\n=== Problem 2: Creating Objects But Not Using Them ===\n");

            // BAD: Creating objects but still using scattered variables
            User user = new User("John", "john@example.com");

            String name = "John";  // BAD: Duplicate data
            String email = "john@example.com";  // BAD: Duplicate data

            // BAD: Using scattered variables instead of object
            System.out.println("Name: " + name);
            System.out.println("Email: " + email);

            System.out.println("\nProblems:");
            System.out.println("- Objects created but not used");
            System.out.println("- Duplicate data in variables");
            System.out.println("- Risk of inconsistency");
            System.out.println("- Wasting object creation");
        }
    }

    // Problem 3: Not leveraging object methods - anemic objects
    static class AnemicObjectsProblem {
        static class Rectangle {
            double width;
            double height;

            Rectangle(double width, double height) {
                this.width = width;
                this.height = height;
            }
            // BAD: No methods, just data
        }

        public static void demonstrate() {
            System.out.println("\n=== Problem 3: Anemic Objects - No Behavior ===\n");

            Rectangle rect = new Rectangle(5, 10);

            // BAD: Calculating outside the object
            double area = rect.width * rect.height;
            double perimeter = 2 * (rect.width + rect.height);

            System.out.println("Rectangle: " + rect.width + "x" + rect.height);
            System.out.println("Area: " + area);
            System.out.println("Perimeter: " + perimeter);

            System.out.println("\nProblems:");
            System.out.println("- Logic scattered outside object");
            System.out.println("- Behavior not encapsulated");
            System.out.println("- Objects are just data containers");
            System.out.println("- Duplicate calculations everywhere");
        }
    }

    // Problem 4: Manual repetitive object creation
    static class ManualCreationProblem {
        static class Car {
            String brand;
            String model;
            int year;
            // BAD: No constructor
        }

        public static void demonstrate() {
            System.out.println("\n=== Problem 4: Manual Object Creation ===\n");

            // BAD: Repetitive manual creation
            Car car1 = new Car();
            car1.brand = "Toyota";
            car1.model = "Camry";
            car1.year = 2020;

            Car car2 = new Car();
            car2.brand = "Honda";
            car2.model = "Civic";
            car2.year = 2021;

            Car car3 = new Car();
            car3.brand = "Ford";
            car3.model = "Mustang";
            car3.year = 2019;

            System.out.println(car1.brand + " " + car1.model + " (" + car1.year + ")");
            System.out.println(car2.brand + " " + car2.model + " (" + car2.year + ")");
            System.out.println(car3.brand + " " + car3.model + " (" + car3.year + ")");

            System.out.println("\nProblems:");
            System.out.println("- Verbose and repetitive");
            System.out.println("- Easy to forget setting a field");
            System.out.println("- No validation");
            System.out.println("- Error-prone");
        }
    }

    // Problem 5: Objects without behavior - all logic external
    static class NoEncapsulationProblem {
        static class BankAccount {
            String accountNumber;
            double balance;
            // BAD: No methods, just data
        }

        public static void demonstrate() {
            System.out.println("\n=== Problem 5: No Encapsulation of Behavior ===\n");

            BankAccount account = new BankAccount();
            account.accountNumber = "123456";
            account.balance = 1000;

            // BAD: All logic outside the object
            double withdrawAmount = 200;
            if (account.balance >= withdrawAmount) {
                account.balance -= withdrawAmount;
                System.out.println("Withdrew: $" + withdrawAmount);
            }

            double depositAmount = 500;
            account.balance += depositAmount;
            System.out.println("Deposited: $" + depositAmount);

            System.out.println("Balance: $" + account.balance);

            System.out.println("\nProblems:");
            System.out.println("- Objects are just data containers");
            System.out.println("- No encapsulation of behavior");
            System.out.println("- Business logic scattered everywhere");
            System.out.println("- No validation or protection");
        }
    }

    // Problem 6: Not managing object relationships
    static class NoRelationshipsProblem {
        public static void demonstrate() {
            System.out.println("\n=== Problem 6: Not Managing Object Relationships ===\n");

            // BAD: Objects created separately with no relationships
            String orderId = "ORD001";
            String customerId = "CUST001";
            String customerName = "John Doe";
            String item1 = "Laptop";
            double price1 = 999;
            String item2 = "Mouse";
            double price2 = 25;

            // BAD: Manual tracking of relationships
            System.out.println("Order: " + orderId);
            System.out.println("Customer: " + customerId + " (" + customerName + ")");
            System.out.println("Items:");
            System.out.println("- " + item1 + ": $" + price1);
            System.out.println("- " + item2 + ": $" + price2);
            System.out.println("Total: $" + (price1 + price2));

            System.out.println("\nProblems:");
            System.out.println("- No explicit relationships");
            System.out.println("- Hard to maintain connections");
            System.out.println("- Error-prone manual tracking");
            System.out.println("- Can't navigate between related objects");
        }
    }

    public static void main(String[] args) {
        ScatteredDataProblem.demonstrate();
        UnusedObjectsProblem.demonstrate();
        AnemicObjectsProblem.demonstrate();
        ManualCreationProblem.demonstrate();
        NoEncapsulationProblem.demonstrate();
        NoRelationshipsProblem.demonstrate();

        System.out.println("\n\n=== Summary of Object Usage Problems ===");
        System.out.println("BAD: Not using objects - scattered data");
        System.out.println("BAD: Creating objects but not using them");
        System.out.println("BAD: Anemic objects - no behavior");
        System.out.println("BAD: Manual repetitive object creation");
        System.out.println("BAD: No encapsulation of behavior");
        System.out.println("BAD: Not managing object relationships");
        System.out.println("BAD: Objects as data holders only");
    }
}
