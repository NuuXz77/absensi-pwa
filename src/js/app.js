import $ from 'dom7';
import Framework7 from 'framework7/bundle';

// Import F7 Styles
import 'framework7/css/bundle';

// Import Icons and App Custom Styles
import '../css/icons.css';
import '../css/app.css';


// Import Routes
import routes from './routes.js';
// Import Store
import store from './store.js';

// Import main app component
import App from '../app.f7';


var app = new Framework7({
  name: 'absensi-project', // App name
  theme: 'auto', // Automatic theme detection

  darkMode: true,
  el: '#app', // App root element
  component: App, // App main component
  // App store
  store: store,
  // App routes
  routes: routes,

  // Register service worker (only on production build)
  serviceWorker: process.env.NODE_ENV ==='production' ? {
    path: '/service-worker.js',
  } : {},
});

// Check authentication status on app init
// Jika belum login, redirect ke halaman login
app.on('init', function () {
  const isLoggedIn = localStorage.getItem('isLoggedIn') === 'true';
  const token = localStorage.getItem('token');
  
  console.log('[APP] Init - isLoggedIn:', isLoggedIn);
  console.log('[APP] Init - token exists:', !!token);
  
  if (!isLoggedIn || !token) {
    // User belum login atau token tidak ada, redirect ke login page
    console.log('[APP] Redirecting to login...');
    setTimeout(() => {
      app.views.main.router.navigate('/login/', {
        clearPreviousHistory: true,
      });
    }, 100);
  } else {
    console.log('[APP] User authenticated, staying on current page');
  }
});

// Verify token on app resume (saat reload atau buka lagi)
app.on('pageInit', function (page) {
  const isLoggedIn = localStorage.getItem('isLoggedIn') === 'true';
  const token = localStorage.getItem('token');
  
  // Jika bukan halaman login dan tidak ada auth, redirect ke login
  if (page.route.path !== '/login/' && (!isLoggedIn || !token)) {
    console.log('[APP] Page init - not authenticated, redirecting to login');
    app.views.main.router.navigate('/login/', {
      clearPreviousHistory: true,
    });
  }
});