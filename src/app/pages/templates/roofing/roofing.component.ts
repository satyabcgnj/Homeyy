import { AfterViewInit, Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';

import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";
import { DataService } from 'src/app/services/data.service';
gsap.registerPlugin(ScrollTrigger);

@Component({
  selector: 'app-roofing',
  templateUrl: './roofing.component.html',
  styleUrls: ['./roofing.component.scss'],
})
export class RoofingComponent implements OnInit, AfterViewInit {
  path_name: any;
  heroData: any;
  features: any;
  aboutData: any;
  statsData: any;
  servicesData: any;
  marqueeData: any;
  sliderData: any;
  comparisonData: any;
  testimonialData: any;

  currentIndex = 0;
  interval: any;
  slidercurrentIndex = 0;
  sliderInterval: any;

  quoteSteps:any;


  constructor(
    public router: Router,
    private ActivateRoute: ActivatedRoute,
    public Serv_list: DataService,
  ) {
    const path_name = this.ActivateRoute.snapshot.paramMap.get('page-name');
    this.path_name = path_name==='home-security' ? 'homesecurity' : path_name;

    this.quoteSteps=this.path_name;
  }

  ngOnInit(): void {
    this.heroData = this.Serv_list.heroContent[this.path_name];
    this.features = this.Serv_list.features;
    this.aboutData = this.Serv_list.aboutContent[this.path_name];
    this.statsData = this.Serv_list.statsContent[this.path_name];
    this.servicesData = this.Serv_list.servicesContent[this.path_name];
    this.marqueeData = this.Serv_list.marqueeContent[this.path_name];
    this.sliderData = this.Serv_list.sliderContent[this.path_name];
    this.comparisonData = this.Serv_list.comparisonContent[this.path_name];
    this.testimonialData = this.Serv_list.testimonialContent[this.path_name];

    this.interval = setInterval(() => {
      this.slidercurrentIndex =
        (this.slidercurrentIndex + 1) % this.testimonialData.reviews.length;
    }, 4000);


    this.sliderInterval = setInterval(() => {
      this.currentIndex++;
      if (this.currentIndex > this.sliderData.services.length - 4) {
        this.currentIndex = 0;
      }
    }, 4000);
  }

  ngOnDestroy(): void {
    clearInterval(this.interval);
    clearInterval(this.sliderInterval);
  }

  ngAfterViewInit() {
    this.text_animation();
    this.About_Animation();
    this.initServicesAnimation();
  }

  redirect_two(path: any) {
    this.router.navigateByUrl(`${path}`);
  }

  redirect() {
    this.router.navigate([this.router.url]);
    setTimeout(() => {
      this.router.navigate([this.router.url], { fragment: 'contact' });
    }, 10);
  }


  // *\---------------- Text animation -----------------\*

  text_animation(): void {
    const tl = gsap.timeline();
    tl.from('.tagline', { y: 50, opacity: 0, duration: 0.8, ease: 'power3.out' })
      .from('#hero h1', { y: 60, opacity: 0, duration: 1, ease: 'power3.out' }, "-=0.4")
      .from('#hero h5', { y: 60, opacity: 0, duration: 1, ease: 'power3.out' }, "-=0.5")
      .from('.cta-group', { y: 40, opacity: 0, duration: 0.8, ease: 'power3.out' }, "-=0.5")
      .from('.hero-quote-card', { x: 70, opacity: 0, duration: 0.8, ease: 'power3.out' }, "-=0.5");
  }

  // *\----------------  About  animation -----------------\*

  About_Animation() {
    const tl = gsap.timeline({
      scrollTrigger: { trigger: '#about-us', start: 'top 70%', toggleActions: 'play none none none' }
    });

    tl.from('#about-us .section-header', { y: 60, opacity: 0, duration: 0.8 })
      .from('#about-us .about-image', { x: -100, opacity: 0, duration: 1 }, '-=0.4')
      .from('#about-us .feature-box', { x: 100, opacity: 0, stagger: 0.2, duration: 0.8 }, '-=0.6')
      .from('#about-us .bottom-section', { x: 100, opacity: 0, stagger: 0.2, duration: 0.8 }, '-=0.8');
  }

  initServicesAnimation() {
    const tl = gsap.timeline({
      scrollTrigger: { trigger: '#services', start: 'top 75%', end: 'bottom 20%', toggleActions: 'play none none none' }
    });

    tl.from('#services .left-content', { x: -100, opacity: 0, duration: 1, ease: 'power3.out' })
      .from('#services .right-content', { x: 100, opacity: 0, duration: 1, ease: 'power3.out' }, '-=0.7')
  }


}


