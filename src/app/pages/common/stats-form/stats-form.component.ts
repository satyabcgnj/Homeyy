import { Component, ElementRef, Input, OnDestroy, OnInit } from '@angular/core';

@Component({
  selector: 'stats-form',
  templateUrl: './stats-form.component.html',
  styleUrls: ['./stats-form.component.scss'],
})
export class StatsFormComponent implements OnInit,OnDestroy  {
 @Input() target = 0;
  @Input() duration = 2000; // ms
  @Input() suffix = '';

  value = 0;
  private observer!: IntersectionObserver;
  private animated = false;

  constructor(private el: ElementRef) {}

  ngOnInit() {
    this.initObserver();
  }

  ngOnDestroy() {
    if (this.observer) {
      this.observer.disconnect();
    }
  }

  private initObserver() {
    this.observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting && !this.animated) {
          this.animated = true;
          this.animateCount();
        }
      });
    }, { threshold: 0.4 }); // 40% visible
    this.observer.observe(this.el.nativeElement);
  }

  private animateCount() {
    const start = 0;
    const end = this.target;
    const range = end - start;
    const increment = end > start ? 1 : -1;
    const stepTime = Math.abs(Math.floor(this.duration / range));

    let current = start;
    const timer = setInterval(() => {
      current += increment;
      this.value = current;
      if (current === end) {
        clearInterval(timer);
      }
    }, stepTime);
  }
}