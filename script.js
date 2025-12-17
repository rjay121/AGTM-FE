/**
 * AGTM - Aba Global Trade Marketplace
 * Complete JavaScript File
 */

// ============================================
// THEME (LIGHT/DARK) HANDLING
// ============================================
const THEME_KEY = "agtm_theme";

function applyTheme(theme) {
  if (theme === "dark") {
    document.documentElement.setAttribute("data-theme", "dark");
    const btn = document.getElementById("themeToggle");
    if (btn) btn.textContent = "☀️";
  } else {
    document.documentElement.setAttribute("data-theme", "light");
    const btn = document.getElementById("themeToggle");
    if (btn) btn.textContent = "🌙";
  }
}

function toggleTheme() {
  const current =
    localStorage.getItem(THEME_KEY) ||
    (window.matchMedia &&
    window.matchMedia("(prefers-color-scheme: dark)").matches
      ? "dark"
      : "light");
  const next = current === "dark" ? "light" : "dark";
  localStorage.setItem(THEME_KEY, next);
  applyTheme(next);
}

function initTheme() {
  const saved = localStorage.getItem(THEME_KEY);
  if (saved) {
    applyTheme(saved);
    return;
  }

  // default to system preference if available
  if (
    window.matchMedia &&
    window.matchMedia("(prefers-color-scheme: dark)").matches
  ) {
    applyTheme("dark");
  } else {
    applyTheme("light");
  }
}

// ============================================
// DATA SECTION
// ============================================

// Product Categories
const categories = [
  {
    id: 1,
    name: "Footwear",
    icon: "fas fa-shoe-prints",
    description: "Leather shoes, sandals, and traditional footwear",
    productCount: 250,
    featured: true,
  },
  {
    id: 2,
    name: "Textiles & Fabrics",
    icon: "fas fa-tshirt",
    description: "African prints, wax fabrics, and textiles",
    productCount: 450,
    featured: true,
  },
  {
    id: 3,
    name: "Leather Goods",
    icon: "fas fa-briefcase",
    description: "Bags, wallets, belts, and accessories",
    productCount: 180,
    featured: true,
  },
  {
    id: 4,
    name: "Furniture",
    icon: "fas fa-chair",
    description: "Wooden and metal furniture",
    productCount: 120,
    featured: true,
  },
  {
    id: 5,
    name: "Metal Works",
    icon: "fas fa-hammer",
    description: "Artwork, sculptures, and metal crafts",
    productCount: 95,
    featured: false,
  },
  {
    id: 6,
    name: "Handicrafts",
    icon: "fas fa-palette",
    description: "Traditional crafts and souvenirs",
    productCount: 300,
    featured: false,
  },
  {
    id: 7,
    name: "Raw Materials",
    icon: "fas fa-boxes",
    description: "Leather, fabrics, metals, and other materials",
    productCount: 400,
    featured: false,
  },
  {
    id: 8,
    name: "Packaging",
    icon: "fas fa-box-open",
    description: "Product packaging materials",
    productCount: 75,
    featured: false,
  },
];

// Products Data
const products = [
  {
    id: 1,
    name: "Premium Leather Shoes",
    description:
      "Handcrafted leather shoes with superior finish. Made from locally sourced leather.",
    price: 18500,
    rating: 4.5,
    reviews: 128,
    category: "Footwear",
    manufacturer: "Aba Leatherworks Ltd.",
    location: "Aba, Abia State",
    inStock: true,
    images: 3,
    featured: true,
  },
  {
    id: 2,
    name: "African Wax Print Fabric",
    description:
      "Authentic African wax print fabric, 6 yards per roll. Various patterns available.",
    price: 8500,
    rating: 4.8,
    reviews: 256,
    category: "Textiles & Fabrics",
    manufacturer: "Nigerian Textile Co.",
    location: "Lagos, Nigeria",
    inStock: true,
    images: 5,
    featured: true,
  },
  {
    id: 3,
    name: "Executive Leather Bag",
    description:
      "Professional leather bag for executives. Multiple compartments and durable design.",
    price: 22000,
    rating: 4.3,
    reviews: 89,
    category: "Leather Goods",
    manufacturer: "Aba Leatherworks Ltd.",
    location: "Aba, Abia State",
    inStock: true,
    images: 4,
    featured: true,
  },
  {
    id: 4,
    name: "Traditional Metal Sculpture",
    description:
      "Hand-forged metal sculpture depicting traditional African motifs.",
    price: 35000,
    rating: 4.7,
    reviews: 45,
    category: "Metal Works",
    manufacturer: "Igbo Artisans Collective",
    location: "Aba, Abia State",
    inStock: true,
    images: 2,
    featured: true,
  },
  {
    id: 5,
    name: "Wooden Dining Set",
    description:
      "Complete dining set made from mahogany wood. Seats 6-8 people.",
    price: 75000,
    rating: 4.6,
    reviews: 67,
    category: "Furniture",
    manufacturer: "Aba Furniture Makers",
    location: "Aba, Abia State",
    inStock: true,
    images: 6,
    featured: true,
  },
  {
    id: 6,
    name: "Handwoven Textile",
    description: "Traditional handwoven textile using age-old techniques.",
    price: 12500,
    rating: 4.9,
    reviews: 178,
    category: "Textiles & Fabrics",
    manufacturer: "Weavers of Abia",
    location: "Umuahia, Abia State",
    inStock: true,
    images: 3,
    featured: true,
  },
  {
    id: 7,
    name: "Leather Sandals",
    description: "Comfortable leather sandals with traditional designs.",
    price: 8500,
    rating: 4.4,
    reviews: 92,
    category: "Footwear",
    manufacturer: "Aba Leatherworks Ltd.",
    location: "Aba, Abia State",
    inStock: true,
    images: 4,
    featured: false,
  },
  {
    id: 8,
    name: "Metal Jewelry Box",
    description: "Ornate metal jewelry box with traditional engravings.",
    price: 15000,
    rating: 4.2,
    reviews: 34,
    category: "Metal Works",
    manufacturer: "Igbo Artisans Collective",
    location: "Aba, Abia State",
    inStock: true,
    images: 3,
    featured: false,
  },
];

