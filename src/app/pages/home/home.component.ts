import { AfterViewInit, Component, ElementRef, HostListener, OnInit, QueryList, ViewChild, ViewChildren } from '@angular/core';
import { Router } from '@angular/router';

import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";
gsap.registerPlugin(ScrollTrigger);

@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.scss'],
})
export class HomeComponent implements OnInit, AfterViewInit {
  @ViewChildren('counterEl') counters!: QueryList<ElementRef>;

  features = [
    {
      title: 'Customized Solutions',
      desc: 'We tailor our air conditioning services to fit your specific needs and preferences, ensuring optimal performance and comfort in your home for years to come.',
      icon: '<i class="fa-solid fa-pen-ruler"></i>'
    },
    {
      title: 'Timely Response',
      desc: 'Our team is committed to prompt service, guaranteeing quick responses to your air conditioning issues, minimizing downtime, and restoring your comfort efficiently.',
      icon: '<i class="fa-solid fa-stopwatch"></i>'
    },
    {
      title: 'Quality Products',
      desc: 'We use only high-quality, reliable products and equipment to ensure that your air conditioning system operates efficiently and lasts longer.',
      icon: '<i class="fa-solid fa-award"></i>'
    },
    {
      title: 'Transparent Pricing',
      desc: 'We provide straightforward, upfront pricing with no hidden fees, so you can make informed decisions about your air conditioning services.',
      icon: '<i class="fa-solid fa-hand-holding-dollar"></i>'
    }
  ];

  marquee = [
    { title: 'AC & Heat' },
    { title: 'Bathroom' },
    { title: 'Kitchen' },
    { title: 'Plumbing' },
    { title: 'Window' },
    { title: 'Door' },
    { title: 'Flooring' },
    { title: 'Gutter' },
    { title: 'Fencing' },
    { title: 'Solar' },
    { title: 'Roofing' },
    { title: 'Home Security' },
    { title: 'Siding' }
  ]

  services = [
    { title: 'AC & Heat', path: "hvac", icon: '../../../assets/images/icons/ac.png' },
    { title: 'Bathroom', path: "bathroom", icon: '../../../assets/images/icons/bathroom.png' },
    { title: 'Kitchen', path: "kitchen", icon: '../../../assets/images/icons/kitchen.png' },
    { title: 'Plumbing', path: "plumbing", icon: '../../../assets/images/icons/plumbing.png' },
    { title: 'Window', path: "window", icon: '../../../assets/images/icons/windows.png' },
    { title: 'Door', path: "door", icon: '../../../assets/images/icons/door.png' },
    { title: 'Flooring', path: "flooring", icon: '../../../assets/images/icons/flooring.png' },
    { title: 'Gutter', path: "gutter", icon: '../../../assets/images/icons/gutter.png' },
    { title: 'Fencing', path: "fencing", icon: '../../../assets/images/icons/fencing.png' },
    { title: 'Solar', path: "solar", icon: '../../../assets/images/icons/solar.png' },
    { title: 'Roofing', path: "roofing", icon: '../../../assets/images/icons/roofing.png' },
    { title: 'Home Security', path: "home-security", icon: '../../../assets/images/icons/security.png' },
    { title: 'Siding', path: "siding", icon: '../../../assets/images/icons/siding.png' }
  ];


  constructor(
    public router: Router
  ) {

  }

  ngOnInit(): void {

  }


  ngAfterViewInit() {

    this.text_animation();
    // this.animate();


  }

  text_animation(): void {

    const tl = gsap.timeline();

    tl.from('.tagline', { y: 50, opacity: 0, duration: 0.8, ease: 'power3.out' })
      .from('#hero h1', { y: 60, opacity: 0, duration: 1, ease: 'power3.out' }, "-=0.4")
      .from('#hero h5', { y: 60, opacity: 0, duration: 1, ease: 'power3.out' }, "-=0.5")
      .from('.cta-group', { y: 40, opacity: 0, duration: 0.8, ease: 'power3.out' }, "-=0.5");
  }


  redirect_to(data: any) {
    const Pages = ['roofing', 'hvac', 'window', 'siding', 'bathroom'];
    this.router.navigateByUrl(Pages.includes(data.path) ? `/services-list/${data.path}` : `/services/${data.path}`);
    // this.router.navigateByUrl(`/services-list/${data.path}`);
  }
  // ========================================================

  //  projects = [
  //   {
  //     after: 'https://hadiman-next.vercel.app/images/projects/1-1.jpg',
  //     before: 'https://hadiman-next.vercel.app/images/projects/1-2.jpg',
  //     position: 50
  //   },

  // ];


  //   @ViewChild('container') container!: ElementRef;
  // @ViewChild('afterWrapper') afterWrapper!: ElementRef;
  // @ViewChild('slider') slider!: ElementRef;

  // isDragging = false;

  // // 🔥 Smooth values
  // current = 50;
  // target = 50;

  // startDrag(e: MouseEvent | TouchEvent) {
  //   e.preventDefault();
  //   this.isDragging = true;
  // }

  // @HostListener('window:mouseup')
  // @HostListener('window:touchend')
  // stopDrag() {
  //   this.isDragging = false;
  // }

  // @HostListener('window:mousemove', ['$event'])
  // @HostListener('window:touchmove', ['$event'])
  // onMove(e: MouseEvent | TouchEvent) {
  //   if (!this.isDragging) return;

  //   const rect = this.container.nativeElement.getBoundingClientRect();

  //   let clientX = e instanceof MouseEvent
  //     ? e.clientX
  //     : e.touches[0].clientX;

  //   let percent = ((clientX - rect.left) / rect.width) * 100;
  //   this.target = Math.max(0, Math.min(100, percent));
  // }

  // // 🔥 MAGIC SMOOTH LOOP
  // animate() {
  //   requestAnimationFrame(() => this.animate());

  //   // easing (smooth follow)
  //   this.current += (this.target - this.current) * 0.1;

  //   const value = this.current;

  //   // move slider
  //   this.slider.nativeElement.style.left = `${value}%`;

  //   // reveal image using clip-path (GPU fast)
  //   this.afterWrapper.nativeElement.style.clipPath =
  //     `inset(0 ${100 - value}% 0 0)`;
  // }


  redirect(){
    this.router.navigate(['/']);
  setTimeout(() => {
   this.router.navigate(['/'], { fragment: 'contact' });
  }, 10);
}

 redirect_two(path: any) {
    this.router.navigateByUrl(`${path}`);
  }

}









