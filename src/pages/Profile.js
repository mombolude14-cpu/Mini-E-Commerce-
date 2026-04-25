export function renderProfilePage() {
    return `
        <main class="container products-section" style="max-width: 600px; margin: 0 auto;">
            <h1 class="section-title">Mon Profil</h1>
            <div class="product-card" style="padding: 2rem; display: flex; align-items: center; gap: 2rem;">
                <div style="width: 100px; height: 100px; background: linear-gradient(135deg, var(--accent-primary), var(--accent-secondary)); border-radius: 50%; display: flex; justify-content: center; align-items: center; font-size: 3rem; color: white;">
                    <i class="far fa-user"></i>
                </div>
                <div>
                    <h2 style="margin-bottom: 0.5rem;">Administrateur Abuni</h2>
                    <p style="color: var(--text-secondary); margin-bottom: 0.5rem;"><i class="fas fa-envelope"></i> mombolude14@gmail.com</p>
                    <p style="color: var(--text-secondary);"><i class="fas fa-phone"></i> 068061683</p>
                </div>
            </div>
            
            <h2 class="section-title" style="margin-top: 3rem; font-size: 1.5rem;">Mes paramètres</h2>
            <div class="product-card" style="padding: 1.5rem; margin-top: 1rem;">
                <p style="color: var(--text-secondary);">Gérez vos préférences et vos adresses de livraison ici (Module à venir).</p>
                <button class="btn btn-primary" style="margin-top: 1rem;">Modifier le mot de passe</button>
            </div>
        </main>
    `;
}
