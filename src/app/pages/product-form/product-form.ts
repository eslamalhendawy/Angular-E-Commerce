import { Component, inject, OnInit, ChangeDetectorRef } from '@angular/core';
import { IProduct } from '../../models/iproduct';
import { DynamicData } from '../../services/dynamic-data';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';

@Component({
  imports: [FormsModule],
  selector: 'app-product-form',
  styleUrl: './product-form.css',
  templateUrl: './product-form.html',
})
export class ProductForm implements OnInit {
  id: number = 0;
  active = inject(ActivatedRoute);
  product: IProduct = {} as IProduct;
  dynamicData = inject(DynamicData);
  router = inject(Router);
  cdr = inject(ChangeDetectorRef);

  getId() {
    this.id = Number(this.active.snapshot.paramMap.get('id'));
  }


  ngOnInit(): void {
    this.getId();

    console.log('Product ID:', this.id);

    if (this.id) {
      this.dynamicData.getProductById(this.id).subscribe({
        next: (p) => {
          this.product = { ...p };
          this.cdr.detectChanges();
        },
        error: (err) => console.error(err),
      });
    }
  }

  submitProduct() {
    if (this.id) {
      this.dynamicData.updateProduct(this.id, this.product).subscribe({
        next: () => {
          this.router.navigateByUrl('/products');
        },
        error: (err) => {
          console.error('Error updating product:', err);
        },
      });
    } else {
      this.dynamicData.createProduct(this.product).subscribe({
        next: () => {
          this.router.navigateByUrl('/products');
        },
        error: (err) => {
          console.error('Error creating product:', err);
        },
      });
    }
  }
}
