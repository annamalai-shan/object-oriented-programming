"""
GOOD: Proper polymorphism - same interface, different implementations
"""

from abc import ABC, abstractmethod
import math

# Solution 1: Polymorphic shapes
print('=== Solution 1: Polymorphic Shapes ===\n')

# GOOD: Common interface
class Shape(ABC):
    @abstractmethod
    def get_area(self):
        pass

    @abstractmethod
    def draw(self):
        pass

class Circle(Shape):
    def __init__(self, radius):
        self._radius = radius

    def get_area(self):
        return math.pi * self._radius ** 2

    def draw(self):
        print(f"Drawing circle with radius {self._radius}")

class Rectangle(Shape):
    def __init__(self, width, height):
        self._width = width
        self._height = height

    def get_area(self):
        return self._width * self._height

    def draw(self):
        print(f"Drawing rectangle {self._width}x{self._height}")

class Triangle(Shape):
    def __init__(self, base, height):
        self._base = base
        self._height = height

    def get_area(self):
        return (self._base * self._height) / 2

    def draw(self):
        print(f"Drawing triangle base={self._base}, height={self._height}")

# GOOD: Work with any shape polymorphically
def display_shape_info(shape: Shape):
    shape.draw()
    print(f"Area: {shape.get_area():.2f}\n")

shapes = [Circle(5), Rectangle(4, 6), Triangle(3, 4)]

for shape in shapes:
    display_shape_info(shape)

# Adding Pentagon? Just create new class, no changes to existing code!

# Benefits:
# - No if-else chains
# - Easy to add new shapes
# - Open/Closed Principle
# - Uniform interface

# ---------------------------------------------------------------------------

# Solution 2: Polymorphic notifications
print('=== Solution 2: Polymorphic Notifications ===\n')

# GOOD: Common interface
class Notifier(ABC):
    @abstractmethod
    def send(self, user_id, message):
        pass

class EmailNotifier(Notifier):
    def send(self, user_id, message):
        print(f"[Email] Sending to {user_id}: {message}")

class SMSNotifier(Notifier):
    def send(self, user_id, message):
        print(f"[SMS] Sending to {user_id}: {message}")

class PushNotifier(Notifier):
    def send(self, user_id, message):
        print(f"[Push] Sending to {user_id}: {message}")

class SlackNotifier(Notifier):
    def send(self, user_id, message):
        print(f"[Slack] Sending to {user_id}: {message}")

# GOOD: Polymorphic usage
class NotificationService:
    def __init__(self):
        self._notifiers = []

    def add_notifier(self, notifier: Notifier):
        self._notifiers.append(notifier)

    def notify(self, user_id, message):
        # GOOD: Same method for all notifiers!
        for notifier in self._notifiers:
            notifier.send(user_id, message)

service = NotificationService()
service.add_notifier(EmailNotifier())
service.add_notifier(SMSNotifier())
service.add_notifier(PushNotifier())

service.notify('user1', 'Your order shipped!')

# Adding Slack? Just add it, no changes to NotificationService!
service.add_notifier(SlackNotifier())
service.notify('user2', 'New message!')

# Benefits:
# - Single method handles all notifiers
# - Easy to add new notifiers
# - No code duplication
# - Flexible and extensible

# ---------------------------------------------------------------------------

# Solution 3: Polymorphic payments
print('\n=== Solution 3: Polymorphic Payments ===\n')

# GOOD: Common interface with same method name
class PaymentMethod(ABC):
    @abstractmethod
    def process_payment(self, amount):
        pass

class CreditCard(PaymentMethod):
    def process_payment(self, amount):
        print(f"Processing ${amount} with credit card")
        return True

class PayPal(PaymentMethod):
    def process_payment(self, amount):
        print(f"Processing ${amount} with PayPal")
        return True

class Bitcoin(PaymentMethod):
    def process_payment(self, amount):
        print(f"Processing ${amount} with Bitcoin")
        return True

# GOOD: No type checking needed
class PaymentProcessor:
    def process(self, payment_method: PaymentMethod, amount):
        print(f"\nProcessing payment of ${amount}")
        if payment_method.process_payment(amount):
            print("Payment successful!")

