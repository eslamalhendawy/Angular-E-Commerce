import { Component, inject, OnInit } from '@angular/core';
import { IProduct } from '../../models/iproduct';
import { StaticData } from '../../services/static-data';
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
  staticData = inject(StaticData);
  router = inject(Router);

  getId() {
    this.id = Number(this.active.snapshot.paramMap.get('id'));
  }

  ngOnInit(): void {
  this.getId();

  if (this.id) {
    const p = this.staticData.getProductById(this.id);

    if (p) {
      this.product = { ...p };
    }
  }
}

  submitProduct() {
    if (!this.product) return;
    if (this.id) {
      this.staticData.editProduct(this.id, this.product);
      this.router.navigateByUrl('/products');
    } else {
      this.staticData.createProduct(this.product);
      this.router.navigateByUrl('/products');
    }
  }
}
