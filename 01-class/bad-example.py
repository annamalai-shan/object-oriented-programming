"""
BAD: Poor class design
"""

# Problem 1: No constructor - properties not initialized
print('=== Problem 1: No Constructor ===\n')

class Product:
    # BAD: No __init__ method - properties undefined
    def display(self):
        # This will crash if name, price, quantity aren't set
        print(f"{self.name}: ${self.price}, Qty: {self.quantity}")

product1 = Product()
# BAD: Must manually set each property
product1.name = 'Laptop'
product1.price = 999
product1.quantity = 5
product1.display()

# Problems:
# - Objects created in invalid state
# - Easy to forget to set properties
# - No validation on creation
# - Error-prone

# ---------------------------------------------------------------------------

# Problem 2: Public properties with no encapsulation
print('\n=== Problem 2: No Encapsulation ===\n')

class BankAccount:
    # BAD: Everything public - no data protection
    def __init__(self, account_number, balance, pin):
        self.account_number = account_number
        self.balance = balance
        self.pin = pin  # Security breach!

account = BankAccount('123456', 1000, '1234')

# BAD: Can directly modify anything!
account.balance = -5000  # Invalid balance allowed
account.pin = '0000'  # Anyone can change PIN
print(f'PIN exposed: {account.pin}')
print(f'Invalid balance: {account.balance}')

# Problems:
# - No data protection
# - No validation
# - Security risks

# ---------------------------------------------------------------------------

# Problem 3: Methods that should be static
print('\n=== Problem 3: Methods Used Incorrectly ===\n')

class Calculator:
    def __init__(self, calculator_id):
        self.calculator_id = calculator_id  # Never used!

    # BAD: These should be static - don't use instance properties
    def add(self, a, b):
        return a + b

    def subtract(self, a, b):
        return a - b

# BAD: Must create object for no reason
calc = Calculator('calc1')
print(f'5 + 3 = {calc.add(5, 3)}')

# Problems:
# - Unnecessary object creation
# - Methods don't need instance state
# - Wastes memory

# ---------------------------------------------------------------------------

# Problem 4: God class - too many responsibilities
print('\n=== Problem 4: God Class ===\n')

class User:
    def __init__(self, name, email):
        self.name = name
        self.email = email

    # BAD: Database operations (should be separate)
    def save_to_database(self):
        print('Saving to database...')

    # BAD: Email operations (should be separate)
    def send_welcome_email(self):
        print('Sending welcome email...')

    # BAD: Validation (should be separate)
    def validate_email(self):
        return '@' in self.email

    # ... even more responsibilities!

user = User('John', 'john@example.com')
user.save_to_database()
user.send_welcome_email()

# Problems:
# - Too many responsibilities (violates SRP)
# - Hard to maintain
# - Difficult to test

# ---------------------------------------------------------------------------

# Problem 5: Not using 'self' correctly
print('\n=== Problem 5: Not Using "self" Correctly ===\n')

class Counter:
    count = 0  # BAD: Class variable, not instance variable!

    def increment(self):
        # BAD: Modifying class variable instead of instance
        Counter.count += 1

counter1 = Counter()
counter2 = Counter()
counter1.increment()
counter2.increment()
print(f'Counter1: {counter1.count}')  # 2 (shared!)
print(f'Counter2: {counter2.count}')  # 2 (shared!)

# Problems:
# - All instances share the same count
# - Not using instance variables correctly

# ---------------------------------------------------------------------------

# Problem 6: Meaningless names
print('\n=== Problem 6: Poor Naming ===\n')

class Data:
    def __init__(self, v1, v2, v3):
        self.val1 = v1
        self.val2 = v2
        self.val3 = v3

    def do_stuff(self):
        print('Doing something...')

data = Data('test', 42, True)
data.do_stuff()
# What does this class do?

# Problems:
# - No clear purpose
# - Hard to understand
# - No semantic meaning

# ---------------------------------------------------------------------------

print('\n\n=== Summary of Class Design Problems ===')
print('BAD: No constructor - uninitialized objects')
print('BAD: No encapsulation - everything public')
print('BAD: Instance methods that should be static')
print('BAD: God class - too many responsibilities')
print('BAD: Not using "self" correctly')
print('BAD: Poor naming - meaningless names')