// Suppliers Data
const suppliers = [
  {
    id: 1,
    name: "Aba Leatherworks Ltd.",
    type: "Manufacturer",
    rating: 4.8,
    products: 45,
    location: "Aba, Abia State",
    established: 2010,
    description: "Leading manufacturer of leather goods in Eastern Nigeria.",
    categories: ["Footwear", "Leather Goods"],
    verified: true,
    featured: true,
  },
  {
    id: 2,
    name: "Nigerian Textile Co.",
    type: "Supplier",
    rating: 4.6,
    products: 120,
    location: "Lagos, Nigeria",
    established: 2005,
    description: "Wholesale supplier of African textiles and fabrics.",
    categories: ["Textiles & Fabrics"],
    verified: true,
    featured: true,
  },
  {
    id: 3,
    name: "AfroCrafts Exporters",
    type: "Manufacturer & Exporter",
    rating: 4.9,
    products: 89,
    location: "Aba, Abia State",
    established: 2015,
    description: "Export-focused manufacturer of African crafts and artifacts.",
    categories: ["Handicrafts", "Metal Works", "Furniture"],
    verified: true,
    featured: true,
  },
  {
    id: 4,
    name: "Raw Materials Depot",
    type: "Raw Material Supplier",
    rating: 4.4,
    products: 200,
    location: "Onitsha, Anambra",
    established: 2008,
    description: "Bulk supplier of raw materials for manufacturing.",
    categories: ["Raw Materials"],
    verified: true,
    featured: true,
  },
  {
    id: 5,
    name: "Igbo Artisans Collective",
    type: "Manufacturer",
    rating: 4.7,
    products: 65,
    location: "Aba, Abia State",
    established: 2012,
    description: "Cooperative of traditional metal workers and artisans.",
    categories: ["Metal Works", "Handicrafts"],
    verified: true,
    featured: false,
  },
  {
    id: 6,
    name: "Weavers of Abia",
    type: "Manufacturer",
    rating: 4.9,
    products: 40,
    location: "Umuahia, Abia State",
    established: 2018,
    description: "Traditional textile weavers preserving ancient techniques.",
    categories: ["Textiles & Fabrics"],
    verified: true,
    featured: false,
  },
];

// ============================================
// CORE COMPONENTS
// ============================================

// Mobile Navigation Toggle
class MobileMenu {
  constructor() {
    this.menuBtn = document.querySelector(".mobile-menu-btn");
    this.navLinks = document.querySelector(".nav-links");
    this.init();
  }

  init() {
    if (this.menuBtn && this.navLinks) {
      this.menuBtn.addEventListener("click", () => {
        this.navLinks.classList.toggle("active");
        this.menuBtn.innerHTML = this.navLinks.classList.contains("active")
          ? "✕"
          : "☰";
      });

      // Close menu when clicking outside
      document.addEventListener("click", (e) => {
        if (
          !this.navLinks.contains(e.target) &&
          !this.menuBtn.contains(e.target)
        ) {
          this.navLinks.classList.remove("active");
          this.menuBtn.innerHTML = "☰";
        }
      });
    }
  }
}

// Modal Component
class Modal {
  constructor(modalId) {
    this.modal = document.getElementById(modalId);
    this.closeBtn = this.modal?.querySelector(".modal-close");
    this.init();
  }

  init() {
    if (this.modal && this.closeBtn) {
      this.closeBtn.addEventListener("click", () => this.hide());

      // Close modal when clicking outside
      this.modal.addEventListener("click", (e) => {
        if (e.target === this.modal) {
          this.hide();
        }
      });
    }
  }

  show() {
    if (this.modal) {
      this.modal.classList.add("show");
      document.body.style.overflow = "hidden";
    }
  }

  hide() {
    if (this.modal) {
      this.modal.classList.remove("show");
      document.body.style.overflow = "";
    }
  }
}

// Search Functionality
class SearchHandler {
  constructor() {
    this.searchForm = document.querySelector(".search-form");
    this.searchInput = document.querySelector(".search-input");
    this.init();
  }

