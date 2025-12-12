import { createRouter, createWebHistory } from 'vue-router';
import Home from '../pages/home.vue';
import Products from '../pages/products.vue';
import About from '../pages/about.vue';
import Contact from '../pages/contact.vue';

const routes = [
    { path: '/', component: Home },
    { path: '/products', component: Products },
    { path: '/about', component: About },
    { path: '/contact', component: Contact },
];

const router = createRouter({
    history: createWebHistory(),
    routes,
});

export default router;