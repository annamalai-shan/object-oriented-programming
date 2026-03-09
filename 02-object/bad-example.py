"""
BAD: Poor object usage and creation
"""

# Problem 1: Creating objects without proper class
print('=== Problem 1: Objects Without Class ===\n')

# BAD: Using dictionaries instead of objects
user1 = {'name': 'John', 'age': 25, 'email': 'john@example.com'}
user2 = {'name': 'Jane', 'age': 30, 'email': 'jane@example.com'}

# BAD: No validation, no methods, just raw data
user1['age'] = -5  # Invalid!
user1['salary'] = 50000  # Inconsistent structure!

print(f"User1: {user1}")

# Problems:
# - No structure or validation
# - Inconsistent objects (user1 has salary, user2 doesn't)
# - No behavior, just data
# - Typos in keys go unnoticed

# ---------------------------------------------------------------------------

# Problem 2: Not reusing objects
print('\n=== Problem 2: Not Reusing Objects ===\n')

class Car:
    def __init__(self, brand, model):
        self.brand = brand
        self.model = model

    def display(self):
        print(f"{self.brand} {self.model}")

# BAD: Creating new object for each operation
def drive():
    car = Car('Toyota', 'Camry')
    car.display()

def refuel():
    car = Car('Toyota', 'Camry')  # Duplicate!
    car.display()

drive()
refuel()

# Problems:
# - Creating duplicate objects
# - Wasting memory
# - No state persistence

# ---------------------------------------------------------------------------

# Problem 3: Mutable class variables shared across instances
print('\n=== Problem 3: Shared Mutable State ===\n')

class ShoppingCart:
    items = []  # BAD: Class variable, not instance variable!

    def add_item(self, item):
        self.items.append(item)

    def show_items(self):
        print(f"Items: {self.items}")

cart1 = ShoppingCart()
cart2 = ShoppingCart()

cart1.add_item('Apple')
cart2.add_item('Banana')

# BAD: Both carts share the same items list!
print("Cart1:")
cart1.show_items()  # Shows both Apple and Banana!
print("Cart2:")
cart2.show_items()  # Shows both Apple and Banana!

# Problems:
# - All instances share same list
# - Unexpected behavior
# - Hard-to-find bugs

# ---------------------------------------------------------------------------

print('\n\n=== Summary of Object Problems ===')
print('BAD: Using dictionaries instead of objects')
print('BAD: Creating duplicate objects unnecessarily')
print('BAD: Sharing mutable state across instances')
print('BAD: No validation or encapsulation')
