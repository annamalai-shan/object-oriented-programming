// BAD: No abstraction - exposing implementation details and tight coupling

// ❌ Problem 1: Exposing database implementation details
class UserService {
  private connectionString = 'mysql://localhost:3306/mydb';
  private connection: any;

  // ❌ Users need to know SQL
  getUserBySQL(sql: string): any {
    console.log(`Executing SQL: ${sql}`);
    // Directly executing SQL - no abstraction
    return this.executeQuery(sql);
  }

  // ❌ Exposing database-specific methods
  getMySQLConnection(): any {
    return this.connection;
  }

  // ❌ Concrete implementation exposed
  private executeQuery(sql: string): any {
    console.log('Executing MySQL query...');
    return { id: 1, name: 'John' };
  }

  // ❌ Database type is hardcoded
  saveUser(name: string, email: string): void {
    const sql = `INSERT INTO users (name, email) VALUES ('${name}', '${email}')`;
    console.log(`Running SQL: ${sql}`);
    // If we need to switch to MongoDB, this breaks everything!
  }
}

// Usage - too much knowledge required
const userService = new UserService();
userService.getUserBySQL('SELECT * FROM users WHERE id = 1'); // User needs SQL!
userService.saveUser('John', 'john@example.com');

// Problems:
// 1. Users must know SQL
// 2. Tied to MySQL - can't switch databases
// 3. No abstraction layer
// 4. Testing requires real database
// 5. Implementation details exposed

console.log('\n--- Problem 1: Database Implementation Exposed ---');

// ---------------------------------------------------------------------------

// ❌ Problem 2: No abstraction for payment processing
class OrderProcessor {
  processOrder(amount: number, paymentType: string): void {
    // ❌ If-else chains checking concrete types
    if (paymentType === 'credit-card') {
      // Credit card specific implementation exposed
      console.log('Processing credit card...');
      console.log('Validating CVV...');
      console.log('Checking expiry date...');
      console.log('Connecting to bank API...');
      console.log(`Charging $${amount} to credit card`);
    } else if (paymentType === 'paypal') {
      // PayPal specific implementation exposed
      console.log('Processing PayPal...');
      console.log('Redirecting to PayPal...');
      console.log('Waiting for OAuth...');
      console.log(`Charging $${amount} via PayPal`);
    } else if (paymentType === 'crypto') {
      // Crypto specific implementation exposed
      console.log('Processing crypto...');
      console.log('Generating wallet address...');
      console.log('Waiting for blockchain confirmation...');
      console.log(`Charging $${amount} in crypto`);
    }
    // ❌ Adding new payment method requires modifying this class!
  }
}

const orderProcessor = new OrderProcessor();
orderProcessor.processOrder(100, 'credit-card');
orderProcessor.processOrder(200, 'paypal');

// Problems:
// 1. Adding new payment method requires changing OrderProcessor
// 2. All payment logic mixed together
// 3. Can't test individual payment methods
// 4. Violates Open/Closed Principle
// 5. No abstraction layer

console.log('\n--- Problem 2: No Payment Abstraction ---');

// ---------------------------------------------------------------------------

// ❌ Problem 3: Email service exposing SMTP details
class EmailService {
  // ❌ Exposing SMTP configuration
  public smtpHost: string = 'smtp.gmail.com';
  public smtpPort: number = 587;
  public username: string = 'user@gmail.com';
  public password: string = 'password123'; // Security issue!

  sendEmail(to: string, subject: string, body: string): void {
    // ❌ User needs to know SMTP protocol details
    console.log('Establishing SMTP connection...');
    console.log(`Connecting to ${this.smtpHost}:${this.smtpPort}`);
    console.log('Authenticating...');
    console.log('Creating MIME message...');
    console.log('Setting headers...');
    console.log('Encoding body...');
    console.log(`Sending to ${to}`);
    console.log('Waiting for response...');
    console.log('Closing connection...');

    // If we want to switch to SendGrid or AWS SES, we need to change everything!
  }

  // ❌ Exposing internal methods
  public createMimeMessage(to: string, body: string): string {
    return `MIME message for ${to}`;
  }

  public establishConnection(): void {
    console.log('TCP connection established');
  }
}

