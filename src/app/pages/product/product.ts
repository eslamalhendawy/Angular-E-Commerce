import { Component, OnInit, inject } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { IProduct } from '../../models/iproduct';
import { StaticData } from '../../services/static-data';
import { LucidePencil } from '@lucide/angular';
import { RouterLink } from '@angular/router';

@Component({
  imports: [LucidePencil, RouterLink],
  selector: 'app-product',
  styleUrl: './product.css',
  templateUrl: './product.html',
})
export class Product implements OnInit {
  id: number = 0;
  product: IProduct | null = null;
  private active = inject(ActivatedRoute);
  private staticData = inject(StaticData);

  getId(): number {
    return (this.id = Number(this.active.snapshot.paramMap.get('id')));
  }

  getProductById(id: number) {
    this.product = this.staticData.getProductById(id);
  }
  ngOnInit(): void {
    this.getId();
    if (this.id) {
      this.getProductById(this.id);
    }
  }
}
