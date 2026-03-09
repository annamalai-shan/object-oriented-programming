/**
 * GOOD: Proper abstraction - hiding complexity, showing only essentials
 */

// Solution 1: Simple interface hiding complexity
class EmailSender {
    private String smtpServer;
    private int smtpPort;
    private String username;
    private String password;

    public EmailSender(String smtpServer, int smtpPort, String username, String password) {
        this.smtpServer = smtpServer;
        this.smtpPort = smtpPort;
        this.username = username;
        this.password = password;
    }

    // GOOD: Simple high-level method
    public void sendEmail(String to, String subject, String body) {
        connectToServer();
        authenticate();
        String message = formatMessage(to, subject, body);
        sendToServer(message);
        disconnect();
        System.out.println("Email sent successfully to " + to);
    }

    // GOOD: All complexity hidden in private methods
    private void connectToServer() {
        System.out.println("  [Internal] Connecting to " + smtpServer + ":" + smtpPort);
    }

    private void authenticate() {
        System.out.println("  [Internal] Authenticating");
    }

    private String formatMessage(String to, String subject, String body) {
        System.out.println("  [Internal] Formatting message");
        return "To: " + to + "\nSubject: " + subject + "\nBody: " + body;
    }

    private void sendToServer(String message) {
        System.out.println("  [Internal] Sending to server");
    }

    private void disconnect() {
        System.out.println("  [Internal] Disconnecting");
    }
}

// Solution 2: Using interfaces for abstraction
interface Database {
    void save(String table, String data);
    String find(String table, String id);
    void delete(String table, String id);
}

class MySQLDatabase implements Database {
    @Override
    public void save(String table, String data) {
        System.out.println("MySQL: INSERT INTO " + table + " VALUES (" + data + ")");
    }

    @Override
    public String find(String table, String id) {
        System.out.println("MySQL: SELECT * FROM " + table + " WHERE id = " + id);
        return "MySQL result";
    }

    @Override
    public void delete(String table, String id) {
        System.out.println("MySQL: DELETE FROM " + table + " WHERE id = " + id);
    }
}

class PostgreSQLDatabase implements Database {
    @Override
    public void save(String table, String data) {
        System.out.println("PostgreSQL: INSERT INTO " + table + " VALUES (" + data + ")");
    }

    @Override
    public String find(String table, String id) {
        System.out.println("PostgreSQL: SELECT * FROM " + table + " WHERE id = " + id);
        return "PostgreSQL result";
    }

    @Override
    public void delete(String table, String id) {
        System.out.println("PostgreSQL: DELETE FROM " + table + " WHERE id = " + id);
    }
}

// Solution 3: Hiding implementation details
class PaymentProcessor {
    private String apiKey;
    private String apiSecret;

    public PaymentProcessor(String apiKey, String apiSecret) {
        this.apiKey = apiKey;
        this.apiSecret = apiSecret;
    }

    // GOOD: Simple high-level API
    public boolean processPayment(double amount, String cardNumber) {
        String token = generateAuthToken();
        String request = buildPaymentRequest(amount);
        return sendHttpRequest(request, token);
    }

    // GOOD: All complexity hidden
    private String generateAuthToken() {
        System.out.println("  [Internal] Generating auth token");
        return "Bearer " + apiKey;
    }

    private String buildPaymentRequest(double amount) {
        System.out.println("  [Internal] Building payment request");
        return "{\"amount\":" + amount + "}";
    }

    private boolean sendHttpRequest(String request, String token) {
        System.out.println("  [Internal] Sending HTTP request");
        return true;
    }
}

// Solution 4: Simple interface for complex system
class Car {
    private String brand;
    private boolean engineRunning;
    private int fuelLevel;

    public Car(String brand) {
        this.brand = brand;
        this.engineRunning = false;
        this.fuelLevel = 100;
    }

    // GOOD: One simple method
    public void start() {
        if (engineRunning) {
            System.out.println("Car already running");
            return;
        }

        turnOnIgnition();
        startFuelPump();
        engageStarter();
        initializeElectronics();
        engineRunning = true;
        System.out.println(brand + " started successfully!");
    }

