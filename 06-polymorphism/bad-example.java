/**
 * BAD: Not using polymorphism - type checking and duplication
 */

// Problem 1: Using type checking instead of polymorphism
class ShapeHandler {
    public void drawShape(Object shape, String type) {
        // BAD: Type checking with if-else
        if (type.equals("circle")) {
            System.out.println("Drawing circle");
        } else if (type.equals("rectangle")) {
            System.out.println("Drawing rectangle");
        } else if (type.equals("triangle")) {
            System.out.println("Drawing triangle");
        }
    }

    public double calculateArea(Object shape, String type) {
        // BAD: Type checking everywhere
        if (type.equals("circle")) {
            return 3.14 * 5 * 5;  // Hardcoded values
        } else if (type.equals("rectangle")) {
            return 10 * 5;
        } else if (type.equals("triangle")) {
            return (6 * 4) / 2.0;
        }
        return 0;
    }
}

// Problem 2: Separate methods for each type
class NotificationManager {
    // BAD: Different method for each type
    public void sendEmailNotification(String userId, String message) {
        System.out.println("[Email] Sending to " + userId + ": " + message);
    }

    public void sendSMSNotification(String userId, String message) {
        System.out.println("[SMS] Sending to " + userId + ": " + message);
    }

    public void sendPushNotification(String userId, String message) {
        System.out.println("[Push] Sending to " + userId + ": " + message);
    }

    // BAD: Adding new notification type requires new method
}

// Problem 3: Switch statements everywhere
class PaymentHandler {
    public void processPayment(String paymentType, double amount) {
        // BAD: Switch statement
        switch (paymentType) {
            case "creditcard":
                System.out.println("Processing $" + amount + " with credit card");
                break;
            case "paypal":
                System.out.println("Processing $" + amount + " with PayPal");
                break;
            case "bitcoin":
                System.out.println("Processing $" + amount + " with Bitcoin");
                break;
            default:
                System.out.println("Unknown payment type");
        }
    }
}

// Problem 4: instanceof checks
class VehicleManager {
    public void startVehicle(Object vehicle) {
        // BAD: instanceof checks
        if (vehicle instanceof CarBad) {
            System.out.println("Starting car: Turn key, press brake");
        } else if (vehicle instanceof TruckBad) {
            System.out.println("Starting truck: Air brake check, turn key");
        } else if (vehicle instanceof MotorcycleBad) {
            System.out.println("Starting motorcycle: Clutch in, turn key");
        }
    }
}

class CarBad {
    String name;
    CarBad(String name) { this.name = name; }
}

class TruckBad {
    String name;
    TruckBad(String name) { this.name = name; }
}

class MotorcycleBad {
    String name;
    MotorcycleBad(String name) { this.name = name; }
}

// Problem 5: Code duplication
class AnimalHandler {
    public void makeDogSound() {
        System.out.println("Woof!");
    }

    public void makeCatSound() {
        System.out.println("Meow!");
    }

    public void makeCowSound() {
        System.out.println("Moo!");
    }

    // BAD: Similar structure, repeated code
    public void handleDog(String name) {
        System.out.println("I'm " + name);
        makeDogSound();
    }

    public void handleCat(String name) {
        System.out.println("I'm " + name);
        makeCatSound();
    }

    public void handleCow(String name) {
        System.out.println("I'm " + name);
        makeCowSound();
    }
}

public class BadExample {
    public static void main(String[] args) {
        System.out.println("=== Problem 1: Type Checking Instead of Polymorphism ===\n");

        ShapeHandler handler = new ShapeHandler();

        // BAD: Must pass type as string
        handler.drawShape(new Object(), "circle");
        handler.drawShape(new Object(), "rectangle");
        handler.drawShape(new Object(), "triangle");

        double area = handler.calculateArea(new Object(), "circle");
        System.out.println("Area: " + area);

        System.out.println("\nProblems:");
        System.out.println("- Type checking with strings");
        System.out.println("- if-else chains");
        System.out.println("- Hard to add new shapes");
        System.out.println("- Error-prone (typos in strings)");

        // ---------------------------------------------------------------------------

        System.out.println("\n=== Problem 2: Separate Methods for Each Type ===\n");

        NotificationManager notifManager = new NotificationManager();

        // BAD: Different method for each type
        notifManager.sendEmailNotification("user1", "Hello");
        notifManager.sendSMSNotification("user2", "Hello");
        notifManager.sendPushNotification("user3", "Hello");

        System.out.println("\nProblems:");
        System.out.println("- Different method names");
        System.out.println("- Code duplication");
        System.out.println("- Hard to add new notification types");
        System.out.println("- Can't treat them uniformly");

        // ---------------------------------------------------------------------------

        System.out.println("\n=== Problem 3: Switch Statements ===\n");

        PaymentHandler paymentHandler = new PaymentHandler();

        // BAD: Switch on type
        paymentHandler.processPayment("creditcard", 100);
        paymentHandler.processPayment("paypal", 200);
        paymentHandler.processPayment("bitcoin", 300);

        System.out.println("\nProblems:");
        System.out.println("- Switch statements everywhere");
        System.out.println("- Must modify code to add new payment types");
        System.out.println("- Violates Open/Closed Principle");

        // ---------------------------------------------------------------------------

        System.out.println("\n=== Problem 4: instanceof Checks ===\n");

        VehicleManager vehicleManager = new VehicleManager();

        // BAD: instanceof checks
        vehicleManager.startVehicle(new CarBad("Toyota"));
        vehicleManager.startVehicle(new TruckBad("Volvo"));
        vehicleManager.startVehicle(new MotorcycleBad("Harley"));

        System.out.println("\nProblems:");
        System.out.println("- instanceof checks");
        System.out.println("- Type checking at runtime");
        System.out.println("- Hard to extend");

        // ---------------------------------------------------------------------------

        System.out.println("\n=== Problem 5: Code Duplication ===\n");

        AnimalHandler animalHandler = new AnimalHandler();

        // BAD: Different methods for each animal
        animalHandler.handleDog("Buddy");
        animalHandler.handleCat("Whiskers");
        animalHandler.handleCow("Bessie");

        System.out.println("\nProblems:");
        System.out.println("- Code duplication");
        System.out.println("- Similar structure repeated");
        System.out.println("- Hard to maintain");

        // ---------------------------------------------------------------------------

        System.out.println("\n\n=== Summary of Polymorphism Problems ===");
        System.out.println("BAD: Type checking with if-else");
        System.out.println("BAD: Switch statements on type");
        System.out.println("BAD: instanceof checks");
        System.out.println("BAD: Separate methods for each type");
        System.out.println("BAD: Code duplication");
        System.out.println("BAD: Hard to add new types");
        System.out.println("BAD: Violates Open/Closed Principle");
    }
}
