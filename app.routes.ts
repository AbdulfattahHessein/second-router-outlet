// src/app/app.routes.ts
import { Routes } from '@angular/router';
import { ProductsComponent } from './products.component';
import { ModalComponent } from './modal.component';

export const routes: Routes = [
  // 1. Primary Route: Loads the main page component into the default/primary outlet
  { path: 'products', component: ProductsComponent },

  // 2. Auxiliary Route: Loads the modal component into the 'modal' named outlet
  {
    path: 'product-details/:id',
    component: ModalComponent,
    outlet: 'modal', // <--- **KEY**: Specifies the target named outlet
  },

  // Default route
  { path: '', redirectTo: 'products', pathMatch: 'full' },
];