  init() {
    if (this.searchForm) {
      this.searchForm.addEventListener("submit", (e) => {
        e.preventDefault();
        this.performSearch();
      });
    }
  }

  performSearch() {
    const query = this.searchInput?.value.trim();
    if (query) {
      console.log("Searching for:", query);
      // Show search results modal
      const modal = new Modal("searchResultsModal");
      modal.show();
    }
  }
}

// Shopping Cart Functionality
class ShoppingCart {
  constructor() {
    this.cart = JSON.parse(localStorage.getItem("agtm_cart")) || [];
    this.init();
  }

  init() {
    this.updateCartCount();
  }

  addToCart(productId, quantity = 1) {
    const product = products.find((p) => p.id === productId);
    if (product) {
      const existingItem = this.cart.find((item) => item.id === productId);

      if (existingItem) {
        existingItem.quantity += quantity;
      } else {
        this.cart.push({
          ...product,
          quantity: quantity,
        });
      }

      this.saveCart();
      this.updateCartCount();
      this.showNotification("Product added to cart!");
    }
  }

  removeFromCart(productId) {
    this.cart = this.cart.filter((item) => item.id !== productId);
    this.saveCart();
    this.updateCartCount();
  }

  getCartTotal() {
    return this.cart.reduce(
      (total, item) => total + item.price * item.quantity,
      0
    );
  }

  saveCart() {
    localStorage.setItem("agtm_cart", JSON.stringify(this.cart));
  }

  updateCartCount() {
    const cartCount = document.getElementById("cartCount");
    if (cartCount) {
      const totalItems = this.cart.reduce(
        (sum, item) => sum + item.quantity,
        0
      );
      cartCount.textContent = totalItems;
      cartCount.style.display = totalItems > 0 ? "inline-flex" : "none";
    }
  }

  showNotification(message) {
    // Create notification element
    const notification = document.createElement("div");
    notification.className = "notification";
    notification.textContent = message;

    document.body.appendChild(notification);

    // Remove notification after 3 seconds
    setTimeout(() => {
      notification.style.animation = "slideOut 0.3s ease";
      setTimeout(() => notification.remove(), 300);
    }, 3000);
  }
}

// Product Card Generator
class ProductCardGenerator {
  static generateProductCard(product) {
    return `
            <div class="product-card" data-category="${product.category.toLowerCase()}">
                <div class="product-image">
                    <i class="fas fa-box-open"></i>
                    ${
                      product.featured
                        ? '<span class="featured-badge">Featured</span>'
                        : ""
                    }
                </div>
                <div class="product-info">
                    <h3>${product.name}</h3>
                    <p>${product.description.substring(0, 100)}...</p>
                    <div class="product-meta">
                        <span><i class="fas fa-tag"></i> ${
                          product.category
                        }</span>
                        <span><i class="fas fa-map-marker-alt"></i> ${
                          product.location
                        }</span>
                    </div>
                    <div class="product-price">₦${product.price.toLocaleString()}</div>
                    <div class="product-rating">
                        ${"★".repeat(Math.floor(product.rating))}${"☆".repeat(
      5 - Math.floor(product.rating)
    )}
                        (${product.reviews})
                    </div>
                    <div class="product-actions">
                        <button class="btn btn-outline" onclick="addToCart(${
                          product.id
                        })">
                            Add to Cart
                        </button>
                        <button class="btn" onclick="viewProductDetails(${
                          product.id
                        })">
                            View Details
                        </button>
                    </div>
                </div>
            </div>
        `;
  }
}

// ============================================
// PAGE-SPECIFIC FUNCTIONS
// ============================================

// HOME PAGE FUNCTIONS
function initializeHomePage() {
  // Render featured products on homepage
  const productsGrid = document.getElementById("productsGrid");
  if (productsGrid) {
    const featuredProducts = products.filter((p) => p.featured).slice(0, 6);
    productsGrid.innerHTML = featuredProducts
      .map((product) => ProductCardGenerator.generateProductCard(product))
      .join("");
  }

  // Render featured suppliers on homepage
  const suppliersGrid = document.getElementById("suppliersGrid");
  if (suppliersGrid) {
    const featuredSuppliers = suppliers.filter((s) => s.featured);
    suppliersGrid.innerHTML = featuredSuppliers
      .map(
        (supplier) => `
                <div class="supplier-card">
                    <div class="supplier-avatar">
                        <i class="fas fa-industry"></i>
                        ${
                          supplier.verified
                            ? '<span style="position: absolute; bottom: -5px; right: -5px; background: var(--color-gold); color: white; border-radius: 50%; width: 20px; height: 20px; display: flex; align-items: center; justify-content: center; font-size: 0.7rem;"><i class="fas fa-check"></i></span>'
                            : ""
                        }
                    </div>
                    <h3>${supplier.name}</h3>
                    <p><strong>Type:</strong> ${supplier.type}</p>
                    <p><strong>Location:</strong> ${supplier.location}</p>
                    <div class="supplier-rating">
                        ${"★".repeat(Math.floor(supplier.rating))}${"☆".repeat(
          5 - Math.floor(supplier.rating)
        )}
                        (${supplier.rating})
                    </div>
                    <p><strong>Products:</strong> ${supplier.products}</p>
                    <button class="btn btn-outline" onclick="viewSupplierDetails(${
                      supplier.id
                    })" style="margin-top: var(--spacing-md);">
                        View Profile
                    </button>
                </div>
            `
      )
      .join("");
  }
}

