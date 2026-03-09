/**
 * GOOD: Proper use of inheritance
 */

// Solution 1: Proper "is-a" relationship with composition
abstract class Shape {
    protected String color;

    public Shape(String color) {
        this.color = color;
    }

    public abstract double getArea();
    public abstract double getPerimeter();

    public void display() {
        System.out.println(color + " shape - Area: " + getArea() + ", Perimeter: " + getPerimeter());
    }
}

class Rectangle extends Shape {
    private double width;
    private double height;

    public Rectangle(String color, double width, double height) {
        super(color);
        this.width = width;
        this.height = height;
    }

    @Override
    public double getArea() {
        return width * height;
    }

    @Override
    public double getPerimeter() {
        return 2 * (width + height);
    }
}

// GOOD: Square is its own shape
class Square extends Shape {
    private double size;

    public Square(String color, double size) {
        super(color);
        this.size = size;
    }

    @Override
    public double getArea() {
        return size * size;
    }

    @Override
    public double getPerimeter() {
        return 4 * size;
    }
}

// Solution 2: Composition instead of inheritance for code reuse
class Database {
    private String connectionString;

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

// GOOD: Logger uses Database (has-a), not inherits from it
class Logger {
    private Database database;

    public Logger(Database database) {
        this.database = database;
    }

    public void log(String message) {
        String logEntry = "LOG: " + message;
        database.save(logEntry);
        System.out.println("Logged: " + message);
    }
}

// Solution 3: Shallow hierarchy with clear purpose
abstract class Animal {
    protected String name;

    public Animal(String name) {
        this.name = name;
    }

    public abstract void makeSound();

    public void eat() {
        System.out.println(name + " is eating");
    }
}

// GOOD: Only 2 levels - Animal → specific animals
class Dog extends Animal {
    public Dog(String name) {
        super(name);
    }

    @Override
    public void makeSound() {
        System.out.println(name + " says Woof!");
    }

    public void fetch() {
        System.out.println(name + " is fetching");
    }
}

class Cat extends Animal {
    public Cat(String name) {
        super(name);
    }

    @Override
    public void makeSound() {
        System.out.println(name + " says Meow!");
    }

    public void scratch() {
        System.out.println(name + " is scratching");
    }
}

// Solution 4: Proper hierarchy with LSP
abstract class Bird {
    protected String name;

    public Bird(String name) {
        this.name = name;
    }

    public abstract void eat();
    public abstract void makeSound();
}

// Separate interface for flying birds
abstract class FlyingBird extends Bird {
    public FlyingBird(String name) {
        super(name);
    }

    public abstract void fly();
}

class Sparrow extends FlyingBird {
    public Sparrow(String name) {
        super(name);
    }

    @Override
    public void eat() {
        System.out.println(name + " is eating seeds");
    }

    @Override
    public void fly() {
        System.out.println(name + " is flying");
    }

    @Override
    public void makeSound() {
        System.out.println("Chirp chirp");
    }
}

// GOOD: Penguin extends Bird, not FlyingBird
class Penguin extends Bird {
    public Penguin(String name) {
        super(name);
    }

    @Override
    public void eat() {
        System.out.println(name + " is eating fish");
    }

    @Override
    public void makeSound() {
        System.out.println("Squawk");
    }

    public void swim() {
        System.out.println(name + " is swimming");
    }
}

// Solution 5: Interface segregation
interface Workable {
    void work();
}

interface Eatable {
    void eat();
}

interface Sleepable {
    void sleep();
}

// Human implements all interfaces
class Human implements Workable, Eatable, Sleepable {
    private String name;

    public Human(String name) {
        this.name = name;
    }

    @Override
    public void work() {
        System.out.println(name + " is working");
    }

    @Override
    public void eat() {
        System.out.println(name + " is eating");
    }

    @Override
    public void sleep() {
        System.out.println(name + " is sleeping");
    }
}

// Robot only implements what it needs
class Robot implements Workable {
    private String model;

    public Robot(String model) {
        this.model = model;
    }

    @Override
    public void work() {
        System.out.println(model + " is working 24/7");
    }

    public void recharge() {
        System.out.println(model + " is recharging");
    }
}

// Solution 6: Template method pattern
abstract class DataProcessor {
    // Template method
    public void process() {
        loadData();
        parseData();
        saveResults();
    }

