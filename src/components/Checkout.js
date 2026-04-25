export function renderCheckoutModal() {
    return `
        <div class="cart-overlay" id="checkout-overlay" style="z-index: 100;"></div>
        <div class="checkout-modal product-card" id="checkout-modal" style="display: none; position: fixed; top: 50%; left: 50%; transform: translate(-50%, -50%); z-index: 110; width: 95%; max-width: 550px; padding: 2.5rem;">
            <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 0.5rem;">
                <h2 class="font-bold" style="font-size: 1.75rem;">Finaliser la commande</h2>
                <button class="close-checkout" id="close-checkout-btn" style="background: none; border: none; color: var(--text-secondary); cursor: pointer; font-size: 1.5rem;"><i class="fas fa-times"></i></button>
            </div>
            <p class="text-secondary" style="margin-bottom: 1.5rem;">Sélectionnez votre mode de paiement préféré.</p>
            
            <!-- Payment Method Tabs -->
            <div style="display: flex; gap: 0.5rem; margin-bottom: 2rem;">
                <button class="payment-tab active" data-method="card" style="flex: 1; padding: 0.75rem; border-radius: 8px; border: 1px solid var(--accent-primary); background: rgba(59, 130, 246, 0.1); color: var(--text-main); cursor: pointer; font-size: 0.8rem; font-weight: 600; display: flex; flex-direction: column; align-items: center; gap: 0.4rem;">
                    <i class="fas fa-credit-card"></i> Carte
                </button>
                <button class="payment-tab" data-method="momo" style="flex: 1; padding: 0.75rem; border-radius: 8px; border: 1px solid var(--border-color); background: var(--bg-main); color: var(--text-secondary); cursor: pointer; font-size: 0.8rem; font-weight: 600; display: flex; flex-direction: column; align-items: center; gap: 0.4rem;">
                    <img src="https://upload.wikimedia.org/wikipedia/commons/9/93/New-mtn-logo.jpg" style="width: 20px; height: 20px; border-radius: 4px;"> MTN MoMo
                </button>
                <button class="payment-tab" data-method="airtel" style="flex: 1; padding: 0.75rem; border-radius: 8px; border: 1px solid var(--border-color); background: var(--bg-main); color: var(--text-secondary); cursor: pointer; font-size: 0.8rem; font-weight: 600; display: flex; flex-direction: column; align-items: center; gap: 0.4rem;">
                    <img src="data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAxMDAgMTAwIj4KICA8cmVjdCB3aWR0aD0iMTAwIiBoZWlnaHQ9IjEwMCIgcng9IjIwIiBmaWxsPSIjZWQxYzI0Ii8+CiAgPHRleHQgeD0iNTAiIHk9IjY1IiBmb250LWZhbWlseT0iQXJpYWwiIGZvbnQtc2l6ZT0iNjAiIGZvbnQtd2VpZ2h0PSJib2xkIiBmaWxsPSJ3aGl0ZSIgdGV4dC1hbmNob3I9Im1pZGRsZSI+YTwvdGV4dD4KPC9zdmc+" style="width: 20px; height: 20px; border-radius: 4px; object-fit: contain;"> Airtel
                </button>
            </div>

            <form id="checkout-form" style="display: flex; flex-direction: column; gap: 1.25rem;">
                <div id="payment-fields-container">
                    <!-- Default: Card Fields -->
                    <div id="card-fields">
                        <div style="margin-bottom: 1rem;">
                            <label style="display: block; margin-bottom: 0.5rem; font-size: 0.9rem; font-weight: 600;">Numéro de carte</label>
                            <div style="position: relative;">
                                <input type="text" placeholder="0000 0000 0000 0000" style="width: 100%; padding: 0.875rem; border-radius: 10px; padding-left: 3rem; background: var(--bg-main); border: 1px solid var(--border-color); color: var(--text-main);">
                                <i class="fas fa-credit-card" style="position: absolute; left: 1rem; top: 50%; transform: translateY(-50%); color: var(--text-secondary);"></i>
                            </div>
                        </div>
                        <div style="display: flex; gap: 1rem;">
                            <div style="flex: 2;">
                                <label style="display: block; margin-bottom: 0.5rem; font-size: 0.9rem; font-weight: 600;">Expiration</label>
                                <input type="text" placeholder="MM/AA" style="width: 100%; padding: 0.875rem; border-radius: 10px; background: var(--bg-main); border: 1px solid var(--border-color); color: var(--text-main);">
                            </div>
                            <div style="flex: 1;">
                                <label style="display: block; margin-bottom: 0.5rem; font-size: 0.9rem; font-weight: 600;">CVC</label>
                                <input type="text" placeholder="123" style="width: 100%; padding: 0.875rem; border-radius: 10px; background: var(--bg-main); border: 1px solid var(--border-color); color: var(--text-main);">
                            </div>
                        </div>
                    </div>
                    
                    <!-- MoMo Fields (Hidden initially) -->
                    <div id="momo-fields" style="display: none;">
                        <div style="background: rgba(255, 203, 5, 0.1); border: 1px solid #ffcc05; padding: 1rem; border-radius: 10px; margin-bottom: 1rem; display: flex; align-items: center; gap: 1rem;">
                            <img src="https://upload.wikimedia.org/wikipedia/commons/9/93/New-mtn-logo.jpg" style="width: 40px; height: 40px; border-radius: 8px;">
                            <div>
                                <p style="font-weight: 700; color: #ffcc05;">MTN Mobile Money</p>
                                <p style="font-size: 0.8rem; color: var(--text-secondary);">Une demande de confirmation sera envoyée sur votre téléphone.</p>
                            </div>
                        </div>
                        <label style="display: block; margin-bottom: 0.5rem; font-size: 0.9rem; font-weight: 600;">Numéro de téléphone MTN</label>
                        <input type="text" id="checkout-momo-number" placeholder="06..." style="width: 100%; padding: 0.875rem; border-radius: 10px; background: var(--bg-main); border: 1px solid var(--border-color); color: var(--text-main);">
                    </div>

                    <!-- Airtel Fields (Hidden initially) -->
                    <div id="airtel-fields" style="display: none;">
                        <div style="background: rgba(237, 28, 36, 0.1); border: 1px solid #ed1c24; padding: 1rem; border-radius: 10px; margin-bottom: 1rem; display: flex; align-items: center; gap: 1rem;">
                            <img src="data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAxMDAgMTAwIj4KICA8cmVjdCB3aWR0aD0iMTAwIiBoZWlnaHQ9IjEwMCIgcng9IjIwIiBmaWxsPSIjZWQxYzI0Ii8+CiAgPHRleHQgeD0iNTAiIHk9IjY1IiBmb250LWZhbWlseT0iQXJpYWwiIGZvbnQtc2l6ZT0iNjAiIGZvbnQtd2VpZ2h0PSJib2xkIiBmaWxsPSJ3aGl0ZSIgdGV4dC1hbmNob3I9Im1pZGRsZSI+YTwvdGV4dD4KPC9zdmc+" style="width: 40px; height: 40px; border-radius: 8px; object-fit: contain;">
                            <div>
                                <p style="font-weight: 700; color: #ed1c24;">Airtel Money</p>
                                <p style="font-size: 0.8rem; color: var(--text-secondary);">Saisissez votre code PIN sur votre téléphone après validation.</p>
                            </div>
                        </div>
                        <label style="display: block; margin-bottom: 0.5rem; font-size: 0.9rem; font-weight: 600;">Numéro de téléphone Airtel</label>
                        <input type="text" id="checkout-airtel-number" placeholder="04..." style="width: 100%; padding: 0.875rem; border-radius: 10px; background: var(--bg-main); border: 1px solid var(--border-color); color: var(--text-main);">
                    </div>
                </div>

                <button type="submit" class="btn btn-primary" style="margin-top: 1rem; width: 100%; padding: 1rem; font-size: 1.1rem;">
                    <i class="fas fa-lock" style="margin-right: 0.5rem;"></i> Confirmer le paiement
                </button>
            </form>
        </div>
    `;
}
