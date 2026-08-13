import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { CommonService } from 'src/app/services/common.service';

@Component({
  selector: 'app-contact-form',
  templateUrl: './contact-form.component.html',
  styleUrls: ['./contact-form.component.scss'],
})
export class ContactFormComponent implements OnInit {

  contact_Form!: FormGroup;
  Submitted = false;

  services = [
    'AC & Heat',
    'Bathroom',
    'Door',
    'Flooring',
    'Fencing',
    'Gutter',
    'Home Security',
    'Kitchen',
    'Plumbing',
    'Roofing',
    'Solar',
    'Siding',
    'Window'
  ];

  constructor(
    private FB: FormBuilder,
    public CF: CommonService
  ) {}

  ngOnInit(): void {
    this.contact_Form = this.FB.group({
      Name: ['', [Validators.required]],
      Mobile: ['', [Validators.required]],
      Email: ['', [Validators.required, Validators.pattern(/^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*([\.]\w{2,3})+$/)]],
      Service: ['', [Validators.required]],
      Address: ['', [Validators.required]],
      Zipcode: ['', [Validators.required]],
      Msg: ['']
    });
  }

  // Errors only surface once the user has tried to submit
  hasError(control: string, error: string): boolean {
    return this.Submitted && !!this.contact_Form.get(control)?.hasError(error);
  }

  Submit() {
    this.Submitted = true;

    if (this.contact_Form.valid) {
      this.Submitted = false;
      this.CF.SwalSuccess('Our representative will reach out to you soon.', 'Thank you');
      this.contact_Form.reset();
    }
  }

}
