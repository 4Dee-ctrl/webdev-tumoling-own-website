<template>
  <div class="contact-page">
    <section class="contact-hero">
      <div class="hero-content">
        <h1 class="hero-title" :class="{ 'visible': isVisible }">Get in Touch</h1>
        <p class="hero-subtitle" :class="{ 'visible': isVisible }">
          We'd love to hear from you
        </p>
      </div>
    </section>

    <section class="contact-section">
      <div class="container">
        <div class="contact-wrapper">
          <div class="contact-info" :class="{ 'visible': isVisible }">
            <div class="info-card">
              <div class="info-icon">📍</div>
              <h3>Visit Us</h3>
              <p>123 Baker Street<br>Paris, France 75001</p>
            </div>
            <div class="info-card">
              <div class="info-icon">📞</div>
              <h3>Call Us</h3>
              <p>+33 1 23 45 67 89<br>Mon-Sat: 7AM - 7PM</p>
            </div>
            <div class="info-card">
              <div class="info-icon">✉️</div>
              <h3>Email Us</h3>
              <p>hello@mikespatisserie.com<br>We reply within 24 hours</p>
            </div>
          </div>

          <form class="contact-form" @submit.prevent="handleSubmit" :class="{ 'visible': isVisible }">
            <div class="form-group">
              <input
                v-model="form.name"
                type="text"
                placeholder="Your Name"
                required
                class="form-input"
              />
            </div>
            <div class="form-group">
              <input
                v-model="form.email"
                type="email"
                placeholder="Your Email"
                required
                class="form-input"
              />
            </div>
            <div class="form-group">
              <input
                v-model="form.subject"
                type="text"
                placeholder="Subject"
                class="form-input"
              />
            </div>
            <div class="form-group">
              <textarea
                v-model="form.message"
                rows="6"
                placeholder="Your Message"
                required
                class="form-input"
              ></textarea>
            </div>
            <button type="submit" class="submit-btn" :disabled="isSubmitting">
              <span v-if="!isSubmitting">Send Message</span>
              <span v-else class="loading">
                <span class="spinner"></span>
                Sending...
              </span>
            </button>
          </form>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue';

const isVisible = ref(false);
const isSubmitting = ref(false);

const form = ref({
  name: '',
  email: '',
  subject: '',
  message: ''
});

const handleSubmit = async () => {
  isSubmitting.value = true;
  
  // Simulate form submission
  await new Promise(resolve => setTimeout(resolve, 1500));
  
  // Reset form
  form.value = {
    name: '',
    email: '',
    subject: '',
    message: ''
  };
  
  isSubmitting.value = false;
  
  // Show success message (you can add a toast notification here)
  alert('Thank you for your message! We\'ll get back to you soon.');
};

onMounted(() => {
  setTimeout(() => {
    isVisible.value = true;
  }, 100);
});
</script>

<style scoped>
.contact-page {
  min-height: 100vh;
  background: linear-gradient(180deg, #fffaf0 0%, #ffffff 100%);
}

.contact-hero {
  position: relative;
  height: 40vh;
  min-height: 300px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: linear-gradient(135deg, rgba(212, 163, 115, 0.1) 0%, rgba(74, 59, 50, 0.1) 100%),
    url('https://images.unsplash.com/photo-1509440159596-0249088772ff?ixlib=rb-1.2.1&auto=format&fit=crop&w=1950&q=80');
  background-size: cover;
  background-position: center;
  text-align: center;
  overflow: hidden;
}

.contact-hero::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: linear-gradient(135deg, rgba(255, 250, 240, 0.9) 0%, rgba(255, 255, 255, 0.8) 100%);
}

.hero-content {
  position: relative;
  z-index: 1;
  max-width: 800px;
  padding: 2rem;
}

.hero-title {
  font-size: clamp(2.5rem, 6vw, 4rem);
  font-weight: 700;
  color: #4a3b32;
  margin-bottom: 1rem;
  opacity: 0;
  transform: translateY(-30px);
  transition: all 0.8s cubic-bezier(0.4, 0, 0.2, 1);
}

.hero-title.visible {
  opacity: 1;
  transform: translateY(0);
}