    // GOOD: One simple method
    public void stop() {
        if (!engineRunning) {
            System.out.println("Car already stopped");
            return;
        }

        shutdownElectronics();
        stopEngine();
        engineRunning = false;
        System.out.println(brand + " stopped");
    }

    // GOOD: Simple interface
    public void drive(int miles) {
        if (!engineRunning) {
            System.out.println("Start the car first!");
            return;
        }
        fuelLevel -= miles / 10;
        System.out.println("Drove " + miles + " miles. Fuel: " + fuelLevel + "%");
    }

    // GOOD: All complexity hidden
    private void turnOnIgnition() {
        System.out.println("  [Internal] Ignition on");
    }

    private void startFuelPump() {
        System.out.println("  [Internal] Fuel pump started");
    }

    private void engageStarter() {
        System.out.println("  [Internal] Starter engaged");
    }

    private void initializeElectronics() {
        System.out.println("  [Internal] Electronics initialized");
    }

    private void shutdownElectronics() {
        System.out.println("  [Internal] Electronics shutdown");
    }

    private void stopEngine() {
        System.out.println("  [Internal] Engine stopped");
    }
}

// Solution 5: High-level abstraction
class ReportGenerator {
    private String databaseUrl;

    public ReportGenerator(String databaseUrl) {
        this.databaseUrl = databaseUrl;
    }

    // GOOD: One simple method
    public void generateSalesReport(String filename) {
        System.out.println("Generating sales report...");
        connectToDatabase();
        String data = queryData("SELECT * FROM sales");
        String processed = processData(data);
        String formatted = formatAsHTML(processed);
        saveToFile(filename, formatted);
        System.out.println("Report generated: " + filename);
    }

    // GOOD: All steps hidden
    private void connectToDatabase() {
        System.out.println("  [Internal] Connecting to " + databaseUrl);
    }

    private String queryData(String sql) {
        System.out.println("  [Internal] Querying data");
        return "raw data";
    }

    private String processData(String data) {
        System.out.println("  [Internal] Processing data");
        return "processed data";
    }

    private String formatAsHTML(String data) {
        System.out.println("  [Internal] Formatting as HTML");
        return "<html>" + data + "</html>";
    }

    private void saveToFile(String filename, String content) {
        System.out.println("  [Internal] Saving to " + filename);
    }
}

// Solution 6: Abstract class defining contract
abstract class Shape {
    protected String color;

    public Shape(String color) {
        this.color = color;
    }

    // GOOD: Abstract methods define contract
    public abstract double getArea();
    public abstract double getPerimeter();

    // GOOD: Common implementation
    public void display() {
        System.out.println(color + " shape - Area: " + getArea() + ", Perimeter: " + getPerimeter());
    }
}

class Circle extends Shape {
    private double radius;

    public Circle(String color, double radius) {
        super(color);
        this.radius = radius;
    }

    @Override
    public double getArea() {
        return Math.PI * radius * radius;
    }

