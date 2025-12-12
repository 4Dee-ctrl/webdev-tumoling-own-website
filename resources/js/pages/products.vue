<template>
  <div class="products-page">
    <section class="page-header">
      <div class="container">
        <h1 class="page-title">Our Signature Bakes</h1>
        <p class="page-subtitle">Handcrafted with love, baked to perfection</p>
      </div>
    </section>

    <section class="products-section">
      <div class="container">
        <div class="products-grid">
          <div
            v-for="(product, index) in products"
            :key="product.id"
            class="product-card"
            :style="{ animationDelay: `${index * 0.1}s` }"
            @mouseenter="handleCardHover(index)"
            @mouseleave="handleCardLeave(index)"
          >
            <div class="product-image-wrapper">
              <div class="product-image">{{ product.icon }}</div>
              <div class="product-overlay">
                <button class="view-btn" @click="openProductModal(product)">View Details</button>
              </div>
            </div>
            <div class="product-info">
              <h3 class="product-name">{{ product.name }}</h3>
              <p class="product-description">{{ product.description }}</p>
              <div class="product-footer">
                <span class="product-price">₱{{ product.price }}</span>
                <button class="add-to-cart-btn" @click="addToCart(product)">
                  <span>Add to Cart</span>
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
                  </svg>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Product Details Modal -->
    <transition name="modal">
      <div v-if="selectedProduct" class="modal-overlay" @click="closeProductModal">
        <div class="modal-container" @click.stop>
          <button class="modal-close" @click="closeProductModal" aria-label="Close modal">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
          
          <div class="modal-content">
            <div class="modal-image-section">
              <div class="modal-product-image">{{ selectedProduct.icon }}</div>
            </div>
            
            <div class="modal-info-section">
              <h2 class="modal-title">{{ selectedProduct.name }}</h2>
              <p class="modal-description">{{ selectedProduct.description }}</p>
              
              <div class="modal-details">
                <div class="detail-item">
                  <span class="detail-label">Price</span>
                  <span class="detail-value">₱{{ selectedProduct.price }}</span>
                </div>
                <div class="detail-item">
                  <span class="detail-label">Ingredients</span>
                  <span class="detail-value">{{ selectedProduct.ingredients }}</span>
                </div>
                <div class="detail-item">
                  <span class="detail-label">Allergens</span>
                  <span class="detail-value">{{ selectedProduct.allergens }}</span>
                </div>
                <div class="detail-item">
                  <span class="detail-label">Shelf Life</span>
                  <span class="detail-value">{{ selectedProduct.shelfLife }}</span>
                </div>
              </div>

              <div class="modal-features">
                <div v-for="feature in selectedProduct.features" :key="feature" class="feature-tag">
                  <span class="feature-icon">✓</span>
                  <span>{{ feature }}</span>
                </div>
              </div>

              <div class="modal-actions">
                <button class="modal-add-cart-btn" @click="addToCartFromModal">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
                  </svg>
                  <span>Add to Cart</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </transition>
  </div>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from 'vue';

const products = ref([
  {
    id: 1,
    name: 'Sourdough Loaf',
    description: 'Traditional artisan sourdough with a crispy crust and tangy flavor',
    price: '450',
    icon: '🥖',
    ingredients: 'Organic flour, water, sea salt, natural sourdough starter',
    allergens: 'Contains gluten',
    shelfLife: '3-5 days at room temperature',
    features: ['Organic Ingredients', 'Handcrafted', 'No Preservatives', 'Vegan Friendly']
  },
  {
    id: 2,
    name: 'Butter Croissant',
    description: 'Flaky, buttery layers of French perfection',
    price: '250',
    icon: '🥐',
    ingredients: 'French butter, flour, yeast, sugar, salt, milk',
    allergens: 'Contains gluten, milk, eggs',
    shelfLife: '2-3 days at room temperature',
    features: ['French Recipe', 'Buttery Flaky', 'Fresh Daily', 'Artisan Made']
  },
  {
    id: 3,
    name: 'Chocolate Éclair',
    description: 'Cream-filled pastry topped with rich chocolate glaze',
    price: '300',
    icon: '🍫',
    ingredients: 'Puff pastry, vanilla custard, dark chocolate, cream',
    allergens: 'Contains gluten, milk, eggs',
    shelfLife: '1-2 days refrigerated',
    features: ['Rich Chocolate', 'Cream Filled', 'French Classic', 'Indulgent']
  },
  {
    id: 4,
    name: 'Cinnamon Roll',
    description: 'Sweet, swirled dough with cinnamon and cream cheese frosting',
    price: '350',
    icon: '🍞',
    ingredients: 'Flour, butter, cinnamon, brown sugar, cream cheese, vanilla',
    allergens: 'Contains gluten, milk, eggs',
    shelfLife: '2-3 days at room temperature',
    features: ['Fresh Baked', 'Cream Cheese Frosting', 'Cinnamon Swirl', 'Sweet Treat']
  },
  {
    id: 5,
    name: 'Baguette',
    description: 'Classic French bread with a golden, crispy exterior',
    price: '200',
    icon: '🥖',
    ingredients: 'French flour, water, yeast, salt',
    allergens: 'Contains gluten',
    shelfLife: '1-2 days at room temperature',
    features: ['Traditional Recipe', 'Crispy Crust', 'Soft Interior', 'French Classic']
  },
  {
    id: 6,
    name: 'Apple Pie',
    description: 'Homemade pie with fresh apples and warm spices',
    price: '650',
    icon: '🥧',
    ingredients: 'Fresh apples, butter, flour, sugar, cinnamon, nutmeg, lemon',
    allergens: 'Contains gluten, milk',
    shelfLife: '3-4 days refrigerated',
    features: ['Fresh Apples', 'Homemade Crust', 'Warm Spices', 'Family Recipe']
  }
]);

