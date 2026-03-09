"""
GOOD: Proper abstraction - hiding implementation details
"""

from abc import ABC, abstractmethod

# Solution 1: Database abstraction
print('=== Solution 1: Database Abstraction ===\n')

# GOOD: Define WHAT, not HOW
class Database(ABC):
    @abstractmethod
    def save(self, data):
        pass

    @abstractmethod
    def find(self, id):
        pass

# Multiple implementations
class MySQLDatabase(Database):
    def save(self, data):
        print(f"MySQL: Saving {data}")

    def find(self, id):
        print(f"MySQL: Finding {id}")
        return {'id': id, 'data': 'some data'}

class MongoDatabase(Database):
    def save(self, data):
        print(f"MongoDB: Saving {data}")

    def find(self, id):
        print(f"MongoDB: Finding {id}")
        return {'id': id, 'data': 'some data'}

# GOOD: UserService depends on abstraction, not concrete implementation
class UserService:
    def __init__(self, database: Database):
        self._db = database

    def save_user(self, user_data):
        self._db.save(user_data)

    def get_user(self, user_id):
        return self._db.find(user_id)

# Can easily switch databases!
mysql_db = MySQLDatabase()
mongo_db = MongoDatabase()

service1 = UserService(mysql_db)
service1.save_user({'name': 'John'})

service2 = UserService(mongo_db)
service2.save_user({'name': 'Jane'})

# Benefits:
# - Can switch database without changing UserService
# - Easy to test (mock the Database interface)
# - No SQL exposure
# - Loose coupling

# ---------------------------------------------------------------------------

# Solution 2: Payment abstraction
print('\n=== Solution 2: Payment Abstraction ===\n')

# GOOD: Abstract payment interface
class PaymentProcessor(ABC):
    @abstractmethod
    def process_payment(self, amount):
        pass

class CreditCardPayment(PaymentProcessor):
    def process_payment(self, amount):
        print(f"Processing ${amount} with credit card")
        print("Validating CVV...")
        return True

class PayPalPayment(PaymentProcessor):
    def process_payment(self, amount):
        print(f"Processing ${amount} with PayPal")
        print("OAuth redirect...")
        return True

class CryptoPayment(PaymentProcessor):
    def process_payment(self, amount):
        print(f"Processing ${amount} with crypto")
        print("Generating wallet...")
        return True

# GOOD: OrderProcessor works with any payment processor
class OrderProcessor:
    def process_order(self, payment: PaymentProcessor, amount):
        print(f"\nProcessing order for ${amount}")
        payment.process_payment(amount)
        print("Order completed!\n")

# Easy to use different payment methods
processor = OrderProcessor()
processor.process_order(CreditCardPayment(), 100)
processor.process_order(PayPalPayment(), 200)
processor.process_order(CryptoPayment(), 300)

# Adding new payment method? Just create new class, no changes to OrderProcessor!

# Benefits:
# - Open/Closed Principle (open for extension, closed for modification)
# - No if-else chains
# - Easy to add new payment methods
# - Each payment method is independent

# ---------------------------------------------------------------------------

# Solution 3: Email abstraction
print('\n=== Solution 3: Email Abstraction ===\n')

# GOOD: Abstract email sender interface
class EmailSender(ABC):
    @abstractmethod
    def send(self, to, subject, body):
        pass

class SMTPEmailSender(EmailSender):
    def send(self, to, subject, body):
        print(f"SMTP: Sending email to {to}")
        print(f"Subject: {subject}")

class SendGridEmailSender(EmailSender):
    def send(self, to, subject, body):
        print(f"SendGrid: Sending email to {to}")
        print(f"Subject: {subject}")

class AWSEmailSender(EmailSender):
    def send(self, to, subject, body):
        print(f"AWS SES: Sending email to {to}")
        print(f"Subject: {subject}")

# GOOD: EmailService depends on abstraction
class EmailService:
    def __init__(self, sender: EmailSender):
        self._sender = sender

    def send_welcome_email(self, user_email):
        self._sender.send(user_email, 'Welcome!', 'Thanks for joining')

# Can easily switch email providers!
smtp_sender = SMTPEmailSender()
sendgrid_sender = SendGridEmailSender()

service1 = EmailService(smtp_sender)
service1.send_welcome_email('user@example.com')

service2 = EmailService(sendgrid_sender)
service2.send_welcome_email('user@example.com')

# Benefits:
# - No vendor lock-in
# - Easy to switch providers
# - Easy to test (mock EmailSender)
# - SMTP details hidden

# ---------------------------------------------------------------------------

# Solution 4: Notification abstraction
print('\n=== Solution 4: Notification Abstraction ===\n')

# GOOD: Abstract notification interface
class Notifier(ABC):
    @abstractmethod
    def send(self, user_id, message):
        pass

class EmailNotifier(Notifier):
    def send(self, user_id, message):
        print(f"Email: Sending to {user_id}: {message}")

class SMSNotifier(Notifier):
    def send(self, user_id, message):
        print(f"SMS: Sending to {user_id}: {message}")

class PushNotifier(Notifier):
    def send(self, user_id, message):
        print(f"Push: Sending to {user_id}: {message}")

class SlackNotifier(Notifier):
    def send(self, user_id, message):
        print(f"Slack: Sending to {user_id}: {message}")

# GOOD: NotificationService works with list of notifiers
class NotificationService:
    def __init__(self):
        self._notifiers = []

    def add_notifier(self, notifier: Notifier):
        self._notifiers.append(notifier)

    def notify(self, user_id, message):
        for notifier in self._notifiers:
            notifier.send(user_id, message)

# Easy to add/remove notification channels
service = NotificationService()
service.add_notifier(EmailNotifier())
service.add_notifier(SMSNotifier())
service.add_notifier(PushNotifier())

service.notify('user123', 'Your order shipped!')

# Adding Slack? Just create new notifier and add it!
service.add_notifier(SlackNotifier())
service.notify('user456', 'New message!')

# Benefits:
# - Easy to add new notification channels
# - Can combine multiple channels
# - Each notifier is independent
# - No changes to NotificationService needed

# ---------------------------------------------------------------------------

print('\n\n=== Benefits of Abstraction ===')
print('GOOD: Implementation details hidden')
print('GOOD: Easy to swap implementations')
print('GOOD: Easy to test (can mock interfaces)')
print('GOOD: Open/Closed Principle followed')
print('GOOD: Loose coupling')
print('GOOD: Each implementation is independent')
