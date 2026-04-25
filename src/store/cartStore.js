import { calculateCartTotals } from '../utils/cartUtils.js';

class CartStore {
    constructor() {
        this.items = this.loadFromStorage();
        this.listeners = [];
    }

    subscribe(listener) {
        this.listeners.push(listener);
        return () => {
            this.listeners = this.listeners.filter(l => l !== listener);
        };
    }

    notify() {
        this.saveToStorage();
        this.listeners.forEach(listener => listener(this.items, calculateCartTotals(this.items)));
    }

    loadFromStorage() {
        const data = localStorage.getItem('abuni_items');
        return data ? JSON.parse(data) : [];
    }

    saveToStorage() {
        localStorage.setItem('abuni_items', JSON.stringify(this.items));
    }

    addToCart(product) {
        const existingItem = this.items.find(item => item.id === product.id);
        
        if (existingItem) {
            existingItem.quantity += 1;
        } else {
            this.items.push({
                id: product.id,
                name: product.name,
                price: product.price,
                image: product.image,
                quantity: 1
            });
        }
        
        this.notify();
    }

    removeFromCart(productId) {
        this.items = this.items.filter(item => item.id !== productId);
        this.notify();
    }

    updateQuantity(productId, newQuantity) {
        if (newQuantity < 1) return;
        
        const item = this.items.find(item => item.id === productId);
        if (item) {
            item.quantity = newQuantity;
            this.notify();
        }
    }
    
    getCartCount() {
        return this.items.reduce((count, item) => count + item.quantity, 0);
    }

    getCartData() {
        return {
            items: this.items,
            totals: calculateCartTotals(this.items)
        };
    }
}

export const cartStore = new CartStore();
