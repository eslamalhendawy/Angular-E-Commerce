import { HttpClient } from '@angular/common/http';
import { inject, Service } from '@angular/core';
import { Observable } from 'rxjs';
import { IProduct } from '../models/iproduct';

@Service()
export class DynamicData {
  http = inject(HttpClient);
  URL: string = 'http://localhost:2000/products';

  getAllProducts(): Observable<any> {
    return this.http.get<any>(this.URL);
  }

  getProductById(id: number): Observable<IProduct> {
    return this.http.get<IProduct>(`${this.URL}/${id}`);
  }

  deleteProduct(id: number): Observable<void> {
    return this.http.delete<void>(`${this.URL}/${id}`);
  }

  createProduct(product: IProduct): Observable<IProduct> {
    return this.http.post<IProduct>(this.URL, product);
  }

  updateProduct(id: number, product: IProduct): Observable<IProduct> {
    return this.http.put<IProduct>(`${this.URL}/${id}`, product);
  }
}
