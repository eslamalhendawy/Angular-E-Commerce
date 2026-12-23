import { Component, inject, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { IProduct } from '../../models/iproduct';
import { ICategories } from '../../models/icategories';
import { Products } from '../../components/products/products';
import { TitleCasePipe } from '@angular/common';
import { DynamicButton } from '../../components/dynamic-button/dynamic-button';
import { StaticData } from '../../services/static-data';
import { ProductFiltering } from '../../services/product-filtering';
import { ProductSort } from '../../services/product-sort';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-master-products',
  imports: [FormsModule, Products, TitleCasePipe, DynamicButton, RouterLink],
  templateUrl: './master-products.html',
  styleUrl: './master-products.css',
})
export class MasterProducts implements OnInit {
  filteredProducts: IProduct[] = [];
  staticData = inject(StaticData);
  productSearch = inject(ProductFiltering);
  productSort = inject(ProductSort);
  categories: ICategories[] = [
    { name: 'beauty' },
    { name: 'furniture' },
    { name: 'groceries' },
    { name: 'fragrances' },
  ];

  selectedCategory = 'all';
  query = '';
  sort = 'asc';
  totalPrice = 0;
  isDarkMode: boolean = false;

  applyFilters() {
    this.filteredProducts = this.productSearch.searchProducts(
      this.staticData.getAllProducts(),
      this.query,
      this.selectedCategory,
    );

    this.applySort();
  }

  applySort() {
    this.filteredProducts = this.productSort.sortProducts(this.filteredProducts, this.sort);
  }

  toggleSort() {
    this.sort = this.sort === 'asc' ? 'desc' : 'asc';
    this.applySort();
  }

  calcTotalPrice(price: number, quantity: number) {
    this.totalPrice += price * quantity;
  }

  getProducts() {
    this.filteredProducts = this.staticData.getAllProducts();
  }

  filterProductsByCategory() {
    this.filteredProducts = this.staticData.getProductsByCategory(this.selectedCategory);
  }

  ngOnInit(): void {
    this.getProducts();
    this.applyFilters();
  }
}
