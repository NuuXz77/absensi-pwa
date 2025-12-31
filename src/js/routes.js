
import HomePage from '../pages/home.f7';
import AboutPage from '../pages/about.f7';
import FormPage from '../pages/form.f7';
import LoginPage from '../pages/login.f7';
import CatalogPage from '../pages/catalog.f7';
import ProductPage from '../pages/product.f7';
import SettingsPage from '../pages/settings.f7';

// Halaman Absensi
import DashboardPage from '../pages/dashboard.f7';
import AbsensiPage from '../pages/absensi.f7';
import JadwalPage from '../pages/jadwal.f7';
import MenuPage from '../pages/menu.f7';
import ProfilPage from '../pages/profil.f7';

import DynamicRoutePage from '../pages/dynamic-route.f7';
import RequestAndLoad from '../pages/request-and-load.f7';
import NotFoundPage from '../pages/404.f7';

// Helper function untuk cek status login (seperti middleware Laravel)
const isAuthenticated = () => {
  const token = localStorage.getItem('token');
  const isLoggedIn = localStorage.getItem('isLoggedIn') === 'true';
  return token && isLoggedIn;
};

// Middleware untuk route yang memerlukan authentication
const requireAuth = ({ router, to, from, resolve, reject }) => {
  if (isAuthenticated()) {
    resolve();
  } else {
    reject();
    router.navigate('/login/');
  }
};

// Middleware untuk route login (redirect jika sudah login)
const guestOnly = ({ router, to, from, resolve, reject }) => {
  if (!isAuthenticated()) {
    resolve();
  } else {
    reject();
    router.navigate('/dashboard/');
  }
};

var routes = [
  {
    path: '/',
    redirect: '/dashboard/',
  },
  {
    path: '/dashboard/',
    component: DashboardPage,
    beforeEnter: requireAuth,
  },
  {
    path: '/absensi/',
    component: AbsensiPage,
    beforeEnter: requireAuth,
  },
  {
    path: '/jadwal/',
    component: JadwalPage,
    beforeEnter: requireAuth,
  },
  {
    path: '/menu/',
    component: MenuPage,
    beforeEnter: requireAuth,
  },
  {
    path: '/profil/',
    component: ProfilPage,
    beforeEnter: requireAuth,
  },
  {
    path: '/home/',
    component: HomePage,
    beforeEnter: requireAuth, // Protected route - harus login
  },
  {
    path: '/about/',
    component: AboutPage,
    beforeEnter: requireAuth, // Protected route - harus login
  },
  {
    path: '/form/',
    component: FormPage,
    beforeEnter: requireAuth, // Protected route - harus login
  },
  {
    path: '/login/',
    component: LoginPage,
    beforeEnter: guestOnly, // Hanya untuk guest - redirect jika sudah login
  },
  {
    path: '/catalog/',
    component: CatalogPage,
    beforeEnter: requireAuth, // Protected route - harus login
  },
  {
    path: '/product/:id/',
    component: ProductPage,
    beforeEnter: requireAuth, // Protected route - harus login
  },
  {
    path: '/settings/',
    component: SettingsPage,
    beforeEnter: requireAuth, // Protected route - harus login
  },

  {
    path: '/dynamic-route/blog/:blogId/post/:postId/',
    component: DynamicRoutePage,
  },
  {
    path: '/request-and-load/user/:userId/',
    async: function ({ router, to, resolve }) {
      // App instance
      var app = router.app;

      // Show Preloader
      app.preloader.show();

      // User ID from request
      var userId = to.params.userId;

      // Simulate Ajax Request
      setTimeout(function () {
        // We got user data from request
        var user = {
          firstName: 'Vladimir',
          lastName: 'Kharlampidi',
          about: 'Hello, i am creator of Framework7! Hope you like it!',
          links: [
            {
              title: 'Framework7 Website',
              url: 'http://framework7.io',
            },
            {
              title: 'Framework7 Forum',
              url: 'http://forum.framework7.io',
            },
          ]
        };
        // Hide Preloader
        app.preloader.hide();

        // Resolve route to load page
        resolve(
          {
            component: RequestAndLoad,
          },
          {
            props: {
              user: user,
            }
          }
        );
      }, 1000);
    },
  },
  {
    path: '(.*)',
    component: NotFoundPage,
  },
];

export default routes;