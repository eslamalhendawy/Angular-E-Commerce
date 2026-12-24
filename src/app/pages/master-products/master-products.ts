import { ChangeDetectorRef, Component, inject, OnDestroy, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { IProduct } from '../../models/iproduct';
import { ICategories } from '../../models/icategories';
import { Products } from '../../components/products/products';
import { TitleCasePipe } from '@angular/common';
import { ProductFiltering } from '../../services/product-filtering';
import { ProductSort } from '../../services/product-sort';
import { RouterLink } from '@angular/router';
import { Subscription } from 'rxjs';
import { DynamicData } from '../../services/dynamic-data';

@Component({
  selector: 'app-master-products',
  imports: [FormsModule, Products, TitleCasePipe, RouterLink],
  templateUrl: './master-products.html',
  styleUrl: './master-products.css',
})
export class MasterProducts implements OnInit, OnDestroy {
  products: IProduct[] = [];
  filteredProducts: IProduct[] = [];

  dynamicData = inject(DynamicData);
  productSearch = inject(ProductFiltering);
  productSort = inject(ProductSort);
  private cdr = inject(ChangeDetectorRef);

  subscription!: Subscription;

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
  isDarkMode = false;

  getProducts() {
    this.subscription = this.dynamicData.getAllProducts().subscribe({
      next: (products) => {
        this.products = products;
        this.applyFilters();
        this.cdr.detectChanges();
      },
      error: (error) => {
        console.error('Error fetching products:', error);
      },
    });
  }

  applyFilters() {
    this.filteredProducts = this.productSearch.searchProducts(
      this.products,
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

  onProductDeleted(id: number) {
    this.products = this.products.filter((product) => product.id !== id);
    this.applyFilters();
    this.cdr.detectChanges();
  }

  filterProductsByCategory() {
    this.applyFilters();
  }

  ngOnInit(): void {
    this.getProducts();
  }

  ngOnDestroy(): void {
    this.subscription?.unsubscribe();
  }
}
