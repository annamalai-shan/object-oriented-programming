"""
GOOD: Proper use of inheritance
"""

from abc import ABC, abstractmethod

# Solution 1: Proper "is-a" relationship with composition
print('=== Solution 1: Composition Over Inheritance ===\n')

class Shape(ABC):
    @abstractmethod
    def get_area(self):
        pass

    @abstractmethod
    def get_perimeter(self):
        pass

class Rectangle(Shape):
    def __init__(self, width, height):
        self._width = width
        self._height = height

    def get_area(self):
        return self._width * self._height

    def get_perimeter(self):
        return 2 * (self._width + self._height)

# GOOD: Square implemented separately, not inheriting from Rectangle
class Square(Shape):
    def __init__(self, size):
        self._size = size

    def get_area(self):
        return self._size * self._size

    def get_perimeter(self):
        return 4 * self._size

rect = Rectangle(5, 10)
square = Square(5)
print(f"Rectangle area: {rect.get_area()}")
print(f"Square area: {square.get_area()}")

# Benefits:
# - Each shape has appropriate behavior
# - No LSP violations
# - Can use both interchangeably as Shape

# ---------------------------------------------------------------------------

# Solution 2: Composition instead of inheritance for code reuse
print('\n=== Solution 2: Composition for Code Reuse ===\n')

class Database:
    def save(self, data):
        print(f'Saving to database: {data}')

    def find(self, id):
        print(f'Finding in database: {id}')
        return {'id': id, 'data': 'some data'}

# GOOD: Logger uses Database (has-a), not inherits from it
class Logger:
    def __init__(self, database):
        self._database = database

    def log(self, message):
        log_entry = {'timestamp': 'now', 'message': message}
        self._database.save(log_entry)
        print(f'Logged: {message}')

db = Database()
logger = Logger(db)
logger.log('Application started')
# GOOD: Logger only has its own methods

# Benefits:
# - Correct relationship (has-a, not is-a)
# - Logger doesn't have unwanted methods
# - More flexible

# ---------------------------------------------------------------------------

# Solution 3: Proper class hierarchy with LSP
print('\n=== Solution 3: Proper Hierarchy with LSP ===\n')

class Bird(ABC):
    @abstractmethod
    def eat(self):
        pass

    @abstractmethod
    def make_sound(self):
        pass

# Separate interface for flying birds
class FlyingBird(Bird):
    @abstractmethod
    def fly(self):
        pass

class Sparrow(FlyingBird):
    def eat(self):
        print('Sparrow eating')

    def fly(self):
        print('Sparrow flying')

    def make_sound(self):
        print('Chirp chirp')

# GOOD: Penguin extends Bird, not FlyingBird
class Penguin(Bird):
    def eat(self):
        print('Penguin eating fish')

    def swim(self):
        print('Penguin swimming')

    def make_sound(self):
        print('Squawk')

def feed_bird(bird):
    bird.eat()

def make_bird_fly(bird):
    # Only works with FlyingBird
    if isinstance(bird, FlyingBird):
        bird.fly()

sparrow = Sparrow()
penguin = Penguin()

feed_bird(sparrow)  # Works
feed_bird(penguin)  # Works

make_bird_fly(sparrow)  # Works
make_bird_fly(penguin)  # Doesn't crash, just doesn't fly

# Benefits:
# - Correct hierarchy
# - No LSP violations
# - Each bird behaves appropriately

# ---------------------------------------------------------------------------

# Solution 4: Shallow hierarchy with clear purpose
print('\n=== Solution 4: Shallow Hierarchy ===\n')

class Animal(ABC):
    def __init__(self, name):
        self._name = name

    @abstractmethod
    def make_sound(self):
        pass

    def eat(self):
        print(f'{self._name} is eating')

# GOOD: Only 2 levels - Animal → specific animals
class Dog(Animal):
    def make_sound(self):
        print(f'{self._name} says Woof!')

    def fetch(self):
        print(f'{self._name} is fetching')

class Cat(Animal):
    def make_sound(self):
        print(f'{self._name} says Meow!')

    def scratch(self):
        print(f'{self._name} is scratching')

dog = Dog('Buddy')
cat = Cat('Whiskers')

dog.make_sound()
dog.eat()
dog.fetch()

cat.make_sound()
cat.eat()
cat.scratch()

# Benefits:
# - Shallow hierarchy (2 levels only)
# - Easy to understand
# - Easy to maintain

# ---------------------------------------------------------------------------

# Solution 5: Interface segregation
print('\n=== Solution 5: Interface Segregation ===\n')

# GOOD: Separate interfaces for different capabilities
class Workable(ABC):
    @abstractmethod
    def work(self):
        pass

class Eatable(ABC):
    @abstractmethod
    def eat(self):
        pass

class Sleepable(ABC):
    @abstractmethod
    def sleep(self):
        pass

# Human implements all interfaces
class HumanWorker(Workable, Eatable, Sleepable):
    def work(self):
        print('Human working')

    def eat(self):
        print('Human eating')

    def sleep(self):
        print('Human sleeping')

# Robot only implements what it needs
class RobotWorker(Workable):
    def work(self):
        print('Robot working 24/7')

    def recharge(self):
        print('Robot recharging')

human = HumanWorker()
human.work()
human.eat()
human.sleep()

robot = RobotWorker()
robot.work()
robot.recharge()
# GOOD: Robot doesn't have eat() or sleep()

# Benefits:
# - No forced implementation
# - Each class only implements what it needs
# - Interface Segregation Principle

# ---------------------------------------------------------------------------

# Solution 6: Template method pattern
print('\n=== Solution 6: Template Method Pattern ===\n')

class DataProcessor(ABC):
    # Template method
    def process(self):
        self.load_data()
        self.parse_data()
        self.save_results()

    @abstractmethod
    def load_data(self):
        pass

    @abstractmethod
    def parse_data(self):
        pass

    def save_results(self):
        # Common implementation
        print('Saving results...')

class CSVProcessor(DataProcessor):
    def load_data(self):
        print('Loading CSV data')

    def parse_data(self):
        print('Parsing CSV')

class JSONProcessor(DataProcessor):
    def load_data(self):
        print('Loading JSON data')

    def parse_data(self):
        print('Parsing JSON')

csv_processor = CSVProcessor()
csv_processor.process()

json_processor = JSONProcessor()
json_processor.process()

# Benefits:
# - Shared algorithm structure
# - Subclasses customize specific steps
# - Code reuse without duplication

# ---------------------------------------------------------------------------

print('\n\n=== Benefits of Proper Inheritance ===')
print('GOOD: True "is-a" relationships only')
print('GOOD: Liskov Substitution Principle followed')
print('GOOD: Shallow hierarchies (1-2 levels)')
print('GOOD: Composition over inheritance when appropriate')
print('GOOD: Interface segregation')
print('GOOD: No forced implementations')
