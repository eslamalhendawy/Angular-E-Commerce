import { Service } from '@angular/core';
import { IProduct } from '../models/iproduct';

@Service()
export class ProductSort {
  sortProducts(products: IProduct[], sort: string): IProduct[] {
    return [...products].sort((a, b) => {
      return sort === 'asc' ? a.price - b.price : b.price - a.price;
    });
  }
}