// PRODUCTS PAGE FUNCTIONS
let productsCurrentPage = 1;
const productsPerPage = 8;
let filteredProducts = [];

function initializeProductsPage() {
  // Set initial filtered products
  filteredProducts = [...products];

  // Display products
  displayProductsPage(1);

  // Update product count
  updateProductCount();

  // Load categories preview
  loadCategoriesPreview();

  // Load footer categories
  loadFooterCategories();

  // Setup event listeners
  setupProductsEventListeners();

  // Check URL parameters for category filter
  checkProductsUrlParams();
}

function displayProductsPage(page) {
  const grid = document.getElementById("allProductsGrid");
  if (!grid) return;

  // Clear existing content
  grid.innerHTML = "";

  // Calculate start and end index
  const startIndex = (page - 1) * productsPerPage;
  const endIndex = startIndex + productsPerPage;
  const pageProducts = filteredProducts.slice(startIndex, endIndex);

  // Render products for current page
  pageProducts.forEach((product) => {
    grid.innerHTML += ProductCardGenerator.generateProductCard(product);
  });

  // Update pagination controls
  updateProductsPagination();
}

function filterProducts() {
  const searchTerm =
    document.getElementById("productSearch")?.value.toLowerCase() || "";
  const categoryFilter =
    document.getElementById("categoryFilter")?.value.toLowerCase() || "";

  // Filter products
  filteredProducts = products.filter((product) => {
    const matchesSearch =
      !searchTerm ||
      product.name.toLowerCase().includes(searchTerm) ||
      product.description.toLowerCase().includes(searchTerm) ||
      product.category.toLowerCase().includes(searchTerm) ||
      product.manufacturer.toLowerCase().includes(searchTerm);

    const matchesCategory =
      !categoryFilter ||
      product.category.toLowerCase().includes(categoryFilter);

    return matchesSearch && matchesCategory;
  });

  // Apply current sort
  const sortFilter = document.getElementById("sortFilter");
  if (sortFilter) {
    sortProducts(sortFilter.value);
  }

  // Reset to first page
  productsCurrentPage = 1;
  displayProductsPage(productsCurrentPage);
  updateProductCount();
}

function sortProducts(sortType) {
  switch (sortType) {
    case "price-low":
      filteredProducts.sort((a, b) => a.price - b.price);
      break;
    case "price-high":
      filteredProducts.sort((a, b) => b.price - a.price);
      break;
    case "rating":
      filteredProducts.sort((a, b) => b.rating - a.rating);
      break;
    case "newest":
      // Assuming higher IDs are newer
      filteredProducts.sort((a, b) => b.id - a.id);
      break;
    case "featured":
    default:
      // Featured products first, then by rating
      filteredProducts.sort((a, b) => {
        if (a.featured && !b.featured) return -1;
        if (!a.featured && b.featured) return 1;
        return b.rating - a.rating;
      });
      break;
  }
}

function updateProductCount() {
  const countElement = document.getElementById("productCount");
  if (countElement) {
    countElement.textContent = `${filteredProducts.length} products found`;
  }
}

function loadCategoriesPreview() {
  const preview = document.getElementById("categoriesPreview");
  if (!preview) return;

  preview.innerHTML = "";

  // Show only featured categories
  const featuredCategories = categories
    .filter((cat) => cat.featured)
    .slice(0, 3);

  featuredCategories.forEach((category) => {
    const categoryCard = `
            <a href="products.html?category=${encodeURIComponent(
              category.name.toLowerCase()
            )}" class="category-card">
                <div class="category-icon">
                    <i class="${category.icon}"></i>
                </div>
                <div class="category-content">
                    <h3>${category.name}</h3>
                    <p>${category.description}</p>
                    <div style="margin-top: var(--spacing-sm); color: var(--color-gold); font-weight: bold;">
                        ${category.productCount} products
                    </div>
                </div>
            </a>
        `;
    preview.innerHTML += categoryCard;
  });
}

function loadFooterCategories() {
  const footerCategories = document.getElementById("footerCategories");
  if (!footerCategories) return;

  footerCategories.innerHTML = "";

  // Show first 6 categories in footer
  categories.slice(0, 6).forEach((category) => {
    const li = document.createElement("li");
    li.innerHTML = `<a href="products.html?category=${encodeURIComponent(
      category.name.toLowerCase()
    )}">${category.name}</a>`;
    footerCategories.appendChild(li);
  });
}

