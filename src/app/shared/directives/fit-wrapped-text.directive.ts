import { AfterViewInit, Directive, ElementRef, NgZone, OnDestroy } from '@angular/core';

// Shrinks a box to the width of its widest line of text once that text wraps.
//
// CSS sizes a wrapped inline-level box to the space it was offered, not to the
// lines it ended up with, so a pill whose text breaks onto a second line keeps
// a band of empty background beside the shorter line — sometimes most of the
// row. Nothing in CSS can measure the lines back, so this does: it reads where
// the text actually landed and sets the width to fit, then lets go again
// whenever the space or the text changes so the browser can reflow it fresh.
@Directive({
    selector: '[appFitWrappedText]',
    standalone: false
})
export class FitWrappedTextDirective implements AfterViewInit, OnDestroy {

  private resizeObserver?: ResizeObserver;
  private mutationObserver?: MutationObserver;
  private frame = 0;
  private lastAvailableWidth = -1;

  constructor(
    private el: ElementRef<HTMLElement>,
    private zone: NgZone
  ) {}

  ngAfterViewInit(): void {
    if(typeof ResizeObserver === 'undefined'){
      return;
    }

    const host = this.el.nativeElement;
    const container = host.parentElement ?? host;

    this.zone.runOutsideAngular(() => {
      // The container rather than the box itself, so setting the box's width
      // here can never set this off again.
      this.resizeObserver = new ResizeObserver(() => {
        const available = container.clientWidth;
        if(available !== this.lastAvailableWidth){
          this.lastAvailableWidth = available;
          this.schedule();
        }
      });
      this.resizeObserver.observe(container);

      // The amount changes in place when the servings are scaled.
      this.mutationObserver = new MutationObserver(() => this.schedule());
      this.mutationObserver.observe(host, { childList: true, subtree: true, characterData: true });

      // Lines measured in the fallback font are the wrong length.
      document.fonts?.ready.then(() => this.schedule());
    });
  }

  ngOnDestroy(): void {
    this.resizeObserver?.disconnect();
    this.mutationObserver?.disconnect();
    cancelAnimationFrame(this.frame);
  }

  private schedule(): void {
    cancelAnimationFrame(this.frame);
    this.frame = requestAnimationFrame(() => this.fit());
  }

  private fit(): void {
    const host = this.el.nativeElement;
    host.style.width = '';

    const range = document.createRange();
    range.selectNodeContents(host);
    let left = Infinity;
    let right = -Infinity;
    for(const rect of Array.from(range.getClientRects())){
      if(rect.width > 0){
        left = Math.min(left, rect.left);
        right = Math.max(right, rect.right);
      }
    }
    if(right <= left){
      return;
    }

    const style = getComputedStyle(host);
    const frame = ['paddingLeft', 'paddingRight', 'borderLeftWidth', 'borderRightWidth']
      .reduce((sum, prop) => sum + (parseFloat(style[prop as any]) || 0), 0);
    // A pixel spare so rounding can never push the last word onto a new line.
    const fitted = Math.ceil(right - left) + frame + 1;
    const natural = host.getBoundingClientRect();

    // A single line already fits itself; only a wrapped one has room to give.
    if(fitted >= natural.width - 0.5){
      return;
    }

    host.style.width = `${fitted}px`;

    // Belt and braces: if the narrower box broke the text differently, put it back.
    if(host.getBoundingClientRect().height > natural.height + 0.5){
      host.style.width = '';
    }
  }
}
