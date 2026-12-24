import { Directive, DOCUMENT, inject, input } from '@angular/core';

@Directive({
  selector: 'a[scrollTo]',
  host: {
    '[attr.href]': '"#" + scrollTo()',
    '(click)': 'scroll($event)'
  }
})
export class ScrollToDirective {

  readonly scrollTo = input.required<string>();
  private readonly document = inject(DOCUMENT);

  scroll(event: MouseEvent): void {
    if (event.ctrlKey || event.metaKey || event.shiftKey) {
      return;
    }
    const target = this.document.getElementById(this.scrollTo());
    if (!target) {
      return;
    }
    event.preventDefault();
    const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
    target.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth' });
    target.focus({ preventScroll: true });
    history.replaceState(null, '', `${location.pathname}${location.search}#${this.scrollTo()}`);
  }
}
