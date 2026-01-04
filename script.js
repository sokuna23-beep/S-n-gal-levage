/* ========================================================================== */
/* SYSTEME DE GESTION DES ANNONCES - Version corrigée et optimisée           */
/* ========================================================================== */

/**
 * VARIABLES GLOBALES ET CONFIGURATION
 */
let currentFilter = "all";
let currentSearch = "";
let currentFilters = {
    search: '',
    type: '',
    region: '',
    sort: 'recent'
};

/**
 * DONNEES DES ANNONCES
 * Fusion des données matériel et annonces générales
 */
const allAnnoncesData = [
    // Annonces matériel d'élevage (produitsData)
    {
        id: 1,
        name: "Abreuvoir automatique pour bovins",
        title: "Abreuvoir automatique pour bovins",
        description: "Abreuvoir en acier galvanisé, capacité 200L, idéal pour troupeaux de 20-30 têtes.",
        price: 75000,
        category: "bovin",
        type: "materiel",
        image: "https://images.unsplash.com/photo-1576045057995-568f588f82fb?ixlib=rb-4.0.3&auto=format&fit=crop&w=1170&q=80",
        seller: "AgroÉquipement Dakar",
        location: "Dakar",
        region: "dakar",
        rating: 4.8,
        reviews: 42,
        time: "2h"
    },
    {
        id: 2,
        name: "Mangeoire pour ovins",
        title: "Mangeoire pour ovins",
        description: "Mangeoire robuste en plastique alimentaire, 8 places, facile à nettoyer.",
        price: 35000,
        category: "ovin",
        type: "materiel",
        image: "https://images.unsplash.com/photo-1549319104-5d3e3f4a4b36?ixlib=rb-4.0.3&auto=format&fit=crop&w=1170&q=80",
        seller: "Matériel Agricole Thiès",
        location: "Thiès",
        region: "thies",
        rating: 4.6,
        reviews: 28,
        time: "1j"
    },
    {
        id: 3,
        name: "Distributeur d'aliments pour volailles",
        title: "Distributeur d'aliments pour volailles",
        description: "Système automatique pour poulailler, régule la distribution des grains.",
        price: 45000,
        category: "avicole",
        type: "materiel",
        image: "https://images.unsplash.com/photo-1589923186741-b7d59d6b2c4c?ixlib=rb-4.0.3&auto=format&fit=crop&w=1170&q=80",
        seller: "Aviculture Pro",
        location: "Kaolack",
        region: "kaolack",
        rating: 4.5,
        reviews: 19,
        time: "3j"
    },
    {
        id: 4,
        name: "Kit vétérinaire de base",
        title: "Kit vétérinaire de base",
        description: "Contient thermomètre, seringues, antiseptiques, gants et manuel d'utilisation.",
        price: 28000,
        category: "veterinaire",
        type: "services",
        image: "https://images.unsplash.com/photo-1584302179602-e9e5f10d7ba2?ixlib=rb-4.0.3&auto=format&fit=crop&w=1170&q=80",
        seller: "Santé Animale Sénégal",
        location: "Saint-Louis",
        region: "saintlouis",
        rating: 4.9,
        reviews: 56,
        time: "4h"
    },
    {
        id: 5,
        name: "Clôture électrique solaire",
        title: "Clôture électrique solaire",
        description: "Système de clôture autonome, énergie solaire, pour 2 hectares.",
        price: 120000,
        category: "cloture",
        type: "materiel",
        image: "https://images.unsplash.com/photo-1591134447718-4b8f6b4c6c0b?ixlib=rb-4.0.3&auto=format&fit=crop&w=1170&q=80",
        seller: "AgriProtection",
        location: "Diourbel",
        region: "diourbel",
        rating: 4.7,
        reviews: 35,
        time: "6h"
    },
    // Autres annonces
    {
        id: 6,
        title: "Poules pondeuses sélectionnées",
        name: "Poules pondeuses sélectionnées",
        description: "Poules de race locale productive. Production garantie 250+ œufs/an.",
        location: "Kaolack",
        region: "kaolack",
        price: 3500,
        type: "animaux",
        category: "avicole",
        seller: "Élevage Kaolack",
        rating: 4.6,
        reviews: 28,
        time: "1j",
        image: "https://images.unsplash.com/photo-1592924357228-91a4daadcfea?ixlib=rb-4.0.3&auto=format&fit=crop&w=1170&q=80"
    },
    {
        id: 7,
        title: "Lait fermier biologique",
        name: "Lait fermier biologique",
        description: "Lait frais collecté quotidiennement de nos vaches laitières.",
        location: "Saint-Louis",
        region: "saintlouis",
        price: 800,
        type: "produits",
        category: "alimentation",
        seller: "Laiterie Saint-Louis",
        rating: 4.9,
        reviews: 56,
        time: "4h",
        image: "https://images.unsplash.com/photo-1563636619-e9143da7973b?ixlib=rb-4.0.3&auto=format&fit=crop&w=1170&q=80"
    }
];

