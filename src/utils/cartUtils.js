export const TAX_RATE = 0.08;
export const SHIPPING_COST = 15.00;
export const FREE_SHIPPING_THRESHOLD = 500.00;

export function calculateCartTotals(cartItems) {
    const subtotal = cartItems.reduce((total, item) => total + (item.price * item.quantity), 0);
    const tax = subtotal * TAX_RATE;
    
    let shipping = 0;
    if (subtotal > 0 && subtotal < FREE_SHIPPING_THRESHOLD) {
        shipping = SHIPPING_COST;
    }

    const total = subtotal + tax + shipping;

    return {
        subtotal,
        tax,
        shipping,
        total
    };
}

export function formatCurrency(amount) {
    return new Intl.NumberFormat('fr-CG', {
        style: 'currency',
        currency: 'XAF',
        minimumFractionDigits: 0
    }).format(amount);
}
