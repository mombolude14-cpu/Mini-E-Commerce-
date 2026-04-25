export function renderCheckoutModal() {
    return `
        <div class="cart-overlay" id="checkout-overlay" style="z-index: 100;"></div>
        <div class="checkout-modal product-card" id="checkout-modal" style="display: none; position: fixed; top: 50%; left: 50%; transform: translate(-50%, -50%); z-index: 110; width: 95%; max-width: 550px; padding: 2.5rem;">
            <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 0.5rem;">
                <h2 class="font-bold" style="font-size: 1.75rem;">Finaliser la commande</h2>
                <button class="close-checkout" id="close-checkout-btn" style="background: none; border: none; color: var(--text-secondary); cursor: pointer; font-size: 1.5rem;"><i class="fas fa-times"></i></button>
            </div>
            <p class="text-secondary" style="margin-bottom: 1.5rem;">Veuillez entrer vos informations de paiement pour terminer votre achat.</p>
            <form id="checkout-form" style="display: flex; flex-direction: column; gap: 1.25rem;">
                <div>
                    <label style="display: block; margin-bottom: 0.5rem; font-size: 0.9rem; font-weight: 600;">Nom complet</label>
                    <input type="text" required placeholder="Jean Dupont" style="width: 100%; padding: 0.875rem; border-radius: 10px;">
                </div>
                <div>
                    <label style="display: block; margin-bottom: 0.5rem; font-size: 0.9rem; font-weight: 600;">Numéro de carte</label>
                    <div style="position: relative;">
                        <input type="text" required placeholder="0000 0000 0000 0000" style="width: 100%; padding: 0.875rem; border-radius: 10px; padding-left: 3rem;">
                        <i class="fas fa-credit-card" style="position: absolute; left: 1rem; top: 50%; transform: translateY(-50%); color: var(--text-secondary);"></i>
                    </div>
                </div>
                <div style="display: flex; gap: 1rem;">
                    <div style="flex: 2;">
                        <label style="display: block; margin-bottom: 0.5rem; font-size: 0.9rem; font-weight: 600;">Date d'expiration</label>
                        <input type="text" required placeholder="MM/AA" style="width: 100%; padding: 0.875rem; border-radius: 10px;">
                    </div>
                    <div style="flex: 1;">
                        <label style="display: block; margin-bottom: 0.5rem; font-size: 0.9rem; font-weight: 600;">CVC</label>
                        <input type="text" required placeholder="123" style="width: 100%; padding: 0.875rem; border-radius: 10px;">
                    </div>
                </div>
                <button type="submit" class="btn btn-primary" style="margin-top: 1rem; width: 100%; padding: 1rem; font-size: 1.1rem;">
                    <i class="fas fa-lock" style="margin-right: 0.5rem;"></i> Payer en toute sécurité
                </button>
            </form>
        </div>
    `;
}
