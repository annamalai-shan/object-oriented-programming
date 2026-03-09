"""
GOOD: Proper object usage and creation
"""

# Solution 1: Using proper classes for objects
print('=== Solution 1: Proper Class-Based Objects ===\n')

class User:
    def __init__(self, name, age, email):
        # GOOD: Validation
        if age < 0:
            raise ValueError('Age cannot be negative')
        if '@' not in email:
            raise ValueError('Invalid email')

        self._name = name
        self._age = age
        self._email = email

    def display(self):
        print(f"User: {self._name}, Age: {self._age}, Email: {self._email}")

    def celebrate_birthday(self):
        self._age += 1
        print(f"Happy birthday {self._name}! Now {self._age} years old.")

# GOOD: Consistent structure and validation
user1 = User('John', 25, 'john@example.com')
user2 = User('Jane', 30, 'jane@example.com')

user1.display()
user2.display()
user1.celebrate_birthday()

# Benefits:
# - Consistent structure
# - Built-in validation
# - Behavior attached to data
# - Type safety

# ---------------------------------------------------------------------------

# Solution 2: Reusing objects properly
print('\n=== Solution 2: Object Reuse ===\n')

class Car:
    def __init__(self, brand, model):
        self._brand = brand
        self._model = model
        self._fuel_level = 100
        self._mileage = 0

    def drive(self, distance):
        self._fuel_level -= distance * 0.1
        self._mileage += distance
        print(f"Driving {self._brand} {self._model}")
        print(f"Fuel: {self._fuel_level}%, Mileage: {self._mileage} km")

    def refuel(self):
        self._fuel_level = 100
        print(f"Refueled {self._brand} {self._model}")

# GOOD: Create once, reuse multiple times
car = Car('Toyota', 'Camry')
car.drive(50)
car.refuel()
car.drive(30)

# Benefits:
# - State persists across operations
# - Single source of truth
# - Memory efficient

# ---------------------------------------------------------------------------

# Solution 3: Proper instance variables
print('\n=== Solution 3: Instance Variables ===\n')

class ShoppingCart:
    def __init__(self, customer_name):
        self._customer_name = customer_name
        self._items = []  # GOOD: Instance variable

    def add_item(self, item):
        self._items.append(item)
        print(f"{self._customer_name} added {item}")

    def show_items(self):
        print(f"{self._customer_name}'s cart: {self._items}")

    def get_total_items(self):
        return len(self._items)

# GOOD: Each instance has its own list
cart1 = ShoppingCart('Alice')
cart2 = ShoppingCart('Bob')

cart1.add_item('Apple')
cart1.add_item('Orange')
cart2.add_item('Banana')

print("\nCart1:")
cart1.show_items()  # Only Alice's items
print("\nCart2:")
cart2.show_items()  # Only Bob's items

# Benefits:
# - Each object has independent state
# - No unexpected sharing
# - Predictable behavior

# ---------------------------------------------------------------------------

# Solution 4: Creating multiple instances
print('\n=== Solution 4: Multiple Instances ===\n')

class BankAccount:
    # Class variable to track total accounts
    _total_accounts = 0

    def __init__(self, account_number, owner, balance=0):
        self._account_number = account_number
        self._owner = owner
        self._balance = balance
        BankAccount._total_accounts += 1

    def deposit(self, amount):
        self._balance += amount
        print(f"{self._owner} deposited ${amount}")

    def get_balance(self):
        return self._balance

    @staticmethod
    def get_total_accounts():
        return BankAccount._total_accounts

# GOOD: Multiple independent objects
account1 = BankAccount('001', 'Alice', 1000)
account2 = BankAccount('002', 'Bob', 2000)
account3 = BankAccount('003', 'Charlie', 1500)

account1.deposit(500)
account2.deposit(300)

print(f"\nAlice's balance: ${account1.get_balance()}")
print(f"Bob's balance: ${account2.get_balance()}")
print(f"Total accounts: {BankAccount.get_total_accounts()}")

# Benefits:
# - Each account is independent
# - Can track class-level statistics
# - Clear object relationships

# ---------------------------------------------------------------------------

# Solution 5: Object composition
print('\n=== Solution 5: Object Composition ===\n')

class Address:
    def __init__(self, street, city, zipcode):
        self._street = street
        self._city = city
        self._zipcode = zipcode

    def display(self):
        return f"{self._street}, {self._city} {self._zipcode}"

class Employee:
    def __init__(self, name, employee_id, address):
        self._name = name
        self._employee_id = employee_id
        self._address = address  # GOOD: Composition

    def display(self):
        print(f"Employee: {self._name}")
        print(f"ID: {self._employee_id}")
        print(f"Address: {self._address.display()}")

# GOOD: Objects composed of other objects
address = Address('123 Main St', 'New York', '10001')
employee = Employee('John Doe', 'E001', address)
employee.display()

# Benefits:
# - Objects can contain other objects
# - Flexible design
# - Reusable components

# ---------------------------------------------------------------------------

print('\n\n=== Benefits of Proper Object Usage ===')
print('GOOD: Objects have consistent structure')
print('GOOD: Each instance has independent state')
print('GOOD: State persists across operations')
print('GOOD: Objects can be composed')
print('GOOD: Type-safe and validated')
