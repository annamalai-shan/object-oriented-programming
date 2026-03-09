/**
 * GOOD: Proper polymorphism - same interface, different implementations
 */

import java.util.ArrayList;
import java.util.List;

// Solution 1: Polymorphic shapes
interface Shape {
    double getArea();
    void draw();
}

class Circle implements Shape {
    private double radius;

    public Circle(double radius) {
        this.radius = radius;
    }

    @Override
    public double getArea() {
        return Math.PI * radius * radius;
    }

    @Override
    public void draw() {
        System.out.println("Drawing circle with radius " + radius);
    }
}

class Rectangle implements Shape {
    private double width;
    private double height;

    public Rectangle(double width, double height) {
        this.width = width;
        this.height = height;
    }

    @Override
    public double getArea() {
        return width * height;
    }

    @Override
    public void draw() {
        System.out.println("Drawing rectangle " + width + "x" + height);
    }
}

class Triangle implements Shape {
    private double base;
    private double height;

    public Triangle(double base, double height) {
        this.base = base;
        this.height = height;
    }

    @Override
    public double getArea() {
        return (base * height) / 2;
    }

    @Override
    public void draw() {
        System.out.println("Drawing triangle base=" + base + ", height=" + height);
    }
}

// Solution 2: Polymorphic notifications
interface Notifier {
    void send(String userId, String message);
}

class EmailNotifier implements Notifier {
    @Override
    public void send(String userId, String message) {
        System.out.println("[Email] Sending to " + userId + ": " + message);
    }
}

class SMSNotifier implements Notifier {
    @Override
    public void send(String userId, String message) {
        System.out.println("[SMS] Sending to " + userId + ": " + message);
    }
}

class PushNotifier implements Notifier {
    @Override
    public void send(String userId, String message) {
        System.out.println("[Push] Sending to " + userId + ": " + message);
    }
}

class SlackNotifier implements Notifier {
    @Override
    public void send(String userId, String message) {
        System.out.println("[Slack] Sending to " + userId + ": " + message);
    }
}

class NotificationService {
    private List<Notifier> notifiers = new ArrayList<>();

    public void addNotifier(Notifier notifier) {
        notifiers.add(notifier);
    }

    public void notify(String userId, String message) {
        // GOOD: Same method for all notifiers!
        for (Notifier notifier : notifiers) {
            notifier.send(userId, message);
        }
    }
}

// Solution 3: Polymorphic payments
interface PaymentMethod {
    boolean processPayment(double amount);
}

class CreditCard implements PaymentMethod {
    @Override
    public boolean processPayment(double amount) {
        System.out.println("Processing $" + amount + " with credit card");
        return true;
    }
}

class PayPal implements PaymentMethod {
    @Override
    public boolean processPayment(double amount) {
        System.out.println("Processing $" + amount + " with PayPal");
        return true;
    }
}

class Bitcoin implements PaymentMethod {
    @Override
    public boolean processPayment(double amount) {
        System.out.println("Processing $" + amount + " with Bitcoin");
        return true;
    }
}

class PaymentProcessor {
    public void process(PaymentMethod paymentMethod, double amount) {
        System.out.println("\nProcessing payment of $" + amount);
        if (paymentMethod.processPayment(amount)) {
            System.out.println("Payment successful!");
        }
    }
}

// Solution 4: Polymorphic vehicles
abstract class Vehicle {
    protected String name;

    public Vehicle(String name) {
        this.name = name;
    }

    public abstract void start();
    public abstract String getFuelType();
}

class Car extends Vehicle {
    public Car(String name) {
        super(name);
    }

    @Override
    public void start() {
        System.out.println("Starting car: " + name);
        System.out.println("Turn key, press brake");
    }

    @Override
    public String getFuelType() {
        return "gasoline";
    }
}

class Truck extends Vehicle {
    public Truck(String name) {
        super(name);
    }

    @Override
    public void start() {
        System.out.println("Starting truck: " + name);
        System.out.println("Air brake check, turn key");
    }

    @Override
    public String getFuelType() {
        return "diesel";
    }
}

class Motorcycle extends Vehicle {
    public Motorcycle(String name) {
        super(name);
    }

    @Override
    public void start() {
        System.out.println("Starting motorcycle: " + name);
        System.out.println("Clutch in, turn key");
    }

    @Override
    public String getFuelType() {
        return "gasoline";
    }
}

// Solution 5: Polymorphic animals
abstract class Animal {
    protected String name;

    public Animal(String name) {
        this.name = name;
    }

    public abstract void makeSound();

    public void introduce() {
        System.out.println("I'm " + name);
        makeSound();
    }
}

class Dog extends Animal {
    public Dog(String name) {
        super(name);
    }

    @Override
    public void makeSound() {
        System.out.println("Woof!");
    }
}

class Cat extends Animal {
    public Cat(String name) {
        super(name);
    }

    @Override
    public void makeSound() {
        System.out.println("Meow!");
    }
}

class Cow extends Animal {
    public Cow(String name) {
        super(name);
    }

    @Override
    public void makeSound() {
        System.out.println("Moo!");
    }
}

// Solution 6: Strategy pattern (polymorphism for algorithms)
interface SortStrategy {
    List<Integer> sort(List<Integer> data);
}

