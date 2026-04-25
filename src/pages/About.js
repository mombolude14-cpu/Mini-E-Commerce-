export function renderAboutPage() {
    return `
        <main class="container products-section" style="max-width: 800px; margin: 0 auto; text-align: center;">
            <h1 class="section-title">À propos d'Abuni</h1>
            <div class="product-card" style="padding: 3rem; text-align: left; line-height: 1.8;">
                <p style="margin-bottom: 1rem; font-size: 1.1rem;">Bienvenue sur <strong>Abuni</strong>, la boutique nouvelle génération dédiée à la technologie haut de gamme.</p>
                <p style="margin-bottom: 1rem; color: var(--text-secondary);">Notre mission est de vous fournir les meilleurs gadgets et équipements informatiques du marché, avec une expérience utilisateur fluide et moderne.</p>
                <p style="color: var(--text-secondary);">Créé avec passion. L'interface utilise les dernières technologies web pour garantir une rapidité exceptionnelle et un design premium.</p>
                <div style="margin-top: 2rem; padding-top: 2rem; border-top: 1px solid var(--border-color);">
                    <h3 style="margin-bottom: 0.5rem;">Créateur</h3>
                    <p style="color: var(--accent-color); font-weight: 600; font-size: 1.2rem; margin-bottom: 1.5rem;">LUDE MOMBO</p>
                    <h3 style="margin-bottom: 1rem;">Nous contacter</h3>
                    <p style="color: var(--text-secondary);"><i class="fas fa-envelope"></i> mombolude14@gmail.com</p>
                    <p style="color: var(--text-secondary); margin-top: 0.5rem;"><i class="fas fa-phone"></i> 068061683</p>
                </div>
            </div>
        </main>
    `;
}
