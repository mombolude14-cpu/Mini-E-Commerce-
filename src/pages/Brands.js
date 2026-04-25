export function renderBrandsPage(products = []) {
    // Extract unique brands from products and add some defaults if none
    const productBrands = products.map(p => p.brand).filter(b => b);
    const defaultBrands = ["Pixel", "Nexus", "Omni", "Quantum", "Aero", "Holo"];
    const allBrands = [...new Set([...defaultBrands, ...productBrands])];

    return `
        <main class="container products-section">
            <h1 class="section-title">Nos Marques Partenaires</h1>
            <div style="display: grid; grid-template-columns: repeat(auto-fill, minmax(200px, 1fr)); gap: 2rem; margin-top: 2rem;">
                ${allBrands.map(brand => `
                    <div class="product-card brand-card" style="display: flex; justify-content: center; align-items: center; padding: 3rem; font-size: 1.5rem; font-weight: bold; background: linear-gradient(145deg, var(--bg-card), var(--bg-main)); border: 1px solid var(--border-color); cursor: pointer; transition: all 0.3s ease;">
                        ${brand}
                    </div>
                `).join('')}
            </div>
        </main>
    `;
}
