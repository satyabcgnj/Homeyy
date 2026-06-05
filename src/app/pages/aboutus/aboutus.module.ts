import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { AboutusRoutingModule } from './aboutus-routing.module';
import { AboutusComponent } from './aboutus.component';
import { ReactiveFormsModule } from '@angular/forms';
import { ContactFormModule } from '../common/contact-form/contact-form.module';
import { StatsFormModule } from '../common/stats-form/stats-form.module';

@NgModule({
  declarations: [
    AboutusComponent
  ],
  imports: [
    CommonModule,
    AboutusRoutingModule,
    ReactiveFormsModule,
    ContactFormModule,
    StatsFormModule

  ],
  providers: [],
})
export class AboutusModule { }
