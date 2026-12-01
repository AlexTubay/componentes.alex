import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ComponentsModule } from '../../components/components-module';
import { IonicModule } from '@ionic/angular/lazy';

import { InputPageRoutingModule } from './input-routing.module';

import { InputPage } from './input.page';

@NgModule({
  imports: [
     CommonModule,
    FormsModule,
    IonicModule,
    InputPageRoutingModule,
    ComponentsModule
  ],
  declarations: [InputPage]
})
export class InputPageModule {}
