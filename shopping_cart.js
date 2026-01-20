// ==========================================
// ITERATIVE SHOPPING CART REFACTOR
// Final Iteration: Patterns & Clean Code
// ==========================================

/**
 * BUILDER PATTERN
 * Used for flexible creation of complex Product objects.
 */
class ProductBuilder {
    constructor(name) {
        this.name = name;
        this.quantity = 1;
        this.price = 0;
        this.category = "General";
    }

    setPrice(price) {
        this.price = price;
        return this;
    }

    setQuantity(quantity) {
        this.quantity = quantity;
        return this;
    }

    setCategory(category) {
        this.category = category;
        return this;
    }

    build() {
        return {
            name: this.name,
            quantity: this.quantity,
            price: this.price,
            category: this.category
        };
    }
}

/**
 * STRATEGY PATTERN
 * Used for flexible discount calculation logic.
 */
const DiscountStrategies = {
    none: (total) => total,
    flat: (total) => total - 10,
    percent: (total) => total * 0.9
};

/**
 * OBSERVER PATTERN
 * Used for notifying users about system events (e.g., price drops).
 */
class PriceObserver {
    constructor(userName) {
        this.userName = userName;
    }

    update(productName, newPrice) {
        console.log(`[NOTIFICATION for ${this.userName}]: ${productName} price has dropped to ${newPrice} TND!`);
    }
}

/**
 * THE CORE SYSTEM
 * Encapsulated logic following Clean Code principles.
 */
class ShoppingCart {
    constructor() {
        this.items = [];
        this.discountStrategy = DiscountStrategies.none;
        this.observers = [];
    }

    // Observer methods
    addObserver(observer) {
        this.observers.push(observer);
    }

    notifyPriceDrop(productName, newPrice) {
        this.observers.forEach(obs => obs.update(productName, newPrice));
    }

    // Strategy method
    setDiscount(strategyName) {
        this.discountStrategy = DiscountStrategies[strategyName] || DiscountStrategies.none;
    }

    // Cart operations
    addItem(product) {
        this.items.push(product);
        console.log(`Added: ${product.name} (x${product.quantity})`);
    }

    calculateTotal() {
        const subtotal = this.items.reduce((sum, item) => sum + (item.price * item.quantity), 0);
        return this.discountStrategy(subtotal);
    }

    removeItem(itemName) {
        this.items = this.items.filter(item => item.name !== itemName);
        console.log(`Removed: ${itemName}`);
    }

    viewCart() {
        console.log("\n--- YOUR RECEIPT ---");
        this.items.forEach(item => {
            console.log(`${item.name} (x${item.quantity}) - ${item.price * item.quantity} TND`);
        });
        console.log(`Final Total (After Discount): ${this.calculateTotal().toFixed(2)} TND`);
        console.log("--------------------\n");
    }

    clearCart() {
        this.items = [];
        console.log("Cart cleared.");
    }
}

// ==============================
// TEST EXECUTION
// ==============================

// 1. Initialize System
const myCart = new ShoppingCart();
const userAlert = new PriceObserver("Ebunoluwa");
myCart.addObserver(userAlert);

// 2. Build Products (Builder Pattern)
const laptop = new ProductBuilder("Laptop")
    .setPrice(1200)
    .setQuantity(1)
    .setCategory("Electronics")
    .build();

const mouse = new ProductBuilder("Magic Mouse")
    .setPrice(150)
    .setQuantity(2)
    .build();

// 3. Manage Cart
myCart.addItem(laptop);
myCart.addItem(mouse);

// 4. Apply Discount (Strategy Pattern)
myCart.setDiscount("percent");
myCart.viewCart();

// 5. Trigger Notification (Observer Pattern)
myCart.notifyPriceDrop("Laptop", 1000);