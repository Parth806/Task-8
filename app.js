// =============================
// Base Product Class (Parent)
// =============================
class Product {
  constructor(name, price, description, image) {
    this.name = name;
    this.price = price;
    this.description = description;
    this.image = image;
    this.id = this.generateId();
  }

  generateId() {
    return Math.random().toString(36).substr(2, 9);
  }

  getPrice() {
    return `$${this.price.toFixed(2)}`;
  }

  getDiscountedPrice(discount) {
    const discountedPrice = this.price * (1 - discount / 100);
    return `$${discountedPrice.toFixed(2)}`;
  }

  // Base render method (will be overridden by child classes)
  render() {
    return `
      <article class="product" data-category="generic">
        <div class="product__image">
          <span class="product__icon">${this.image}</span>
        </div>
        <div class="product__content">
          <h2 class="product__title">${this.name}</h2>
          <p class="product__description">${this.description}</p>
          <div class="product__footer">
            <span class="product__price">${this.getPrice()}</span>
            <button class="product__button">Add to Cart</button>
          </div>
        </div>
      </article>
    `;
  }
}

// =============================
// Digital Product Class (Inherits from Product)
// =============================
class DigitalProduct extends Product {
  constructor(name, price, description, image, fileSize, format) {
    super(name, price, description, image);
    this.fileSize = fileSize;
    this.format = format;
    this.category = 'digital';
  }

  getDownloadInfo() {
    return `${this.fileSize} MB • ${this.format.toUpperCase()}`;
  }

  render() {
    return `
      <article class="product product--digital" data-category="${this.category}">
        <div class="product__badge product__badge--digital">Digital Download</div>
        <div class="product__image">
          <span class="product__icon">${this.image}</span>
        </div>
        <div class="product__content">
          <h2 class="product__title">${this.name}</h2>
          <p class="product__description">${this.description}</p>
          <div class="product__meta">
            <span class="product__meta-item">📁 ${this.getDownloadInfo()}</span>
          </div>
          <div class="product__footer">
            <span class="product__price">${this.getPrice()}</span>
            <button class="product__button">Download</button>
          </div>
        </div>
      </article>
    `;
  }
}

// =============================
// Physical Product Class (Inherits from Product)
// =============================
class PhysicalProduct extends Product {
  constructor(name, price, description, image, weight, dimensions, inStock) {
    super(name, price, description, image);
    this.weight = weight;
    this.dimensions = dimensions;
    this.inStock = inStock;
    this.category = 'physical';
  }

  getShippingInfo() {
    return `${this.weight} kg • ${this.dimensions}`;
  }

  getStockStatus() {
    return this.inStock ? 'In Stock' : 'Out of Stock';
  }

  render() {
    const stockClass = this.inStock ? 'in-stock' : 'out-of-stock';
    return `
      <article class="product product--physical" data-category="${this.category}">
        <div class="product__badge product__badge--physical">Physical Item</div>
        <div class="product__image">
          <span class="product__icon">${this.image}</span>
        </div>
        <div class="product__content">
          <h2 class="product__title">${this.name}</h2>
          <p class="product__description">${this.description}</p>
          <div class="product__meta">
            <span class="product__meta-item">📦 ${this.getShippingInfo()}</span>
            <span class="product__meta-item product__stock ${stockClass}">
              ${this.inStock ? '✅' : '❌'} ${this.getStockStatus()}
            </span>
          </div>
          <div class="product__footer">
            <span class="product__price">${this.getPrice()}</span>
            <button class="product__button" ${!this.inStock ? 'disabled' : ''}>
              ${this.inStock ? 'Add to Cart' : 'Notify Me'}
            </button>
          </div>
        </div>
      </article>
    `;
  }
}

// =============================
// Subscription Product Class (Inherits from Digital Product)
// Demonstrates multi-level inheritance
// =============================
class SubscriptionProduct extends DigitalProduct {
  constructor(name, price, description, image, fileSize, format, billingCycle, features) {
    super(name, price, description, image, fileSize, format);
    this.billingCycle = billingCycle;
    this.features = features;
    this.category = 'subscription';
  }

  getBillingInfo() {
    return `${this.getPrice()} / ${this.billingCycle}`;
  }

  render() {
    const featuresList = this.features.map(f => `<li>✓ ${f}</li>`).join('');
    return `
      <article class="product product--subscription" data-category="${this.category}">
        <div class="product__badge product__badge--subscription">Subscription</div>
        <div class="product__image">
          <span class="product__icon">${this.image}</span>
        </div>
        <div class="product__content">
          <h2 class="product__title">${this.name}</h2>
          <p class="product__description">${this.description}</p>
          <div class="product__features">
            <ul>${featuresList}</ul>
          </div>
          <div class="product__meta">
            <span class="product__meta-item">📅 ${this.billingCycle}</span>
          </div>
          <div class="product__footer">
            <span class="product__price">${this.getBillingInfo()}</span>
            <button class="product__button">Subscribe</button>
          </div>
        </div>
      </article>
    `;
  }
}

