import { Component, Input, Output, EventEmitter, inject } from '@angular/core';
import { IProduct } from '../../models/iproduct';
import { Zoom } from '../../directives/zoom';
import { DescriptionPipe } from '../../pipes/description-pipe';
import { FormsModule } from '@angular/forms';
import { ButtonHover } from '../../directives/button-hover';
import { DynamicButton } from '../dynamic-button/dynamic-button';
import { NgClass } from '@angular/common';
import { RouterLink } from '@angular/router';
import { StaticData } from '../../services/static-data';
import { LucideShoppingCart, LucideTrash } from '@lucide/angular';

@Component({
  imports: [
    Zoom,
    DescriptionPipe,
    FormsModule,
    ButtonHover,
    DynamicButton,
    NgClass,
    RouterLink,
    LucideShoppingCart,
    LucideTrash,
  ],
  selector: 'app-products',
  styleUrl: './products.css',
  templateUrl: './products.html',
})
export class Products {
  @Input() filteredProducts: IProduct[] = [];
  staticData = inject(StaticData);

  @Output() productBought = new EventEmitter<{
    price: number;
    quantity: number;
  }>();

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
    this.staticData.deleteProductById(id);
  }
}