function setupProductsEventListeners() {
  // Search form submission
  const searchForm = document.getElementById("productSearchForm");
  if (searchForm) {
    searchForm.addEventListener("submit", function (e) {
      e.preventDefault();
      filterProducts();
    });
  }

  // Search input real-time filtering
  const searchInput = document.getElementById("productSearch");
  if (searchInput) {
    let searchTimeout;
    searchInput.addEventListener("input", function () {
      clearTimeout(searchTimeout);
      searchTimeout = setTimeout(() => {
        filterProducts();
      }, 300);
    });
  }

  // Category filter change
  const categoryFilter = document.getElementById("categoryFilter");
  if (categoryFilter) {
    categoryFilter.addEventListener("change", filterProducts);
  }

  // Sort filter change
  const sortFilter = document.getElementById("sortFilter");
  if (sortFilter) {
    sortFilter.addEventListener("change", function () {
      sortProducts(this.value);
      displayProductsPage(1);
      productsCurrentPage = 1;
    });
  }

  // Pagination buttons
  const prevBtn = document.getElementById("prevPage");
  const nextBtn = document.getElementById("nextPage");

  if (prevBtn) {
    prevBtn.addEventListener("click", goToPrevProductsPage);
  }

  if (nextBtn) {
    nextBtn.addEventListener("click", goToNextProductsPage);
  }
}

function updateProductsPagination() {
  const totalPages = Math.ceil(filteredProducts.length / productsPerPage);
  const pageNumbers = document.getElementById("pageNumbers");
  const prevBtn = document.getElementById("prevPage");
  const nextBtn = document.getElementById("nextPage");

  if (pageNumbers) {
    pageNumbers.textContent = `Page ${productsCurrentPage} of ${totalPages}`;
  }

  if (prevBtn) {
    prevBtn.disabled = productsCurrentPage === 1;
    prevBtn.style.opacity = productsCurrentPage === 1 ? "0.5" : "1";
    prevBtn.style.cursor =
      productsCurrentPage === 1 ? "not-allowed" : "pointer";
  }

  if (nextBtn) {
    nextBtn.disabled = productsCurrentPage === totalPages || totalPages === 0;
    nextBtn.style.opacity =
      productsCurrentPage === totalPages || totalPages === 0 ? "0.5" : "1";
    nextBtn.style.cursor =
      productsCurrentPage === totalPages || totalPages === 0
        ? "not-allowed"
        : "pointer";
  }
}

function goToPrevProductsPage() {
  if (productsCurrentPage > 1) {
    productsCurrentPage--;
    displayProductsPage(productsCurrentPage);
  }
}

function goToNextProductsPage() {
  const totalPages = Math.ceil(filteredProducts.length / productsPerPage);
  if (productsCurrentPage < totalPages) {
    productsCurrentPage++;
    displayProductsPage(productsCurrentPage);
  }
}

function checkProductsUrlParams() {
  const urlParams = new URLSearchParams(window.location.search);
  const category = urlParams.get("category");

  if (category) {
    const categoryFilter = document.getElementById("categoryFilter");
    if (categoryFilter) {
      categoryFilter.value = category;
      filterProducts();
    }
  }
}

// CATEGORIES PAGE FUNCTIONS
function initializeCategoriesPage() {
  // Load all categories
  loadAllCategories();

  // Update statistics
  updateCategoryStats();

  // Load top categories in footer
  loadTopCategories();

  // Load popular products
  loadPopularProducts();
}

function loadAllCategories() {
  const list = document.getElementById("allCategoriesList");
  if (!list) return;

  list.innerHTML = "";

  categories.forEach((category) => {
    const categoryItem = `
            <div class="category-item" onclick="viewCategory('${category.name}')">
                <div class="category-icon-large">
                    <i class="${category.icon}"></i>
                </div>
                <h3>${category.name}</h3>
                <p>${category.description}</p>
                <div style="margin-top: var(--spacing-md); color: var(--color-gold); font-weight: bold;">
                    ${category.productCount} products available
                </div>
                <button class="btn btn-outline" onclick="viewCategory('${category.name}')" style="margin-top: var(--spacing-md); width: 100%;">
                    Browse ${category.name}
                </button>
            </div>
        `;
    list.innerHTML += categoryItem;
  });
}

function updateCategoryStats() {
  // Update statistics
  const totalProducts = categories.reduce(
    (sum, cat) => sum + cat.productCount,
    0
  );

  const totalCategories = document.getElementById("totalCategories");
  const totalProductsElement = document.getElementById("totalProducts");
  const activeSuppliers = document.getElementById("activeSuppliers");

  if (totalCategories) totalCategories.textContent = categories.length;
  if (totalProductsElement)
    totalProductsElement.textContent = totalProducts.toLocaleString();
  if (activeSuppliers) activeSuppliers.textContent = `${suppliers.length}+`;
}

function loadTopCategories() {
  const topCategories = document.getElementById("topCategories");
  if (!topCategories) return;

  topCategories.innerHTML = "";

  // Sort by product count and take top 5
  const sortedCategories = [...categories]
    .sort((a, b) => b.productCount - a.productCount)
    .slice(0, 5);

  sortedCategories.forEach((category) => {
    const li = document.createElement("li");
    li.innerHTML = `
            <a href="products.html?category=${category.name.toLowerCase()}">
                ${category.name} <span style="color: var(--color-gold);">(${
      category.productCount
    })</span>
            </a>
        `;
    topCategories.appendChild(li);
  });
}

