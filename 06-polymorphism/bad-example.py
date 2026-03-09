"""
BAD: Not using polymorphism - type checking and code duplication
"""

# Problem 1: Type checking instead of polymorphism
print('=== Problem 1: Type Checking Instead of Polymorphism ===\n')

class Circle:
    def __init__(self, radius):
        self.type = 'circle'
        self.radius = radius

class Rectangle:
    def __init__(self, width, height):
        self.type = 'rectangle'
        self.width = width
        self.height = height

class Triangle:
    def __init__(self, base, height):
        self.type = 'triangle'
        self.base = base
        self.height = height

# BAD: Using type checking instead of polymorphism
def calculate_area(shape):
    # If-else chains - adding new shape requires modifying this function!
    if shape.type == 'circle':
        return 3.14159 * shape.radius ** 2
    elif shape.type == 'rectangle':
        return shape.width * shape.height
    elif shape.type == 'triangle':
        return (shape.base * shape.height) / 2
    return 0

def draw_shape(shape):
    if shape.type == 'circle':
        print(f"Drawing circle with radius {shape.radius}")
    elif shape.type == 'rectangle':
        print(f"Drawing rectangle {shape.width}x{shape.height}")
    elif shape.type == 'triangle':
        print(f"Drawing triangle base={shape.base}, height={shape.height}")

circle = Circle(5)
rectangle = Rectangle(4, 6)

print(f"Circle area: {calculate_area(circle):.2f}")
print(f"Rectangle area: {calculate_area(rectangle):.2f}")
draw_shape(circle)
draw_shape(rectangle)

# Problems:
# - Adding Pentagon requires modifying both functions
# - Violates Open/Closed Principle
# - Code duplication in if-else chains
# - Error-prone

# ---------------------------------------------------------------------------

# Problem 2: Duplicate code without polymorphism
print('\n=== Problem 2: No Polymorphic Interface ===\n')

class EmailNotifier:
    def send(self, user_id, message):
        print(f"[Email] Sending to {user_id}: {message}")

class SMSNotifier:
    def send(self, user_id, message):
        print(f"[SMS] Sending to {user_id}: {message}")

class PushNotifier:
    def send(self, user_id, message):
        print(f"[Push] Sending to {user_id}: {message}")

# BAD: No polymorphism - must handle each type separately
class NotificationService:
    def send_email(self, user_id, message):
        notifier = EmailNotifier()
        notifier.send(user_id, message)

    def send_sms(self, user_id, message):
        notifier = SMSNotifier()
        notifier.send(user_id, message)

    def send_push(self, user_id, message):
        notifier = PushNotifier()
        notifier.send(user_id, message)

    # BAD: Must create separate method for each channel
    def send_all(self, user_id, message):
        self.send_email(user_id, message)
        self.send_sms(user_id, message)
        self.send_push(user_id, message)
        # Adding Slack requires adding send_slack() and updating send_all()!

service = NotificationService()
service.send_email('user1', 'Hello')

# Problems:
# - Separate method for each channel
# - Must update send_all() for each new channel
# - Code duplication

# ---------------------------------------------------------------------------

# Problem 3: Using isinstance instead of polymorphism
print('\n=== Problem 3: Using isinstance ===\n')

class CreditCard:
    def process(self, amount):
        print(f"Processing ${amount} with credit card")

class PayPal:
    def process_payment(self, amount):  # Different method name!
        print(f"Processing ${amount} with PayPal")

class Bitcoin:
    def pay(self, amount):  # Different method name!
        print(f"Processing ${amount} with Bitcoin")

# BAD: Type checking with isinstance
class PaymentProcessor:
    def process(self, payment, amount):
        if isinstance(payment, CreditCard):
            payment.process(amount)
        elif isinstance(payment, PayPal):
            payment.process_payment(amount)  # Different method name
        elif isinstance(payment, Bitcoin):
            payment.pay(amount)  # Different method name
        # Adding new payment method requires modifying this!

processor = PaymentProcessor()
processor.process(CreditCard(), 100)
processor.process(PayPal(), 200)

# Problems:
# - instanceof checks everywhere
# - Different method names
# - Must modify processor for each new type

# ---------------------------------------------------------------------------

# Problem 4: Switch statements defeating polymorphism
print('\n=== Problem 4: Switch Statements ===\n')

class Vehicle:
    def __init__(self, vehicle_type, name):
        self.type = vehicle_type
        self.name = name

# BAD: Switch on type instead of polymorphism
class VehicleManager:
    def start_vehicle(self, vehicle):
        if vehicle.type == 'car':
            print(f"Starting car: {vehicle.name}")
            print('Turn key, press brake')
        elif vehicle.type == 'truck':
            print(f"Starting truck: {vehicle.name}")
            print('Air brake check, turn key')
        elif vehicle.type == 'motorcycle':
            print(f"Starting motorcycle: {vehicle.name}")
            print('Clutch in, turn key')
        # Adding bicycle requires updating this!

    def get_fuel_type(self, vehicle):
        if vehicle.type == 'car':
            return 'gasoline'
        elif vehicle.type == 'truck':
            return 'diesel'
        elif vehicle.type == 'motorcycle':
            return 'gasoline'
        return 'unknown'

manager = VehicleManager()
car = Vehicle('car', 'Toyota')
truck = Vehicle('truck', 'Volvo')

manager.start_vehicle(car)
manager.start_vehicle(truck)
print(f"Car fuel: {manager.get_fuel_type(car)}")

# Problems:
# - Every new method needs switch statement
# - Adding new type requires updating all methods
# - No polymorphism

# ---------------------------------------------------------------------------

# Problem 5: Forced casting breaks polymorphism
print('\n=== Problem 5: Type Casting ===\n')

class Animal:
    def __init__(self, name):
        self.name = name

class Dog(Animal):
    def bark(self):
        print('Woof!')

class Cat(Animal):
    def meow(self):
        print('Meow!')

# BAD: Forced casting
def make_sound(animal):
    if isinstance(animal, Dog):
        animal.bark()  # Manual type checking
    elif isinstance(animal, Cat):
        animal.meow()  # Manual type checking
    # No polymorphic method!

dog = Dog('Buddy')
cat = Cat('Whiskers')
make_sound(dog)
make_sound(cat)

# Problems:
# - Type checking everywhere
# - No unified interface
# - Hard to extend

# ---------------------------------------------------------------------------

print('\n\n=== Summary of Polymorphism Problems ===')
print('BAD: If-else chains checking types')
print('BAD: Using isinstance everywhere')
print('BAD: Different method names for same behavior')
print('BAD: Cannot treat different types uniformly')
print('BAD: Adding new type requires modifying existing code')
print('BAD: Violates Open/Closed Principle')
