import { Component, Input, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { FormsService } from 'src/app/services/forms.service';

interface FormField {
  label: string;
  key: string;
  placeholder: string;
  inputType: string;
}

interface Step {
  title: string;
  subtitle?: string;
  type: string;
  field?: string;
  optionField?: string;
  options?: string[];
  fields?: FormField[];
}

@Component({
  selector: 'app-services-form',
  templateUrl: './services-form.component.html',
  styleUrls: ['./services-form.component.scss']
})
export class ServicesFormComponent implements OnInit {

  // Service key, e.g. 'roofing' — decides which question steps get inserted
  @Input() quoteSteps = '';

  currentStep = 0;
  steps: Step[] = [];
  form: FormGroup;
  submittedSteps: { [key: number]: boolean } = {};

  // The step currently on screen — the template reads it instead of re-indexing steps[]
  get activeStep(): Step | undefined {
    return this.steps[this.currentStep];
  }

  links = [
    { path: 'hvac', title: 'HVAC Systems' },
    { path: 'bathroom', title: 'Bathroom Remodeling' },
    { path: 'kitchen', title: 'Kitchen Remodeling' },
    { path: 'plumbing', title: 'Plumbing Services' },
    { path: 'window', title: 'Window Installation' },
    { path: 'door', title: 'Door Installation' },
    { path: 'flooring', title: 'Flooring Services' },
    { path: 'gutter', title: 'Gutter Installation' },
    { path: 'fencing', title: 'Fencing Installation' },
    { path: 'solar', title: 'Solar Installation' },
    { path: 'roofing', title: 'Roofing Installation' },
    { path: 'siding', title: 'Siding Installation' },
    { path: 'homesecurity', title: 'Home security systems' },
  ];

  constructor(
    private fb: FormBuilder,
    public formService: FormsService
  ) {
    // Controls shared by every service. The service specific question steps
    // register their own controls in ensureDynamicControls().
    this.form = this.fb.group({
      zipCode: ['', [Validators.required, Validators.pattern(/^\d{5}$/)]],
      firstName: ['', Validators.required],
      lastName: ['', Validators.required],
      address: ['', Validators.required],
      purchaseTimeFrame: [''],
      phone: ['', [Validators.required, Validators.pattern(/^\(?\d{3}\)?[- ]?\d{3}[- ]?\d{4}$/)]],
      bestTimeToCall: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
    });
  }

  ngOnInit(): void {
    this.loadSteps();
  }

  loadSteps(): void {
    const dynamicSteps = this.getDynamicSteps(this.quoteSteps);

    // Falls back to roofing to stay in step with getDynamicSteps()
    const service = this.links.find(link => link.path === this.quoteSteps)
      ?? { path: 'roofing', title: 'Roofing Installation' };

    this.steps = [
      {
        title: `Get Free Quotes on New, Affordable ${service.title}`,
        subtitle: `Enter your details below to compare ${service.title} prices in your city.`,
        type: 'intro'
      },
      ...dynamicSteps,
      {
        title: 'What is your name?',
        type: 'inputs',
        fields: [
          { label: 'First Name', key: 'firstName', placeholder: 'First Name', inputType: 'text' },
          { label: 'Last Name', key: 'lastName', placeholder: 'Last Name', inputType: 'text' }
        ]
      },
      {
        title: 'Where will this project take place?',
        type: 'location',
        optionField: 'purchaseTimeFrame',
        options: ['Immediately', 'Within 1 month', '1-3 months', '3+ months'],
        fields: [
          { label: 'Address', key: 'address', placeholder: '123 Your St.', inputType: 'text' }
        ]
      },
      {
        title: 'Please enter your phone number and email',
        type: 'contact',
        options: ['Morning', 'Afternoon', 'Evening', 'Anytime']
      },
      {
        title: 'Thank you for your application!',
        type: 'success'
      }
    ];

    this.ensureDynamicControls(dynamicSteps);
  }

  getDynamicSteps(service: string): Step[] {
    const configs: { [key: string]: Step[] } = {
      hvac: this.formService.hvac,
      bathroom: this.formService.bathroom,
      kitchen: this.formService.kitchen,
      plumbing: this.formService.plumbing,
      window: this.formService.window,
      door: this.formService.door,
      flooring: this.formService.flooring,
      gutter: this.formService.gutter,
      fencing: this.formService.fencing,
      solar: this.formService.solar,
      roofing: this.formService.roofing,
      siding: this.formService.siding,
      homesecurity: this.formService.homesecurity
    };

    return configs[service] || configs['roofing'];
  }

  ensureDynamicControls(steps: Step[]): void {
    steps.forEach(step => {
      if (step.type === 'buttons' && step.field && !this.form.contains(step.field)) {
        this.form.addControl(step.field, this.fb.control('', Validators.required));
      }
    });
  }

  next(): void {
    this.submittedSteps[this.currentStep] = true;

    if (this.isStepValid(this.steps[this.currentStep]) && this.currentStep < this.steps.length - 1) {
      this.currentStep++;
    }
  }

  previous(): void {
    if (this.currentStep > 0) {
      this.currentStep--;
    }
  }

  // Stores a choice without leaving the step, used by the optional questions
  setValue(field: string, value: string): void {
    const control = this.form.get(field);

    if (control) {
      control.setValue(value);
      control.markAsTouched();
      control.markAsDirty();
    }
  }

  selectOption(field: string | undefined, value: string): void {
    if (!field) {
      return;
    }

    this.setValue(field, value);
    this.next();
  }

  submitForm(): void {
    this.submittedSteps[this.currentStep] = true;

    if (this.isStepValid(this.steps[this.currentStep])) {
      this.currentStep++;
    }
  }

  // Control names the given step is responsible for
  private stepControls(step: Step): string[] {
    switch (step.type) {
      case 'intro':
        return ['zipCode'];

      case 'buttons':
        return step.field ? [step.field] : [];

      case 'inputs':
        return (step.fields || []).map(field => field.key);

      // Purchase time frame is optional, so only the fields are guarded here
      case 'location':
        return (step.fields || []).map(field => field.key);

      case 'contact':
        return ['phone', 'bestTimeToCall', 'email'];

      default:
        return [];
    }
  }

  private isStepValid(step: Step): boolean {
    return this.stepControls(step).every(controlName => {
      const control = this.form.get(controlName);

      if (!control) {
        return true;
      }

      control.markAsTouched();
      control.updateValueAndValidity({ onlySelf: true });

      return control.valid;
    });
  }

  isFieldInvalid(controlName: string): boolean {
    const control = this.form.get(controlName);
    return !!control && control.invalid && (control.touched || control.dirty || this.submittedSteps[this.currentStep]);
  }

}
