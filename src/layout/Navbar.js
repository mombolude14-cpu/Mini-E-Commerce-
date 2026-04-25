export function renderNavbar(user = { role: 'user' }) {
    const isAdmin = user.role === 'admin';
    const adminLink = isAdmin ? `<li><a href="#" class="nav-link" data-page="admin" style="color: var(--accent-primary);">+ Ajouter Produit</a></li>` : '';
    const mobileAdminLink = isAdmin ? `<a href="#" class="nav-link" data-page="admin" style="color: var(--accent-primary);">+ Ajouter Produit</a>` : '';

    return `
        <nav class="navbar">
            <div class="container flex justify-between items-center">
                <div class="nav-logo">Abuni</div>
                <ul class="nav-links">
                    <li><a href="#" class="nav-link" data-page="home">Boutique</a></li>
                    <li><a href="#" class="nav-link" data-page="new">Nouveautés</a></li>
                    <li><a href="#" class="nav-link" data-page="brands">Marques</a></li>
                    <li><a href="#" class="nav-link" data-page="orders">Commandes</a></li>
                    <li><a href="#" class="nav-link" data-page="about">À propos</a></li>
                    ${adminLink}
                </ul>

                <div class="mobile-menu" id="mobile-menu">
                    <a href="#" class="nav-link" data-page="home">Boutique</a>
                    <a href="#" class="nav-link" data-page="new">Nouveautés</a>
                    <a href="#" class="nav-link" data-page="brands">Marques</a>
                    <a href="#" class="nav-link" data-page="orders">Commandes</a>
                    <a href="#" class="nav-link" data-page="about">À propos</a>
                    ${mobileAdminLink}
                </div>

                <div class="nav-icons">
                    <div class="search-container" style="display: flex; align-items: center; position: relative;">
                        <input type="text" id="search-input" placeholder="Rechercher..." style="padding: 0.5rem 1rem; border-radius: 20px; border: 1px solid var(--border-color); background: var(--bg-main); color: var(--text-main); font-size: 0.875rem; width: 150px; transition: width 0.3s ease;">
                        <i class="fas fa-search" style="position: absolute; right: 10px; color: var(--text-secondary); font-size: 0.75rem;"></i>
                    </div>
                    <button class="icon-btn theme-toggle" id="theme-toggle-btn" aria-label="Changer le thème">
                        <i class="fas fa-sun"></i>
                    </button>
                    <button class="icon-btn nav-link" data-page="profile" aria-label="Profil utilisateur">
                        <i class="far fa-user"></i>
                    </button>
                    <button class="icon-btn" id="cart-toggle-btn" aria-label="Panier">
                        <i class="fas fa-shopping-cart"></i>
                        <span class="cart-badge" id="cart-badge">0</span>
                    </button>
                    <button class="hamburger" id="hamburger-btn" aria-label="Menu">
                        <i class="fas fa-bars"></i>
                    </button>
                </div>
            </div>
        </nav>
    `;
}

export function updateCartBadge(count) {
    const badge = document.getElementById('cart-badge');
    if (badge) {
        badge.textContent = count;
        // Basic pop animation on change
        badge.style.transform = 'scale(1.2)';
        setTimeout(() => badge.style.transform = 'scale(1)', 200);
    }
}
