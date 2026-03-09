// GOOD: Proper abstraction with interfaces and implementation hiding

// ✅ Solution 1: Abstract database interface

// Define WHAT operations are available, not HOW they work
interface Database {
  save(collection: string, data: any): Promise<void>;
  find(collection: string, id: string): Promise<any>;
  update(collection: string, id: string, data: any): Promise<void>;
  delete(collection: string, id: string): Promise<void>;
}

// Concrete implementation 1: MySQL (hidden details)
class MySQLDatabase implements Database {
  async save(collection: string, data: any): Promise<void> {
    // Internal MySQL implementation - users don't see this
    console.log(`[MySQL] Saving to ${collection}`);
    // const sql = `INSERT INTO ${collection} ...`;
    // execute SQL query
  }

  async find(collection: string, id: string): Promise<any> {
    console.log(`[MySQL] Finding in ${collection} with id ${id}`);
    return { id, name: 'John' };
  }

  async update(collection: string, id: string, data: any): Promise<void> {
    console.log(`[MySQL] Updating ${collection}`);
  }

  async delete(collection: string, id: string): Promise<void> {
    console.log(`[MySQL] Deleting from ${collection}`);
  }
}

// Concrete implementation 2: MongoDB (hidden details)
class MongoDatabase implements Database {
  async save(collection: string, data: any): Promise<void> {
    // Internal MongoDB implementation - completely different, users don't care
    console.log(`[MongoDB] Inserting into ${collection}`);
    // db.collection(collection).insertOne(data)
  }

  async find(collection: string, id: string): Promise<any> {
    console.log(`[MongoDB] Finding in ${collection} with _id ${id}`);
    return { _id: id, name: 'Jane' };
  }

  async update(collection: string, id: string, data: any): Promise<void> {
    console.log(`[MongoDB] Updating ${collection}`);
  }

  async delete(collection: string, id: string): Promise<void> {
    console.log(`[MongoDB] Deleting from ${collection}`);
  }
}

// ✅ Service depends on abstraction, not concrete implementation
class UserService {
  constructor(private database: Database) {} // Abstract interface!

  async createUser(name: string, email: string): Promise<void> {
    // Doesn't know or care if it's MySQL, MongoDB, PostgreSQL, etc.
    await this.database.save('users', { name, email });
    console.log('User created successfully');
  }

  async getUser(id: string): Promise<any> {
    return await this.database.find('users', id);
  }

  async updateUser(id: string, data: any): Promise<void> {
    await this.database.update('users', id, data);
  }

  async deleteUser(id: string): Promise<void> {
    await this.database.delete('users', id);
  }
}

// ✅ Usage - can swap implementations easily
console.log('=== Database Abstraction Example ===\n');

console.log('--- Using MySQL ---');
const mysqlDb = new MySQLDatabase();
const userServiceMySQL = new UserService(mysqlDb);
await userServiceMySQL.createUser('John', 'john@example.com');
await userServiceMySQL.getUser('123');

console.log('\n--- Using MongoDB ---');
const mongoDb = new MongoDatabase();
const userServiceMongo = new UserService(mongoDb);
await userServiceMongo.createUser('Jane', 'jane@example.com');
await userServiceMongo.getUser('456');

// Benefits:
// ✅ UserService doesn't know implementation details
// ✅ Can switch databases without changing UserService
// ✅ Easy to test with mock database
// ✅ Each database can change internally without affecting users

// ---------------------------------------------------------------------------

// ✅ Solution 2: Payment processor abstraction

// Abstract payment interface
interface PaymentProcessor {
  processPayment(amount: number): Promise<boolean>;
  refund(transactionId: string): Promise<boolean>;
}

// Concrete implementations
class CreditCardProcessor implements PaymentProcessor {
  async processPayment(amount: number): Promise<boolean> {
    console.log(`[CreditCard] Processing $${amount}`);
    // Internal: validate CVV, check expiry, call bank API, etc.
    return true;
  }

  async refund(transactionId: string): Promise<boolean> {
    console.log(`[CreditCard] Refunding transaction ${transactionId}`);
    return true;
  }
}

class PayPalProcessor implements PaymentProcessor {
  async processPayment(amount: number): Promise<boolean> {
    console.log(`[PayPal] Processing $${amount}`);
    // Internal: OAuth, redirect, webhook, etc.
    return true;
  }

  async refund(transactionId: string): Promise<boolean> {
    console.log(`[PayPal] Refunding transaction ${transactionId}`);
    return true;
  }
}