processor = PaymentProcessor()
processor.process(CreditCard(), 100)
processor.process(PayPal(), 200)
processor.process(Bitcoin(), 300)

# Benefits:
# - Same method name for all
# - No isinstance checks
# - Easy to add new payment methods

# ---------------------------------------------------------------------------

# Solution 4: Polymorphic vehicles
print('\n=== Solution 4: Polymorphic Vehicles ===\n')

# GOOD: Abstract base with common interface
class Vehicle(ABC):
    def __init__(self, name):
        self._name = name

    @abstractmethod
    def start(self):
        pass

    @abstractmethod
    def get_fuel_type(self):
        pass

class Car(Vehicle):
    def start(self):
        print(f"Starting car: {self._name}")
        print("Turn key, press brake")

    def get_fuel_type(self):
        return 'gasoline'

class Truck(Vehicle):
    def start(self):
        print(f"Starting truck: {self._name}")
        print("Air brake check, turn key")

    def get_fuel_type(self):
        return 'diesel'

class Motorcycle(Vehicle):
    def start(self):
        print(f"Starting motorcycle: {self._name}")
        print("Clutch in, turn key")

    def get_fuel_type(self):
        return 'gasoline'

# GOOD: Polymorphic usage
def operate_vehicle(vehicle: Vehicle):
    vehicle.start()
    print(f"Fuel type: {vehicle.get_fuel_type()}\n")

vehicles = [
    Car('Toyota'),
    Truck('Volvo'),
    Motorcycle('Harley')
]

for vehicle in vehicles:
    operate_vehicle(vehicle)

# Benefits:
# - No switch statements
# - Behavior in each class
# - Easy to add new vehicles

# ---------------------------------------------------------------------------

# Solution 5: Polymorphic animals
print('=== Solution 5: Polymorphic Animals ===\n')

# GOOD: Common interface
class Animal(ABC):
    def __init__(self, name):
        self._name = name

    @abstractmethod
    def make_sound(self):
        pass

    def introduce(self):
        print(f"I'm {self._name}")
        self.make_sound()

class Dog(Animal):
    def make_sound(self):
        print('Woof!')

class Cat(Animal):
    def make_sound(self):
        print('Meow!')

class Cow(Animal):
    def make_sound(self):
        print('Moo!')

# GOOD: Polymorphic function
def introduce_animal(animal: Animal):
    animal.introduce()
    print()

animals = [Dog('Buddy'), Cat('Whiskers'), Cow('Bessie')]

for animal in animals:
    introduce_animal(animal)

# Benefits:
# - Unified interface
# - No type checking
# - Clean, simple code

# ---------------------------------------------------------------------------

# Solution 6: Strategy pattern (polymorphism for algorithms)
print('=== Solution 6: Strategy Pattern ===\n')

# GOOD: Interchangeable algorithms
class SortStrategy(ABC):
    @abstractmethod
    def sort(self, data):
        pass

class BubbleSort(SortStrategy):
    def sort(self, data):
        print(f"Bubble sorting: {data}")
        return sorted(data)

class QuickSort(SortStrategy):
    def sort(self, data):
        print(f"Quick sorting: {data}")
        return sorted(data)

class MergeSort(SortStrategy):
    def sort(self, data):
        print(f"Merge sorting: {data}")
        return sorted(data)

class DataSorter:
    def __init__(self, strategy: SortStrategy):
        self._strategy = strategy

    def set_strategy(self, strategy: SortStrategy):
        self._strategy = strategy

    def sort(self, data):
        return self._strategy.sort(data)

data = [5, 2, 8, 1, 9]

sorter = DataSorter(BubbleSort())
sorter.sort(data)

sorter.set_strategy(QuickSort())
sorter.sort(data)

sorter.set_strategy(MergeSort())
sorter.sort(data)

# Benefits:
# - Interchangeable algorithms
# - Change behavior at runtime
# - Clean separation of concerns

# ---------------------------------------------------------------------------

print('\n\n=== Benefits of Polymorphism ===')
print('GOOD: Same interface, different implementations')
print('GOOD: No type checking (if/isinstance)')
print('GOOD: Easy to add new types')
print('GOOD: Open/Closed Principle followed')
print('GOOD: Clean, maintainable code')
print('GOOD: Interchangeable objects')