    protected abstract void loadData();
    protected abstract void parseData();

    protected void saveResults() {
        System.out.println("Saving results...");
    }
}

class CSVProcessor extends DataProcessor {
    @Override
    protected void loadData() {
        System.out.println("Loading CSV data");
    }

    @Override
    protected void parseData() {
        System.out.println("Parsing CSV");
    }
}

class JSONProcessor extends DataProcessor {
    @Override
    protected void loadData() {
        System.out.println("Loading JSON data");
    }

    @Override
    protected void parseData() {
        System.out.println("Parsing JSON");
    }
}

public class GoodExample {
    public static void main(String[] args) {
        System.out.println("=== Solution 1: Composition Over Inheritance ===\n");

        Shape rect = new Rectangle("Red", 5, 10);
        Shape square = new Square("Blue", 5);

        rect.display();
        square.display();

        System.out.println("\nBenefits:");
        System.out.println("- Each shape has appropriate behavior");
        System.out.println("- No LSP violations");
        System.out.println("- Can use both interchangeably as Shape");

        // ---------------------------------------------------------------------------

        System.out.println("\n=== Solution 2: Composition for Code Reuse ===\n");

        Database db = new Database("jdbc:mysql://localhost:3306/logs");
        Logger logger = new Logger(db);
        logger.log("Application started");

        System.out.println("\nBenefits:");
        System.out.println("- Correct relationship (has-a, not is-a)");
        System.out.println("- Logger only has its own methods");
        System.out.println("- More flexible");

        // ---------------------------------------------------------------------------

        System.out.println("\n=== Solution 3: Shallow Hierarchy ===\n");

        Dog dog = new Dog("Buddy");
        Cat cat = new Cat("Whiskers");

        dog.makeSound();
        dog.eat();
        dog.fetch();

        cat.makeSound();
        cat.eat();
        cat.scratch();

        System.out.println("\nBenefits:");
        System.out.println("- Shallow hierarchy (2 levels only)");
        System.out.println("- Easy to understand");
        System.out.println("- Easy to maintain");

        // ---------------------------------------------------------------------------

        System.out.println("\n=== Solution 4: Proper Hierarchy with LSP ===\n");

        Sparrow sparrow = new Sparrow("Tweety");
        sparrow.eat();
        sparrow.fly();
        sparrow.makeSound();

        Penguin penguin = new Penguin("Pingu");
        penguin.eat();
        penguin.swim();
        penguin.makeSound();
        // No fly() method - correct!

        System.out.println("\nBenefits:");
        System.out.println("- Correct hierarchy");
        System.out.println("- No LSP violations");
        System.out.println("- Each bird behaves appropriately");

        // ---------------------------------------------------------------------------

        System.out.println("\n=== Solution 5: Interface Segregation ===\n");

        Human human = new Human("Alice");
        human.work();
        human.eat();
        human.sleep();

        Robot robot = new Robot("R2D2");
        robot.work();
        robot.recharge();
        // No eat() or sleep() - correct!

        System.out.println("\nBenefits:");
        System.out.println("- No forced implementation");
        System.out.println("- Each class only implements what it needs");
        System.out.println("- Interface Segregation Principle");

        // ---------------------------------------------------------------------------

        System.out.println("\n=== Solution 6: Template Method Pattern ===\n");

        DataProcessor csvProcessor = new CSVProcessor();
        csvProcessor.process();

        System.out.println();

        DataProcessor jsonProcessor = new JSONProcessor();
        jsonProcessor.process();

        System.out.println("\nBenefits:");
        System.out.println("- Shared algorithm structure");
        System.out.println("- Subclasses customize specific steps");
        System.out.println("- Code reuse without duplication");

        // ---------------------------------------------------------------------------

        System.out.println("\n\n=== Benefits of Proper Inheritance ===");
        System.out.println("GOOD: True 'is-a' relationships only");
        System.out.println("GOOD: Liskov Substitution Principle followed");
        System.out.println("GOOD: Shallow hierarchies (1-2 levels)");
        System.out.println("GOOD: Composition over inheritance when appropriate");
        System.out.println("GOOD: Interface segregation");
        System.out.println("GOOD: No forced implementations");
        System.out.println("GOOD: Easy to extend and maintain");
    }
}