function loadPopularProducts() {
  const popularProductsGrid = document.getElementById("popularProducts");
  if (!popularProductsGrid) return;

  // Get top rated products
  const popularProducts = [...products]
    .sort((a, b) => b.rating - a.rating)
    .slice(0, 4);

  popularProductsGrid.innerHTML = popularProducts
    .map((product) => ProductCardGenerator.generateProductCard(product))
    .join("");
}

function viewCategory(categoryName) {
  // Navigate to products page with category filter
  window.location.href = `products.html?category=${categoryName.toLowerCase()}`;
}

// SUPPLIERS PAGE FUNCTIONS
function initializeSuppliersPage() {
  // Load all suppliers
  loadAllSuppliers();

  // Setup filters
  setupSupplierFilters();

  // Load featured products from suppliers
  loadSupplierProducts();

  // Check URL parameters for supplier type filter
  checkSuppliersUrlParams();
}

function loadAllSuppliers() {
  const list = document.getElementById("suppliersList");
  const countElement = document.getElementById("supplierCount");

  if (!list) return;

  list.innerHTML = "";

  suppliers.forEach((supplier) => {
    const supplierCard = `
            <div class="supplier-card-large" data-type="${supplier.type.toLowerCase()}" data-location="${supplier.location.toLowerCase()}">
                <div class="supplier-avatar" style="width: 80px; height: 80px;">
                    <i class="fas fa-industry"></i>
                    ${
                      supplier.verified
                        ? '<span style="position: absolute; bottom: -5px; right: -5px; background: var(--color-gold); color: white; border-radius: 50%; width: 20px; height: 20px; display: flex; align-items: center; justify-content: center; font-size: 0.7rem;"><i class="fas fa-check"></i></span>'
                        : ""
                    }
                </div>
                <div class="supplier-info">
                    <h3>${supplier.name}</h3>
                    <p><strong>Type:</strong> ${
                      supplier.type
                    } • <strong>Location:</strong> ${supplier.location}</p>
                    <p>${supplier.description}</p>
                    <div class="supplier-stats">
                        <div class="stat-item">
                            <div class="stat-value">${supplier.rating}</div>
                            <div class="stat-label">Rating</div>
                        </div>
                        <div class="stat-item">
                            <div class="stat-value">${supplier.products}</div>
                            <div class="stat-label">Products</div>
                        </div>
                        <div class="stat-item">
                            <div class="stat-value">${
                              supplier.established
                            }</div>
                            <div class="stat-label">Established</div>
                        </div>
                    </div>
                    <div style="margin-top: var(--spacing-md);">
                        <span style="font-weight: bold;">Categories:</span>
                        ${supplier.categories
                          .map(
                            (cat) =>
                              `<span class="filter-btn" style="margin-left: var(--spacing-sm); font-size: 0.8rem;">${cat}</span>`
                          )
                          .join("")}
                    </div>
                    <div style="display: flex; gap: var(--spacing-sm); margin-top: var(--spacing-md);">
                        <button class="btn btn-outline" onclick="viewSupplierDetails(${
                          supplier.id
                        })">
                            View Profile
                        </button>
                        <button class="btn" onclick="contactSupplier(${
                          supplier.id
                        })">
                            Contact Supplier
                        </button>
                    </div>
                </div>
            </div>
        `;
    list.innerHTML += supplierCard;
  });

  if (countElement) {
    countElement.textContent = `${suppliers.length} suppliers found`;
  }
}

function setupSupplierFilters() {
  const filterBtns = document.querySelectorAll(".filter-btn");
  filterBtns.forEach((btn) => {
    btn.addEventListener("click", function () {
      // Remove active class from all buttons in the same group
      const parent = this.parentElement;
      parent
        .querySelectorAll(".filter-btn")
        .forEach((b) => b.classList.remove("active"));

      // Add active class to clicked button
      this.classList.add("active");

      // Get filter criteria
      const type =
        document.querySelector("[data-filter].active")?.dataset.filter || "all";
      const location =
        document.querySelector("[data-location].active")?.dataset.location ||
        "all";

      // Filter suppliers
      filterSuppliers(type, location);
    });
  });

  // Supplier search form
  const searchForm = document.getElementById("supplierSearchForm");
  if (searchForm) {
    searchForm.addEventListener("submit", function (e) {
      e.preventDefault();
      const searchTerm =
        document.getElementById("supplierSearch")?.value.toLowerCase() || "";
      searchSuppliers(searchTerm);
    });
  }
}

function filterSuppliers(type, location) {
  const supplierCards = document.querySelectorAll(".supplier-card-large");
  const countElement = document.getElementById("supplierCount");

  let visibleCount = 0;

  supplierCards.forEach((card) => {
    const cardType = card.dataset.type;
    const cardLocation = card.dataset.location;

    let show = true;

    if (type !== "all" && !cardType.includes(type)) {
      show = false;
    }

    if (location !== "all" && !cardLocation.includes(location)) {
      show = false;
    }

    card.style.display = show ? "flex" : "none";
    if (show) visibleCount++;
  });

  if (countElement) {
    countElement.textContent = `${visibleCount} suppliers found`;
  }
}

