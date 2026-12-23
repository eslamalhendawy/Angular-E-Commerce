import { Component, inject, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { IProduct } from '../../models/iproduct';
import { ICategories } from '../../models/icategories';
import { Products } from '../../components/products/products';
import { TitleCasePipe } from '@angular/common';
import { DynamicButton } from '../../components/dynamic-button/dynamic-button';
import { StaticData } from '../../services/static-data';

@Component({
  selector: 'app-master-products',
  imports: [FormsModule, Products, TitleCasePipe, DynamicButton],
  templateUrl: './master-products.html',
  styleUrl: './master-products.css',
})
export class MasterProducts implements OnInit {
  filteredProducts: IProduct[] = [];
  staticData = inject(StaticData);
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

  toggleDarkMode() {
    this.isDarkMode = !this.isDarkMode;
  }

  // applyFilters() {
  //   this.filteredProducts = this.productList.filter((product) => {
  //     const matchesSearch = product.title.toLowerCase().includes(this.query.trim().toLowerCase());

  //     const matchesCategory =
  //       this.selectedCategory === '' || product.category === this.selectedCategory;

  //     return matchesSearch && matchesCategory;
  //   });

  //   this.applySort();
  // }

  toggleSort() {
    this.sort = this.sort === 'asc' ? 'desc' : 'asc';
    this.applySort();
  }

  applySort() {
    this.filteredProducts = [...this.filteredProducts].sort((a, b) => {
      return this.sort === 'asc' ? a.price - b.price : b.price - a.price;
    });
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
  }
}