/**
 * STOCKAGE LOCAL - HELPERS
 */
function getSavedAnnonces() {
    try {
        const raw = localStorage.getItem('userAnnonces');
        return raw ? JSON.parse(raw) : [];
    } catch (e) {
        console.error('Erreur en lisant les annonces sauvegardées', e);
        return [];
    }
}

function saveAnnonceToStorage(annonce) {
    try {
        const arr = getSavedAnnonces();
        arr.push(annonce);
        localStorage.setItem('userAnnonces', JSON.stringify(arr));
    } catch (e) {
        console.error('Erreur en sauvegardant l annonce', e);
    }
}

function getAllAnnonces() {
    return [...allAnnoncesData, ...getSavedAnnonces()];
}

/**
 * INITIALISATION DE LA PAGE
 */
document.addEventListener('DOMContentLoaded', function() {
    console.log("DOM chargé - Initialisation en cours...");
    
    // Vérifier sur quelle page nous sommes
    const isAnnoncesPage = document.querySelector('.listings-grid') !== null;
    const isMaterielPage = document.getElementById('products-container') !== null;
    
    if (isAnnoncesPage) {
        console.log("Page Annonces détectée");
        initAnnoncesPage();
    }
    
    if (isMaterielPage) {
        console.log("Page Matériel détectée");
        initMaterielPage();
    }
    
    // Initialiser les composants communs
    initCommonComponents();
});

/**
 * INITIALISATION PAGE ANNONCES
 */
function initAnnoncesPage() {
    // Éléments DOM spécifiques aux annonces
    const searchInput = document.querySelector('.search-input');
    const typeSelect = document.querySelector('.filter-select[data-filter="type"]') || 
                      (document.querySelectorAll('.filter-select').length > 0 ? document.querySelectorAll('.filter-select')[0] : null);
    const regionSelect = document.querySelector('.filter-select[data-filter="region"]') || 
                        (document.querySelectorAll('.filter-select').length > 1 ? document.querySelectorAll('.filter-select')[1] : null);
    const sortSelect = document.querySelector('.filter-select[data-filter="sort"]') || 
                      (document.querySelectorAll('.filter-select').length > 2 ? document.querySelectorAll('.filter-select')[2] : null);
    const listingsGrid = document.querySelector('.listings-grid');
    
    // Event listeners pour filtrage en temps réel
    if (searchInput) {
        searchInput.addEventListener('input', (e) => {
            currentFilters.search = e.target.value.toLowerCase();
            filterAndDisplayAnnonces();
        });
    }
    
    if (typeSelect) {
        typeSelect.addEventListener('change', (e) => {
            currentFilters.type = e.target.value;
            filterAndDisplayAnnonces();
        });
    }
    
    if (regionSelect) {
        regionSelect.addEventListener('change', (e) => {
            currentFilters.region = e.target.value;
            filterAndDisplayAnnonces();
        });
    }
    
    if (sortSelect) {
        sortSelect.addEventListener('change', (e) => {
            currentFilters.sort = e.target.value;
            filterAndDisplayAnnonces();
        });
    }
    
    // Afficher les annonces initiales
    filterAndDisplayAnnonces();
}

/**
 * FILTRAGE ET AFFICHAGE DES ANNONCES
 */