const emailService = new EmailService();
emailService.sendEmail('user@example.com', 'Hello', 'Welcome!');

// Problems:
// 1. SMTP details exposed (host, port, protocol)
// 2. Can't switch email providers easily
// 3. Internal methods are public
// 4. Credentials exposed
// 5. No abstraction layer

console.log('\n--- Problem 3: Email Implementation Exposed ---');

// ---------------------------------------------------------------------------

// ❌ Problem 4: File storage without abstraction
class FileManager {
  // ❌ Hardcoded to local filesystem
  private basePath: string = '/Users/data/uploads/';

  saveFile(filename: string, content: string): void {
    const fullPath = this.basePath + filename;
    console.log(`Saving to local filesystem: ${fullPath}`);
    console.log('Opening file descriptor...');
    console.log('Writing bytes...');
    console.log('Flushing buffer...');
    console.log('Closing file...');

    // ❌ What if we want to save to AWS S3, Azure Blob, or Google Cloud Storage?
    // Entire class needs rewriting!
  }

  getFile(filename: string): string {
    const fullPath = this.basePath + filename;
    console.log(`Reading from local filesystem: ${fullPath}`);
    return 'file content';
  }

  // ❌ Exposing filesystem-specific operations
  public getFileDescriptor(filename: string): number {
    return 123; // File descriptor
  }

  public setPermissions(filename: string, mode: number): void {
    console.log(`chmod ${mode} ${filename}`);
  }
}

const fileManager = new FileManager();
fileManager.saveFile('document.txt', 'Hello World');

// Problems:
// 1. Tied to local filesystem
// 2. Can't switch to cloud storage
// 3. Filesystem details exposed
// 4. No abstraction for storage
// 5. Not portable across platforms

console.log('\n--- Problem 4: File Storage Not Abstracted ---');

// ---------------------------------------------------------------------------

// ❌ Problem 5: Notification system without abstraction
class NotificationManager {
  sendNotification(userId: string, message: string, type: string): void {
    // ❌ All notification methods in one place
    if (type === 'email') {
      console.log('SMTP connection...');
      console.log('Formatting email...');
      console.log(`Sending email to user ${userId}: ${message}`);
    } else if (type === 'sms') {
      console.log('Connecting to Twilio...');
      console.log('Formatting SMS...');
      console.log(`Sending SMS to user ${userId}: ${message}`);
    } else if (type === 'push') {
      console.log('Connecting to Firebase...');
      console.log('Creating push payload...');
      console.log(`Sending push to user ${userId}: ${message}`);
    } else if (type === 'slack') {
      console.log('Slack webhook call...');
      console.log(`Posting to Slack for user ${userId}: ${message}`);
    }
    // ❌ Each new channel requires modifying this method!
  }
}

const notificationManager = new NotificationManager();
notificationManager.sendNotification('user123', 'Hello!', 'email');
notificationManager.sendNotification('user123', 'Alert!', 'sms');

console.log('\n--- Problem 5: Notification Methods Not Abstracted ---');

// ---------------------------------------------------------------------------

console.log('\n\n=== Summary of Problems ===');
console.log('❌ Implementation details exposed to users');
console.log('❌ Tight coupling to specific technologies');
console.log('❌ Hard to test (need real databases, APIs, etc.)');
console.log('❌ Cannot swap implementations');
console.log('❌ If-else chains for different types');
console.log('❌ Adding new implementations requires changing existing code');
console.log('❌ Users need to know HOW things work, not just WHAT they do');
console.log('❌ No separation between interface and implementation');
console.log('❌ Violates Open/Closed Principle');
console.log('❌ Difficult to maintain and extend');

console.log('\n=== Real-World Impact ===');
console.log('1. Vendor lock-in - stuck with specific technologies');
console.log('2. Testing nightmare - requires real infrastructure');
console.log('3. Maintenance hell - changes ripple everywhere');
console.log('4. No flexibility - can\'t adapt to changing requirements');
console.log('5. Knowledge burden - users need deep implementation knowledge');
console.log('6. Code duplication - similar logic repeated for each type');
console.log('7. Bug multiplication - fix in one place, breaks others');
console.log('8. Team slowdown - everyone needs to understand everything');
