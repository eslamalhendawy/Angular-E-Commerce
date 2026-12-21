import { Directive, ElementRef, HostListener } from '@angular/core';

@Directive({
  selector: '[appZoom]',
})
export class Zoom {
  constructor(private elemRef: ElementRef) {
    this.elemRef.nativeElement.style.border = '3px solid red';
  }

  @HostListener('mouseenter') onMouseEnter() {
    this.elemRef.nativeElement.style.border = '3px solid green';
  }

  @HostListener('mouseleave') onMouseLeave() {
    this.elemRef.nativeElement.style.border = '3px solid red';
  }
}
