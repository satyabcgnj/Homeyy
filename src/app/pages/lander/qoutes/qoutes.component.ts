import { Component, OnInit } from '@angular/core';
import { AbstractControl, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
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
  type: 'intro' | 'buttons' | 'form' | 'location' | 'contact';
  field?: string;
  options?: string[];
  fields?: FormField[];
}

interface HowItWorksCard {
  number: string;
  icon: string;
  alt: string;
  text: string;
}

@Component({
  selector: 'app-qoutes',
  templateUrl: './qoutes.component.html',
  styleUrls: ['./qoutes.component.scss']
})
export class QoutesComponent implements OnInit {

  step = 1;
  totalSteps = 1;

  path_name = '';
  service_name = '';
  imageUrl = '';

  quoteForm!: FormGroup;
  howItWorks: HowItWorksCard[] = [];

  private steps: Step[] = [];

  // Labels used to build the error messages
  private labels: { [key: string]: string } = {
    zip: 'Zip code',
    firstName: 'First name',
    lastName: 'Last name',
    address: 'Address',
    phone: 'Mobile number',
    bestTimeToCall: 'Best time to call',
    email: 'Email address'
  };

  // Overrides for messages the generic text does not describe well
  private customMessages: { [key: string]: { [error: string]: string } } = {
    zip: {
      pattern: 'Enter a valid US zip code (e.g. 33021 or 33021-1234)'
    },
    firstName: {
      pattern: 'First name can only contain letters, spaces, hyphens and apostrophes'
    },
    lastName: {
      pattern: 'Last name can only contain letters, spaces, hyphens and apostrophes'
    },
    phone: {
      pattern: 'Enter a valid 10 digit US mobile number'
    },
    bestTimeToCall: {
      required: 'Please select the best time to call'
    },
    email: {
      pattern: 'Enter a valid email address'
    }
  };

  constructor(
    private activatedRoute: ActivatedRoute,
    private router: Router,
    private fb: FormBuilder,
    private formsService: FormsService
  ) { }

  ngOnInit(): void {

    this.path_name = this.activatedRoute.snapshot.paramMap.get('qoute-name') ?? '';
    this.service_name = this.path_name === 'hvac' ? 'HVAC' : this.path_name;
    this.imageUrl = this.formsService.qoutes.find(x => x.path === this.path_name)?.icon ?? '';

    this.buildHowItWorks();
    this.loadSteps(this.path_name);
    this.buildForm();
  }

  // The step currently on screen — the template reads it instead of re-indexing steps[]
  get activeStep(): Step | undefined {
    return this.steps[this.step - 1];
  }

  // Built once service_name is known so the copy names the service being quoted
  private buildHowItWorks(): void {

    const service = this.service_name;

    this.howItWorks = [
      {
        number: '01',
        icon: 'assets/images/icons/form.svg',
        alt: 'Form',
        text: `Answer a few simple questions regarding your new ${service} requirements`
      },
      {
        number: '02',
        icon: 'assets/images/icons/contact.svg',
        alt: 'Contact',
        text: `Fill in your contact details so we can match you with the best ${service} pros in your area`
      },
      {
        number: '03',
        icon: 'assets/images/icons/check-list.svg',
        alt: 'Quote',
        text: `Receive up to 4 free, no obligation quotes from local ${service} experts`
      }
    ];
  }

