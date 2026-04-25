export function renderCheckoutModal() {
    return `
        <div class="cart-overlay" id="checkout-overlay" style="z-index: 100;"></div>
        <div class="checkout-modal product-card" id="checkout-modal" style="display: none; position: fixed; top: 50%; left: 50%; transform: translate(-50%, -50%); z-index: 110; width: 90%; max-width: 500px; padding: 2rem;">
            <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 1.5rem;">
                <h2 class="font-bold" style="font-size: 1.5rem;">Paiement</h2>
                <button class="close-checkout" id="close-checkout-btn" style="background: none; border: none; color: var(--text-secondary); cursor: pointer; font-size: 1.2rem;"><i class="fas fa-times"></i></button>
            </div>
            <form id="checkout-form" style="display: flex; flex-direction: column; gap: 1rem;">
                <div>
                    <label style="display: block; margin-bottom: 0.5rem; font-size: 0.9rem;">Nom sur la carte</label>
                    <input type="text" required placeholder="Jean Dupont" style="width: 100%; padding: 0.75rem; border-radius: 8px; border: 1px solid var(--border-color); background: var(--bg-main); color: var(--text-main);">
                </div>
                <div>
                    <label style="display: block; margin-bottom: 0.5rem; font-size: 0.9rem;">Numéro de carte</label>
                    <input type="text" required placeholder="0000 0000 0000 0000" style="width: 100%; padding: 0.75rem; border-radius: 8px; border: 1px solid var(--border-color); background: var(--bg-main); color: var(--text-main);">
                </div>
                <div style="display: flex; gap: 1rem;">
                    <div style="flex: 1;">
                        <label style="display: block; margin-bottom: 0.5rem; font-size: 0.9rem;">Expiration</label>
                        <input type="text" required placeholder="MM/AA" style="width: 100%; padding: 0.75rem; border-radius: 8px; border: 1px solid var(--border-color); background: var(--bg-main); color: var(--text-main);">
                    </div>
                    <div style="flex: 1;">
                        <label style="display: block; margin-bottom: 0.5rem; font-size: 0.9rem;">CVC</label>
                        <input type="text" required placeholder="123" style="width: 100%; padding: 0.75rem; border-radius: 8px; border: 1px solid var(--border-color); background: var(--bg-main); color: var(--text-main);">
                    </div>
                </div>
                <button type="submit" class="btn btn-primary" style="margin-top: 1rem; width: 100%;">Confirmer et Payer</button>
            </form>
        </div>
    `;
}