function filterAndDisplayAnnonces() {
    const listingsGrid = document.querySelector('.listings-grid');
    if (!listingsGrid) return;
    
    // Filtrer les annonces
    const source = getAllAnnonces();
    let filtered = source.filter(annonce => {
        const matchesSearch = !currentFilters.search || 
                             (annonce.title && annonce.title.toLowerCase().includes(currentFilters.search)) ||
                             (annonce.description && annonce.description.toLowerCase().includes(currentFilters.search)) ||
                             (annonce.location && annonce.location.toLowerCase().includes(currentFilters.search));
        
        const matchesType = !currentFilters.type || annonce.type === currentFilters.type;
        const matchesRegion = !currentFilters.region || annonce.region === currentFilters.region;
        
        return matchesSearch && matchesType && matchesRegion;
    });

    // Trier les annonces
    filtered = sortAnnonces(filtered, currentFilters.sort);

    // Afficher les résultats
    displayAnnonces(filtered);
    
    // Afficher le nombre de résultats
    updateResultsCount(filtered.length);
}

/**
 * TRI DES ANNONCES
 */
function sortAnnonces(annonces, sortBy) {
    const sorted = [...annonces];
    
    switch(sortBy) {
        case 'prix-asc':
            return sorted.sort((a, b) => (a.price || 0) - (b.price || 0));
        case 'prix-desc':
            return sorted.sort((a, b) => (b.price || 0) - (a.price || 0));
        case 'populaire':
            return sorted.sort((a, b) => {
                const scoreA = (a.rating || 0) * (a.reviews || 0);
                const scoreB = (b.rating || 0) * (b.reviews || 0);
                return scoreB - scoreA;
            });
        case 'recent':
        default:
            return sorted;
    }
}

/**
 * AFFICHAGE DES ANNONCES DANS LA GRILLE
 */
function displayAnnonces(annonces) {
    const listingsGrid = document.querySelector('.listings-grid');
    if (!listingsGrid) return;
    
    if (annonces.length === 0) {
        listingsGrid.innerHTML = `
            <div style="grid-column: 1/-1; text-align: center; padding: 3rem; color: #666;">
                <i class="fas fa-search" style="font-size: 3rem; margin-bottom: 1rem; opacity: 0.5;"></i>
                <h3 style="margin-bottom: 0.5rem;">Aucune annonce trouvée</h3>
                <p>Essayez de modifier vos critères de recherche</p>
            </div>
        `;
        return;
    }

    listingsGrid.innerHTML = annonces.map(annonce => `
        <article class="annonce-card" data-id="${annonce.id}">
            <div class="annonce-image-wrapper">
                <img src="${annonce.image || 'placeholder.svg'}" alt="${annonce.title || annonce.name}" 
                     class="annonce-image" onerror="this.src='data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMzAwIiBoZWlnaHQ9IjIwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cmVjdCB3aWR0aD0iMzAwIiBoZWlnaHQ9IjIwMCIgZmlsbD0iI2YwZjBmMCIvPjx0ZXh0IHg9IjUwJSIgeT0iNTAlIiBmb250LWZhbWlseT0iQXJpYWwiIGZvbnQtc2l6ZT0iMTQiIHRleHQtYW5jaG9yPSJtaWRkbGUiIGR5PSIwLjM1ZW0iIGZpbGw9IiM5OTkiPkltYWdlIG5vbiBkaXNwb25pYmxlPC90ZXh0Pjwvc3ZnPg=='">
                <span class="annonce-badge">
                    ${getTypeLabel(annonce.type)}
                </span>
            </div>
            <div class="annonce-content">
                <h3 class="annonce-title">${annonce.title || annonce.name}</h3>
                <p class="annonce-description">${annonce.description || ''}</p>
                
                <div class="annonce-meta">
                    <div class="meta-item">
                        <i class="fas fa-map-marker-alt"></i> ${annonce.location || 'Non spécifié'}
                    </div>
                    <div class="meta-item">
                        <i class="fas fa-clock"></i> Il y a ${annonce.time || 'quelques heures'}
                    </div>
                </div>

                <div class="annonce-price">${formatPrice(annonce.price || 0)}</div>
                
                <div class="annonce-seller">
                    <div class="seller-info">
                        <div class="seller-name">${annonce.seller || 'Vendeur'}</div>
                        <div class="seller-rating">
                            ⭐ ${annonce.rating ? annonce.rating.toFixed(1) : '5.0'}/5 
                            ${annonce.reviews ? `(${annonce.reviews} avis)` : '(Nouveau)'}
                        </div>
                    </div>
                </div>

                <div class="annonce-actions">
                    <button class="btn btn-primary btn-full" onclick="viewAnnonceDetail(${annonce.id})">
                        Voir détail
                    </button>
                    <button class="btn btn-outline" onclick="contactSeller(${annonce.id})">
                        💬 Contacter
                    </button>
                </div>
            </div>
        </article>
    `).join('');

    // Mise en évidence d'une annonce nouvellement créée
    try {
        const lastId = localStorage.getItem('lastCreatedAnnonceId');
        if (lastId) {
            setTimeout(() => {
                const target = listingsGrid.querySelector(`[data-id="${lastId}"]`);
                if (target) {
                    target.classList.add('new-highlight');
                    target.scrollIntoView({ behavior: 'smooth', block: 'center' });
                    setTimeout(() => {
                        target.classList.remove('new-highlight');
                        localStorage.removeItem('lastCreatedAnnonceId');
                    }, 4000);
                } else {
                    localStorage.removeItem('lastCreatedAnnonceId');
                }
            }, 120);
        }
    } catch (e) {
        console.error('Erreur lors de la mise en évidence', e);
    }
}

