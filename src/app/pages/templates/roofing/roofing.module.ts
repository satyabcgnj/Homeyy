import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { RoofingRoutingModule } from './roofing-routing.module';
import { RoofingComponent } from './roofing.component';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { StatsFormModule } from '../../common/stats-form/stats-form.module';
import { ContactFormModule } from '../../common/contact-form/contact-form.module';
import { CarouselModule } from 'ngx-owl-carousel-o';
import { ServicesFormModule } from '../../common/services-from/services-form.module';

@NgModule({
  declarations: [
    RoofingComponent
  ],
  imports: [
    CommonModule,
    RoofingRoutingModule,
    FormsModule,
    CarouselModule,
    ReactiveFormsModule,
    StatsFormModule,
    ContactFormModule,
    ServicesFormModule
  ],
  providers: [],
})
export class RoofingModule { }
