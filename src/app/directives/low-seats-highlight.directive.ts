import { Directive, ElementRef, Input, OnChanges, Renderer2 } from '@angular/core';

@Directive({
  selector: '[appLowSeatsHighlight]',
  standalone: true,
})
export class LowSeatsHighlightDirective implements OnChanges {
  @Input() appLowSeatsHighlight = 0;

  constructor(
    private readonly elementRef: ElementRef,
    private readonly renderer: Renderer2,
  ) {}

  ngOnChanges(): void {
    const isLowSeat = this.appLowSeatsHighlight <= 2;
    this.renderer.setStyle(
      this.elementRef.nativeElement,
      'backgroundColor',
      isLowSeat ? 'rgba(255, 87, 34, 0.12)' : 'transparent',
    );
    this.renderer.setStyle(this.elementRef.nativeElement, 'fontWeight', isLowSeat ? '600' : '400');
  }
}