class BubbleSort implements SortStrategy {
    @Override
    public List<Integer> sort(List<Integer> data) {
        System.out.println("Bubble sorting: " + data);
        List<Integer> result = new ArrayList<>(data);
        result.sort(Integer::compareTo);
        return result;
    }
}

class QuickSort implements SortStrategy {
    @Override
    public List<Integer> sort(List<Integer> data) {
        System.out.println("Quick sorting: " + data);
        List<Integer> result = new ArrayList<>(data);
        result.sort(Integer::compareTo);
        return result;
    }
}

class MergeSort implements SortStrategy {
    @Override
    public List<Integer> sort(List<Integer> data) {
        System.out.println("Merge sorting: " + data);
        List<Integer> result = new ArrayList<>(data);
        result.sort(Integer::compareTo);
        return result;
    }
}

class DataSorter {
    private SortStrategy strategy;

    public DataSorter(SortStrategy strategy) {
        this.strategy = strategy;
    }

    public void setStrategy(SortStrategy strategy) {
        this.strategy = strategy;
    }

    public List<Integer> sort(List<Integer> data) {
        return strategy.sort(data);
    }
}

public class GoodExample {
    public static void main(String[] args) {
        System.out.println("=== Solution 1: Polymorphic Shapes ===\n");

        // GOOD: Work with any shape polymorphically
        List<Shape> shapes = new ArrayList<>();
        shapes.add(new Circle(5));
        shapes.add(new Rectangle(4, 6));
        shapes.add(new Triangle(3, 4));

        for (Shape shape : shapes) {
            shape.draw();
            System.out.println("Area: " + String.format("%.2f", shape.getArea()) + "\n");
        }

        System.out.println("Benefits:");
        System.out.println("- No if-else chains");
        System.out.println("- Easy to add new shapes");
        System.out.println("- Open/Closed Principle");
        System.out.println("- Uniform interface");

        // ---------------------------------------------------------------------------

        System.out.println("\n=== Solution 2: Polymorphic Notifications ===\n");

        NotificationService service = new NotificationService();
        service.addNotifier(new EmailNotifier());
        service.addNotifier(new SMSNotifier());
        service.addNotifier(new PushNotifier());

        service.notify("user1", "Your order shipped!");

        // Adding Slack? Just add it, no changes to NotificationService!
        service.addNotifier(new SlackNotifier());
        System.out.println();
        service.notify("user2", "New message!");

        System.out.println("\nBenefits:");
        System.out.println("- Single method handles all notifiers");
        System.out.println("- Easy to add new notifiers");
        System.out.println("- No code duplication");
        System.out.println("- Flexible and extensible");

        // ---------------------------------------------------------------------------

        System.out.println("\n=== Solution 3: Polymorphic Payments ===\n");

        PaymentProcessor processor = new PaymentProcessor();
        processor.process(new CreditCard(), 100);
        processor.process(new PayPal(), 200);
        processor.process(new Bitcoin(), 300);

        System.out.println("\nBenefits:");
        System.out.println("- Same method name for all");
        System.out.println("- No type checking needed");
        System.out.println("- Easy to add new payment methods");

        // ---------------------------------------------------------------------------

        System.out.println("\n=== Solution 4: Polymorphic Vehicles ===\n");

        List<Vehicle> vehicles = new ArrayList<>();
        vehicles.add(new Car("Toyota"));
        vehicles.add(new Truck("Volvo"));
        vehicles.add(new Motorcycle("Harley"));

        for (Vehicle vehicle : vehicles) {
            vehicle.start();
            System.out.println("Fuel type: " + vehicle.getFuelType() + "\n");
        }

        System.out.println("Benefits:");
        System.out.println("- No switch statements");
        System.out.println("- Behavior in each class");
        System.out.println("- Easy to add new vehicles");

        // ---------------------------------------------------------------------------

        System.out.println("\n=== Solution 5: Polymorphic Animals ===\n");

        List<Animal> animals = new ArrayList<>();
        animals.add(new Dog("Buddy"));
        animals.add(new Cat("Whiskers"));
        animals.add(new Cow("Bessie"));

        for (Animal animal : animals) {
            animal.introduce();
            System.out.println();
        }

        System.out.println("Benefits:");
        System.out.println("- Unified interface");
        System.out.println("- No type checking");
        System.out.println("- Clean, simple code");

        // ---------------------------------------------------------------------------

        System.out.println("\n=== Solution 6: Strategy Pattern ===\n");

        List<Integer> data = List.of(5, 2, 8, 1, 9);

        DataSorter sorter = new DataSorter(new BubbleSort());
        sorter.sort(data);

        sorter.setStrategy(new QuickSort());
        sorter.sort(data);

        sorter.setStrategy(new MergeSort());
        sorter.sort(data);

        System.out.println("\nBenefits:");
        System.out.println("- Interchangeable algorithms");
        System.out.println("- Change behavior at runtime");
        System.out.println("- Clean separation of concerns");

        // ---------------------------------------------------------------------------

        System.out.println("\n\n=== Benefits of Polymorphism ===");
        System.out.println("GOOD: Same interface, different implementations");
        System.out.println("GOOD: No type checking (if/instanceof)");
        System.out.println("GOOD: Easy to add new types");
        System.out.println("GOOD: Open/Closed Principle followed");
        System.out.println("GOOD: Clean, maintainable code");
        System.out.println("GOOD: Interchangeable objects");
        System.out.println("GOOD: Flexible and extensible");
    }
}
