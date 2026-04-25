# 📦 PixelCart - Instructions du projet

## 🎯 Objectif

Créer une application mini e-commerce moderne appelée **PixelCart**, avec une interface sombre et un système de panier dynamique affiché en sidebar.

---

## 🧱 Stack technique

### Frontend

* HTML5
* CSS3 (Flexbox + Grid)
* JavaScript (Vanilla JS)

### Stockage

* localStorage (persistance du panier)

### Backend (optionnel)

* Node.js + Express
* API REST

---

## 🧩 Architecture du projet

### Structure principale

* `layout/` → structure globale (Navbar, Sidebar)
* `components/` → éléments UI réutilisables
* `pages/` → pages principales
* `store/` → gestion d'état (panier, produits)
* `services/` → logique métier
* `utils/` → fonctions utilitaires
* `styles/` → CSS organisé

---

## 🔄 Ordre d'exécution

1. Charger `index.html`
2. Initialiser `main.js`
3. Initialiser `app.js`
4. Charger les produits depuis `data/products.json`
5. Initialiser le store (cart + products)
6. Render la page Home
7. Attacher les événements (add to cart, quantity, etc.)

---

## 🛒 Fonctionnalités obligatoires

### Produits

* Affichage en grille
* Image, nom, prix, rating
* Bouton "Add to Cart"

### Panier (Sidebar)

* Affichage dynamique à droite
* Ajouter un produit
* Supprimer un produit
* Modifier quantité (+ / -)
* Calcul automatique :

  * Subtotal
  * Tax (8%)
  * Shipping (fixe ou conditionnel)
  * Total

### Persistance

* Sauvegarde du panier dans localStorage
* Chargement automatique au refresh

---

## 🧠 Logique métier

### Cart Store (`cartStore.js`)

Fonctions obligatoires :

* `addToCart(product)`
* `removeFromCart(productId)`
* `updateQuantity(productId, qty)`
* `getCart()`
* `getTotals()`

---

## 📐 Règles de code

* Code modulaire (séparer chaque responsabilité)
* Pas de logique métier dans les composants UI
* Utiliser des fonctions pures dans `utils/`
* Nommage clair et cohérent
* Éviter le code dupliqué

---

## 📦 Fichiers importants

* `SidebarCart.js` → logique principale du panier
* `ProductCard.js` → affichage produit
* `cartUtils.js` → calcul des prix
* `store.js` → centralisation état

---

## 🚀 Bonus (optionnel mais recommandé)

* Recherche produit
* Filtrage par catégorie
* Animation ouverture panier
* Notification "Produit ajouté"

---

## ⚠️ Contraintes

* UI fidèle à la maquette fournie
* Design responsive
* Code lisible et maintenable
* Pas de framework (Vanilla JS uniquement)

---
