import { userStore } from '../store/userStore.js';

export function renderProfilePage() {
    const user = userStore.user;
    
    return `
        <main class="container products-section" style="max-width: 800px; margin: 0 auto; padding-bottom: 5rem;">
            <h1 class="section-title">Mon Profil</h1>
            
            <div class="product-card" style="padding: 2.5rem; margin-bottom: 2rem; position: relative;">
                <div style="display: flex; flex-direction: column; align-items: center; gap: 2rem;">
                    <!-- Avatar Section -->
                    <div style="position: relative; group;">
                        <div id="profile-avatar-display" style="width: 150px; height: 150px; background: linear-gradient(135deg, var(--accent-primary), var(--accent-secondary)); border-radius: 50%; display: flex; justify-content: center; align-items: center; font-size: 4rem; color: white; overflow: hidden; border: 4px solid var(--bg-main); box-shadow: var(--shadow-soft);">
                            ${user.avatar ? `<img src="${user.avatar}" style="width: 100%; height: 100%; object-fit: cover;">` : `<i class="far fa-user"></i>`}
                        </div>
                        <label for="avatar-upload" style="position: absolute; bottom: 5px; right: 5px; background: var(--accent-primary); color: white; width: 40px; height: 40px; border-radius: 50%; display: flex; justify-content: center; align-items: center; cursor: pointer; box-shadow: 0 4px 10px rgba(0,0,0,0.3); transition: transform 0.2s ease;">
                            <i class="fas fa-camera"></i>
                            <input type="file" id="avatar-upload" accept="image/*" style="display: none;">
                        </label>
                    </div>

                    <!-- Profile Info Form -->
                    <form id="profile-form" style="width: 100%; display: grid; grid-template-columns: 1fr 1fr; gap: 1.5rem;">
                        <div style="grid-column: span 2;">
                            <label style="display: block; margin-bottom: 0.5rem; font-weight: 600; color: var(--text-secondary);">Nom complet</label>
                            <input type="text" id="user-name" value="${user.name}" style="width: 100%; padding: 0.75rem; border-radius: 8px; border: 1px solid var(--border-color); background: var(--bg-main); color: var(--text-main);">
                        </div>
                        <div>
                            <label style="display: block; margin-bottom: 0.5rem; font-weight: 600; color: var(--text-secondary);">Email</label>
                            <input type="email" id="user-email" value="${user.email}" style="width: 100%; padding: 0.75rem; border-radius: 8px; border: 1px solid var(--border-color); background: var(--bg-main); color: var(--text-main);">
                        </div>
                        <div>
                            <label style="display: block; margin-bottom: 0.5rem; font-weight: 600; color: var(--text-secondary);">Téléphone</label>
                            <input type="text" id="user-phone" value="${user.phone}" style="width: 100%; padding: 0.75rem; border-radius: 8px; border: 1px solid var(--border-color); background: var(--bg-main); color: var(--text-main);">
                        </div>
                        <div>
                            <label style="display: block; margin-bottom: 0.5rem; font-weight: 600; color: var(--text-secondary);">Rôle</label>
                            <select id="user-role" style="width: 100%; padding: 0.75rem; border-radius: 8px; border: 1px solid var(--border-color); background: var(--bg-main); color: var(--text-main);">
                                <option value="admin" ${user.role === 'admin' ? 'selected' : ''}>Administrateur</option>
                                <option value="user" ${user.role === 'user' ? 'selected' : ''}>Utilisateur Simple</option>
                            </select>
                        </div>
                        <div style="display: flex; align-items: flex-end;">
                            <button type="submit" class="btn btn-primary" style="width: 100%;">Enregistrer les modifications</button>
                        </div>
                    </form>
                </div>
            </div>
            
            <!-- Payment Methods Section -->
            <h2 class="section-title" style="margin-top: 3rem; font-size: 1.5rem; text-align: left;">Mes Modes de Paiement</h2>
            <div class="product-card" style="padding: 2rem; margin-bottom: 2rem;">
                <form id="payment-methods-form" style="display: grid; grid-template-columns: 1fr 1fr; gap: 1.5rem;">
                    <div>
                        <label style="display: block; margin-bottom: 0.5rem; font-weight: 600; color: var(--text-secondary);">Numéro MTN MoMo</label>
                        <div style="position: relative;">
                            <input type="text" id="user-momo" value="${user.momoNumber || ''}" placeholder="06..." style="width: 100%; padding: 0.75rem 0.75rem 0.75rem 2.5rem; border-radius: 8px; border: 1px solid var(--border-color); background: var(--bg-main); color: var(--text-main);">
                            <img src="https://upload.wikimedia.org/wikipedia/commons/9/93/New-mtn-logo.jpg" style="position: absolute; left: 8px; top: 50%; transform: translateY(-50%); width: 24px; height: 24px; border-radius: 4px; object-fit: cover;">
                        </div>
                    </div>
                    <div>
                        <label style="display: block; margin-bottom: 0.5rem; font-weight: 600; color: var(--text-secondary);">Numéro Airtel Money</label>
                        <div style="position: relative;">
                            <input type="text" id="user-airtel" value="${user.airtelNumber || ''}" placeholder="04..." style="width: 100%; padding: 0.75rem 0.75rem 0.75rem 2.5rem; border-radius: 8px; border: 1px solid var(--border-color); background: var(--bg-main); color: var(--text-main);">
                            <img src="data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAxMDAgMTAwIj4KICA8cmVjdCB3aWR0aD0iMTAwIiBoZWlnaHQ9IjEwMCIgcng9IjIwIiBmaWxsPSIjZWQxYzI0Ii8+CiAgPHRleHQgeD0iNTAiIHk9IjY1IiBmb250LWZhbWlseT0iQXJpYWwiIGZvbnQtc2l6ZT0iNjAiIGZvbnQtd2VpZ2h0PSJib2xkIiBmaWxsPSJ3aGl0ZSIgdGV4dC1hbmNob3I9Im1pZGRsZSI+YTwvdGV4dD4KPC9zdmc+" style="position: absolute; left: 8px; top: 50%; transform: translateY(-50%); width: 24px; height: 24px; border-radius: 4px; object-fit: contain;">
                        </div>
                    </div>
                    <div style="grid-column: span 2;">
                        <label style="display: block; margin-bottom: 0.5rem; font-weight: 600; color: var(--text-secondary);">Compte Bancaire (RIB)</label>
                        <input type="text" id="user-bank" value="${user.bankAccount || ''}" placeholder="CG..." style="width: 100%; padding: 0.75rem; border-radius: 8px; border: 1px solid var(--border-color); background: var(--bg-main); color: var(--text-main);">
                    </div>
                    <div style="grid-column: span 2;">
                        <button type="submit" class="btn btn-primary" style="width: 100%;">Mettre à jour les modes de paiement</button>
                    </div>
                </form>
            </div>
            
            <!-- Password Section -->
            <h2 class="section-title" style="margin-top: 3rem; font-size: 1.5rem; text-align: left;">Sécurité</h2>
            <div class="product-card" style="padding: 2rem;">
                <h3 style="margin-bottom: 1.5rem; font-size: 1.2rem;">Changer le mot de passe</h3>
                <form id="password-form" style="display: flex; flex-direction: column; gap: 1rem; max-width: 400px;">
                    <div>
                        <label style="display: block; margin-bottom: 0.5rem; font-weight: 600; color: var(--text-secondary);">Ancien mot de passe</label>
                        <input type="password" id="old-pass" required style="width: 100%; padding: 0.75rem; border-radius: 8px; border: 1px solid var(--border-color); background: var(--bg-main); color: var(--text-main);">
                    </div>
                    <div>
                        <label style="display: block; margin-bottom: 0.5rem; font-weight: 600; color: var(--text-secondary);">Nouveau mot de passe</label>
                        <input type="password" id="new-pass" required style="width: 100%; padding: 0.75rem; border-radius: 8px; border: 1px solid var(--border-color); background: var(--bg-main); color: var(--text-main);">
                    </div>
                    <button type="submit" class="btn btn-primary" style="margin-top: 1rem;">Mettre à jour le mot de passe</button>
                </form>
            </div>
        </main>
    `;
}
