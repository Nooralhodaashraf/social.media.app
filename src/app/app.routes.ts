import { Routes } from '@angular/router';
import { authGuard } from './core/auth/guard/auth-guard';
import { userGuard } from './core/auth/guard/user-guard';
import { ShopComponent } from './shop/shop.component';

export const routes: Routes = [
  { path: '', redirectTo: 'login', pathMatch: 'full' },

  {
    path: '',
    loadComponent: () =>
      import('./layout/auth-layout/auth-layout.component').then((m) => m.AuthLayoutComponent),
    canActivate: [userGuard],
    children: [
      {
        path: 'register',
        loadComponent: () =>
          import('./features/register/register.component').then((m) => m.RegisterComponent),
        title: 'register page',
      },
      {
        path: 'login',
        loadComponent: () =>
          import('./features/login/login.component').then((m) => m.LoginComponent),
        title: 'Login page',
      },
 
    ],
  },
  {
    path: '',
    loadComponent: () =>
      import('./layout/main-layout/main-layout.component').then((m) => m.MainLayoutComponent),
    canActivate: [authGuard],

    children: [
      {
        path: 'feed',
        loadComponent: () => import('./features/feed/feed.component').then((m) => m.FeedComponent),
        title: 'feed page',
        children: [
          { path: '', redirectTo: 'posts', pathMatch: 'full' },
          {
            path: 'posts',
            loadComponent: () =>
              import('./features/feed/components/posts/posts.component').then(
                (m) => m.PostsComponent,
              ),
            title: 'feed page',
          },
          {
            path: 'myPosts',
            loadComponent: () =>
              import('./features/feed/components/myposts/myposts.component').then(
                (m) => m.MypostsComponent,
              ),
            title: 'feed page',
          },
          {
            path: 'bookmarked',
            loadComponent: () =>
              import('./features/feed/components/bookmarked/bookmarked.component').then(
                (m) => m.BookmarkedComponent,
              ),
            title: 'feed page',
          },
        ],
      },
      {
        path: 'profile',
        loadComponent: () =>
          import('./features/profile/profile.component').then((m) => m.ProfileComponent),
        title: 'profile page',
      },
      {
        path: 'notification',
        loadComponent: () =>
          import('./features/notification/notification.component').then(
            (m) => m.NotificationComponent,
          ),
        title: 'notification page',
      },
      {
        path: 'change',
        loadComponent: () =>
          import('./features/change-password/change-password.component').then(
            (m) => m.ChangePasswordComponent,
          ),
        title: 'change passWord page',
      },
      {
        path: 'details/:id',
        loadComponent: () =>
          import('./features/details/details.component').then((m) => m.DetailsComponent),
        title: ' details page',
      },

      {
        path: '**',
        loadComponent: () =>
          import('./features/not-found/not-found.component').then((m) => m.NotFoundComponent),
        title: 'not Found page',
      },
    ],
  },
];
