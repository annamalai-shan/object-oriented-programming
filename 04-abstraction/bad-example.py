"""
BAD: No abstraction - exposing implementation details
"""

# Problem 1: Exposing database implementation details
print('=== Problem 1: Database Implementation Exposed ===\n')

class UserService:
    def __init__(self):
        self.connection_string = 'mysql://localhost:3306/mydb'

    # BAD: Users need to know SQL
    def get_user_by_sql(self, sql):
        print(f"Executing SQL: {sql}")
        return {'id': 1, 'name': 'John'}

    # BAD: Database type is hardcoded
    def save_user(self, name, email):
        sql = f"INSERT INTO users (name, email) VALUES ('{name}', '{email}')"
        print(f"Running SQL: {sql}")
        # If we switch to MongoDB, this breaks everything!

service = UserService()
service.get_user_by_sql('SELECT * FROM users WHERE id = 1')  # User needs SQL!

# Problems:
# - Users must know SQL
# - Tied to MySQL - can't switch databases
# - No abstraction layer
# - Testing requires real database

# ---------------------------------------------------------------------------

# Problem 2: No abstraction for payment processing
print('\n=== Problem 2: No Payment Abstraction ===\n')

class OrderProcessor:
    def process_order(self, amount, payment_type):
        # BAD: If-else chains checking concrete types
        if payment_type == 'credit-card':
            print('Processing credit card...')
            print('Validating CVV...')
            print(f'Charging ${amount} to credit card')
        elif payment_type == 'paypal':
            print('Processing PayPal...')
            print('Redirecting to PayPal...')
            print(f'Charging ${amount} via PayPal')
        elif payment_type == 'crypto':
            print('Processing crypto...')
            print('Generating wallet address...')
            print(f'Charging ${amount} in crypto')
        # BAD: Adding new payment method requires modifying this class!

processor = OrderProcessor()
processor.process_order(100, 'credit-card')

# Problems:
# - Adding new payment method requires changing OrderProcessor
# - All payment logic mixed together
# - Can't test individual payment methods
# - Violates Open/Closed Principle

# ---------------------------------------------------------------------------

# Problem 3: Email service exposing SMTP details
print('\n=== Problem 3: Email Implementation Exposed ===\n')

class EmailService:
    # BAD: Exposing SMTP configuration
    def __init__(self):
        self.smtp_host = 'smtp.gmail.com'
        self.smtp_port = 587
        self.username = 'user@gmail.com'
        self.password = 'password123'  # Security issue!

    def send_email(self, to, subject, body):
        # BAD: User needs to know SMTP protocol details
        print('Establishing SMTP connection...')
        print(f"Connecting to {self.smtp_host}:{self.smtp_port}")
        print('Authenticating...')
        print(f"Sending to {to}")
        # If we switch to SendGrid, we need to change everything!

email_service = EmailService()
email_service.send_email('user@example.com', 'Hello', 'Welcome!')

# Problems:
# - SMTP details exposed
# - Can't switch email providers easily
# - Credentials exposed
# - No abstraction layer

# ---------------------------------------------------------------------------

# Problem 4: Notification system without abstraction
print('\n=== Problem 4: Notification Methods Not Abstracted ===\n')

class NotificationManager:
    def send_notification(self, user_id, message, notification_type):
        # BAD: All notification methods in one place
        if notification_type == 'email':
            print(f"SMTP connection... Sending email to {user_id}: {message}")
        elif notification_type == 'sms':
            print(f"Connecting to Twilio... Sending SMS to {user_id}: {message}")
        elif notification_type == 'push':
            print(f"Connecting to Firebase... Sending push to {user_id}: {message}")
        # BAD: Each new channel requires modifying this method!

manager = NotificationManager()
manager.send_notification('user123', 'Hello!', 'email')

# Problems:
# - Adding new channel requires modifying this method
# - All logic in one place
# - Hard to test individual channels
# - No separation of concerns

# ---------------------------------------------------------------------------

print('\n\n=== Summary of Problems ===')
print('BAD: Implementation details exposed to users')
print('BAD: Tight coupling to specific technologies')
print('BAD: Hard to test (need real databases, APIs, etc.)')
print('BAD: Cannot swap implementations')
print('BAD: If-else chains for different types')
print('BAD: Adding new implementations requires changing existing code')
