export function renderBrandsPage() {
    return `
        <main class="container products-section">
            <h1 class="section-title">Nos Marques Partenaires</h1>
            <div style="display: grid; grid-template-columns: repeat(auto-fill, minmax(200px, 1fr)); gap: 2rem; margin-top: 2rem;">
                <div class="product-card" style="display: flex; justify-content: center; align-items: center; padding: 3rem; font-size: 1.5rem; font-weight: bold;">
                    Pixel
                </div>
                <div class="product-card" style="display: flex; justify-content: center; align-items: center; padding: 3rem; font-size: 1.5rem; font-weight: bold;">
                    Nexus
                </div>
                <div class="product-card" style="display: flex; justify-content: center; align-items: center; padding: 3rem; font-size: 1.5rem; font-weight: bold;">
                    Omni
                </div>
                <div class="product-card" style="display: flex; justify-content: center; align-items: center; padding: 3rem; font-size: 1.5rem; font-weight: bold;">
                    Quantum
                </div>
                <div class="product-card" style="display: flex; justify-content: center; align-items: center; padding: 3rem; font-size: 1.5rem; font-weight: bold;">
                    Aero
                </div>
                <div class="product-card" style="display: flex; justify-content: center; align-items: center; padding: 3rem; font-size: 1.5rem; font-weight: bold;">
                    Holo
                </div>
            </div>
        </main>
    `;
}
