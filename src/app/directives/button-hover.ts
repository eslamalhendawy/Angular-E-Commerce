import { Directive, ElementRef, HostListener, Renderer2 } from '@angular/core';

@Directive({
  selector: '[appButtonHover]',
})
export class ButtonHover {
  constructor(private elemRef: ElementRef, private renderer: Renderer2){
    
  }

  @HostListener("mouseenter") onMouseEnter(){
    this.renderer.addClass(this.elemRef.nativeElement, "bg-gray-700")
  }

  @HostListener("mouseleave") onMouseLeave(){
    this.renderer.removeClass(this.elemRef.nativeElement, "bg-gray-700")
  }
}