    @Override
    public double getPerimeter() {
        return 2 * Math.PI * radius;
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

// Solution 7: Interface for file operations
interface FileStorage {
    void save(String filename, String content);
    String load(String filename);
    void delete(String filename);
}

class LocalFileStorage implements FileStorage {
    @Override
    public void save(String filename, String content) {
        System.out.println("Saving to local filesystem: " + filename);
    }

    @Override
    public String load(String filename) {
        System.out.println("Loading from local filesystem: " + filename);
        return "file content";
    }

    @Override
    public void delete(String filename) {
        System.out.println("Deleting from local filesystem: " + filename);
    }
}

class CloudStorage implements FileStorage {
    @Override
    public void save(String filename, String content) {
        System.out.println("Uploading to cloud: " + filename);
    }

    @Override
    public String load(String filename) {
        System.out.println("Downloading from cloud: " + filename);
        return "file content";
    }

    @Override
    public void delete(String filename) {
        System.out.println("Deleting from cloud: " + filename);
    }
}

public class GoodExample {
    public static void main(String[] args) {
        System.out.println("=== Solution 1: Simple Interface Hiding Complexity ===\n");

        EmailSender emailSender = new EmailSender("smtp.gmail.com", 587, "user@gmail.com", "password");

        // GOOD: One simple method call!
        emailSender.sendEmail("recipient@example.com", "Hello", "This is the message body");

        System.out.println("\nBenefits:");
        System.out.println("- User doesn't need to know SMTP");
        System.out.println("- One simple method call");
        System.out.println("- Complexity hidden");

        // ---------------------------------------------------------------------------

        System.out.println("\n=== Solution 2: Using Interfaces ===\n");

        // GOOD: Can switch implementations easily
        Database db = new MySQLDatabase();
        db.save("users", "'John', 'john@example.com'");
        db.find("users", "1");

        // GOOD: Switch to PostgreSQL without changing code
        db = new PostgreSQLDatabase();
        db.save("users", "'Jane', 'jane@example.com'");
        db.find("users", "2");

        System.out.println("\nBenefits:");
        System.out.println("- Same interface for different implementations");
        System.out.println("- Easy to switch implementations");
        System.out.println("- Loose coupling");

        // ---------------------------------------------------------------------------

        System.out.println("\n=== Solution 3: Hiding Implementation Details ===\n");

        PaymentProcessor processor = new PaymentProcessor("key123", "secret456");

        // GOOD: Simple API, complexity hidden
        boolean success = processor.processPayment(99.99, "1234-5678-9012-3456");
        System.out.println("Payment processed: " + success);

        System.out.println("\nBenefits:");
        System.out.println("- User doesn't need HTTP knowledge");
        System.out.println("- Simple method call");
        System.out.println("- Implementation can change");

        // ---------------------------------------------------------------------------

        System.out.println("\n=== Solution 4: Simple Interface for Complex System ===\n");

        Car car = new Car("Toyota");

        // GOOD: Simple methods!
        car.start();
        car.drive(50);
        car.stop();

        System.out.println("\nBenefits:");
        System.out.println("- Simple to use");
        System.out.println("- Don't need to know mechanics");
        System.out.println("- Clean interface");

        // ---------------------------------------------------------------------------

        System.out.println("\n=== Solution 5: High-Level Abstraction ===\n");

        ReportGenerator reportGen = new ReportGenerator("jdbc:mysql://localhost:3306/db");

        // GOOD: One method does everything!
        reportGen.generateSalesReport("sales_report.html");

        System.out.println("\nBenefits:");
        System.out.println("- One simple method");
        System.out.println("- All complexity hidden");
        System.out.println("- Easy to use");

        // ---------------------------------------------------------------------------

        System.out.println("\n=== Solution 6: Abstract Classes ===\n");

        Shape circle = new Circle("Red", 5);
        Shape rectangle = new Rectangle("Blue", 4, 6);

        circle.display();
        rectangle.display();

        System.out.println("\nBenefits:");
        System.out.println("- Common interface");
        System.out.println("- Shared behavior");
        System.out.println("- Implementation flexibility");

        // ---------------------------------------------------------------------------

        System.out.println("\n=== Solution 7: Interface for Different Implementations ===\n");

        FileStorage localStorage = new LocalFileStorage();
        localStorage.save("document.txt", "content");
        localStorage.load("document.txt");

        FileStorage cloudStorage = new CloudStorage();
        cloudStorage.save("document.txt", "content");
        cloudStorage.load("document.txt");

        System.out.println("\nBenefits:");
        System.out.println("- Same interface, different storage");
        System.out.println("- Easy to switch storage types");
        System.out.println("- Implementation details hidden");

        // ---------------------------------------------------------------------------

        System.out.println("\n\n=== Benefits of Abstraction ===");
        System.out.println("GOOD: Complexity hidden from users");
        System.out.println("GOOD: Simple, clean interfaces");
        System.out.println("GOOD: Implementation details private");
        System.out.println("GOOD: Easy to use");
        System.out.println("GOOD: Can change implementation without affecting users");
        System.out.println("GOOD: Reduces cognitive load");
    }
}
