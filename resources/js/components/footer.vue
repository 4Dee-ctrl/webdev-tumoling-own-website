<template>
  <footer class="footer">
    <div class="footer-container">
      <div class="footer-content">
        <div class="footer-section">
          <h3 class="footer-title">Mike's Patisserie</h3>
          <p class="footer-description">
            Crafting artisanal baked goods with passion, tradition, and the finest ingredients since 2025.
          </p>
          <div class="social-links">
            <a
              v-for="(social, index) in socialLinks"
              :key="index"
              :href="social.url"
              :aria-label="social.name"
              class="social-link"
              target="_blank"
              rel="noopener noreferrer"
            >
              <span class="social-icon">{{ social.icon }}</span>
            </a>
          </div>
        </div>

        <div class="footer-section">
          <h4 class="footer-heading">Quick Links</h4>
          <ul class="footer-links">
            <li><router-link to="/">Home</router-link></li>
            <li><router-link to="/products">Menu</router-link></li>
            <li><router-link to="/about">Our Story</router-link></li>
            <li><router-link to="/contact">Contact</router-link></li>
          </ul>
        </div>

        <div class="footer-section">
          <h4 class="footer-heading">Contact Info</h4>
          <ul class="footer-contact">
            <li>
              <span class="contact-icon">📍</span>
              <span>123 Baker Street, Paris, France 75001</span>
            </li>
            <li>
              <span class="contact-icon">📞</span>
              <span>+33 1 23 45 67 89</span>
            </li>
            <li>
              <span class="contact-icon">✉️</span>
              <span>hello@mikespatisserie.com</span>
            </li>
          </ul>
        </div>

        <div class="footer-section">
          <h4 class="footer-heading">Hours</h4>
          <ul class="footer-hours">
            <li><span>Monday - Friday</span><span>7:00 AM - 7:00 PM</span></li>
            <li><span>Saturday</span><span>8:00 AM - 6:00 PM</span></li>
            <li><span>Sunday</span><span>9:00 AM - 4:00 PM</span></li>
          </ul>
        </div>
      </div>

      <div class="footer-bottom">
        <p class="copyright">
          &copy; {{ currentYear }} Mike's Patisserie. All rights reserved.
        </p>
        <div class="footer-legal">
          <a href="#" class="legal-link">Privacy Policy</a>
          <span class="separator">•</span>
          <a href="#" class="legal-link">Terms of Service</a>
        </div>
      </div>
    </div>
  </footer>
</template>

<script setup>
import { computed } from 'vue';

const currentYear = computed(() => new Date().getFullYear());

const socialLinks = [
  { name: 'Instagram', icon: '📷', url: 'https://instagram.com' },
  { name: 'Facebook', icon: '👥', url: 'https://facebook.com' },
  { name: 'Twitter', icon: '🐦', url: 'https://twitter.com' }
];
</script>

<style scoped>
.footer {
  background: linear-gradient(135deg, #4a3b32 0%, #3a2f26 100%);
  color: #fffaf0;
  margin-top: auto;
  padding: 4rem 0 2rem;
  position: relative;
  overflow: hidden;
}

.footer::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  height: 1px;
  background: linear-gradient(90deg, transparent, rgba(212, 163, 115, 0.5), transparent);
}

.footer-container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 2rem;
}

.footer-content {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 3rem;
  margin-bottom: 3rem;
}

.footer-section {
  animation: fadeInUp 0.6s ease-out;
}

.footer-title {
  font-size: 1.75rem;
  font-weight: 700;
  color: #d4a373;
  margin-bottom: 1rem;
  background: linear-gradient(135deg, #d4a373 0%, #c4935f 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

.footer-description {
  color: rgba(255, 250, 240, 0.8);
  line-height: 1.7;
  margin-bottom: 1.5rem;
  font-size: 0.95rem;
}

.social-links {
  display: flex;
  gap: 1rem;
}

.social-link {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 45px;
  height: 45px;
  background: rgba(212, 163, 115, 0.1);
  border: 2px solid rgba(212, 163, 115, 0.3);
  border-radius: 50%;
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  text-decoration: none;
  backdrop-filter: blur(10px);
}

.social-link:hover {
  background: rgba(212, 163, 115, 0.2);
  border-color: #d4a373;
  transform: translateY(-3px) scale(1.1);
  box-shadow: 0 5px 15px rgba(212, 163, 115, 0.3);
}

.social-icon {
  font-size: 1.25rem;
  transition: transform 0.3s cubic-bezier(0.4, 0, 0.2, 1);
}

.social-link:hover .social-icon {
  transform: scale(1.2);
}

.footer-heading {
  font-size: 1.2rem;
  font-weight: 600;
  color: #d4a373;
  margin-bottom: 1.25rem;
  position: relative;
  padding-bottom: 0.75rem;
}

.footer-heading::after {
  content: '';
  position: absolute;
  bottom: 0;
  left: 0;
  width: 40px;
  height: 2px;
  background: linear-gradient(90deg, #d4a373, transparent);
}

.footer-links {
  list-style: none;
  padding: 0;
  margin: 0;
}

.footer-links li {
  margin-bottom: 0.75rem;
}

.footer-links a {
  color: rgba(255, 250, 240, 0.8);
  text-decoration: none;
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  display: inline-block;
  position: relative;
  padding-left: 0;
}

.footer-links a::before {
  content: '→';
  position: absolute;
  left: -20px;
  opacity: 0;
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  color: #d4a373;
}

.footer-links a:hover {
  color: #d4a373;
  padding-left: 20px;
}

.footer-links a:hover::before {
  opacity: 1;
  left: 0;
}

.footer-contact {
  list-style: none;
  padding: 0;
  margin: 0;
}

.footer-contact li {
  display: flex;
  align-items: flex-start;
  gap: 0.75rem;
  margin-bottom: 1rem;
  color: rgba(255, 250, 240, 0.8);
  line-height: 1.6;
}

.contact-icon {
  font-size: 1.25rem;
  flex-shrink: 0;
  margin-top: 0.1rem;
}

.footer-hours {
  list-style: none;
  padding: 0;
  margin: 0;
}

.footer-hours li {
  display: flex;
  justify-content: space-between;
  margin-bottom: 0.75rem;
  color: rgba(255, 250, 240, 0.8);
  padding-bottom: 0.75rem;
  border-bottom: 1px solid rgba(255, 250, 240, 0.1);
}

.footer-hours li:last-child {
  border-bottom: none;
  margin-bottom: 0;
  padding-bottom: 0;
}

.footer-bottom {
  border-top: 1px solid rgba(255, 250, 240, 0.1);
  padding-top: 2rem;
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  gap: 1rem;
}

.copyright {
  color: rgba(255, 250, 240, 0.6);
  font-size: 0.9rem;
  margin: 0;
}

.footer-legal {
  display: flex;
  align-items: center;
  gap: 0.75rem;
}

.legal-link {
  color: rgba(255, 250, 240, 0.6);
  text-decoration: none;
  font-size: 0.9rem;
  transition: color 0.3s cubic-bezier(0.4, 0, 0.2, 1);
}

.legal-link:hover {
  color: #d4a373;
}

.separator {
  color: rgba(255, 250, 240, 0.3);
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

@media (max-width: 768px) {
  .footer {
    padding: 3rem 0 1.5rem;
  }

  .footer-content {
    grid-template-columns: 1fr;
    gap: 2.5rem;
  }

  .footer-bottom {
    flex-direction: column;
    text-align: center;
  }

  .footer-legal {
    justify-content: center;
  }
}
</style>