/**
 * INITIALISATION PAGE MATERIEL
 */
function initMaterielPage() {
    // Afficher les produits initiaux
    displayProducts(allAnnoncesData.filter(a => a.type === 'materiel'));
    
    // Configurer les filtres
    setupFilters();
    
    // Configurer la recherche
    setupSearch();
    
    // Configurer le modal de contact
    setupModal();
    
    // Configurer le menu mobile
    setupMobileMenu();
}

/**
 * AFFICHAGE DES PRODUITS MATERIEL
 */
function displayProducts(products) {
    const productsContainer = document.getElementById('products-container');
    if (!productsContainer) return;
    
    if (products.length === 0) {
        productsContainer.innerHTML = `
            <div class="no-results">
                <i class="fas fa-search"></i>
                <h3>Aucun équipement trouvé</h3>
                <p>Essayez de modifier vos critères de recherche</p>
            </div>
        `;
        return;
    }
    
    productsContainer.innerHTML = products.map(product => `
        <div class="product-card" data-category="${product.category}">
            <img src="${product.image}" alt="${product.name}" class="product-image" 
                 onerror="this.src='data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMzAwIiBoZWlnaHQ9IjIwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cmVjdCB3aWR0aD0iMzAwIiBoZWlnaHQ9IjIwMCIgZmlsbD0iI2YwZjBmMCIvPjx0ZXh0IHg9IjUwJSIgeT0iNTAlIiBmb250LWZhbWlseT0iQXJpYWwiIGZvbnQtc2l6ZT0iMTQiIHRleHQtYW5jaG9yPSJtaWRkbGUiIGR5PSIwLjM1ZW0iIGZpbGw9IiM5OTkiPkltYWdlIG5vbiBkaXNwb25pYmxlPC90ZXh0Pjwvc3ZnPg=='">
            <div class="product-content">
                <span class="product-category">${getCategoryLabel(product.category)}</span>
                <h3 class="product-title">${product.name}</h3>
                <p class="product-description">${product.description}</p>
                <p class="product-price">${formatPrice(product.price)}</p>
                <div class="product-meta">
                    <p><i class="fas fa-store"></i> ${product.seller}</p>
                    <p><i class="fas fa-map-marker-alt"></i> ${product.location}</p>
                </div>
                <div class="product-actions">
                    <button class="btn btn-primary" onclick="openContactModal(${product.id})">
                        <i class="fas fa-shopping-cart"></i> Commander
                    </button>
                    <button class="btn btn-secondary" onclick="openContactModal(${product.id})">
                        <i class="fas fa-envelope"></i> Contacter
                    </button>
                </div>
            </div>
        </div>
    `).join('');
}

/**
 * FONCTIONS UTILITAIRES
 */
function getCategoryLabel(category) {
    const labels = {
        'all': 'Tous',
        'bovin': 'Bovin',
        'ovin': 'Ovin/Caprin',
        'avicole': 'Avicole',
        'veterinaire': 'Vétérinaire',
        'alimentation': 'Alimentation',
        'cloture': 'Clôtures'
    };
    return labels[category] || category;
}

function getTypeLabel(type) {
    const labels = {
        'animaux': 'Animal',
        'materiel': 'Matériel',
        'produits': 'Produit',
        'services': 'Service'
    };
    return labels[type] || type;
}

function formatPrice(price) {
    if (typeof price === 'string') return price;
    return price.toLocaleString('fr-FR') + ' F CFA';
}

