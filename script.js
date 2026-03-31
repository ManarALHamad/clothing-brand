// ============================================================
//  OBSCVRA — MAIN JAVASCRIPT
//  ============================================================
//  This file handles:
//    - Navigation (mobile menu toggle, active links)
//    - Homepage: renders featured collection + all collections
//    - Collections page: renders all collections
//    - Collection detail page: renders products for a collection
//    - Shared utilities (placeholder images, URL routing)
// ============================================================


// ============================================================
//  NAV: Mobile menu toggle + active link highlighting
// ============================================================
function initNav() {
  const hamburger = document.querySelector('.nav__hamburger');
  const navLinks  = document.querySelector('.nav__links');

  if (hamburger && navLinks) {
    hamburger.addEventListener('click', () => {
      hamburger.classList.toggle('is-open');
      navLinks.classList.toggle('nav__links--open');
    });

    // Close menu when a link is clicked
    navLinks.querySelectorAll('.nav__link').forEach(link => {
      link.addEventListener('click', () => {
        hamburger.classList.remove('is-open');
        navLinks.classList.remove('nav__links--open');
      });
    });
  }

  // Highlight the current page link
  const currentPage = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav__link').forEach(link => {
    const href = link.getAttribute('href');
    if (href === currentPage || (currentPage === '' && href === 'index.html')) {
      link.classList.add('nav__link--active');
    }
  });
}


// ============================================================
//  UTILITY: Build an image element or a styled placeholder
//  Pass imagePath = "" or a missing file to show placeholder
// ============================================================
function buildImage(imagePath, altText, cssClass) {
  // We'll try the image; if it fails, swap to placeholder
  if (imagePath) {
    return `
      <img
        class="${cssClass}"
        src="${imagePath}"
        alt="${altText}"
        onerror="this.parentElement.innerHTML = buildPlaceholderHTML('${cssClass}')"
        loading="lazy"
      />
    `;
  }
  return buildPlaceholderHTML(cssClass);
}

// Returns the placeholder HTML string (called as fallback above)
function buildPlaceholderHTML(cssClass) {
  const classMap = {
    'hero__image img':              ['hero__image-placeholder', 'Collection Cover'],
    'collection-card__image':       ['collection-card__placeholder', 'Collection Image'],
    'product-card__image':          ['product-card__placeholder', 'Product Image'],
    'collection-hero__image img':   ['collection-hero__image-placeholder', 'Collection Cover'],
  };
  const [placeholderClass, label] = classMap[cssClass] || ['generic-placeholder', 'Image'];
  return `<div class="${placeholderClass}"><span>${label}</span></div>`;
}


// ============================================================
//  HOMEPAGE: Render featured collection + collection cards
// ============================================================
function initHomepage() {
  renderHeroFeatured();
  renderHomepageCollections();
}

function renderHeroFeatured() {
  const heroImage       = document.getElementById('hero-image');
  const heroSeason      = document.getElementById('hero-season');
  const heroTitle       = document.getElementById('hero-title');
  const heroDesc        = document.getElementById('hero-description');
  const heroCtaLink     = document.getElementById('hero-cta-link');

  if (!heroImage) return; // Not on homepage

  const featured = getFeaturedCollection();
  if (!featured) return;

  // Populate text
  heroSeason.textContent  = featured.season;
  heroTitle.textContent   = featured.name;
  heroDesc.textContent    = featured.description;
  heroCtaLink.href        = `collection-template.html?slug=${featured.slug}`;

  // Populate image
  if (featured.coverImage) {
    heroImage.innerHTML = `
      <img
        src="${featured.coverImage}"
        alt="${featured.name}"
        onerror="this.parentElement.innerHTML='<div class=\\'hero__image-placeholder\\'><span class=\\'placeholder-text\\'>Collection Cover</span></div>'"
        style="width:100%;height:100%;object-fit:cover;"
      />
    `;
  }
}

function renderHomepageCollections() {
  const grid = document.getElementById('home-collections-grid');
  if (!grid) return;

  const all = getAllCollections();
  grid.innerHTML = all.map((col, i) => buildCollectionCard(col, i)).join('');
}


// ============================================================
//  COLLECTIONS PAGE: Render all collections
// ============================================================
function initCollectionsPage() {
  const grid = document.getElementById('collections-grid');
  if (!grid) return;

  const all = getAllCollections();

  if (all.length === 0) {
    grid.innerHTML = '<p class="empty-state">No collections yet. Add some in data/products.js!</p>';
    return;
  }

  grid.innerHTML = all.map((col, i) => buildCollectionCard(col, i)).join('');
}

