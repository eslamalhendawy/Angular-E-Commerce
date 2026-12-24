import { Component, OnInit, inject, ChangeDetectorRef } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { IProduct } from '../../models/iproduct';
import { DynamicData } from '../../services/dynamic-data';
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
  private dynamicData = inject(DynamicData);
  cdr = inject(ChangeDetectorRef);

  getId(): number {
    return (this.id = Number(this.active.snapshot.paramMap.get('id')));
  }

  getProductById(id: number) {
    this.dynamicData.getProductById(this.id).subscribe({
      next: (p) => {
        this.product = { ...p };
        this.cdr.detectChanges();
      },
      error: (err) => console.error(err),
    });
  }
  ngOnInit(): void {
    this.getId();
    if (this.id) {
      this.getProductById(this.id);
    }
  }
}
