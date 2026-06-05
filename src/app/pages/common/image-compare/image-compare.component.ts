import { AfterViewInit, Component, ElementRef, HostListener, Input, OnDestroy, OnInit, ViewChild } from '@angular/core';

@Component({
  selector: 'app-image-compare',
  templateUrl: './image-compare.component.html',
  styleUrls: ['./image-compare.component.scss'],
})
export class ImageCompareComponent implements OnInit,AfterViewInit  {
 
  constructor() {}

  ngOnInit() {
  }
 @Input() before!: string;
  @Input() after!: string;

  @ViewChild('container') container!: ElementRef;
  @ViewChild('afterWrapper') afterWrapper!: ElementRef;
  @ViewChild('slider') slider!: ElementRef;

  isDragging = false;

  current = 50;
  target = 50;

  ngAfterViewInit() {
    this.animate();
  }

  startDrag(e: MouseEvent | TouchEvent) {
    e.preventDefault();
    this.isDragging = true;
  }

  @HostListener('window:mouseup')
  @HostListener('window:touchend')
  stopDrag() {
    this.isDragging = false;
  }

  @HostListener('window:mousemove', ['$event'])
  @HostListener('window:touchmove', ['$event'])
  onMove(e: MouseEvent | TouchEvent) {
    if (!this.isDragging) return;

    const rect = this.container.nativeElement.getBoundingClientRect();

    let clientX = e instanceof MouseEvent
      ? e.clientX
      : e.touches[0].clientX;

    let percent = ((clientX - rect.left) / rect.width) * 100;
    this.target = Math.max(0, Math.min(100, percent));
  }

  animate() {
    requestAnimationFrame(() => this.animate());

    this.current += (this.target - this.current) * 0.1;

    const value = this.current;

    this.slider.nativeElement.style.left = `${value}%`;

    this.afterWrapper.nativeElement.style.clipPath =
      `inset(0 ${100 - value}% 0 0)`;
  }
}