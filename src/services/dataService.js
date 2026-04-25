// src/services/dataService.js
// We fetch from the local JSON file. If running directly via file://, fetch might fail due to CORS.
// In a real scenario, this would be an API call.

// Fallback data in case fetch fails (CORS on file:// protocol)
const fallbackProducts = [
  {
    "id": "p1",
    "name": "PixelPhone Pro X",
    "price": 999.00,
    "rating": 4.8,
    "image": "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?q=80&w=600&auto=format&fit=crop",
    "description": "Le tout dernier smartphone phare avec des appareils photo incroyables."
  },
  {
    "id": "p2",
    "name": "AeroBuds Ultra",
    "price": 249.00,
    "rating": 4.5,
    "image": "https://images.unsplash.com/photo-1590658268037-6bf12165a8df?q=80&w=600&auto=format&fit=crop",
    "description": "Écouteurs sans fil à réduction de bruit avec audio spatial."
  },
  {
    "id": "p3",
    "name": "NexusBook Pro 15",
    "price": 1899.00,
    "rating": 4.9,
    "image": "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?q=80&w=600&auto=format&fit=crop",
    "description": "Un ordinateur portable puissant pour les développeurs et créateurs."
  },
  {
    "id": "p4",
    "name": "HoloWatch Series 4",
    "price": 399.00,
    "rating": 4.6,
    "image": "https://images.unsplash.com/photo-1546868871-7041f2a55e12?q=80&w=600&auto=format&fit=crop",
    "description": "Montre connectée avancée avec suivi santé et intégration parfaite."
  },
  {
    "id": "p5",
    "name": "OmniPad Air",
    "price": 599.00,
    "rating": 4.7,
    "image": "https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?q=80&w=600&auto=format&fit=crop",
    "description": "Tablette légère avec un écran époustouflant et batterie longue durée."
  },
  {
    "id": "p6",
    "name": "Quantum Console",
    "price": 499.00,
    "rating": 4.9,
    "image": "https://images.unsplash.com/photo-1486401899868-0e435ed85128?q=80&w=600&auto=format&fit=crop",
    "description": "Console de jeu nouvelle génération, support 8K et chargement instantané."
  },
  {
    "id": "p7",
    "name": "VisionPro TV 4K",
    "price": 1299.00,
    "rating": 4.8,
    "image": "https://images.unsplash.com/photo-1593359677879-a4bb92f829d1?q=80&w=600&auto=format&fit=crop",
    "description": "Téléviseur OLED 4K avec HDR10+ et son Dolby Atmos intégré."
  },
  {
    "id": "p8",
    "name": "CamX Lumina",
    "price": 799.00,
    "rating": 4.7,
    "image": "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?q=80&w=600&auto=format&fit=crop",
    "description": "Appareil photo hybride professionnel avec capteur plein format."
  },
  {
    "id": "p9",
    "name": "NanoFlash 128GB",
    "price": 35.00,
    "rating": 4.4,
    "image": "https://images.unsplash.com/photo-1562976540-1502c2145186?q=80&w=600&auto=format&fit=crop",
    "description": "Clé USB 3.2 ultra-rapide et compacte pour vos fichiers importants."
  },
  {
    "id": "p10",
    "name": "PowerUp 65W",
    "price": 49.00,
    "rating": 4.6,
    "image": "https://images.unsplash.com/photo-1583863788434-e58a36330cf0?q=80&w=600&auto=format&fit=crop",
    "description": "Chargeur secteur rapide multi-ports pour tous vos appareils."
  },
  {
    "id": "p11",
    "name": "LinkHub Pro",
    "price": 89.00,
    "rating": 4.5,
    "image": "https://images.unsplash.com/photo-1586210579191-33b45e38fa2c?q=80&w=600&auto=format&fit=crop",
    "description": "Adaptateur multi-ports USB-C (HDMI, USB, SD Card) pour ordinateurs."
  }
];

export async function fetchProducts() {
    try {
        const response = await fetch('./src/data/products.json');
        if (!response.ok) {
            throw new Error('Network response was not ok');
        }
        return await response.json();
    } catch (error) {
        console.warn('Could not fetch products.json, using fallback data. This is normal if running via file:// protocol.', error);
        return fallbackProducts;
    }
}
