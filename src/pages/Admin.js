export function renderAdminPage() {
    return `
        <main class="container products-section" style="max-width: 600px; margin: 0 auto;">
            <h1 class="section-title" style="margin-bottom: 1rem;">Ajouter un Produit</h1>
            <div class="product-card" style="padding: 2rem;">
                <form id="add-product-form" style="display: flex; flex-direction: column; gap: 1.5rem;">
                    <div>
                        <label for="prod-name" style="display: block; margin-bottom: 0.5rem; font-weight: 600;">Nom du produit</label>
                        <input type="text" id="prod-name" required style="width: 100%; padding: 0.75rem; border-radius: 8px; border: 1px solid var(--border-color); background: var(--bg-main); color: var(--text-main);">
                    </div>
                    <div>
                        <label for="prod-price" style="display: block; margin-bottom: 0.5rem; font-weight: 600;">Prix (€)</label>
                        <input type="number" id="prod-price" required min="0" step="0.01" style="width: 100%; padding: 0.75rem; border-radius: 8px; border: 1px solid var(--border-color); background: var(--bg-main); color: var(--text-main);">
                    </div>
                    <div>
                        <label for="prod-image" style="display: block; margin-bottom: 0.5rem; font-weight: 600;">URL de l'image</label>
                        <input type="url" id="prod-image" required placeholder="https://..." style="width: 100%; padding: 0.75rem; border-radius: 8px; border: 1px solid var(--border-color); background: var(--bg-main); color: var(--text-main);">
                    </div>
                    <div>
                        <label for="prod-desc" style="display: block; margin-bottom: 0.5rem; font-weight: 600;">Description</label>
                        <textarea id="prod-desc" required rows="3" style="width: 100%; padding: 0.75rem; border-radius: 8px; border: 1px solid var(--border-color); background: var(--bg-main); color: var(--text-main);"></textarea>
                    </div>
                    <button type="submit" class="btn btn-primary" style="margin-top: 1rem;">Enregistrer le produit</button>
                </form>
            </div>
        </main>
    `;
}
