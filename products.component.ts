// src/app/products/products.component.ts
import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-products',
  imports: [RouterLink],
  standalone: true,
  template: `
    <h2>Products List</h2>
    <p>This is the main content of the application loaded in the primary outlet.</p>

    <!-- <a [routerLink]="['.', { outlets: { modal: ['product-details', 101] } }]">
      Open Product Details Modal (ID: 101)
    </a> -->

    <a [routerLink]="['/', { outlets: { modal: ['product-details', 101] } }]">
       Open Product Details Modal (ID: 101)
    </a>
  `,
})
export class ProductsComponent {}
