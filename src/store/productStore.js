import { fetchProducts } from '../services/dataService.js';

class ProductStore {
    constructor() {
        this.products = [];
        this.listeners = [];
    }

    subscribe(listener) {
        this.listeners.push(listener);
        return () => {
            this.listeners = this.listeners.filter(l => l !== listener);
        };
    }

    notify() {
        this.listeners.forEach(listener => listener(this.products));
    }

    async loadProducts() {
        try {
            const stored = localStorage.getItem('abuni_products');
            if (stored) {
                this.products = JSON.parse(stored);
            } else {
                // Fallback to fetch / dataService
                this.products = await fetchProducts();
                this.saveToStorage();
            }
            this.notify();
            return this.products;
        } catch (error) {
            console.error("Failed to load products:", error);
            return [];
        }
    }

    saveToStorage() {
        localStorage.setItem('abuni_products', JSON.stringify(this.products));
    }

    addProduct(product) {
        // Add random id and default rating if not provided
        const newProduct = {
            id: 'p' + Date.now(),
            rating: 5.0,
            ...product
        };
        this.products.unshift(newProduct); // Add to beginning
        this.saveToStorage();
        this.notify();
    }

    updateProduct(id, updatedData) {
        this.products = this.products.map(p =>
            p.id === id ? { ...p, ...updatedData } : p
        );
        this.saveToStorage();
        this.notify();
    }

    deleteProduct(id) {
        this.products = this.products.filter(p => p.id !== id);
        this.saveToStorage();
        this.notify();
    }

    getProductById(id) {
        return this.products.find(p => p.id === id);
    }
}

export const productStore = new ProductStore();
