import { Component, HostListener, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { CommonService } from 'src/app/services/common.service';

@Component({
  selector: 'com-header',
  templateUrl: './header.component.html',
  styleUrls: ['./header.component.scss']
})
export class HeaderComponent implements OnInit {
  isCollapsed = false;

  navItems = [
    { label: 'Home', link: '/' },
    { label: 'About us', link: '/about-us' },
    { label: 'Services', link: '/services' },
    { label: 'Blog', link: '/blogs' },
    { label: 'Contact Us', link: '/contact-us' }
  ];

  constructor(
    public CF: CommonService,
    public router: Router
  ) {

  }

  ngOnInit(): void {
  }

  toggleNavbar() {
    this.isCollapsed = !this.isCollapsed;
  }

}


