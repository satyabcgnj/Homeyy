import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-services',
  templateUrl: './services.component.html',
  styleUrls: ['./services.component.scss'],
})
export class ServicesComponent implements OnInit {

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


  redirect_to(data: any) {
    const Pages = ['roofing', 'hvac', 'window', 'siding', 'bathroom'];
     this.router.navigateByUrl(Pages.includes(data.path)? `/services-list/${data.path}`: `/services/${data.path}`
  );
  }

}










