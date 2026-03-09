"""
GOOD: Proper encapsulation with private properties and controlled access
"""

from datetime import datetime

class BankAccount:
    # GOOD: Private properties (by convention using _)
    def __init__(self, account_number, initial_balance, pin):
        if initial_balance < 0:
            raise ValueError('Initial balance cannot be negative')
        if not self._is_valid_pin(pin):
            raise ValueError('PIN must be 4 digits')

        self._account_number = account_number  # Immutable
        self._balance = initial_balance
        self._pin = pin  # Hidden for security
        self._transaction_history = []
        self._add_transaction('Account opened', initial_balance)

    # GOOD: Public method with validation
    def deposit(self, amount):
        if amount <= 0:
            raise ValueError('Deposit amount must be positive')
        self._balance += amount
        self._add_transaction('Deposit', amount)
        print(f"Deposited ${amount}. New balance: ${self._balance}")

    # GOOD: Public method with business logic and validation
    def withdraw(self, amount, entered_pin):
        if not self._verify_pin(entered_pin):
            print('Invalid PIN')
            return False
        if amount <= 0:
            print('Withdrawal amount must be positive')
            return False
        if amount > self._balance:
            print('Insufficient funds')
            return False

        self._balance -= amount
        self._add_transaction('Withdrawal', -amount)
        print(f"Withdrew ${amount}. New balance: ${self._balance}")
        return True

    # GOOD: Controlled read-only access
    def get_balance(self, entered_pin):
        if not self._verify_pin(entered_pin):
            print('Invalid PIN - access denied')
            return None
        return self._balance

    # GOOD: Return copy to prevent external modification
    def get_transaction_history(self, entered_pin):
        if not self._verify_pin(entered_pin):
            print('Invalid PIN - access denied')
            return None
        return self._transaction_history.copy()

    # GOOD: Read-only property (no setter)
    def get_account_number(self):
        return self._account_number

    # GOOD: Allow PIN change with proper verification
    def change_pin(self, old_pin, new_pin):
        if not self._verify_pin(old_pin):
            print('Invalid old PIN')
            return False
        if not self._is_valid_pin(new_pin):
            print('New PIN must be 4 digits')
            return False
        self._pin = new_pin
        self._add_transaction('PIN changed', 0)
        print('PIN changed successfully')
        return True

    # GOOD: Private helper methods
    def _verify_pin(self, entered_pin):
        return self._pin == entered_pin

    def _is_valid_pin(self, pin):
        return len(pin) == 4 and pin.isdigit()

    def _add_transaction(self, description, amount):
        self._transaction_history.append({
            'date': datetime.now(),
            'description': description,
            'amount': amount,
            'balance': self._balance
        })

# Usage demonstration:
print('=== Bank Account Example ===\n')

account = BankAccount('123456', 1000, '1234')

# GOOD: Cannot access private properties (by convention)
# account._balance = -5000  # Bad practice! Should not do this
# account._pin = '0000'     # Bad practice! Should not do this

# GOOD: Must use public methods with validation
account.deposit(500)

# GOOD: PIN required for sensitive operations
account.withdraw(200, '1234')
account.withdraw(200, 'wrong')

# GOOD: Balance check requires authentication
balance = account.get_balance('1234')
if balance is not None:
    print(f'Current balance: ${balance}')

unauthorized = account.get_balance('wrong')

# GOOD: Account number is read-only
print(f'Account: {account.get_account_number()}')

# GOOD: Transaction history is protected
history = account.get_transaction_history('1234')
if history:
    print('\nTransaction History:')
    for t in history:
        print(f"{t['date'].strftime('%Y-%m-%d %H:%M:%S')}: {t['description']} - ${t['amount']}")

# ---------------------------------------------------------------------------

# Another example: User class with proper encapsulation
print('\n\n=== User Example ===\n')

class User:
    def __init__(self, username, email, password, age):
        self._validate_username(username)
        self._validate_email(email)
        self._validate_age(age)

        self._username = username
        self._email = email
        self._password_hash = self._hash_password(password)
        self._age = age
        self._is_admin = False
        self._login_attempts = 0

    # GOOD: Public getters (read-only access)
    def get_username(self):
        return self._username

    def get_email(self):
        return self._email

    def get_age(self):
        return self._age

    def is_user_admin(self):
        return self._is_admin

    # GOOD: Controlled setters with validation
    def set_email(self, new_email):
        self._validate_email(new_email)
        self._email = new_email
        print('Email updated successfully')

    def set_age(self, new_age):
        self._validate_age(new_age)
        self._age = new_age

    # GOOD: Secure password verification (no exposure)
    def verify_password(self, password):
        if self._login_attempts >= 3:
            print('Account locked due to too many failed attempts')
            return False

        is_valid = self._hash_password(password) == self._password_hash
        if not is_valid:
            self._login_attempts += 1
            print(f"Invalid password. Attempts: {self._login_attempts}/3")
        else:
            self._login_attempts = 0  # Reset on successful login
        return is_valid

    # GOOD: Controlled privilege escalation
    def promote_to_admin(self, admin_password):
        # In real app, this would verify admin credentials
        if admin_password == 'superSecretAdminKey':
            self._is_admin = True
            print('User promoted to admin')
            return True
        print('Invalid admin credentials')
        return False

    # GOOD: Private validation methods
    def _validate_username(self, username):
        if not username or len(username) < 3:
            raise ValueError('Username must be at least 3 characters')

    def _validate_email(self, email):
        if '@' not in email or '.' not in email:
            raise ValueError('Invalid email format')

    def _validate_age(self, age):
        if age < 0 or age > 150:
            raise ValueError('Age must be between 0 and 150')

    def _hash_password(self, password):
        # Simplified hash (use bcrypt in production!)
        return f"hashed_{password}"

    def display_profile(self):
        print('\n--- User Profile ---')
        print(f'Username: {self._username}')
        print(f'Email: {self._email}')
        print(f'Age: {self._age}')
        print(f'Admin: {self._is_admin}')

user = User('john_doe', 'john@example.com', 'secret123', 25)

# GOOD: Password is never exposed
# print(user._password_hash)  # Bad practice!

# GOOD: Can only verify password, not read it
user.verify_password('wrong')
user.verify_password('secret123')

# GOOD: Validation prevents invalid data
try:
    user.set_email('invalid-email')
except ValueError as e:
    print(f'Validation error: {e}')

user.set_email('newemail@example.com')

# GOOD: Cannot directly change admin status
# user._is_admin = True  # Bad practice!

# GOOD: Must use controlled method
user.promote_to_admin('wrong')
user.promote_to_admin('superSecretAdminKey')

user.display_profile()

# ---------------------------------------------------------------------------

print('\n\n=== Benefits of Encapsulation ===')
print('GOOD: Data protection - sensitive info hidden')
print('GOOD: Validation - invalid states prevented')
print('GOOD: Security - passwords hashed, PINs required')
print('GOOD: Business logic - enforced through methods')
print('GOOD: Flexibility - implementation can change')
