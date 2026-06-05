import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-qoutes',
  templateUrl: './qoutes.component.html',
  styleUrls: ['./qoutes.component.scss'],
})
export class QoutesComponent implements OnInit {
  step = 1;
  totalSteps = 8;

  form: any = {
    zip: '',
    service: '',
    timeline: '',
    serivce_one: '',
    service_two: '',
    firstName: '',
    lastName: '',
    address: '',
    zipcode: '',
    email: ''
  };

  qoutes = [
    { title: 'AC & Heat', path: "hvac", icon: '../../../../assets/images/services/hvac.jpg' },
    { title: 'Bathroom', path: "bathroom", icon: '../../../../assets/images/services/bathroom.jpg' },
    { title: 'Kitchen', path: "kitchen", icon: '../../../../assets/images/services/kitchen.jpg' },
    { title: 'Plumbing', path: "plumbing", icon: '../../../../assets/images/services/plumbing.jpg' },
    { title: 'Window', path: "window", icon: '../../../../assets/images/services/windows.webp' },
    { title: 'Door', path: "door", icon: '../../../../assets/images/services/door.jpg' },
    { title: 'Flooring', path: "flooring", icon: '../../../../assets/images/services/flooring.jpg' },
    { title: 'Gutter', path: "gutter", icon: '../../../../assets/images/services/gutter.jpg' },
    { title: 'Fencing', path: "fencing", icon: '../../../../assets/images/services/fencing.jpg' },
    { title: 'Solar', path: "solar", icon: '../../../../assets/images/services/solar.jpg' },
    { title: 'Roofing', path: "roofing", icon: '../../../../assets/images/services/roofing.webp' },
    { title: 'Home Security', path: "home-security", icon: '../../../../assets/images/services/security.jpg' },
    { title: 'Siding', path: "siding", icon: '../../../../assets/images/services/siding.jpg' }
  ]
  path_name: any;
  data: any;
  imageUrl: string;

  constructor(
    private ActivateRoute: ActivatedRoute,
  ) {
    this.path_name = this.ActivateRoute.snapshot.paramMap.get('qoute-name');

    this.data=this.qoutes.filter((s:any)=>s.path===this.path_name);
    this.imageUrl=this.data[0].icon;
    console.log(this.imageUrl);
  }

  ngOnInit(): void {

  }


  nextStep() {
    if (this.step === 1 && !this.form.zip) return;
    this.step++;
  }

  select(val: string) {
    if (this.step === 2) this.form.service = val;
    if (this.step === 3) this.form.timeline = val;
    if (this.step === 4) this.form.timeline = val;
    if (this.step === 5) this.form.timeline = val;

    this.nextStep();
  }

  reset() {
    this.step = 1;
    this.form = {
      zip: '',
      service: '',
      timeline: '',
      serivce_one: '',
      service_two: '',
      firstName: '',
      lastName: '',
      address: '',
      zipcode: '',
      email: ''
    };
  }

  submitForm() {
    if (!this.form.firstName || !this.form.lastName) {
      alert('Please fill all fields');
      return;
    }

    console.log('Final Data:', this.form);

    this.step = 7; // optional thank you step
  }


  submit_Form() {
    if (!this.form.address || !this.form.zipcode || !this.form.email) {
      alert('Please fill all fields');
      return;
    }

    console.log('Final Data:', this.form);

    this.step = 8;
  }


}









