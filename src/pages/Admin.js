export function renderAdminPage(products = []) {
    return `
        <main class="container products-section" style="max-width: 800px; margin: 0 auto; padding-bottom: 5rem;">
            <div style="display: flex; align-items: center; justify-content: space-between; margin-bottom: 2rem;">
                <h1 class="section-title" id="admin-form-title" style="margin-bottom: 0;">Ajouter un Produit</h1>
                <button id="cancel-edit-btn" class="btn" style="display: none; background: var(--bg-card); border: 1px solid var(--border-color); color: var(--text-main);">Annuler la modification</button>
            </div>

            <div class="product-card" style="padding: 2rem; margin-bottom: 3rem; border: 1px solid var(--accent-primary);">
                <form id="add-product-form" style="display: flex; flex-direction: column; gap: 1.5rem;">
                    <input type="hidden" id="prod-id">
                    <div style="display: grid; grid-template-columns: 1fr 1fr 1fr; gap: 1.5rem;">
                        <div>
                            <label for="prod-name" style="display: block; margin-bottom: 0.5rem; font-weight: 600;">Nom du produit</label>
                            <input type="text" id="prod-name" required style="width: 100%; padding: 0.75rem; border-radius: 8px; border: 1px solid var(--border-color); background: var(--bg-main); color: var(--text-main);">
                        </div>
                        <div>
                            <label for="prod-brand" style="display: block; margin-bottom: 0.5rem; font-weight: 600;">Marque</label>
                            <input type="text" id="prod-brand" required placeholder="Ex: Pixel, Nike..." style="width: 100%; padding: 0.75rem; border-radius: 8px; border: 1px solid var(--border-color); background: var(--bg-main); color: var(--text-main);">
                        </div>
                        <div>
                            <label for="prod-price" style="display: block; margin-bottom: 0.5rem; font-weight: 600;">Prix (FCFA)</label>
                            <input type="number" id="prod-price" required min="0" step="1" style="width: 100%; padding: 0.75rem; border-radius: 8px; border: 1px solid var(--border-color); background: var(--bg-main); color: var(--text-main);">
                        </div>
                    </div>
                    <div>
                        <label for="prod-image-file" style="display: block; margin-bottom: 0.5rem; font-weight: 600;">Image du produit</label>
                        <div style="display: flex; gap: 1rem; align-items: center;">
                            <div style="flex: 1;">
                                <input type="file" id="prod-image-file" accept="image/*" style="display: none;">
                                <label for="prod-image-file" class="btn" style="width: 100%; background: var(--bg-main); border: 2px dashed var(--border-color); color: var(--text-secondary); display: flex; flex-direction: column; align-items: center; gap: 0.5rem; padding: 1.5rem; cursor: pointer; transition: all 0.3s ease;">
                                    <i class="fas fa-cloud-upload-alt" style="font-size: 1.5rem; color: var(--accent-primary);"></i>
                                    <span id="file-name-display">Choisir une image ou glisser-déposer</span>
                                </label>
                            </div>
                            <div id="image-preview-container" style="width: 80px; height: 80px; border-radius: 8px; overflow: hidden; background: var(--bg-main); border: 1px solid var(--border-color); display: none;">
                                <img id="image-preview" src="" style="width: 100%; height: 100%; object-fit: cover;">
                            </div>
                        </div>
                        <input type="hidden" id="prod-image-data">
                    </div>
                    <div>
                        <label for="prod-desc" style="display: block; margin-bottom: 0.5rem; font-weight: 600;">Description</label>
                        <textarea id="prod-desc" required rows="3" style="width: 100%; padding: 0.75rem; border-radius: 8px; border: 1px solid var(--border-color); background: var(--bg-main); color: var(--text-main);"></textarea>
                    </div>
                    <button type="submit" id="submit-product-btn" class="btn btn-primary" style="margin-top: 1rem; padding: 1rem;">Enregistrer le produit</button>
                </form>
            </div>

            <h2 class="section-title" style="margin-bottom: 1.5rem; font-size: 1.5rem;">Gérer les Produits</h2>
            <div id="admin-product-list" style="display: flex; flex-direction: column; gap: 1rem;">
                ${renderAdminProductList(products)}
            </div>
        </main>
    `;
}

function renderAdminProductList(products) {
    if (products.length === 0) {
        return `<p style="text-align: center; color: var(--text-secondary); padding: 2rem; background: var(--bg-card); border-radius: 12px;">Aucun produit disponible.</p>`;
    }

    return products.map(product => `
        <div class="product-card" style="display: flex; align-items: center; padding: 1rem; gap: 1.5rem; background: var(--bg-card); transition: transform 0.2s ease;">
            <img src="${product.image}" alt="${product.name}" style="width: 60px; height: 60px; border-radius: 8px; object-fit: cover; background: var(--bg-main);">
            <div style="flex: 1;">
                <h4 style="margin: 0; font-weight: 600;">${product.name}</h4>
                <p style="margin: 0.25rem 0 0; color: var(--accent-primary); font-weight: 700;">${product.price} FCFA</p>
            </div>
            <div style="display: flex; gap: 0.5rem;">
                <button class="btn edit-product-btn" data-id="${product.id}" style="background: var(--bg-main); color: var(--text-main); padding: 0.5rem 0.75rem; border: 1px solid var(--border-color);">
                    <i class="fas fa-edit" style="color: #3b82f6;"></i>
                </button>
                <button class="btn delete-product-btn" data-id="${product.id}" style="background: var(--bg-main); color: var(--text-main); padding: 0.5rem 0.75rem; border: 1px solid var(--border-color);">
                    <i class="fas fa-trash-alt" style="color: #ef4444;"></i>
                </button>
            </div>
        </div>
    `).join('');
}
