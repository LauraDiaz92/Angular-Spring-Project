import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatIconModule } from '@angular/material/icon';
import { MatToolbarModule } from '@angular/material/toolbar';
import { Header } from './header/header';
import { RouterModule } from '@angular/router';
import { DialogConfirmation } from './dialog-confirmation/dialog-confirmation';
import { MAT_DIALOG_DATA, MatDialogModule } from '@angular/material/dialog';
import { MatButtonModule } from '@angular/material/button';



@NgModule({
  declarations: [
    Header,
    DialogConfirmation,
  ],
  imports: [
    CommonModule,
    RouterModule,
    MatIconModule, 
    MatToolbarModule,
    MatDialogModule,
    MatButtonModule,
  ],
  providers: [
  {
    provide: MAT_DIALOG_DATA,
    useValue: {},
  },
],
  exports: [
    Header
  ]
})
export class CoreModule { }