.hero-subtitle {
  font-size: clamp(1.1rem, 2.5vw, 1.3rem);
  color: #666;
  opacity: 0;
  transform: translateY(20px);
  transition: all 0.8s cubic-bezier(0.4, 0, 0.2, 1) 0.2s;
}

.hero-subtitle.visible {
  opacity: 1;
  transform: translateY(0);
}

.contact-section {
  padding: 5rem 0;
}

.container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 2rem;
}

.contact-wrapper {
  display: grid;
  grid-template-columns: 1fr 1.5fr;
  gap: 4rem;
  max-width: 1100px;
  margin: 0 auto;
}

.contact-info {
  display: flex;
  flex-direction: column;
  gap: 2rem;
  opacity: 0;
  transform: translateX(-30px);
  transition: all 0.8s cubic-bezier(0.4, 0, 0.2, 1);
}

.contact-info.visible {
  opacity: 1;
  transform: translateX(0);
}

.info-card {
  background: white;
  padding: 2rem;
  border-radius: 20px;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.08);
  transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
}

.info-card:hover {
  transform: translateY(-5px);
  box-shadow: 0 15px 40px rgba(212, 163, 115, 0.2);
}

.info-icon {
  font-size: 2.5rem;
  margin-bottom: 1rem;
  display: inline-block;
  animation: float 3s ease-in-out infinite;
}

.info-card h3 {
  font-size: 1.3rem;
  font-weight: 600;
  color: #4a3b32;
  margin-bottom: 0.75rem;
}

.info-card p {
  color: #666;
  line-height: 1.8;
}

.contact-form {
  background: white;
  padding: 3rem;
  border-radius: 20px;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.08);
  opacity: 0;
  transform: translateX(30px);
  transition: all 0.8s cubic-bezier(0.4, 0, 0.2, 1) 0.2s;
}

.contact-form.visible {
  opacity: 1;
  transform: translateX(0);
}

.form-group {
  margin-bottom: 1.5rem;
}

.form-input {
  width: 100%;
  padding: 1rem 1.25rem;
  border: 2px solid #e5e5e5;
  border-radius: 12px;
  font-family: inherit;
  font-size: 1rem;
  color: #4a3b32;
  background: #fafafa;
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
}

.form-input:focus {
  outline: none;
  border-color: #d4a373;
  background: white;
  box-shadow: 0 0 0 4px rgba(212, 163, 115, 0.1);
}

.form-input::placeholder {
  color: #999;
}

textarea.form-input {
  resize: vertical;
  min-height: 120px;
}

.submit-btn {
  width: 100%;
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
  position: relative;
  overflow: hidden;
}

.submit-btn::before {
  content: '';
  position: absolute;
  top: 0;
  left: -100%;
  width: 100%;
  height: 100%;
  background: linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.3), transparent);
  transition: left 0.5s;
}

.submit-btn:hover::before {
  left: 100%;
}

.submit-btn:hover:not(:disabled) {
  transform: translateY(-2px);
  box-shadow: 0 15px 40px rgba(212, 163, 115, 0.4);
}

.submit-btn:active:not(:disabled) {
  transform: translateY(0);
}

.submit-btn:disabled {
  opacity: 0.7;
  cursor: not-allowed;
}

.loading {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.75rem;
}

.spinner {
  width: 18px;
  height: 18px;
  border: 2px solid rgba(255, 255, 255, 0.3);
  border-top-color: white;
  border-radius: 50%;
  animation: spin 0.8s linear infinite;
}

@keyframes spin {
  to {
    transform: rotate(360deg);
  }
}

@keyframes float {
  0%, 100% {
    transform: translateY(0);
  }
  50% {
    transform: translateY(-10px);
  }
}

@media (max-width: 968px) {
  .contact-wrapper {
    grid-template-columns: 1fr;
    gap: 3rem;
  }

  .contact-info {
    flex-direction: row;
    flex-wrap: wrap;
  }

  .info-card {
    flex: 1;
    min-width: 200px;
  }
}

@media (max-width: 768px) {
  .contact-hero {
    min-height: 250px;
  }

  .contact-section {
    padding: 3rem 0;
  }

  .contact-form {
    padding: 2rem;
  }

  .contact-info {
    flex-direction: column;
  }
}
</style>