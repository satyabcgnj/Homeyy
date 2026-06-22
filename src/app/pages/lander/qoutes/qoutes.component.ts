import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { FormsService } from 'src/app/services/forms.service';

interface FormField {
  label: string;
  key: string;
  placeholder: string;
  type: string;
}

interface Step {
  title: string;
  subtitle?: string;
  type: 'intro' | 'buttons' | 'form' | 'location' | 'contact' | 'success';
  field?: string;
  options?: string[];
  fields?: FormField[];
}

@Component({
  selector: 'app-qoutes',
  templateUrl: './qoutes.component.html',
  styleUrls: ['./qoutes.component.scss']
})
export class QoutesComponent implements OnInit {

  step = 1;
  totalSteps = 1;

  path_name: any;
  imageUrl = '';
  data: any;

  steps: Step[] = [];

  form: any = {
    zip: '',
    projectType: '',
    roofType: '',
    systemType: '',
    homeOwner: '',
    timeline: '',

    firstName: '',
    lastName: '',

    address: '',
    zipcode: '',
    purchaseTimeFrame: '',
    authorized: false,

    phone: '',
    bestTimeToCall: '',
    email: ''
  };
  service_name: any;

  constructor(
    private activatedRoute: ActivatedRoute,
    public formsService: FormsService
  ) { }

  ngOnInit(): void {

    this.path_name = this.activatedRoute.snapshot.paramMap.get('qoute-name');
    this.service_name = this.path_name === 'hvac' ? 'HVAC' : this.path_name;
    this.data = this.formsService.qoutes.find(x => x.path === this.path_name);

    if (this.data) {
      this.imageUrl = this.data.icon;
    }

    this.loadSteps(this.path_name);
  }

  loadSteps(service: string): void {

    const configs: { [key: string]: Step[] } = {

      solar: this.formsService.solar,
      kitchen: this.formsService.kitchen,
      plumbing: this.formsService.plumbing,
      door: this.formsService.door,
      flooring: this.formsService.flooring,
      gutter: this.formsService.gutter,
      fencing: this.formsService.fencing,
      homesecurity: this.formsService.homesecurity,
      roofing: this.formsService.roofing,
      hvac: this.formsService.hvac,
      window: this.formsService.window,
      bathroom: this.formsService.bathroom,
      siding: this.formsService.siding

    };

    this.steps = [

      {
        title: `Get Free Quotes on New, Affordable ${this.service_name}`,
        subtitle:
          `The fastest way to compare ${this.service_name} prices. Get a free quote on new ${this.service_name} for your home.`,
        type: 'intro'
      },

      ...(configs[service] || configs['homesecurity']),

      {
        title: 'What is your name?',
        type: 'form',
        fields: [
          {
            label: 'First Name',
            key: 'firstName',
            placeholder: 'First Name',
            type: 'text'
          },
          {
            label: 'Last Name',
            key: 'lastName',
            placeholder: 'Last Name',
            type: 'text'
          }
        ]
      },

      {
        title: 'Where will this project take place?',
        type: 'location',
        options: [
          'Immediately',
          'Within 1 Month',
          '1-3 Months',
          '3+ Months'
        ],
        fields: [
          {
            label: 'Address',
            key: 'address',
            placeholder: '123 Your Street',
            type: 'text'
          },
        ]
      },

      {
        title: 'Please enter your phone number and email',
        type: 'contact',
        options: [
          'Morning',
          'Afternoon',
          'Evening',
          'Anytime'
        ]
      },

      {
        title: 'Thank you for your application!',
        type: 'success'
      }
    ];

    this.totalSteps = this.steps.length;
  }

  nextStep(): void {

    if (
      this.steps[this.step - 1]?.type === 'intro' &&
      !this.form.zip
    ) {
      return;
    }

    if (this.step < this.totalSteps) {
      this.step++;
    }
  }

  previousStep(): void {

    if (this.step > 1) {
      this.step--;
    }
  }

  selectOption(field: string | undefined, value: string): void {
    if (!field) {
      return;
    }
    this.form[field] = value;
    this.nextStep();
  }

  submitForm(): void {
    // const currentStep =
    //   this.steps[this.step - 1];
    // if (currentStep.type === 'contact') {
    //   if (
    //     !this.form.phone ||
    //     !this.form.email
    //   ) {
    //     alert('Please complete all fields');
    //     return;
    //   }
    // }

    // console.log('FORM DATA', this.form);

    this.nextStep();
  }


}