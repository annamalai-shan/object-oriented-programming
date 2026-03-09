/**
 * BAD: Poor use of inheritance
 */

// Problem 1: Wrong "is-a" relationship
class Rectangle {
    protected int width;
    protected int height;

    public Rectangle(int width, int height) {
        this.width = width;
        this.height = height;
    }

    public void setWidth(int width) {
        this.width = width;
    }

    public void setHeight(int height) {
        this.height = height;
    }

    public int getArea() {
        return width * height;
    }
}

// BAD: Square is NOT a Rectangle (Liskov Substitution violation)
class Square extends Rectangle {
    public Square(int size) {
        super(size, size);
    }

    @Override
    public void setWidth(int width) {
        this.width = width;
        this.height = width;  // Must keep them equal
    }

    @Override
    public void setHeight(int height) {
        this.width = height;  // Must keep them equal
        this.height = height;
    }
}

// Problem 2: Inheritance for code reuse (should use composition)
class Database {
    protected String connectionString;

    public Database(String connectionString) {
        this.connectionString = connectionString;
    }

    public void save(String data) {
        System.out.println("Saving to database: " + data);
    }

    public String find(String id) {
        System.out.println("Finding in database: " + id);
        return "data";
    }
}

// BAD: Logger is NOT a Database (wrong relationship)
class Logger extends Database {
    public Logger(String connectionString) {
        super(connectionString);
    }

    public void log(String message) {
        save("LOG: " + message);  // Inheriting just to reuse save()
    }
}

// Problem 3: Deep inheritance hierarchy
class Vehicle {
    protected String brand;

    public Vehicle(String brand) {
        this.brand = brand;
    }
}

class MotorVehicle extends Vehicle {
    protected String fuelType;

    public MotorVehicle(String brand, String fuelType) {
        super(brand);
        this.fuelType = fuelType;
    }
}

class FourWheelMotorVehicle extends MotorVehicle {
    protected int doors;

    public FourWheelMotorVehicle(String brand, String fuelType, int doors) {
        super(brand, fuelType);
        this.doors = doors;
    }
}

// BAD: Too deep, hard to maintain
class PassengerFourWheelMotorVehicle extends FourWheelMotorVehicle {
    protected int seats;

    public PassengerFourWheelMotorVehicle(String brand, String fuelType, int doors, int seats) {
        super(brand, fuelType, doors);
        this.seats = seats;
    }
}

// Problem 4: LSP violation
class Bird {
    protected String name;

    public Bird(String name) {
        this.name = name;
    }

    public void fly() {
        System.out.println(name + " is flying");
    }

    public void eat() {
        System.out.println(name + " is eating");
    }
}

// BAD: Penguin can't fly!
class Penguin extends Bird {
    public Penguin(String name) {
        super(name);
    }

    @Override
    public void fly() {
        throw new UnsupportedOperationException("Penguins can't fly!");
    }
}

// Problem 5: Forced implementation of unused methods
interface Worker {
    void work();
    void eat();
    void sleep();
}

// BAD: Robot doesn't eat or sleep!
class Robot implements Worker {
    @Override
    public void work() {
        System.out.println("Robot working");
    }

    @Override
    public void eat() {
        // BAD: Robot doesn't eat!
        throw new UnsupportedOperationException("Robots don't eat");
    }

    @Override
    public void sleep() {
        // BAD: Robot doesn't sleep!
        throw new UnsupportedOperationException("Robots don't sleep");
    }
}

public class BadExample {
    public static void main(String[] args) {
        System.out.println("=== Problem 1: Wrong 'is-a' Relationship (LSP Violation) ===\n");

        Rectangle rect = new Rectangle(5, 10);
        System.out.println("Rectangle area: " + rect.getArea());

        rect.setWidth(3);
        System.out.println("After setWidth(3): " + rect.getArea());

        // BAD: Square breaks Liskov Substitution Principle
        Rectangle square = new Square(5);  // Using as Rectangle
        System.out.println("Square area: " + square.getArea());

        square.setWidth(3);  // Changes both width and height!
        System.out.println("After setWidth(3): " + square.getArea());  // Unexpected!

        System.out.println("\nProblems:");
        System.out.println("- Square is not truly a Rectangle");
        System.out.println("- Violates Liskov Substitution Principle");
        System.out.println("- Unexpected behavior");

        // ---------------------------------------------------------------------------

        System.out.println("\n=== Problem 2: Inheritance for Code Reuse ===\n");

        Logger logger = new Logger("jdbc:mysql://localhost:3306/logs");
        logger.log("Application started");

        // BAD: Logger inherits all database methods it doesn't need
        logger.find("123");  // Doesn't make sense for Logger

        System.out.println("\nProblems:");
        System.out.println("- Wrong relationship (Logger is-a Database?)");
        System.out.println("- Inherits unwanted methods");
        System.out.println("- Should use composition instead");

        // ---------------------------------------------------------------------------

        System.out.println("\n=== Problem 3: Deep Inheritance Hierarchy ===\n");

        PassengerFourWheelMotorVehicle car = new PassengerFourWheelMotorVehicle("Toyota", "Gasoline", 4, 5);
        System.out.println("Created car with brand: " + car.brand);

        System.out.println("\nProblems:");
        System.out.println("- Too many inheritance levels");
        System.out.println("- Hard to understand");
        System.out.println("- Fragile - changes ripple through hierarchy");
        System.out.println("- Difficult to maintain");

        // ---------------------------------------------------------------------------

        System.out.println("\n=== Problem 4: LSP Violation with Birds ===\n");

        Bird sparrow = new Bird("Sparrow");
        sparrow.fly();
        sparrow.eat();

        Bird penguin = new Penguin("Penguin");
        penguin.eat();
        try {
            penguin.fly();  // Throws exception!
        } catch (UnsupportedOperationException e) {
            System.out.println("Error: " + e.getMessage());
        }

        System.out.println("\nProblems:");
        System.out.println("- Penguin inherits fly() but can't use it");
        System.out.println("- Violates Liskov Substitution Principle");
        System.out.println("- Runtime errors");

        // ---------------------------------------------------------------------------

        System.out.println("\n=== Problem 5: Forced Implementation ===\n");

        Robot robot = new Robot();
        robot.work();

        try {
            robot.eat();  // Throws exception!
        } catch (UnsupportedOperationException e) {
            System.out.println("Error: " + e.getMessage());
        }

        try {
            robot.sleep();  // Throws exception!
        } catch (UnsupportedOperationException e) {
            System.out.println("Error: " + e.getMessage());
        }

        System.out.println("\nProblems:");
        System.out.println("- Forced to implement methods it doesn't need");
        System.out.println("- Interface too broad");
        System.out.println("- Violates Interface Segregation Principle");

        // ---------------------------------------------------------------------------

        System.out.println("\n\n=== Summary of Inheritance Problems ===");
        System.out.println("BAD: Wrong 'is-a' relationships");
        System.out.println("BAD: Using inheritance just for code reuse");
        System.out.println("BAD: Deep inheritance hierarchies");
        System.out.println("BAD: Liskov Substitution Principle violations");
        System.out.println("BAD: Forced implementation of unused methods");
        System.out.println("BAD: Interface Segregation violations");
    }
}
