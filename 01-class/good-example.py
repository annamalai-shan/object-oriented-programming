"""
GOOD: Proper class design in Python
"""

# Solution 1: Proper constructor with initialization
print('=== Solution 1: Constructor with Initialization ===\n')

class Product:
    def __init__(self, name: str, price: float, quantity: int):
        # GOOD: Validation in constructor
        if price < 0:
            raise ValueError('Price cannot be negative')
        if quantity < 0:
            raise ValueError('Quantity cannot be negative')
        self._name = name
        self._price = price
        self._quantity = quantity

    def display(self) -> None:
        print(f'{self._name}: ${self._price}, Qty: {self._quantity}')

    def get_total_value(self) -> float:
        return self._price * self._quantity

    def restock(self, amount: int) -> None:
        if amount > 0:
            self._quantity += amount
            print(f'Restocked {amount} units of {self._name}')

# GOOD: Object always created in valid state
product1 = Product('Laptop', 999, 5)
product2 = Product('Mouse', 25, 50)

product1.display()
product2.display()
print('Laptop total value:', product1.get_total_value())
product2.restock(20)

# Benefits:
# - Objects always initialized properly
# - Validation on creation
# - Cannot create invalid objects
# - Clean, concise code

# ---------------------------------------------------------------------------

# Solution 2: Encapsulation with private properties
print('\n=== Solution 2: Proper Encapsulation ===\n')

class BankAccount:
    def __init__(self, account_number: str, initial_balance: float, pin: str):
        self.__balance = initial_balance          # private (name-mangled)
        self.__account_number = account_number    # private, read-only by convention
        self.__pin = pin                          # private

    # GOOD: Controlled access with validation
    def deposit(self, amount: float) -> None:
        if amount > 0:
            self.__balance += amount
            print(f'Deposited ${amount}. New balance: ${self.__balance}')
        else:
            print('Deposit amount must be positive')

    def withdraw(self, amount: float, entered_pin: str) -> bool:
        if entered_pin != self.__pin:
            print('Invalid PIN')
            return False
        if amount > self.__balance:
            print('Insufficient funds')
            return False
        if amount <= 0:
            print('Withdrawal amount must be positive')
            return False

        self.__balance -= amount
        print(f'Withdrew ${amount}. New balance: ${self.__balance}')
        return True

    # GOOD: Read-only access
    def get_balance(self, entered_pin: str) -> float | None:
        if entered_pin != self.__pin:
            print('Invalid PIN')
            return None
        return self.__balance

    def get_account_number(self) -> str:
        return self.__account_number

account = BankAccount('123456', 1000, '1234')
print('Account:', account.get_account_number())
account.deposit(500)
account.withdraw(200, '1234')
print('Balance:', account.get_balance('1234'))

# GOOD: Cannot easily access private properties
# account.__balance = -5000   # AttributeError (name-mangled to _BankAccount__balance)
# account.__pin = '0000'      # AttributeError

# Benefits:
# - Data protection
# - Validation on all operations
# - Cannot corrupt internal state
# - Security (PIN protected)

# ---------------------------------------------------------------------------

# Solution 3: Static methods for utility functions
print('\n=== Solution 3: Proper Use of Static Methods ===\n')

class MathUtils:
    # GOOD: Static methods for operations that don't need instance state
    @staticmethod
    def add(a: float, b: float) -> float:
        return a + b

    @staticmethod
    def subtract(a: float, b: float) -> float:
        return a - b

    @staticmethod
    def multiply(a: float, b: float) -> float:
        return a * b

    @staticmethod
    def divide(a: float, b: float) -> float:
        if b == 0:
            raise ZeroDivisionError('Division by zero')
        return a / b

    @staticmethod
    def square(x: float) -> float:
        return x * x

    # GOOD: Class-level constant
    PI: float = 3.14159

# GOOD: Use directly without creating objects
print('5 + 3 =', MathUtils.add(5, 3))
print('10 - 4 =', MathUtils.subtract(10, 4))
print('6 * 7 =', MathUtils.multiply(6, 7))
print('15 / 3 =', MathUtils.divide(15, 3))
print('4² =', MathUtils.square(4))
print('PI =', MathUtils.PI)

