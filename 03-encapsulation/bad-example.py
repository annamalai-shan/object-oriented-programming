"""
BAD: No encapsulation - all properties are public and directly accessible
"""

class BankAccount:
    # BAD: Public properties - anyone can modify directly
    def __init__(self, account_number, initial_balance, pin):
        self.account_number = account_number
        self.balance = initial_balance
        self.pin = pin  # Security risk!
        self.transaction_history = []

# Problems in action:
account = BankAccount('123456', 1000, '1234')

# BAD: Problem 1: No validation - negative balance allowed
account.balance = -5000
print(f'Balance set to: {account.balance}')  # -5000 (invalid!)

# BAD: Problem 2: Security breach - PIN is exposed
print(f'PIN is visible: {account.pin}')  # '1234' - should never be accessible!

# BAD: Problem 3: Direct manipulation bypasses business logic
account.balance = account.balance + 100  # No transaction record
account.balance = account.balance - 50   # No validation or logging

# BAD: Problem 4: Transaction history can be tampered with
account.transaction_history = []  # Erased all history!
account.transaction_history.append('Fake transaction')  # Fraud!

# BAD: Problem 5: Account number can be changed
account.account_number = '999999'  # Should be immutable!

print('\n--- Problems Summary ---')
print(f'1. Balance can be negative: {account.balance}')
print(f'2. PIN is exposed: {account.pin}')
print('3. No transaction logging')
print(f'4. Transaction history tampered: {account.transaction_history}')
print(f'5. Account number changed: {account.account_number}')

# ---------------------------------------------------------------------------

# Another example: User class without encapsulation
print('\n=== User Without Encapsulation ===\n')

class User:
    def __init__(self, username, email, password, age):
        self.username = username
        self.email = email
        self.password = password  # BAD: Never expose passwords!
        self.age = age
        self.is_admin = False

user = User('john_doe', 'john@example.com', 'secret123', 25)

# BAD: Problem 1: Password is visible
print(f'User password exposed: {user.password}')

# BAD: Problem 2: No email validation
user.email = 'invalid-email'  # Should be rejected

# BAD: Problem 3: Age can be invalid
user.age = -5  # Impossible age

# BAD: Problem 4: Privilege escalation vulnerability
user.is_admin = True  # Anyone can make themselves admin!

# BAD: Problem 5: No consistency checks
user.username = ''  # Empty username allowed

print('\n--- User Problems Summary ---')
print(f'Password exposed: {user.password}')
print(f'Invalid email: {user.email}')
print(f'Invalid age: {user.age}')
print(f'Unauthorized admin: {user.is_admin}')
print(f'Empty username: {user.username}')

# ---------------------------------------------------------------------------

print('\n--- Real-World Impact ---')
print('1. Security breaches - sensitive data exposed')
print('2. Data corruption - invalid states allowed')
print('3. No audit trail - changes happen without logging')
print('4. Bugs hard to track - state changes from anywhere')
print('5. No validation - garbage in, garbage out')
