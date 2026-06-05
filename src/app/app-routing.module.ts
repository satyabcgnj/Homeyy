import { NgModule } from '@angular/core';
import { PreloadAllModules, RouterModule, Routes } from '@angular/router';
import { BodyComponent } from './body/body.component';

const routes: Routes = [
  {
    path: '',
    component: BodyComponent,
    children: [
      { path: '', loadChildren: () => import('./pages/home/home.module').then(m => m.HomeModule) },
      { path: 'blogs', loadChildren: () => import('./pages/blogs/blogs.module').then(m => m.BlogsModule) },
      { path: 'contact-us', loadChildren: () => import('./pages/contactus/contactus.module').then(m => m.ContactusModule) },
      { path: 'about-us', loadChildren: () => import('./pages/aboutus/aboutus.module').then(m => m.AboutusModule) },
      { path: 'services', loadChildren: () => import('./pages/services/services.module').then(m => m.ServicesModule) },
      { path: 'services/:qoute-name', loadChildren: () => import('./pages/lander/qoutes/qoutes.module').then(m => m.QoutesModule) },
      { path: 'services-list/:page-name', loadChildren: () => import('./pages/templates/roofing/roofing.module').then(m => m.RoofingModule) },

    ]
  },
]

@NgModule({
  imports: [RouterModule.forRoot(routes, {
    scrollPositionRestoration: 'enabled',
    relativeLinkResolution: 'legacy',
    anchorScrolling: 'enabled',
    preloadingStrategy: PreloadAllModules,
    useHash: false
  })],
  exports: [RouterModule]
})

export class AppRoutingModule { }