# Benefits:
# - No unnecessary object creation
# - Clear that methods don't need state
# - Memory efficient
# - Easy to use

# ---------------------------------------------------------------------------

# Solution 4: Single Responsibility Principle
print('\n=== Solution 4: Single Responsibility ===\n')

# GOOD: UserEntity class - only user data and behavior
class UserEntity:
    def __init__(self, name: str, email: str):
        self._name = name
        self._email = email

    def get_name(self) -> str:
        return self._name

    def get_email(self) -> str:
        return self._email

    def update_email(self, new_email: str) -> None:
        self._email = new_email

# GOOD: Separate class for database operations
class UserRepository:
    def save(self, user: UserEntity) -> None:
        print(f'Saving user {user.get_name()} to database')

    def delete(self, user: UserEntity) -> None:
        print(f'Deleting user {user.get_name()} from database')

    def find(self, email: str) -> UserEntity | None:
        print(f'Finding user with email {email}')
        return None

# GOOD: Separate class for email operations
class EmailService:
    def send_welcome_email(self, user: UserEntity) -> None:
        print(f'Sending welcome email to {user.get_email()}')

    def send_password_reset_email(self, user: UserEntity) -> None:
        print(f'Sending password reset email to {user.get_email()}')

# GOOD: Separate class for validation
class UserValidator:
    def validate_email(self, email: str) -> bool:
        return '@' in email and '.' in email

    def validate_name(self, name: str) -> bool:
        return len(name) >= 2

# GOOD: Usage - each class has one responsibility
user_entity = UserEntity('John', 'john@example.com')
user_repo = UserRepository()
email_service = EmailService()
validator = UserValidator()

if validator.validate_email(user_entity.get_email()):
    user_repo.save(user_entity)
    email_service.send_welcome_email(user_entity)

# Benefits:
# - Each class has single responsibility
# - Easy to test each class independently
# - Changes isolated to specific classes
# - Better organization and maintainability

# ---------------------------------------------------------------------------

# Solution 5: Proper use of 'self' keyword
print('\n=== Solution 5: Correct Use of "self" ===\n')

class Counter:
    def __init__(self):
        self._count: int = 0

    # GOOD: Always use 'self' to access properties
    def increment(self) -> None:
        self._count += 1
        print(f'Count incremented to {self._count}')

    def decrement(self) -> None:
        self._count -= 1
        print(f'Count decremented to {self._count}')

    # GOOD: Different parameter name to avoid shadowing
    def set_value(self, new_value: int) -> None:
        self._count = new_value
        print(f'Count set to {self._count}')

    def get_value(self) -> int:
        return self._count

    def reset(self) -> None:
        self._count = 0
        print('Counter reset to 0')

counter = Counter()
counter.increment()
counter.increment()
counter.set_value(10)
counter.decrement()
print('Current value:', counter.get_value())
counter.reset()

# Benefits:
# - Properties accessed correctly
# - No confusion between parameters and properties
# - Code works as expected

# ---------------------------------------------------------------------------

# Solution 6: Meaningful names
print('\n=== Solution 6: Descriptive Naming ===\n')

class Customer:
    def __init__(
        self,
        customer_id: str,
        first_name: str,
        last_name: str,
        email: str,
        phone_number: str,
        is_active: bool = True
    ):
        self._customer_id = customer_id
        self._first_name = first_name
        self._last_name = last_name
        self._email = email
        self._phone_number = phone_number
        self._is_active = is_active

    def get_full_name(self) -> str:
        return f'{self._first_name} {self._last_name}'

    def deactivate(self) -> None:
        self._is_active = False
        print(f'Customer {self.get_full_name()} deactivated')

    def reactivate(self) -> None:
        self._is_active = True
        print(f'Customer {self.get_full_name()} reactivated')

    def get_contact_info(self) -> str:
        return f'Email: {self._email}, Phone: {self._phone_number}'

    def is_active_customer(self) -> bool:
        return self._is_active

customer = Customer('C001', 'Jane', 'Smith', 'jane.smith@example.com', '555-1234')

print('Customer:', customer.get_full_name())
print('Contact:', customer.get_contact_info())
print('Active:', customer.is_active_customer())
customer.deactivate()