// =============================
// Product Catalog Manager (Encapsulation)
// =============================
class ProductCatalog {
  constructor() {
    this.products = [];
    this.currentFilter = 'all';
  }

  addProduct(product) {
    this.products.push(product);
  }

  getProducts(filter = 'all') {
    if (filter === 'all') {
      return this.products;
    }
    return this.products.filter(p => p.category === filter);
  }

  render(containerId, filter = 'all') {
    const container = document.getElementById(containerId);
    const filteredProducts = this.getProducts(filter);
    
    if (filteredProducts.length === 0) {
      container.innerHTML = '<p class="no-products">No products found in this category.</p>';
      return;
    }
    
    container.innerHTML = filteredProducts.map(p => p.render()).join('');
  }
}

// =============================
// Create Product Instances
// =============================
const catalog = new ProductCatalog();

// Digital Products
catalog.addProduct(new DigitalProduct(
  "JavaScript Mastery Course 2024",
  49.99,
  "Learn modern JavaScript with practical projects and real-world examples.",
  "📚",
  250,
  "mp4"
));

catalog.addProduct(new DigitalProduct(
  "Premium UI Design Kit",
  29.99,
  "100+ professional components and templates for stunning designs.",
  "🎨",
  120,
  "fig"
));

catalog.addProduct(new DigitalProduct(
  "Pro Photography Presets",
  19.99,
  "Transform your photos with 75+ cinematic Lightroom presets.",
  "📷",
  85,
  "xmp"
));

// Physical Products
catalog.addProduct(new PhysicalProduct(
  "RGB Mechanical Gaming Keyboard",
  129.99,
  "Premium mechanical keyboard with customizable RGB lighting and tactile switches.",
  "⌨️",
  1.2,
  "36 x 15 x 4 cm",
  true
));

catalog.addProduct(new PhysicalProduct(
  "Ultra Precision Wireless Mouse",
  79.99,
  "High-performance wireless mouse with 16000 DPI and ergonomic design.",
  "🖱️",
  0.3,
  "12 x 7 x 4 cm",
  true
));

catalog.addProduct(new PhysicalProduct(
  "7-in-1 USB-C Hub Pro",
  45.99,
  "Multiport adapter with 4K HDMI, USB 3.0, SD/microSD card reader.",
  "🔌",
  0.15,
  "10 x 5 x 1 cm",
  false
));

// Subscription Products
catalog.addProduct(new SubscriptionProduct(
  "Ultimate Cloud Storage Pro",
  9.99,
  "Enterprise-grade cloud storage with unlimited sharing and collaboration.",
  "☁️",
  0,
  "cloud",
  "month",
  ["2TB Premium Storage", "Military-Grade Encryption", "Unlimited File Versioning", "24/7 Priority Support"]
));

catalog.addProduct(new SubscriptionProduct(
  "Creative Suite Premium",
  24.99,
  "All-in-one creative tools suite for designers and content creators.",
  "🖥️",
  0,
  "cloud",
  "month",
  ["Full Design Suite Access", "Cloud Sync Libraries", "AI-Powered Tools", "100GB Cloud Storage"]
));

catalog.addProduct(new SubscriptionProduct(
  "Premium Music Streaming",
  12.99,
  "Unlimited music streaming with premium features and offline listening.",
  "🎵",
  0,
  "stream",
  "month",
  ["Ad-Free Listening", "Offline Downloads", "Lossless Hi-Fi Audio", "Unlimited Skips"]
));

// =============================
// Initial Render
// =============================
catalog.render('productContainer', 'all');

// =============================
// Theme Switching
// =============================
const themeSelect = document.getElementById('themeSelect');
themeSelect.addEventListener('change', (e) => {
  document.body.dataset.theme = e.target.value;
});

// =============================
// Product Filtering
// =============================
const filterButtons = document.querySelectorAll('.filter-btn');
filterButtons.forEach(button => {
  button.addEventListener('click', (e) => {
    // Remove active class from all buttons
    filterButtons.forEach(btn => btn.classList.remove('active'));
    // Add active class to clicked button
    e.target.classList.add('active');
    
    // Get filter value and render
    const filter = e.target.dataset.filter;
    catalog.render('productContainer', filter);
  });
});