  private loadSteps(service: string): void {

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
          { label: 'First Name', key: 'firstName', placeholder: 'First Name', type: 'text' },
          { label: 'Last Name', key: 'lastName', placeholder: 'Last Name', type: 'text' }
        ]
      },

      {
        title: 'Where will this project take place?',
        type: 'location',
        options: ['Immediately', 'Within 1 Month', '1-3 Months', '3+ Months'],
        fields: [
          { label: 'Address', key: 'address', placeholder: '123 Your Street', type: 'text' }
        ]
      },

      {
        title: 'Please enter your phone number and email',
        type: 'contact',
        options: ['Morning', 'Afternoon', 'Evening', 'Anytime']
      }
    ];

    this.totalSteps = this.steps.length;
  }

  private buildForm(): void {

    const nameRules = [
      Validators.required,
      Validators.minLength(2),
      Validators.maxLength(30),
      Validators.pattern(/^[A-Za-z][A-Za-z '-]*$/)
    ];

    const controls: { [key: string]: any } = {

      zip: ['', [
        Validators.required,
        Validators.pattern(/^\d{5}(-\d{4})?$/)
      ]],

      firstName: ['', nameRules],
      lastName: ['', nameRules],

      address: ['', [
        Validators.required,
        Validators.minLength(5),
        Validators.maxLength(100)
      ]],

      purchaseTimeFrame: [''],

      phone: ['', [
        Validators.required,
        Validators.pattern(/^\(?\d{3}\)?[\s.-]?\d{3}[\s.-]?\d{4}$/)
      ]],

      bestTimeToCall: ['', Validators.required],

      email: ['', [
        Validators.required,
        Validators.email,
        Validators.pattern(/^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$/)
      ]]
    };

    // The question steps are service specific, so their controls are added on the fly
    this.steps.forEach(step => {

      if (step.type === 'buttons' && step.field && !controls[step.field]) {
        controls[step.field] = ['', Validators.required];
      }

      (step.fields || []).forEach(field => {
        if (!controls[field.key]) {
          controls[field.key] = ['', Validators.required];
        }
      });
    });

    this.quoteForm = this.fb.group(controls);
  }

  // Control names that belong to the given step
  private stepControls(step: number): string[] {

    const current = this.steps[step - 1];

    switch (current?.type) {

      case 'intro':
        return ['zip'];

      case 'buttons':
        return current.field ? [current.field] : [];

      // Purchase time frame is optional, so the location step only guards its fields
      case 'form':
      case 'location':
        return (current.fields || []).map(field => field.key);

      case 'contact':
        return ['phone', 'bestTimeToCall', 'email'];

      default:
        return [];
    }
  }

  private stepAbstractControls(step: number): AbstractControl[] {
    return this.stepControls(step)
      .map(name => this.quoteForm.get(name))
      .filter((control): control is AbstractControl => !!control);
  }

  private validateStep(step: number): boolean {

    const controls = this.stepAbstractControls(step);

    controls.forEach(control => {
      control.markAsTouched();
      control.updateValueAndValidity({ onlySelf: true });
    });

    return controls.every(control => control.valid);
  }

  private control(name: string): AbstractControl | null {
    return this.quoteForm?.get(name) ?? null;
  }

  isInvalid(name: string): boolean {
    const control = this.control(name);
    return !!control && control.invalid && (control.touched || control.dirty);
  }

  getError(name: string, label?: string): string {

    const control = this.control(name);

    if (!control?.errors || !(control.touched || control.dirty)) {
      return '';
    }

    const errors = control.errors;
    const title = label || this.labels[name] || 'This field';
    const custom = this.customMessages[name] || {};

    if (errors['required']) {
      return custom['required'] || `${title} is required`;
    }

    if (errors['minlength']) {
      return custom['minlength'] || `${title} must be at least ${errors['minlength'].requiredLength} characters`;
    }

    if (errors['maxlength']) {
      return custom['maxlength'] || `${title} cannot be longer than ${errors['maxlength'].requiredLength} characters`;
    }

    if (errors['email'] || errors['pattern']) {
      return custom['pattern'] || `Enter a valid ${title.toLowerCase()}`;
    }

    return `${title} is not valid`;
  }

  nextStep(): void {

    if (this.validateStep(this.step) && this.step < this.totalSteps) {
      this.step++;
    }
  }

  previousStep(): void {

    if (this.step > 1) {
      this.step--;
    }
  }

  setValue(field: string, value: any): void {

    const control = this.control(field);

    if (control) {
      control.setValue(value);
      control.markAsTouched();
    }
  }

  selectOption(field: string | undefined, value: string): void {

    if (!field) {
      return;
    }

    this.setValue(field, value);
    this.nextStep();
  }

  // First step that still holds an invalid control, used when the form is submitted
  private firstInvalidStep(): number {

    for (let step = 1; step <= this.totalSteps; step++) {
      if (this.stepAbstractControls(step).some(control => control.invalid)) {
        return step;
      }
    }

    return 0;
  }

  submitForm(): void {

    this.quoteForm.markAllAsTouched();

    if (this.quoteForm.invalid) {

      const invalidStep = this.firstInvalidStep();

      if (invalidStep) {
        this.step = invalidStep;
      }

      return;
    }

    this.router.navigate(['/', this.path_name, 'thank-you']);
  }

}