class CryptoProcessor implements PaymentProcessor {
  async processPayment(amount: number): Promise<boolean> {
    console.log(`[Crypto] Processing $${amount}`);
    // Internal: wallet address, blockchain, confirmations, etc.
    return true;
  }

  async refund(transactionId: string): Promise<boolean> {
    console.log(`[Crypto] Refunding transaction ${transactionId}`);
    return true;
  }
}

// ✅ Order service uses abstraction
class OrderProcessor {
  constructor(private paymentProcessor: PaymentProcessor) {}

  async processOrder(amount: number): Promise<void> {
    console.log(`Processing order for $${amount}`);
    const success = await this.paymentProcessor.processPayment(amount);

    if (success) {
      console.log('Order completed successfully');
    } else {
      console.log('Payment failed');
    }
  }
}

console.log('\n\n=== Payment Abstraction Example ===\n');

console.log('--- Credit Card ---');
const ccProcessor = new CreditCardProcessor();
const orderWithCC = new OrderProcessor(ccProcessor);
await orderWithCC.processOrder(100);

console.log('\n--- PayPal ---');
const paypalProcessor = new PayPalProcessor();
const orderWithPayPal = new OrderProcessor(paypalProcessor);
await orderWithPayPal.processOrder(200);

console.log('\n--- Crypto ---');
const cryptoProcessor = new CryptoProcessor();
const orderWithCrypto = new OrderProcessor(cryptoProcessor);
await orderWithCrypto.processOrder(300);

// ✅ Benefits:
// - Adding new payment method doesn't change OrderProcessor
// - Each processor encapsulates its own logic
// - Easy to test with mock processor
// - Open/Closed Principle: open for extension, closed for modification

// ---------------------------------------------------------------------------

// ✅ Solution 3: Abstract email service

interface EmailProvider {
  send(to: string, subject: string, body: string): Promise<void>;
}

class SMTPProvider implements EmailProvider {
  async send(to: string, subject: string, body: string): Promise<void> {
    // Internal SMTP details hidden
    console.log(`[SMTP] Sending email to ${to}`);
    // Connect, authenticate, send, disconnect
  }
}

class SendGridProvider implements EmailProvider {
  async send(to: string, subject: string, body: string): Promise<void> {
    // Internal SendGrid API details hidden
    console.log(`[SendGrid] Sending email to ${to}`);
    // API key, HTTP request, etc.
  }
}

class AWSEmailProvider implements EmailProvider {
  async send(to: string, subject: string, body: string): Promise<void> {
    // Internal AWS SES details hidden
    console.log(`[AWS SES] Sending email to ${to}`);
    // AWS credentials, SDK calls, etc.
  }
}

// ✅ Simple, abstract interface for users
class EmailService {
  constructor(private provider: EmailProvider) {}

  async sendWelcomeEmail(to: string): Promise<void> {
    // User doesn't know if it's SMTP, SendGrid, or AWS
    await this.provider.send(to, 'Welcome!', 'Thanks for joining us!');
    console.log('Welcome email sent');
  }

  async sendPasswordReset(to: string, resetLink: string): Promise<void> {
    await this.provider.send(
      to,
      'Password Reset',
      `Click here: ${resetLink}`
    );
    console.log('Password reset email sent');
  }
}

console.log('\n\n=== Email Abstraction Example ===\n');

const smtpProvider = new SMTPProvider();
const emailService = new EmailService(smtpProvider);
await emailService.sendWelcomeEmail('user@example.com');

// Can easily switch providers
const sendGridProvider = new SendGridProvider();
const emailService2 = new EmailService(sendGridProvider);
await emailService2.sendPasswordReset('user@example.com', 'https://reset.link');

// ---------------------------------------------------------------------------

// ✅ Solution 4: Abstract storage interface

interface StorageProvider {
  save(filename: string, content: string): Promise<void>;
  retrieve(filename: string): Promise<string>;
  delete(filename: string): Promise<void>;
}

class LocalFileStorage implements StorageProvider {
  async save(filename: string, content: string): Promise<void> {
    console.log(`[LocalFS] Saving ${filename}`);
    // fs.writeFileSync()
  }

  async retrieve(filename: string): Promise<string> {
    console.log(`[LocalFS] Reading ${filename}`);
    return 'file content';
  }

  async delete(filename: string): Promise<void> {
    console.log(`[LocalFS] Deleting ${filename}`);
  }
}

class S3Storage implements StorageProvider {
  async save(filename: string, content: string): Promise<void> {
    console.log(`[AWS S3] Uploading ${filename}`);
    // AWS SDK putObject()
  }

