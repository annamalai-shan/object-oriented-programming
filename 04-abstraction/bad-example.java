/**
 * BAD: Poor abstraction - exposing complexity and implementation details
 */

// Problem 1: No abstraction - exposing all implementation details
class EmailSenderBad {
    public String smtpServer;
    public int smtpPort;
    public String username;
    public String password;

    public EmailSenderBad(String smtpServer, int smtpPort, String username, String password) {
        this.smtpServer = smtpServer;
        this.smtpPort = smtpPort;
        this.username = username;
        this.password = password;
    }

    // BAD: User needs to know SMTP details
    public void connectToServer() {
        System.out.println("Connecting to " + smtpServer + ":" + smtpPort);
    }

    public void authenticate() {
        System.out.println("Authenticating with " + username);
    }

    public void formatMessage(String to, String subject, String body) {
        System.out.println("Formatting email message");
    }

    public void sendToServer(String message) {
        System.out.println("Sending to SMTP server");
    }

    public void disconnect() {
        System.out.println("Disconnecting from server");
    }
}

// Problem 2: No interfaces - concrete implementations everywhere
class MySQLDatabase {
    public void executeMySQLQuery(String sql) {
        System.out.println("MySQL: " + sql);
    }
}

class PostgreSQLDatabase {
    public void executePostgreSQLQuery(String sql) {
        System.out.println("PostgreSQL: " + sql);
    }
}

// Problem 3: Leaking implementation details
class PaymentProcessorBad {
    private String apiKey;
    private String apiSecret;

    public PaymentProcessorBad(String apiKey, String apiSecret) {
        this.apiKey = apiKey;
        this.apiSecret = apiSecret;
    }

    // BAD: Users need to know about tokens, headers, etc.
    public String generateAuthToken() {
        return "Bearer " + apiKey;
    }

    public String buildPaymentRequest(double amount) {
        return "{\"amount\":" + amount + ",\"currency\":\"USD\"}";
    }

    public void sendHttpRequest(String url, String headers, String body) {
        System.out.println("POST " + url);
        System.out.println("Headers: " + headers);
        System.out.println("Body: " + body);
    }
}

// Problem 4: Too many methods exposing internal workings
class CarBad {
    public String brand;
    public boolean engineRunning;
    public int fuelLevel;

    public CarBad(String brand) {
        this.brand = brand;
        this.engineRunning = false;
        this.fuelLevel = 100;
    }

    // BAD: Exposing too many implementation details
    public void turnOnIgnition() {
        System.out.println("Ignition on");
    }

    public void startFuelPump() {
        System.out.println("Fuel pump started");
    }

    public void engageStarter() {
        System.out.println("Starter engaged");
    }

    public void initializeElectronics() {
        System.out.println("Electronics initialized");
    }

    // User needs to call all these in the right order!
}

// Problem 5: No abstraction layers
class ReportGeneratorBad {
    // BAD: Users need to know report generation details
    public void connectToDatabase() {
        System.out.println("Connecting to database");
    }

    public void queryData(String sql) {
        System.out.println("Querying: " + sql);
    }

    public void processData() {
        System.out.println("Processing data");
    }

    public void formatAsHTML() {
        System.out.println("Formatting as HTML");
    }

    public void saveToFile(String filename) {
        System.out.println("Saving to " + filename);
    }
}

public class BadExample {
    public static void main(String[] args) {
        System.out.println("=== Problem 1: No Abstraction - Too Many Details ===\n");

        EmailSenderBad emailSender = new EmailSenderBad("smtp.gmail.com", 587, "user@gmail.com", "password");

        // BAD: User needs to know all the steps
        emailSender.connectToServer();
        emailSender.authenticate();
        emailSender.formatMessage("recipient@example.com", "Hello", "Message body");
        emailSender.sendToServer("formatted message");
        emailSender.disconnect();

        System.out.println("\nProblems:");
        System.out.println("- User needs to know SMTP protocol");
        System.out.println("- Too many steps to do simple task");
        System.out.println("- Easy to forget a step");
        System.out.println("- Implementation details exposed");

        // ---------------------------------------------------------------------------

        System.out.println("\n=== Problem 2: No Interfaces ===\n");

        MySQLDatabase mysqlDb = new MySQLDatabase();
        mysqlDb.executeMySQLQuery("SELECT * FROM users");

        // BAD: If we switch to PostgreSQL, we need to change all code
        PostgreSQLDatabase postgresDb = new PostgreSQLDatabase();
        postgresDb.executePostgreSQLQuery("SELECT * FROM users");

        System.out.println("\nProblems:");
        System.out.println("- Tightly coupled to specific implementation");
        System.out.println("- Can't switch databases easily");
        System.out.println("- Different method names for same operation");

        // ---------------------------------------------------------------------------

        System.out.println("\n=== Problem 3: Leaking Implementation Details ===\n");

        PaymentProcessorBad processor = new PaymentProcessorBad("key123", "secret456");

        // BAD: User needs to know about HTTP, tokens, JSON
        String token = processor.generateAuthToken();
        String requestBody = processor.buildPaymentRequest(99.99);
        processor.sendHttpRequest("https://api.payment.com/charge", token, requestBody);

        System.out.println("\nProblems:");
        System.out.println("- User needs to know HTTP protocol");
        System.out.println("- User needs to know JSON format");
        System.out.println("- Implementation details exposed");

        // ---------------------------------------------------------------------------

        System.out.println("\n=== Problem 4: Too Many Public Methods ===\n");

        CarBad car = new CarBad("Toyota");

        // BAD: User needs to know car mechanics
        car.turnOnIgnition();
        car.startFuelPump();
        car.engageStarter();
        car.initializeElectronics();
        // Did we do them in the right order?

        System.out.println("\nProblems:");
        System.out.println("- Too many methods to remember");
        System.out.println("- Need to know correct sequence");
        System.out.println("- Complex for simple task");

        // ---------------------------------------------------------------------------

        System.out.println("\n=== Problem 5: No Abstraction Layers ===\n");

        ReportGeneratorBad reportGen = new ReportGeneratorBad();

        // BAD: User needs to orchestrate everything
        reportGen.connectToDatabase();
        reportGen.queryData("SELECT * FROM sales");
        reportGen.processData();
        reportGen.formatAsHTML();
        reportGen.saveToFile("report.html");

        System.out.println("\nProblems:");
        System.out.println("- Too many steps for simple task");
        System.out.println("- User needs to know process");
        System.out.println("- No high-level API");

        // ---------------------------------------------------------------------------

        System.out.println("\n\n=== Summary of Abstraction Problems ===");
        System.out.println("BAD: Exposing all implementation details");
        System.out.println("BAD: No interfaces - concrete implementations everywhere");
        System.out.println("BAD: Leaking implementation details");
        System.out.println("BAD: Too many public methods");
        System.out.println("BAD: No abstraction layers");
        System.out.println("BAD: Users need technical knowledge");
    }
}
