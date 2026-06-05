import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { QoutesRoutingModule } from './qoutes-routing.module';
import { QoutesComponent } from './qoutes.component';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';

@NgModule({
  declarations: [
    QoutesComponent
  ],
  imports: [
    CommonModule,
    QoutesRoutingModule,
    FormsModule,
    ReactiveFormsModule,
  ],
  providers: [],
})
export class QoutesModule { }
