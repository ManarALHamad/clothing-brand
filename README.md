# OBSCVRA — Static Clothing Brand Website

A clean, minimal clothing brand website built with plain HTML, CSS, and JavaScript.
No frameworks, no build tools — just open the files and edit.

---

## 📁 Project Structure

```
clothing-brand/
│
├── index.html               → Homepage (hero + collections preview)
├── collections.html         → All collections grid
├── collection-template.html → Individual collection + products
│
├── style.css                → All styles (edit CSS variables at the top to retheme)
├── script.js                → All JavaScript (rendering, navigation)
│
├── data/
│   └── products.js          ← ⭐ YOUR MAIN ADMIN FILE — add products & collections here
│
├── images/                  ← Put all your product & collection images here
│   ├── placeholder-collection-1.jpg
│   ├── placeholder-product-1.jpg
│   └── ...
│
└── README.md
```

---

## 🚀 Running Locally in VS Code

### Option 1 — Live Server (recommended)
1. Open VS Code
2. Install the **Live Server** extension (by Ritwick Dey)
3. Right-click `index.html` → **Open with Live Server**
4. Your browser opens at `http://127.0.0.1:5500`

### Option 2 — Simple local server (Python)
```bash
# In the project folder:
python3 -m http.server 8080
# Then open: http://localhost:8080
```

> ⚠️ **Do NOT** just double-click `index.html` to open it. The `data/products.js`
> file loads as a module and browsers block this on `file://` URLs.
> Always use Live Server or a local HTTP server.

---

## ✏️ How to Edit Your Brand

Open `data/products.js` — everything you need to change is at the top:

```js
const BRAND = {
  name: "OBSCVRA",           // ← Your brand name
  tagline: "Dressed in silence.",
  currency: "BHD",
  instagram: "#",
  email: "hello@obscvra.com"
};
```

---

## ➕ How to Add a New Collection

In `data/products.js`, add a new object to the `collections` array:

```js
{
  id: 3,                                  // ← Unique number
  name: "ECLIPSE — AW26",                 // ← Display name
  slug: "eclipse-aw26",                   // ← URL key: lowercase, hyphens, no spaces
  season: "Autumn / Winter 2026",
  description: "Your collection description here.",
  coverImage: "images/eclipse-cover.jpg", // ← Put your image in /images/ first
  products: [
    // ← Add products inside here (see below)
  ]
}
```

Then paste it before the `// ← PASTE NEW COLLECTIONS HERE` comment.

---

## ➕ How to Add a New Product

Inside any collection's `products: [ ]` array, add:

```js
{
  id: "e001",                           // ← Unique ID string per product
  name: "Eclipse Long Jacket",
  price: "65.000",                      // ← Price as a string
  description: "Heavy wool-blend. Oversized. Unisex.",
  image: "images/eclipse-jacket.jpg",   // ← Put image in /images/
  tags: ["outerwear", "new"]            // ← "new" shows a badge; add any tags you want
}
```

---

## 🖼️ Adding Images

1. Copy your photo into the `/images/` folder
2. Reference it in `products.js` like: `"images/your-file-name.jpg"`
3. Recommended sizes:
   - Collection cover: **1200 × 1500px** (portrait) or **1600 × 700px** (landscape for homepage hero)
   - Product images: **800 × 1100px** (portrait 3:4 ratio)

If an image fails to load, the site automatically shows a styled placeholder — no broken images.

---

## 🎨 Changing Colors & Fonts

Open `style.css` and edit the `:root` block at the very top:

```css
:root {
  --color-bg:    #f5f3ef;   /* Background */
  --color-text:  #1a1917;   /* Main text */
  --color-muted: #7a7570;   /* Secondary text */
  --color-border:#d4d0c8;   /* Lines and borders */

  --font-display: 'Cormorant Garamond', serif;  /* Headings */
  --font-body:    'DM Sans', sans-serif;        /* Body */
  --font-mono:    'DM Mono', monospace;         /* Prices, labels */
}
```

All colors, fonts, and spacing flow from these variables — one change updates the whole site.

---

## 🌍 Deploying to GitHub Pages

1. **Create a GitHub account** at github.com (if you don't have one)

2. **Create a new repository**
   - Go to github.com → New repository
   - Name it: `your-brand-name` (e.g. `obscvra`)
   - Set to **Public**
   - Click **Create repository**

3. **Upload your files**
   - Drag and drop ALL your project files into the repository
   - Or use Git:
     ```bash
     git init
     git add .
     git commit -m "Initial commit"
     git branch -M main
     git remote add origin https://github.com/YOUR-USERNAME/YOUR-REPO.git
     git push -u origin main
     ```

4. **Enable GitHub Pages**
   - Go to your repo → **Settings** → **Pages**
   - Under "Source", select **Deploy from a branch**
   - Branch: `main` / Folder: `/ (root)`
   - Click **Save**

5. **Your site is live at:**
   `https://YOUR-USERNAME.github.io/YOUR-REPO-NAME/`

> GitHub Pages may take 1–2 minutes to go live after first deploy.
> After that, every `git push` updates the site automatically.

---

## 🔧 Common Customizations

| What to change | Where |
|---|---|
| Brand name & tagline | `data/products.js` → `BRAND` object |
| Featured collection on homepage | `data/products.js` → `FEATURED_COLLECTION_SLUG` |
| Colors & fonts | `style.css` → `:root` variables |
| Nav links | Each HTML file → `.nav__links` section |
| Footer links | Each HTML file → `footer` section |
| Add a collection | `data/products.js` → `collections` array |
| Add a product | `data/products.js` → collection's `products` array |
| Add images | Drop files in `/images/`, reference in `products.js` |

---

Built with HTML, CSS, and vanilla JavaScript. No dependencies. No build step.
