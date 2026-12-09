import { createApp } from 'vue';
import { createPinia } from 'pinia';
import { createHead } from '@unhead/vue/client';

import shadow from 'vue-shadow-dom';
import { plausible } from './plugins/plausible.plugin';

import 'virtual:uno.css';

import { naive } from './plugins/naive.plugin';

import App from './App.vue';
import router from './router';
import { i18nPlugin } from './plugins/i18n.plugin';


// Kotak Tools is a regular web app, not a PWA. Remove a previously installed
// Vite PWA service worker for this app's own /sw.js scope if one exists.
if ('serviceWorker' in navigator) {
  void navigator.serviceWorker.getRegistrations().then((registrations) => {
    const appWorkers = registrations.filter((registration) => {
      const scriptUrl = registration.active?.scriptURL
        ?? registration.waiting?.scriptURL
        ?? registration.installing?.scriptURL;
      return scriptUrl
        ? new URL(scriptUrl).origin === window.location.origin
          && new URL(scriptUrl).pathname.endsWith('/sw.js')
        : false;
    });
    return Promise.all(appWorkers.map(registration => registration.unregister()));
  }).catch((error) => {
    console.warn('Unable to unregister the previous Kotak Tools service worker.', error);
  });
}

const app = createApp(App);

app.use(createPinia());
app.use(createHead());
app.use(i18nPlugin);
app.use(router);
app.use(naive);
app.use(plausible);
app.use(shadow);

app.mount('#app');
