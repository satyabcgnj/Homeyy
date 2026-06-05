import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { ServicesRoutingModule } from './services-routing.module';
import { ServicesComponent } from './services.component';
import { ReactiveFormsModule } from '@angular/forms';
import { ContactFormModule } from '../common/contact-form/contact-form.module';

@NgModule({
  declarations: [
    ServicesComponent
  ],
  imports: [
    CommonModule,
    ServicesRoutingModule,
    ReactiveFormsModule,
    ContactFormModule

  ],
  providers: [],
})
export class ServicesModule { }