// Shared collection card builder (used on homepage + collections page)
function buildCollectionCard(col, index) {
  const url = `collection-template.html?slug=${col.slug}`;

  let imageHTML;
  if (col.coverImage) {
    imageHTML = `
      <img
        class="collection-card__image"
        src="${col.coverImage}"
        alt="${col.name}"
        loading="lazy"
        onerror="this.parentElement.innerHTML='<div class=\\'collection-card__placeholder\\'><span>Collection Image</span></div>'"
      />
    `;
  } else {
    imageHTML = `<div class="collection-card__placeholder"><span>Collection Image</span></div>`;
  }

  return `
    <a href="${url}" class="collection-card animate-fade-up delay-${Math.min(index + 1, 4)}">
      ${imageHTML}
      <div class="collection-card__overlay">
        <span class="collection-card__season">${col.season}</span>
        <h3 class="collection-card__name">${col.name}</h3>
      </div>
      <span class="collection-card__arrow">→</span>
    </a>
  `;
}


// ============================================================
//  COLLECTION DETAIL PAGE: Read slug from URL, render products
// ============================================================
function initCollectionPage() {
  const productsGrid      = document.getElementById('products-grid');
  const collectionTitle   = document.getElementById('collection-title');
  if (!productsGrid) return;

  // Read ?slug=xxx from the URL
  const params = new URLSearchParams(window.location.search);
  const slug   = params.get('slug');

  if (!slug) {
    productsGrid.innerHTML = '<p class="empty-state">Collection not found.</p>';
    return;
  }

  const collection = getCollectionBySlug(slug);

  if (!collection) {
    productsGrid.innerHTML = `<p class="empty-state">No collection found for "${slug}".</p>`;
    return;
  }

  // Populate page metadata
  document.title = `${collection.name} — ${BRAND.name}`;

  // Update breadcrumb
  const breadcrumbCurrent = document.getElementById('breadcrumb-current');
  if (breadcrumbCurrent) breadcrumbCurrent.textContent = collection.name;

  // Update hero section
  const heroSeason = document.getElementById('collection-season');
  const heroDesc   = document.getElementById('collection-description');
  const heroImage  = document.getElementById('collection-hero-image');

  if (collectionTitle) collectionTitle.textContent = collection.name;
  if (heroSeason) heroSeason.textContent = collection.season;
  if (heroDesc)   heroDesc.textContent   = collection.description;

  if (heroImage && collection.coverImage) {
    heroImage.innerHTML = `
      <img
        src="${collection.coverImage}"
        alt="${collection.name}"
        style="width:100%;height:100%;object-fit:cover;"
        onerror="this.innerHTML='<div class=\\'collection-hero__image-placeholder\\'><span>Collection Cover</span></div>'"
      />
    `;
  }

  // Render products
  if (collection.products.length === 0) {
    productsGrid.innerHTML = '<p class="empty-state">No products in this collection yet.</p>';
    return;
  }

  productsGrid.innerHTML = collection.products.map((product, i) => {
    return buildProductCard(product, i);
  }).join('');
}

// Build a single product card HTML string
function buildProductCard(product, index) {
  const delay = `delay-${Math.min(index + 1, 4)}`;

  // Check for "new" tag
  const isNew = product.tags && product.tags.includes('new');
  const tagHTML = isNew
    ? `<span class="product-card__tag">New</span>`
    : '';

  // Image or placeholder
  let imageHTML;
  if (product.image) {
    imageHTML = `
      <img
        class="product-card__image"
        src="${product.image}"
        alt="${product.name}"
        loading="lazy"
        onerror="this.parentElement.innerHTML='${tagHTML}<div class=\\'product-card__placeholder\\'><span>Product Image</span></div>'"
      />
    `;
  } else {
    imageHTML = `<div class="product-card__placeholder"><span>Product Image</span></div>`;
  }

  return `
    <article class="product-card animate-fade-up ${delay}">
      <div class="product-card__image-wrap">
        ${tagHTML}
        ${imageHTML}
      </div>
      <div class="product-card__info">
        <span class="product-card__name">${product.name}</span>
        <span class="product-card__price">${BRAND.currency} ${product.price}</span>
        ${product.description
          ? `<p style="margin-top:6px;font-size:0.8rem;color:var(--color-muted);">${product.description}</p>`
          : ''}
      </div>
    </article>
  `;
}


// ============================================================
//  INIT: Run the right setup based on which page we're on
// ============================================================
document.addEventListener('DOMContentLoaded', () => {
  // Inject brand name everywhere it appears
  document.querySelectorAll('[data-brand-name]').forEach(el => {
    el.textContent = BRAND.name;
  });
  document.querySelectorAll('[data-brand-tagline]').forEach(el => {
    el.textContent = BRAND.tagline;
  });

  // Always init nav
  initNav();

  // Page-specific init
  const page = window.location.pathname.split('/').pop() || 'index.html';

  if (page === 'index.html' || page === '') {
    initHomepage();
  } else if (page === 'collections.html') {
    initCollectionsPage();
  } else if (page === 'collection-template.html') {
    initCollectionPage();
  }
});