  async retrieve(filename: string): Promise<string> {
    console.log(`[AWS S3] Downloading ${filename}`);
    return 'file content from S3';
  }

  async delete(filename: string): Promise<void> {
    console.log(`[AWS S3] Deleting ${filename}`);
  }
}

class AzureBlobStorage implements StorageProvider {
  async save(filename: string, content: string): Promise<void> {
    console.log(`[Azure Blob] Uploading ${filename}`);
  }

  async retrieve(filename: string): Promise<string> {
    console.log(`[Azure Blob] Downloading ${filename}`);
    return 'file content from Azure';
  }

  async delete(filename: string): Promise<void> {
    console.log(`[Azure Blob] Deleting ${filename}`);
  }
}

// ✅ Document service uses abstraction
class DocumentService {
  constructor(private storage: StorageProvider) {}

  async saveDocument(name: string, content: string): Promise<void> {
    // Doesn't care about storage implementation
    await this.storage.save(name, content);
    console.log('Document saved');
  }

  async getDocument(name: string): Promise<string> {
    return await this.storage.retrieve(name);
  }
}

console.log('\n\n=== Storage Abstraction Example ===\n');

const localStorage = new LocalFileStorage();
const docService1 = new DocumentService(localStorage);
await docService1.saveDocument('doc.txt', 'Hello World');

const s3Storage = new S3Storage();
const docService2 = new DocumentService(s3Storage);
await docService2.saveDocument('doc.txt', 'Hello S3');

const azureStorage = new AzureBlobStorage();
const docService3 = new DocumentService(azureStorage);
await docService3.saveDocument('doc.txt', 'Hello Azure');

// ---------------------------------------------------------------------------

// ✅ Solution 5: Notification abstraction using abstract class

abstract class NotificationChannel {
  // Abstract method - must be implemented
  abstract send(userId: string, message: string): Promise<void>;

  // Concrete method - shared behavior
  async logNotification(userId: string, channel: string): Promise<void> {
    console.log(`[Log] Notification sent to ${userId} via ${channel}`);
  }
}

class EmailNotification extends NotificationChannel {
  async send(userId: string, message: string): Promise<void> {
    console.log(`[Email] Sending to user ${userId}: ${message}`);
    await this.logNotification(userId, 'email');
  }
}

class SMSNotification extends NotificationChannel {
  async send(userId: string, message: string): Promise<void> {
    console.log(`[SMS] Sending to user ${userId}: ${message}`);
    await this.logNotification(userId, 'sms');
  }
}

class PushNotification extends NotificationChannel {
  async send(userId: string, message: string): Promise<void> {
    console.log(`[Push] Sending to user ${userId}: ${message}`);
    await this.logNotification(userId, 'push');
  }
}

class SlackNotification extends NotificationChannel {
  async send(userId: string, message: string): Promise<void> {
    console.log(`[Slack] Sending to user ${userId}: ${message}`);
    await this.logNotification(userId, 'slack');
  }
}

// ✅ Notification manager works with abstract class
class NotificationManager {
  private channels: NotificationChannel[] = [];

  addChannel(channel: NotificationChannel): void {
    this.channels.push(channel);
  }

  async notifyUser(userId: string, message: string): Promise<void> {
    console.log(`\nNotifying user ${userId}: "${message}"`);
    for (const channel of this.channels) {
      await channel.send(userId, message);
    }
  }
}

console.log('\n\n=== Notification Abstraction Example ===\n');

const notificationManager = new NotificationManager();
notificationManager.addChannel(new EmailNotification());
notificationManager.addChannel(new SMSNotification());
notificationManager.addChannel(new PushNotification());

await notificationManager.notifyUser('user123', 'Your order has shipped!');

// Add Slack notification later without changing NotificationManager
notificationManager.addChannel(new SlackNotification());
await notificationManager.notifyUser('user456', 'New message received!');

// ---------------------------------------------------------------------------

console.log('\n\n=== Benefits of Abstraction ===');
console.log('✅ Implementation details hidden from users');
console.log('✅ Easy to swap implementations');
console.log('✅ Open for extension, closed for modification');
console.log('✅ Simple, clean interfaces');
console.log('✅ Easy to test with mock implementations');
console.log('✅ Reduced coupling between components');
console.log('✅ Users focus on WHAT, not HOW');
console.log('✅ Changes don\'t ripple through codebase');
console.log('✅ Multiple implementations coexist peacefully');
console.log('✅ Code is more maintainable and flexible');