const selectedProduct = ref(null);

const openProductModal = (product) => {
  selectedProduct.value = product;
  document.body.style.overflow = 'hidden';
};

const closeProductModal = () => {
  selectedProduct.value = null;
  document.body.style.overflow = '';
};

const addToCart = (product) => {
  // Add to cart functionality
  console.log('Added to cart:', product.name);
  // You can add toast notification here
  alert(`${product.name} added to cart!`);
};

const addToCartFromModal = () => {
  if (selectedProduct.value) {
    addToCart(selectedProduct.value);
    closeProductModal();
  }
};

const handleCardHover = (index) => {
  // Animation handled by CSS
};

const handleCardLeave = (index) => {
  // Animation handled by CSS
};

const handleEscape = (e) => {
  if (e.key === 'Escape' && selectedProduct.value) {
    closeProductModal();
  }
};

onMounted(() => {
  // Trigger animations on mount
  const cards = document.querySelectorAll('.product-card');
  cards.forEach((card, index) => {
    setTimeout(() => {
      card.style.opacity = '1';
      card.style.transform = 'translateY(0)';
    }, index * 100);
  });

  // Add escape key listener
  window.addEventListener('keydown', handleEscape);
});

onUnmounted(() => {
  window.removeEventListener('keydown', handleEscape);
  document.body.style.overflow = '';
});
</script>

<style scoped>
.products-page {
  min-height: 100vh;
  background: linear-gradient(180deg, #fffaf0 0%, #ffffff 100%);
}

.page-header {
  padding: 5rem 0 3rem;
  text-align: center;
  background: linear-gradient(135deg, rgba(212, 163, 115, 0.1) 0%, rgba(74, 59, 50, 0.05) 100%);
}

.container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 2rem;
}

