<template>
  <div class="about-page">
    <section class="hero-section">
      <div class="hero-content">
        <h1 class="hero-title" :class="{ 'visible': isVisible }">Our Story</h1>
        <p class="hero-subtitle" :class="{ 'visible': isVisible }">
          Crafting tradition, one loaf at a time
        </p>
      </div>
    </section>

    <section class="story-section">
      <div class="container">
        <div class="story-content">
          <div class="story-text-wrapper" :class="{ 'visible': isVisible }">
            <p class="story-text">
              Founded in 2025, Mike's Patisserie began with a simple mission: to bring the authentic taste of Parisian bakeries to your neighborhood. We use only organic flour, natural yeast, and a lot of patience.
            </p>
            <p class="story-text">
              Our master bakers wake before dawn, mixing, kneading, and shaping each piece by hand. Every croissant, every loaf, every pastry tells a story of dedication and passion for the craft.
            </p>
          </div>

          <div class="values-grid">
            <div
              v-for="(value, index) in values"
              :key="index"
              class="value-card"
              :style="{ animationDelay: `${index * 0.15}s` }"
            >
              <div class="value-icon">{{ value.icon }}</div>
              <h3 class="value-title">{{ value.title }}</h3>
              <p class="value-description">{{ value.description }}</p>
            </div>
          </div>
        </div>
      </div>
    </section>

    <section class="team-section">
      <div class="container">
        <h2 class="section-title">Meet Our Bakers</h2>
        <div class="team-grid">
          <div
            v-for="(member, index) in team"
            :key="index"
            class="team-card"
            :style="{ animationDelay: `${index * 0.1}s` }"
          >
            <div class="team-avatar">{{ member.avatar }}</div>
            <h3 class="team-name">{{ member.name }}</h3>
            <p class="team-role">{{ member.role }}</p>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue';

const isVisible = ref(false);

const values = [
  {
    icon: '🌱',
    title: 'Natural Ingredients',
    description: 'We source only the finest organic ingredients from trusted local suppliers.'
  },
  {
    icon: '⏰',
    title: 'Time-Honored Methods',
    description: 'Traditional techniques passed down through generations of master bakers.'
  },
  {
    icon: '❤️',
    title: 'Made with Love',
    description: 'Every product is crafted with care, attention, and genuine passion.'
  }
];

const team = [
  { avatar: '👨‍🍳', name: 'Chef Pierre', role: 'Head Baker' },
  { avatar: '👩‍🍳', name: 'Marie', role: 'Pastry Chef' },
  { avatar: '👨‍🍳', name: 'Jacques', role: 'Sourdough Specialist' }
];

onMounted(() => {
  setTimeout(() => {
    isVisible.value = true;
  }, 100);
});
</script>

<style scoped>
.about-page {
  min-height: 100vh;
  background: linear-gradient(180deg, #fffaf0 0%, #ffffff 100%);
}

.hero-section {
  position: relative;
  height: 50vh;
  min-height: 400px;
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

.hero-section::before {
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
  font-size: clamp(2.5rem, 6vw, 4.5rem);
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
  font-size: clamp(1.1rem, 2.5vw, 1.5rem);
  color: #666;
  opacity: 0;
  transform: translateY(20px);
  transition: all 0.8s cubic-bezier(0.4, 0, 0.2, 1) 0.2s;
}

.hero-subtitle.visible {
  opacity: 1;
  transform: translateY(0);
}

.story-section {
  padding: 5rem 0;
}

.container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 2rem;
}

.story-content {
  max-width: 900px;
  margin: 0 auto;
}

.story-text-wrapper {
  text-align: center;
  margin-bottom: 4rem;
  opacity: 0;
  transform: translateY(30px);
  transition: all 0.8s cubic-bezier(0.4, 0, 0.2, 1);
}

.story-text-wrapper.visible {
  opacity: 1;
  transform: translateY(0);
}

.story-text {
  font-size: 1.2rem;
  line-height: 2;
  color: #4a3b32;
  margin-bottom: 1.5rem;
}

.values-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 2.5rem;
  margin-top: 3rem;
}

.value-card {
  background: white;
  padding: 2.5rem;
  border-radius: 20px;
  text-align: center;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.08);
  transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
  opacity: 0;
  transform: translateY(30px);
  animation: fadeInUp 0.6s ease-out forwards;
}

.value-card:hover {
  transform: translateY(-10px);
  box-shadow: 0 20px 50px rgba(212, 163, 115, 0.2);
}

.value-icon {
  font-size: 3.5rem;
  margin-bottom: 1.5rem;
  display: inline-block;
  animation: float 3s ease-in-out infinite;
}

.value-title {
  font-size: 1.5rem;
  font-weight: 600;
  color: #4a3b32;
  margin-bottom: 1rem;
}

.value-description {
  color: #666;
  line-height: 1.7;
}

@keyframes float {
  0%, 100% {
    transform: translateY(0);
  }
  50% {
    transform: translateY(-10px);
  }
}

.team-section {
  padding: 5rem 0;
  background: linear-gradient(180deg, #ffffff 0%, #fffaf0 100%);
}

.section-title {
  font-size: clamp(2rem, 5vw, 3rem);
  font-weight: 700;
  text-align: center;
  color: #4a3b32;
  margin-bottom: 3rem;
  background: linear-gradient(135deg, #d4a373 0%, #c4935f 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

.team-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 2.5rem;
  max-width: 900px;
  margin: 0 auto;
}

.team-card {
  background: white;
  padding: 2rem;
  border-radius: 20px;
  text-align: center;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.08);
  transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
  opacity: 0;
  transform: translateY(30px);
  animation: fadeInUp 0.6s ease-out forwards;
}

.team-card:hover {
  transform: translateY(-10px) scale(1.05);
  box-shadow: 0 20px 50px rgba(212, 163, 115, 0.25);
}

.team-avatar {
  font-size: 4rem;
  margin-bottom: 1rem;
  display: inline-block;
  transition: transform 0.3s cubic-bezier(0.4, 0, 0.2, 1);
}

.team-card:hover .team-avatar {
  transform: scale(1.1) rotate(5deg);
}

.team-name {
  font-size: 1.3rem;
  font-weight: 600;
  color: #4a3b32;
  margin-bottom: 0.5rem;
}

.team-role {
  color: #d4a373;
  font-weight: 500;
}

@media (max-width: 768px) {
  .hero-section {
    min-height: 300px;
  }

  .story-section,
  .team-section {
    padding: 3rem 0;
  }

  .values-grid {
    grid-template-columns: 1fr;
  }
}
</style>