# Benefits:
# - Clear purpose and meaning
# - Self-documenting code
# - Easy to understand and use
# - Professional and maintainable

# ---------------------------------------------------------------------------

# Solution 7: Proper instance vs class-level usage
print('\n=== Solution 7: Instance vs Class-Level Done Right ===\n')

class Employee:
    _total_employees: int = 0
    COMPANY_NAME: str = 'TechCorp'  # GOOD: class-level constant (all-caps convention)

    def __init__(self, employee_id: str, name: str, department: str):
        self._employee_id = employee_id
        self._name = name
        self._department = department
        Employee._total_employees += 1

    # GOOD: Instance method - works with instance data
    def display_info(self) -> None:
        print(f'{self._name} ({self._employee_id}) - {self._department}')
        print(f'Works at {Employee.COMPANY_NAME}')

    def get_department(self) -> str:
        return self._department

    # GOOD: Class method - works with class-level data
    @classmethod
    def get_total_employees(cls) -> int:
        return cls._total_employees

    @classmethod
    def get_company_name(cls) -> str:
        return cls.COMPANY_NAME

emp1 = Employee('E001', 'Alice', 'Engineering')
emp2 = Employee('E002', 'Bob', 'Sales')
emp3 = Employee('E003', 'Charlie', 'Marketing')

emp1.display_info()
emp2.display_info()

print(f'\nTotal employees: {Employee.get_total_employees()}')
print(f'Company: {Employee.get_company_name()}')

# Benefits:
# - Clear separation of instance and class-level
# - Class-level for shared/class data
# - Instance for object-specific data
# - No confusion

# ---------------------------------------------------------------------------

# Solution 8: Rich domain model with behavior
print('\n=== Solution 8: Rich Domain Model ===\n')

class Person:
    _RETIREMENT_AGE: int = 65
    _ADULT_AGE: int = 18

    def __init__(self, name: str, age: int, email: str):
        self._validate_age(age)
        self._validate_email(email)
        self._name = name
        self._age = age
        self._email = email

    def _validate_age(self, age: int) -> None:
        if age < 0 or age > 150:
            raise ValueError('Invalid age')

    def _validate_email(self, email: str) -> None:
        if '@' not in email:
            raise ValueError('Invalid email')

    # GOOD: Behavior encapsulated in class
    def calculate_years_to_retirement(self) -> int:
        years = Person._RETIREMENT_AGE - self._age
        return years if years > 0 else 0

    def is_adult(self) -> bool:
        return self._age >= Person._ADULT_AGE

    def is_retirement_age(self) -> bool:
        return self._age >= Person._RETIREMENT_AGE

    def get_age_category(self) -> str:
        if self._age < Person._ADULT_AGE:
            return 'Minor'
        if self._age < Person._RETIREMENT_AGE:
            return 'Adult'
        return 'Senior'

    def celebrate_birthday(self) -> None:
        self._age += 1
        print(f'Happy Birthday {self._name}! Now {self._age} years old.')
        print(f'Category: {self.get_age_category()}')

    def display(self) -> None:
        print(f'\nName: {self._name}')
        print(f'Age: {self._age} ({self.get_age_category()})')
        print(f'Email: {self._email}')
        print(f'Is adult: {self.is_adult()}')
        print(f'Years to retirement: {self.calculate_years_to_retirement()}')

person = Person('John', 30, 'john@example.com')
person.display()
person.celebrate_birthday()

# Benefits:
# - Behavior belongs to the class
# - Self-contained logic
# - True object-oriented design
# - Easy to test and maintain

# ---------------------------------------------------------------------------

print('\n\n=== Benefits of Proper Class Design ===')
print('GOOD: Data and behavior grouped together')
print('GOOD: Objects always in valid state')
print('GOOD: Encapsulation protects data')
print('GOOD: Clear separation of concerns')
print('GOOD: Proper use of class-level vs instance')
print('GOOD: Meaningful, descriptive names')
print('GOOD: All properties initialized')
print('GOOD: Rich domain models with behavior')
print('GOOD: Maintainable and testable code')
print('GOOD: Leverages OOP principles properly')