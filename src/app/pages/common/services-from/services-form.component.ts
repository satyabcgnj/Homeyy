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

  @Input() quoteSteps: any[] = [];
  currentStep = 0;
  steps: Step[] = [];
  form: FormGroup;
  submittedSteps: { [key: number]: boolean } = {};

  constructor(
    private fb: FormBuilder,
    public formService: FormsService
  ) {
    this.form = this.fb.group({
      zipCode: ['', [Validators.required, Validators.pattern(/^\d{5}$/)]],
      projectType: ['', Validators.required],
      roofType: ['', Validators.required],
      homeOwner: ['', Validators.required],
      bathrooms: ['', Validators.required],
      windowCount: ['', Validators.required],
      address: ['', Validators.required],
      purchaseTimeFrame: ['', Validators.required],
      authorized: [false, Validators.requiredTrue],
      phone: ['', [Validators.required, Validators.pattern(/^\(?\d{3}\)?[- ]?\d{3}[- ]?\d{4}$/)]],
      bestTimeToCall: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      firstName: ['', Validators.required],
      lastName: ['', Validators.required],
    });
  }

  ngOnInit(): void {
    this.loadSteps(this.quoteSteps);
  }

  loadSteps(service: any): void {
    const dynamicSteps = this.getDynamicSteps(service);
    this.steps = [
      {
        title: `Get Free Quotes on New, Affordable ${this.quoteSteps}`,
        subtitle: `The fastest way to compare ${this.quoteSteps} prices. Get a free quote on new ${this.quoteSteps} for your home.`,
        type: 'intro'
      },
      ...dynamicSteps,
      {
        title: 'What is your name?',
        type: 'inputs',
        fields: [
          {
            label: 'First Name',
            key: 'firstName',
            placeholder: 'First Name',
            inputType: 'text'
          },
          {
            label: 'Last Name',
            key: 'lastName',
            placeholder: 'Last Name',
            inputType: 'text'
          }
        ]
      },
      {
        title: 'Where will this project take place?',
        type: 'location',
        optionField: 'purchaseTimeFrame',
        options: [
          'Immediately',
          'Within 1 month',
          '1-3 months',
          '3+ months'
        ],
        fields: [
          {
            label: 'Address',
            key: 'address',
            placeholder: '123 Your St.',
            inputType: 'text'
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

    this.ensureDynamicControls(dynamicSteps);
  }

  getDynamicSteps(service: string): Step[] {

    const configs: { [key: string]: Step[] } = {
      roofing:this.formService.roofing,
      bathroom:this.formService.bathroom,
      window:this.formService.window,
      hvac:this.formService.hvac,
      siding:this.formService.siding,
      kitchen:this.formService.kitchen,
      plumbing:this.formService.plumbing,
      door:this.formService.door,
      flooring:this.formService.flooring,
      gutter:this.formService.gutter,
      fencing:this.formService.fencing,
      solar:this.formService.solar,
      homesecurity:this.formService.homesecurity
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
    const step = this.steps[this.currentStep];
    this.submittedSteps[this.currentStep] = true;

    if (this.isStepValid(step) && this.currentStep < this.steps.length - 1) {
      this.currentStep++;
    }
  }

  previous(): void {
    if (this.currentStep > 0) {
      this.currentStep--;
    }
  }

  selectOption(field: string | undefined, value: string): void {
    if (!field) {
      return;
    }

    const control = this.form.get(field);
    if (control) {
      control.setValue(value);
      control.markAsTouched();
      control.markAsDirty();
    }

    this.submittedSteps[this.currentStep] = true;

    if (this.isStepValid(this.steps[this.currentStep]) && this.currentStep < this.steps.length - 1) {
      this.currentStep++;
    }
  }

  submitForm(): void {
    this.submittedSteps[this.currentStep] = true;

    if (this.isStepValid(this.steps[this.currentStep])) {
      this.currentStep++;
    }
  }

  isStepValid(step: Step): boolean {
    const controlsToValidate: string[] = [];

    if (step.type === 'intro') {
      controlsToValidate.push('zipCode');
    }

    if (step.type === 'buttons') {
      if (step.field) {
        controlsToValidate.push(step.field);
      }
    }

    if (step.type === 'inputs') {
      step.fields?.forEach(field => controlsToValidate.push(field.key));
    }

    if (step.type === 'location') {
      step.fields?.forEach(field => controlsToValidate.push(field.key));
      if (step.optionField) {
        controlsToValidate.push(step.optionField);
      }
      controlsToValidate.push('authorized');
    }

    if (step.type === 'contact') {
      controlsToValidate.push('phone', 'bestTimeToCall', 'email');
    }

    return controlsToValidate.every(controlName => {
      const control = this.form.get(controlName);
      if (!control) {
        return true;
      }
      control.markAsTouched();
      control.updateValueAndValidity({ onlySelf: true });
      return control.valid;
    });
  }

  getControl(controlName: string) {
    return this.form.get(controlName);
  }

  isFieldInvalid(controlName: string): boolean {
    const control = this.getControl(controlName);
    return !!control && control.invalid && (control.touched || control.dirty || this.submittedSteps[this.currentStep]);
  }

}