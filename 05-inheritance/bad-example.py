"""
BAD: Misuse of inheritance - wrong relationships and poor design
"""

# Problem 1: Wrong "is-a" relationship
print('=== Problem 1: Wrong Is-A Relationship ===\n')

class Rectangle:
    def __init__(self, width, height):
        self.width = width
        self.height = height

    def set_width(self, width):
        self.width = width

    def set_height(self, height):
        self.height = height

    def get_area(self):
        return self.width * self.height

# BAD: Square is NOT a Rectangle in the programming sense
class Square(Rectangle):
    def __init__(self, size):
        super().__init__(size, size)

    # BAD: Breaks parent contract
    def set_width(self, width):
        self.width = width
        self.height = width  # Violates Liskov Substitution

    def set_height(self, height):
        self.width = height
        self.height = height

def test_rectangle(rect):
    rect.set_width(5)
    rect.set_height(10)
    print(f"Expected area: 50, Got: {rect.get_area()}")

rect = Rectangle(0, 0)
test_rectangle(rect)  # Works: Area = 50

square = Square(0)
test_rectangle(square)  # Breaks: Area = 100 (wrong!)
# Square cannot substitute Rectangle!

# Problems:
# - Violates Liskov Substitution Principle
# - Square behaves differently than Rectangle
# - Cannot use Square where Rectangle is expected

# ---------------------------------------------------------------------------

# Problem 2: Inheritance for code reuse (not "is-a")
print('\n=== Problem 2: Inheritance for Code Reuse ===\n')

class Database:
    def save(self, data):
        print(f'Saving to database: {data}')

    def find(self, id):
        print(f'Finding in database: {id}')
        return {'id': id, 'data': 'some data'}

# BAD: Logger is NOT a Database!
# Inheriting just to reuse save() method
class Logger(Database):
    def log(self, message):
        # Misusing save() for logging
        self.save({'timestamp': 'now', 'message': message})

logger = Logger()
logger.log('Application started')
# BAD: Now Logger has find() method which makes no sense!
logger.find('123')

# Problems:
# - Logger is not a Database
# - Logger has methods it shouldn't have
# - Wrong relationship

# ---------------------------------------------------------------------------

# Problem 3: Violating Liskov Substitution Principle
print('\n=== Problem 3: Violating LSP ===\n')

class Bird:
    def fly(self):
        print('Flying in the sky')

    def eat(self):
        print('Eating food')

class Sparrow(Bird):
    pass  # Can fly - good

# BAD: Penguin is a bird but can't fly
class Penguin(Bird):
    def fly(self):
        raise Exception('Penguins cannot fly!')
        # Breaks parent contract

def make_bird_fly(bird):
    bird.fly()  # Assumes all birds can fly

sparrow = Sparrow()
make_bird_fly(sparrow)  # Works

penguin = Penguin()
try:
    make_bird_fly(penguin)  # Crashes! Cannot substitute Bird
except Exception as e:
    print(f"Error: {e}")

# Problems:
# - Penguin breaks Bird contract
# - Cannot use Penguin where Bird is expected
# - Wrong hierarchy design

# ---------------------------------------------------------------------------

# Problem 4: Deep inheritance hierarchy
print('\n=== Problem 4: Deep Hierarchy ===\n')

class Entity:
    def __init__(self, id):
        self.id = id

class LivingThing(Entity):
    def __init__(self, id):
        super().__init__(id)
        self.is_alive = True

class Organism(LivingThing):
    def __init__(self, id):
        super().__init__(id)
        self.cell_type = 'eukaryotic'

class Animal(Organism):
    def __init__(self, id):
        super().__init__(id)
        self.can_move = True

class Mammal(Animal):
    def __init__(self, id):
        super().__init__(id)
        self.has_hair = True

class Cat(Mammal):
    def __init__(self, id):
        super().__init__(id)

    def meow(self):
        print('Meow!')

# BAD: 6 levels deep! Nightmare to maintain
cat = Cat('cat1')
cat.meow()
print('Inheritance chain: Entity → LivingThing → Organism → Animal → Mammal → Cat')
print('6 levels deep - hard to maintain!')

# Problems:
# - Too many levels
# - Hard to understand
# - Fragile - changes propagate down

# ---------------------------------------------------------------------------

# Problem 5: Inheriting unnecessary methods
print('\n=== Problem 5: Forced Implementation ===\n')

class Worker:
    def work(self):
        pass

    def eat(self):
        pass

    def sleep(self):
        pass

class HumanWorker(Worker):
    def work(self):
        print('Human working')

    def eat(self):
        print('Human eating')

    def sleep(self):
        print('Human sleeping')

# BAD: Robot doesn't eat or sleep
class RobotWorker(Worker):
    def work(self):
        print('Robot working 24/7')

    def eat(self):
        raise Exception("Robots don't eat!")  # Forced to implement

    def sleep(self):
        raise Exception("Robots don't sleep!")  # Forced to implement

human = HumanWorker()
human.eat()

robot = RobotWorker()
try:
    robot.eat()  # Makes no sense!
except Exception as e:
    print(f"Error: {e}")

# Problems:
# - Robot forced to implement methods it doesn't need
# - Wrong interface design
# - Violates Interface Segregation Principle

# ---------------------------------------------------------------------------

print('\n\n=== Summary of Inheritance Problems ===')
print('BAD: Wrong "is-a" relationships (Square → Rectangle)')
print('BAD: Inheritance for code reuse (Logger → Database)')
print('BAD: Violating Liskov Substitution (Penguin → Bird)')
print('BAD: Deep hierarchies (6+ levels)')
print('BAD: Forced implementation (Robot eat/sleep)')
print('BAD: Tight coupling between parent and children')
