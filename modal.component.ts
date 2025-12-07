// src/app/modal/modal.component.ts
import { Component } from '@angular/core';
import { Router, ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-modal',
  standalone: true,
  template: `
    <div class="modal-backdrop" (click)="closeModal()"></div>
    <div class="modal-content">
      <h3>Modal Title</h3>
      <p>This modal is loaded via the 'modal' named router outlet.</p>
      <p>Product ID from URL: <strong>{{ productId }}</strong></p>
      <button (click)="closeModal()">Close</button>
    </div>
  `,
  styles: [
    `.modal-backdrop { position: fixed; top: 0; left: 0; width: 100%; height: 100%; background: rgba(0, 0, 0, 0.5); z-index: 999; }`,
    `.modal-content { position: fixed; top: 50%; left: 50%; transform: translate(-50%, -50%); padding: 20px; background: white; z-index: 1000; border-radius: 8px; }`,
  ],
})
export class ModalComponent {
  productId: string | null = null;

  constructor(private router: Router, private route: ActivatedRoute) {
    // Read the parameter from the auxiliary route (only available in the outlet)
    this.route.paramMap.subscribe((params) => {
      this.productId = params.get('id');
    });
  }

  // Function to close the modal by navigating away from the auxiliary route
  closeModal() {
    // Navigate to the same primary route ('products' in this case)
    // but set the 'modal' outlet's route to null.
    // This tells Angular to unload the component from the 'modal' outlet.
    this.router.navigate([{ outlets: { modal: null } }]);
  }
  ngOnDestroy() {
    console.log('ana bamooooooooooooooooot');
  }
}
