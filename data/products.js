// ============================================================
//  PRODUCTS & COLLECTIONS DATA FILE
//  ============================================================
//  This is your admin file. Edit this file to:
//    - Add new collections
//    - Add new products
//    - Change prices, descriptions, images
//
//  HOW TO ADD A NEW COLLECTION:
//  Copy one of the collection objects below and paste it
//  into the `collections` array. Change the id, name, slug,
//  description, and season fields.
//
//  HOW TO ADD A PRODUCT:
//  Find the collection you want to add it to, then copy one
//  product object and paste it into that collection's
//  `products` array.
//
//  IMAGE PATHS:
//  Place your images in the /images/ folder and reference
//  them like: "images/your-image-name.jpg"
// ============================================================

const BRAND = {
  name: "N WEARS",           // ← Change this to your brand name
  tagline: "Dressed in silence.",  // ← Your brand tagline
  currency: "BHD",           // ← Your currency symbol
  instagram: "#",            // ← Your Instagram URL
  email: "hello@obscvra.com" // ← Your contact email
};

// ============================================================
//  FEATURED COLLECTION (shown on homepage)
//  Set this to the `slug` of whichever collection you want
//  featured on the homepage hero section.
// ============================================================
const FEATURED_COLLECTION_SLUG = "void-ss25";

// ============================================================
//  COLLECTIONS
// ============================================================
const collections = [
  {
    id: 1,
    name: "VOID — SS25",
    slug: "void-ss25",              // Used in URLs — no spaces, lowercase, hyphens
    season: "Spring / Summer 2025",
    description: "A collection built on absence. Oversized silhouettes in washed neutrals, deconstructed seams, and the quiet tension between structure and void.",
    coverImage: "images/placeholder-collection-1.jpg", // ← Replace with your collection cover image
    products: [
      {
        id: "v001",
        name: "Void Oversized Tee",
        price: "18.000",
        description: "100% heavyweight washed cotton. Dropped shoulders, raw-edge hem. Fits oversized — size down if preferred.",
        image: "images/placeholder-product-1.jpg",  // ← Replace with product image
        tags: ["tops", "new"]
      },
      {
        id: "v002",
        name: "Deconstructed Cargo Pant",
        price: "42.000",
        description: "Heavy twill fabric with detachable cargo panels. Adjustable waistband. Relaxed through the hip and thigh.",
        image: "images/placeholder-product-2.jpg",
        tags: ["bottoms"]
      },
      {
        id: "v003",
        name: "Raw Seam Hoodie",
        price: "35.000",
        description: "French terry cotton hoodie with exposed interior seams. Garment-dyed in volcanic ash. Unisex fit.",
        image: "images/placeholder-product-3.jpg",
        tags: ["tops", "new"]
      },
      {
        id: "v004",
        name: "Utility Overshirt",
        price: "48.000",
        description: "Washed canvas overshirt. Four patch pockets. Boxy fit, designed to layer over hoodies.",
        image: "images/placeholder-product-4.jpg",
        tags: ["outerwear"]
      }
    ]
  },

  // ============================================================
  //  ADD A NEW COLLECTION — Copy the block below and fill it in
  // ============================================================
  {
    id: 2,
    name: "ARCHIVE 001",
    slug: "archive-001",
    season: "Fall / Winter 2024",
    description: "The first archive drop. Limited restock of foundational pieces — minimal cuts, maximum intention.",
    coverImage: "images/placeholder-collection-2.jpg",
    products: [
      {
        id: "a001",
        name: "Archive Crewneck",
        price: "28.000",
        description: "The original crewneck. Mid-weight fleece in stone grey. Embroidered label at chest.",
        image: "images/placeholder-product-5.jpg",
        tags: ["tops"]
      },
      {
        id: "a002",
        name: "Wide Leg Trouser",
        price: "38.000",
        description: "High-waisted wide leg in charcoal wool-blend. Side seam pockets. Unlined.",
        image: "images/placeholder-product-6.jpg",
        tags: ["bottoms"]
      }
    ]
  }

  // ← PASTE NEW COLLECTIONS HERE
];

// ============================================================
//  DO NOT EDIT BELOW THIS LINE
//  (helper functions used by the website)
// ============================================================
function getCollectionBySlug(slug) {
  return collections.find(c => c.slug === slug) || null;
}

function getFeaturedCollection() {
  return getCollectionBySlug(FEATURED_COLLECTION_SLUG) || collections[0];
}

function getAllCollections() {
  return collections;
}
