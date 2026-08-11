import { Routes } from '@angular/router';
import { LayoutComponent } from './layout/layout.component';
import { HomepageComponent } from './pages/homepage/homepage.component';
import { CatalogComponent } from './pages/catalog/catalog.component';
import { GameDetailComponent } from './pages/game-detail/game-detail.component';
import { CollectionComponent } from './pages/collection/collection.component';

export const routes: Routes = [
  {
    path: '',
    component: LayoutComponent,
    children: [
      { path: '', component: HomepageComponent },
      { path: 'catalog', component: CatalogComponent },
      { path: 'games/:id', component: GameDetailComponent },
      { path: 'collection', component: CollectionComponent },
    ],
  },
];
