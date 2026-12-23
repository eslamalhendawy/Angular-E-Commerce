import { TestBed } from '@angular/core/testing';
import { ProductSort } from './product-sort';

describe('ProductSort', () => {
  let service: ProductSort;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(ProductSort);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
