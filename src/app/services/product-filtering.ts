import { Service } from '@angular/core';
import { IProduct } from '../models/iproduct';

@Service()
export class ProductFiltering {
  searchProducts(products: IProduct[], query: string, category: string): IProduct[] {
    return products.filter((product) => {
      const matchesQuery = product.title.toLowerCase().includes(query.toLowerCase());
      const matchesCategory = category === 'all' || product.category === category;
      return matchesQuery && matchesCategory;
    });
  }
}