function updateResultsCount(count) {
    const header = document.querySelector('.page-header p');
    if (!header) return;
    
    if (count === 0) {
        header.textContent = 'Aucune annonce ne correspond à vos critères';
    } else {
        header.textContent = `Découvrez les meilleures offres (${count} annonce${count > 1 ? 's' : ''})`;
    }
}

/**
 * CONFIGURATION DES FILTRES (Page Matériel)
 */
function setupFilters() {
    const filterButtons = document.querySelectorAll('.filter-btn');
    
    filterButtons.forEach(button => {
        button.addEventListener('click', function() {
            // Retirer la classe active de tous les boutons
            filterButtons.forEach(btn => btn.classList.remove('active'));
            
            // Ajouter la classe active au bouton cliqué
            this.classList.add('active');
            
            // Mettre à jour le filtre actif
            currentFilter = this.getAttribute('data-category');
            
            // Filtrer et afficher les produits
            const allProducts = allAnnoncesData.filter(a => a.type === 'materiel');
            const filtered = currentFilter === 'all' 
                ? allProducts 
                : allProducts.filter(p => p.category === currentFilter);
            
            displayProducts(filtered);
        });
    });
}

/**
 * CONFIGURATION DE LA RECHERCHE (Page Matériel)
 */
function setupSearch() {
    const searchInput = document.getElementById('search-input');
    if (!searchInput) return;
    
    searchInput.addEventListener('input', function() {
        currentSearch = this.value.toLowerCase();
        
        const allProducts = allAnnoncesData.filter(a => a.type === 'materiel');
        const filtered = allProducts.filter(product => 
            product.name.toLowerCase().includes(currentSearch) ||
            product.description.toLowerCase().includes(currentSearch) ||
            product.seller.toLowerCase().includes(currentSearch)
        );
        
        displayProducts(filtered);
    });
}

/**
 * CONFIGURATION DU MODAL DE CONTACT
 */
function setupModal() {
    const modal = document.getElementById('contact-modal');
    if (!modal) return;
    
    const closeButtons = document.querySelectorAll('.close-modal, .btn-cancel');
    
    closeButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            modal.style.display = 'none';
        });
    });
    
    // Fermer le modal en cliquant en dehors
    window.addEventListener('click', (e) => {
        if (e.target === modal) {
            modal.style.display = 'none';
        }
    });
}

/**
 * OUVRIR LE MODAL DE CONTACT
 */
function openContactModal(productId) {
    const modal = document.getElementById('contact-modal');
    const product = allAnnoncesData.find(p => p.id === productId);
    
    if (!modal || !product) return;
    
    // Remplir les informations du produit dans le modal
    document.getElementById('modal-product-name').textContent = product.name;
    document.getElementById('modal-product-price').textContent = formatPrice(product.price);
    document.getElementById('modal-product-category').textContent = getCategoryLabel(product.category);
    
    const image = document.getElementById('modal-product-image');
    if (image) {
        image.src = product.image;
        image.alt = product.name;
    }
    
    // Afficher le modal
    modal.style.display = 'flex';
}

/**
 * CONFIGURATION DU MENU MOBILE
 */
function setupMobileMenu() {
    const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
    const navLinks = document.querySelector('.nav-links');
    
    if (mobileMenuBtn && navLinks) {
        mobileMenuBtn.addEventListener('click', () => {
            navLinks.classList.toggle('active');
        });
    }
}

/**
 * CONFIGURATION DU FORMULAIRE DE CREATION D'ANNONCE
 */
function setupForm() {
    const form = document.getElementById('annoncesForm');
    if (!form) return;
    
    // Code existant pour la gestion du formulaire...
    // (Conserver votre code de gestion de formulaire ici)
}

/**
 * COMPOSANTS COMMUNS
 */
function initCommonComponents() {
    // Code pour les composants partagés entre les pages
}

/**
 * FONCTIONS D'INTERACTION
 */
function viewAnnonceDetail(annonceId) {
    const annonce = getAllAnnonces().find(a => a.id === annonceId);
    if (annonce) {
        alert(`Détails de l'annonce:\n\n${annonce.title || annonce.name}\n\n${annonce.description}\n\nPrix: ${formatPrice(annonce.price)}\nVendeur: ${annonce.seller}\nLocalisation: ${annonce.location}`);
    }
}

function contactSeller(annonceId) {
    const annonce = getAllAnnonces().find(a => a.id === annonceId);
    if (annonce) {
        openContactModal(annonceId);
    }
}