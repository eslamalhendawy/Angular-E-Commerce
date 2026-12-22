import { Directive, ElementRef, HostListener } from '@angular/core';

@Directive({
  selector: '[appZoom]',
})
export class Zoom {
  constructor(private elemRef: ElementRef) {
    this.elemRef.nativeElement.style.transition = 'transform 0.3s ease';

  }

  @HostListener('mouseenter') onMouseEnter() {
    this.elemRef.nativeElement.style.transform = 'scale(1.2)';
  }

  @HostListener('mouseleave') onMouseLeave() {
    this.elemRef.nativeElement.style.transform = 'scale(1)';
  }
}
