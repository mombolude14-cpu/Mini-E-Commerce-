class UserStore {
    constructor() {
        this.user = {
            id: 'u1',
            name: 'Administrateur Abuni',
            email: 'mombolude14@gmail.com',
            phone: '068061683',
            role: 'admin', // or 'user'
            avatar: '',
            password: 'password123',
            momoNumber: '',
            airtelNumber: '',
            bankAccount: ''
        };
        this.listeners = [];
        this.loadFromStorage();
    }

    subscribe(listener) {
        this.listeners.push(listener);
        return () => {
            this.listeners = this.listeners.filter(l => l !== listener);
        };
    }

    notify() {
        this.listeners.forEach(listener => listener(this.user));
    }

    loadFromStorage() {
        const stored = localStorage.getItem('abuni_user');
        if (stored) {
            this.user = JSON.parse(stored);
        }
    }

    saveToStorage() {
        localStorage.setItem('abuni_user', JSON.stringify(this.user));
    }

    updateProfile(updatedData) {
        this.user = { ...this.user, ...updatedData };
        this.saveToStorage();
        this.notify();
    }

    updatePassword(newPassword) {
        this.user.password = newPassword;
        this.saveToStorage();
        this.notify();
    }

    isAdmin() {
        return this.user.role === 'admin';
    }
}

export const userStore = new UserStore();