function searchSuppliers(searchTerm) {
  const supplierCards = document.querySelectorAll(".supplier-card-large");
  const countElement = document.getElementById("supplierCount");

  let visibleCount = 0;

  supplierCards.forEach((card) => {
    const supplierName =
      card.querySelector("h3")?.textContent.toLowerCase() || "";
    const supplierDescription =
      card.querySelector("p")?.textContent.toLowerCase() || "";
    const supplierLocation =
      card
        .querySelector('strong:contains("Location")')
        ?.nextSibling?.textContent?.toLowerCase() || "";

    const matchesSearch =
      !searchTerm ||
      supplierName.includes(searchTerm) ||
      supplierDescription.includes(searchTerm) ||
      supplierLocation.includes(searchTerm);

    card.style.display = matchesSearch ? "flex" : "none";
    if (matchesSearch) visibleCount++;
  });

  if (countElement) {
    countElement.textContent = `${visibleCount} suppliers found`;
  }
}

function loadSupplierProducts() {
  const supplierProductsGrid = document.getElementById("supplierProducts");
  if (!supplierProductsGrid) return;

  // Get products from featured suppliers
  const featuredSupplierProducts = products
    .filter((product) =>
      suppliers.some((s) => s.featured && s.name === product.manufacturer)
    )
    .slice(0, 4);

  supplierProductsGrid.innerHTML = featuredSupplierProducts
    .map((product) => ProductCardGenerator.generateProductCard(product))
    .join("");
}

function checkSuppliersUrlParams() {
  const urlParams = new URLSearchParams(window.location.search);
  const type = urlParams.get("type");

  if (type) {
    const typeFilter = document.querySelector(`[data-filter="${type}"]`);
    if (typeFilter) {
      typeFilter.click();
    }
  }
}

// ============================================
// GLOBAL FUNCTIONS
// ============================================

// Product details modal
function viewProductDetails(productId) {
  const product = products.find((p) => p.id === productId);
  if (!product) return;

  const modalContent = document.getElementById("modalProductContent");
  if (modalContent) {
    modalContent.innerHTML = `
            <div class="product-details">
                <h2>${product.name}</h2>
                <div style="display: flex; flex-direction: column; gap: var(--spacing-lg); margin: var(--spacing-lg) 0;">
                    <div style="display: flex; gap: var(--spacing-lg); flex-wrap: wrap;">
                        <div style="flex: 1; min-width: 300px;">
                            <div class="product-image-large">
                                <i class="fas fa-box-open" style="font-size: 4rem; color: var(--color-gray);"></i>
                            </div>
                        </div>
                        <div style="flex: 1; min-width: 300px;">
                            <div class="product-price-large">
                                ₦${product.price.toLocaleString()}
                            </div>
                            <div class="product-meta" style="margin-bottom: var(--spacing-md);">
                                <p><strong>Category:</strong> ${
                                  product.category
                                }</p>
                                <p><strong>Manufacturer:</strong> ${
                                  product.manufacturer
                                }</p>
                                <p><strong>Location:</strong> ${
                                  product.location
                                }</p>
                                <p><strong>Status:</strong> ${
                                  product.inStock ? "In Stock" : "Out of Stock"
                                }</p>
                            </div>
                            <div class="product-rating" style="margin-bottom: var(--spacing-md);">
                                ${"★".repeat(
                                  Math.floor(product.rating)
                                )}${"☆".repeat(5 - Math.floor(product.rating))}
                                <span>(${product.reviews} reviews)</span>
                            </div>
                            <button class="btn" style="width: 100%; margin-bottom: var(--spacing-sm);" onclick="addToCart(${
                              product.id
                            }); document.querySelector('.modal-close').click();">
                                <i class="fas fa-shopping-cart"></i> Add to Cart
                            </button>
                            <button class="btn btn-outline" style="width: 100%;">
                                <i class="fas fa-quote-right"></i> Request Quote
                            </button>
                        </div>
                    </div>
                    <div class="product-description">
                        <h3>Product Description</h3>
                        <p>${product.description}</p>
                    </div>
                </div>
            </div>
        `;
  }

  const modal = new Modal("productDetailsModal");
  modal.show();
}

