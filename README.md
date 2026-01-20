# Shopping Cart Refactor Project

## Project Overview

This project demonstrates the iterative refactoring of a procedural shopping cart system into a clean, modular, and maintainable codebase. The goal was to eliminate "code smells" such as global variables and tight coupling, and to improve the system's scalability by applying modern software design principles and patterns.

## Design Patterns Implemented

### 1. Builder Pattern

The `ProductBuilder` class is used to handle the creation of complex product objects. This provides a flexible and readable way to set various attributes like price, quantity, and category without passing long, confusing lists of positional arguments to a constructor.

### 2. Strategy Pattern

To handle different types of discounts (e.g., flat rate or percentage-based), I implemented the **Strategy Pattern**. This encapsulates the discount logic into separate functions within a `DiscountStrategies` object, allowing the `ShoppingCart` to switch between strategies at runtime without changing its core calculation logic.

### 3. Observer Pattern

The system includes a notification feature using the **Observer Pattern**. A `PriceObserver` can "subscribe" to the shopping cart to receive real-time updates, such as when a specific product's price drops, enabling a decoupled communication channel between the cart and the user.

## Clean Code Principles Applied

- **Encapsulation:** The internal state of the cart is protected within the `ShoppingCart` class and is not accessible globally.
- **Single Responsibility:** Each class and function has one clear job; for example, the `ProductBuilder` handles object creation while the `ShoppingCart` handles collection management.
- **Descriptive Naming:** All variables and methods follow clear naming conventions (e.g., `calculateTotal` instead of `process`) to ensure the code is self-documenting.
- **DRY (Don't Repeat Yourself):** Logic for total calculations and item management is centralized to prevent duplication.

## How to Run the Project

1. Ensure you have **Node.js** installed on your machine.
2. Clone the repository to your local environment:
   ```bash
   git clone [https://github.com/EbunoluwaArimoro/shopping-cart-refactor.git](https://github.com/EbunoluwaArimoro/shopping-cart-refactor.git)
   ```
