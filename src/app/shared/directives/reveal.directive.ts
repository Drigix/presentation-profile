import { afterNextRender, DestroyRef, Directive, ElementRef, inject } from '@angular/core';

@Directive({
  selector: '[reveal]',
  host: { class: 'reveal' }
})
export class RevealDirective {

  constructor() {
    const element = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
    const destroyRef = inject(DestroyRef);

    afterNextRender(() => {
      const observer = new IntersectionObserver(([entry]) => {
        if (entry.isIntersecting || entry.boundingClientRect.top < 0) {
          element.classList.add('is-in');
          observer.disconnect();
        }
      }, { rootMargin: '0px 0px -8% 0px' });
      observer.observe(element);
      destroyRef.onDestroy(() => observer.disconnect());
    });
  }
}