// Supplier details modal
function viewSupplierDetails(supplierId) {
  const supplier = suppliers.find((s) => s.id === supplierId);
  if (!supplier) return;

  const modalContent = document.getElementById("modalSupplierContent");
  if (modalContent) {
    modalContent.innerHTML = `
            <div class="supplier-details">
                <h2>${supplier.name}</h2>
                <div style="display: flex; gap: var(--spacing-lg); margin: var(--spacing-lg) 0; flex-wrap: wrap;">
                    <div style="flex: 1; min-width: 200px;">
                        <div class="supplier-avatar" style="width: 150px; height: 150px; margin: 0 auto;">
                            <i class="fas fa-industry" style="font-size: 4rem;"></i>
                            ${
                              supplier.verified
                                ? '<span style="position: absolute; bottom: 10px; right: 10px; background: var(--color-gold); color: white; border-radius: 50%; width: 30px; height: 30px; display: flex; align-items: center; justify-content: center; font-size: 1rem;"><i class="fas fa-check"></i></span>'
                                : ""
                            }
                        </div>
                    </div>
                    <div style="flex: 2; min-width: 300px;">
                        <div class="supplier-info-detailed">
                            <p><strong>Type:</strong> ${supplier.type}</p>
                            <p><strong>Location:</strong> ${
                              supplier.location
                            }</p>
                            <p><strong>Established:</strong> ${
                              supplier.established
                            }</p>
                            <p><strong>Products Listed:</strong> ${
                              supplier.products
                            }</p>
                            <div class="supplier-rating" style="margin: var(--spacing-md) 0;">
                                ${"★".repeat(
                                  Math.floor(supplier.rating)
                                )}${"☆".repeat(5 - Math.floor(supplier.rating))}
                                <span>(${supplier.rating} rating)</span>
                            </div>
                            <div style="margin: var(--spacing-md) 0;">
                                <h4>Categories</h4>
                                <div style="display: flex; flex-wrap: wrap; gap: var(--spacing-sm);">
                                    ${supplier.categories
                                      .map(
                                        (cat) =>
                                          `<span class="filter-btn">${cat}</span>`
                                      )
                                      .join("")}
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
                <div class="supplier-description">
                    <h3>About ${supplier.name}</h3>
                    <p>${supplier.description}</p>
                </div>
                <div style="display: flex; gap: var(--spacing-sm); margin-top: var(--spacing-lg);">
                    <button class="btn" style="flex: 1;" onclick="contactSupplier(${
                      supplier.id
                    })">
                        <i class="fas fa-envelope"></i> Contact Supplier
                    </button>
                    <button class="btn btn-outline" style="flex: 1;" onclick="viewSupplierProducts(${
                      supplier.id
                    })">
                        <i class="fas fa-boxes"></i> View Products
                    </button>
                </div>
            </div>
        `;
  }

  const modal = new Modal("supplierDetailsModal");
  modal.show();
}

function contactSupplier(supplierId) {
  const supplier = suppliers.find((s) => s.id === supplierId);
  if (supplier) {
    alert(
      `Contacting ${supplier.name}\n\nThis would open a contact form or email client in a real application.`
    );
  }
}

function viewSupplierProducts(supplierId) {
  const supplier = suppliers.find((s) => s.id === supplierId);
  if (supplier) {
    window.location.href = `products.html?manufacturer=${encodeURIComponent(
      supplier.name
    )}`;
  }
}

// Shopping cart functions
function addToCart(productId) {
  const cart = new ShoppingCart();
  cart.addToCart(productId);
}

// Modal functions
function showLoginModal() {
  const modal = new Modal("loginModal");
  modal.show();
}

function showRegisterModal() {
  const modal = new Modal("registerModal");
  modal.show();
}

// ============================================
// INITIALIZATION
// ============================================

document.addEventListener("DOMContentLoaded", () => {
  // Initialize core components
  new MobileMenu();
  new SearchHandler();

  // Initialize shopping cart
  window.cart = new ShoppingCart();

  // Initialize any modals on the page
  document.querySelectorAll(".modal").forEach((modal) => {
    new Modal(modal.id);
  });

  // Determine current page and initialize accordingly
  const currentPage = window.location.pathname.split("/").pop() || "index.html";

  if (
    currentPage === "index.html" ||
    currentPage === "" ||
    currentPage === "/"
  ) {
    initializeHomePage();
  } else if (currentPage === "products.html") {
    initializeProductsPage();
  } else if (currentPage === "categories.html") {
    initializeCategoriesPage();
  } else if (currentPage === "suppliers.html") {
    initializeSuppliersPage();
  }

  // Add CSS animations if not already present
  if (!document.querySelector("#agtm-animations")) {
    const style = document.createElement("style");
    style.id = "agtm-animations";
    style.textContent = `
            @keyframes slideIn {
                from {
                    transform: translateX(100%);
                    opacity: 0;
                }
                to {
                    transform: translateX(0);
                    opacity: 1;
                }
            }
            
            @keyframes slideOut {
                from {
                    transform: translateX(0);
                    opacity: 1;
                }
                to {
                    transform: translateX(100%);
                    opacity: 0;
                }
            }
            
            .notification {
                position: fixed;
                top: 20px;
                right: 20px;
                background-color: var(--color-gold);
                color: var(--color-charcoal);
                padding: var(--spacing-md) var(--spacing-lg);
                border-radius: var(--radius-md);
                box-shadow: var(--shadow-lg);
                z-index: 3000;
                animation: slideIn 0.3s ease;
            }
            
            #cartCount {
                display: inline-flex;
                align-items: center;
                justify-content: center;
                background-color: var(--color-gold);
                color: var(--color-charcoal);
                border-radius: 50%;
                width: 20px;
                height: 20px;
                font-size: 0.8rem;
                font-weight: bold;
                margin-left: var(--spacing-xs);
            }
        `;
    document.head.appendChild(style);
  }

  // Initialize theme toggle
  initTheme();
  const themeBtn = document.getElementById("themeToggle");
  if (themeBtn) {
    themeBtn.addEventListener("click", () => {
      toggleTheme();
    });
  }
});