.page-title {
  font-size: clamp(2.5rem, 6vw, 4rem);
  font-weight: 700;
  color: #4a3b32;
  margin-bottom: 1rem;
  background: linear-gradient(135deg, #d4a373 0%, #c4935f 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
  animation: fadeInDown 0.8s ease-out;
}

.page-subtitle {
  font-size: 1.25rem;
  color: #666;
  animation: fadeInUp 0.8s ease-out 0.2s both;
}

@keyframes fadeInDown {
  from {
    opacity: 0;
    transform: translateY(-20px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

@keyframes fadeInUp {
  from {
    opacity: 0;
    transform: translateY(20px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.products-section {
  padding: 4rem 0 6rem;
}

.products-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
  gap: 2.5rem;
  margin-top: 3rem;
}

.product-card {
  background: white;
  border-radius: 20px;
  overflow: hidden;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.08);
  transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
  opacity: 0;
  transform: translateY(30px);
  animation: fadeInUp 0.6s ease-out forwards;
  cursor: pointer;
}

.product-card:hover {
  transform: translateY(-10px);
  box-shadow: 0 20px 50px rgba(212, 163, 115, 0.25);
}

.product-image-wrapper {
  position: relative;
  height: 250px;
  background: linear-gradient(135deg, #fffaf0 0%, #ffffff 100%);
  display: flex;
  align-items: center;
  justify-content: center;
  overflow: hidden;
}

.product-image {
  font-size: 5rem;
  transition: transform 0.4s cubic-bezier(0.4, 0, 0.2, 1), opacity 0.4s cubic-bezier(0.4, 0, 0.2, 1);
  z-index: 1;
  position: relative;
}

.product-card:hover .product-image {
  transform: scale(1.1) translateY(-20px);
  opacity: 0.9;
}

.product-overlay {
  position: absolute;
  bottom: 0;
  left: 0;
  right: 0;
  height: 0;
  background: linear-gradient(180deg, transparent 0%, rgba(212, 163, 115, 0.95) 100%);
  display: flex;
  align-items: flex-end;
  justify-content: center;
  opacity: 0;
  transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
  padding-bottom: 1.5rem;
  z-index: 2;
  overflow: hidden;
}

.product-card:hover .product-overlay {
  opacity: 1;
  height: 100%;
}

.view-btn {
  padding: 0.75rem 2rem;
  background: white;
  color: #d4a373;
  border: none;
  border-radius: 30px;
  font-weight: 600;
  cursor: pointer;
  transform: translateY(30px);
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  box-shadow: 0 4px 15px rgba(0, 0, 0, 0.2);
  position: relative;
  z-index: 3;
  white-space: nowrap;
}

.product-card:hover .view-btn {
  transform: translateY(0);
}

.view-btn:hover {
  background: #d4a373;
  color: white;
  transform: translateY(-2px) scale(1.05);
  box-shadow: 0 6px 20px rgba(212, 163, 115, 0.4);
}

.view-btn:active {
  transform: translateY(0) scale(1);
}

.product-info {
  padding: 2rem;
}

.product-name {
  font-size: 1.5rem;
  font-weight: 600;
  color: #4a3b32;
  margin-bottom: 0.75rem;
}

.product-description {
  color: #666;
  line-height: 1.6;
  margin-bottom: 1.5rem;
  font-size: 0.95rem;
}

.product-footer {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.product-price {
  font-size: 1.5rem;
  font-weight: 700;
  color: #d4a373;
}

.add-to-cart-btn {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.75rem 1.5rem;
  background: linear-gradient(135deg, #d4a373 0%, #c4935f 100%);
  color: white;
  border: none;
  border-radius: 25px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  box-shadow: 0 4px 15px rgba(212, 163, 115, 0.3);
}

.add-to-cart-btn:hover {
  transform: translateY(-2px);
  box-shadow: 0 6px 20px rgba(212, 163, 115, 0.4);
}

.add-to-cart-btn:active {
  transform: translateY(0);
}

.add-to-cart-btn svg {
  width: 18px;
  height: 18px;
  transition: transform 0.3s cubic-bezier(0.4, 0, 0.2, 1);
}

.add-to-cart-btn:hover svg {
  transform: translateX(3px);
}

@media (max-width: 768px) {
  .products-grid {
    grid-template-columns: repeat(auto-fill, minmax(250px, 1fr));
    gap: 2rem;
  }

  .page-header {
    padding: 3rem 0 2rem;
  }

  .products-section {
    padding: 3rem 0 4rem;
  }
}

@media (max-width: 480px) {
  .products-grid {
    grid-template-columns: 1fr;
  }

  .product-footer {
    flex-direction: column;
    gap: 1rem;
    align-items: stretch;
  }

  .add-to-cart-btn {
    width: 100%;
    justify-content: center;
  }
}

/* Modal Styles */
.modal-overlay {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.7);
  backdrop-filter: blur(5px);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 1000;
  padding: 1rem;
  overflow-y: auto;
}

.modal-container {
  background: white;
  border-radius: 24px;
  max-width: 900px;
  width: 100%;
  max-height: 90vh;
  overflow-y: auto;
  position: relative;
  box-shadow: 0 20px 60px rgba(0, 0, 0, 0.3);
  animation: modalSlideIn 0.3s cubic-bezier(0.4, 0, 0.2, 1);
}

@keyframes modalSlideIn {
  from {
    opacity: 0;
    transform: scale(0.9) translateY(20px);
  }
  to {
    opacity: 1;
    transform: scale(1) translateY(0);
  }
}

.modal-close {
  position: absolute;
  top: 1.5rem;
  right: 1.5rem;
  width: 40px;
  height: 40px;
  border-radius: 50%;
  border: none;
  background: rgba(255, 255, 255, 0.9);
  backdrop-filter: blur(10px);
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 10;
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
}

.modal-close:hover {
  background: white;
  transform: rotate(90deg) scale(1.1);
  box-shadow: 0 6px 20px rgba(0, 0, 0, 0.15);
}

.modal-close svg {
  width: 20px;
  height: 20px;
  color: #4a3b32;
}

.modal-content {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 0;
}

.modal-image-section {
  background: linear-gradient(135deg, #fffaf0 0%, #ffffff 100%);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 3rem;
  border-radius: 24px 0 0 24px;
}

.modal-product-image {
  font-size: 8rem;
  animation: float 3s ease-in-out infinite;
}

.modal-info-section {
  padding: 3rem;
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
}

.modal-title {
  font-size: 2.5rem;
  font-weight: 700;
  color: #4a3b32;
  margin: 0;
  background: linear-gradient(135deg, #d4a373 0%, #c4935f 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

.modal-description {
  font-size: 1.1rem;
  color: #666;
  line-height: 1.7;
  margin: 0;
}

.modal-details {
  display: flex;
  flex-direction: column;
  gap: 1rem;
  padding: 1.5rem;
  background: #fafafa;
  border-radius: 12px;
}

.detail-item {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding-bottom: 0.75rem;
  border-bottom: 1px solid #e5e5e5;
}

.detail-item:last-child {
  border-bottom: none;
  padding-bottom: 0;
}

.detail-label {
  font-weight: 600;
  color: #4a3b32;
  font-size: 0.95rem;
}

.detail-value {
  color: #666;
  text-align: right;
  font-size: 0.95rem;
  line-height: 1.5;
}

.modal-features {
  display: flex;
  flex-wrap: wrap;
  gap: 0.75rem;
}

.feature-tag {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.5rem 1rem;
  background: linear-gradient(135deg, rgba(212, 163, 115, 0.1) 0%, rgba(196, 147, 95, 0.1) 100%);
  border: 1px solid rgba(212, 163, 115, 0.3);
  border-radius: 20px;
  font-size: 0.9rem;
  color: #4a3b32;
  font-weight: 500;
}

.feature-icon {
  color: #d4a373;
  font-weight: 700;
}

.modal-actions {
  margin-top: auto;
  padding-top: 1rem;
}

.modal-add-cart-btn {
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.75rem;
  padding: 1.25rem 2rem;
  background: linear-gradient(135deg, #d4a373 0%, #c4935f 100%);
  color: white;
  border: none;
  border-radius: 12px;
  font-weight: 600;
  font-size: 1.1rem;
  cursor: pointer;
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  box-shadow: 0 10px 30px rgba(212, 163, 115, 0.3);
}

.modal-add-cart-btn:hover {
  transform: translateY(-2px);
  box-shadow: 0 15px 40px rgba(212, 163, 115, 0.4);
}

.modal-add-cart-btn:active {
  transform: translateY(0);
}

.modal-add-cart-btn svg {
  width: 20px;
  height: 20px;
  transition: transform 0.3s cubic-bezier(0.4, 0, 0.2, 1);
}

.modal-add-cart-btn:hover svg {
  transform: translateX(3px);
}

/* Modal Transitions */
.modal-enter-active,
.modal-leave-active {
  transition: opacity 0.3s cubic-bezier(0.4, 0, 0.2, 1);
}

.modal-enter-from,
.modal-leave-to {
  opacity: 0;
}

.modal-enter-active .modal-container,
.modal-leave-active .modal-container {
  transition: transform 0.3s cubic-bezier(0.4, 0, 0.2, 1);
}

.modal-enter-from .modal-container,
.modal-leave-to .modal-container {
  transform: scale(0.9) translateY(20px);
}

/* Responsive Modal */
@media (max-width: 768px) {
  .modal-content {
    grid-template-columns: 1fr;
  }

  .modal-image-section {
    border-radius: 24px 24px 0 0;
    padding: 2rem;
  }

  .modal-product-image {
    font-size: 5rem;
  }

  .modal-info-section {
    padding: 2rem;
  }

  .modal-title {
    font-size: 2rem;
  }

  .modal-container {
    max-height: 95vh;
  }
}

@media (max-width: 480px) {
  .modal-overlay {
    padding: 0.5rem;
  }

  .modal-container {
    border-radius: 20px;
  }

  .modal-image-section {
    padding: 1.5rem;
  }

  .modal-info-section {
    padding: 1.5rem;
  }

  .modal-title {
    font-size: 1.75rem;
  }

  .modal-close {
    top: 1rem;
    right: 1rem;
    width: 35px;
    height: 35px;
  }
}
</style>