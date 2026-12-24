import { Component, Input, Output, EventEmitter, inject } from '@angular/core';
import { IProduct } from '../../models/iproduct';
import { Zoom } from '../../directives/zoom';
import { DescriptionPipe } from '../../pipes/description-pipe';
import { FormsModule } from '@angular/forms';
import { DynamicButton } from '../dynamic-button/dynamic-button';
import { RouterLink } from '@angular/router';
import { DynamicData } from '../../services/dynamic-data';

@Component({
  imports: [Zoom, DescriptionPipe, FormsModule, DynamicButton, RouterLink],
  selector: 'app-products',
  styleUrl: './products.css',
  templateUrl: './products.html',
})
export class Products {
  @Input() filteredProducts: IProduct[] = [];
  dynamicData = inject(DynamicData);

  @Output() productBought = new EventEmitter<{
    price: number;
    quantity: number;
  }>();
  @Output() productDeleted = new EventEmitter<number>();

  expandedProducts = new Set<number>();

  toggleDescription(productId: number) {
    if (this.expandedProducts.has(productId)) {
      this.expandedProducts.delete(productId);
    } else {
      this.expandedProducts.add(productId);
    }
  }

  calcTotalPrice(inp: any, product: IProduct) {
    const quantity = Number(inp.value);

    if (quantity <= 0 || quantity > product.stock) {
      alert('Enter a valid count');
      inp.value = '1';
      return;
    }

    this.productBought.emit({
      price: product.price,
      quantity: quantity,
    });

    product.stock -= quantity;
    inp.value = '1';
  }

  deleteProduct(id: number) {
    this.dynamicData.deleteProduct(id).subscribe({
      next: () => this.productDeleted.emit(id),
      error: (error) => console.error('Error deleting product:', error),
    });
  }
}
