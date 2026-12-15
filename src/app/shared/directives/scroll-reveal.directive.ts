import { AfterViewInit, Directive, ElementRef, OnDestroy } from '@angular/core';

@Directive({
  selector: '[appScrollReveal]',
  standalone: true,
})
export class ScrollRevealDirective implements AfterViewInit, OnDestroy {
  private observer?: IntersectionObserver;

  private readonly selectors = [
    '[data-reveal]',
    'section h1',
    'section h2',
    'section h3',
    'section .section-label',
    'section .section-description',
    'section p',
    'section article',
    'section .experience-meta',
    'section .experience-content',
    'section .responsibilities li',
    'section .experience-technologies .technology-item',
    'section .skill-category',
    'section .skill-item',
    'section .form-field',
    'section .form-heading',
    'section .contact-email',
    '.footer-content > *',
  ].join(',');

  constructor(private readonly elementRef: ElementRef<HTMLElement>) {}

  ngAfterViewInit(): void {
    const elements = Array.from(
      this.elementRef.nativeElement.querySelectorAll<HTMLElement>(
        this.selectors,
      ),
    );

    if (!elements.length) return;

    if (
      typeof IntersectionObserver === 'undefined' ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      elements.forEach((element) => {
        element.classList.add('scroll-reveal', 'is-visible');
      });
      return;
    }

    this.observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const element = entry.target as HTMLElement;

          if (entry.isIntersecting) {
            element.classList.add('is-visible');
          } else {
            element.classList.remove('is-visible');
          }
        });
      },
      {
        threshold: 0.12,
        rootMargin: '0px 0px -45px 0px',
      },
    );

    elements.forEach((element, index) => {
      element.classList.add('scroll-reveal');

      if (
        element.matches(
          'h1, h2, h3, .section-label, .section-description, section p',
        )
      ) {
        element.classList.add('text-reveal');
      }

      const delay = Math.min((index % 5) * 75, 300);
      element.style.setProperty('--reveal-delay', `${delay}ms`);

      this.observer?.observe(element);
    });
  }

  ngOnDestroy(): void {
    this.observer?.disconnect();
  }
}
