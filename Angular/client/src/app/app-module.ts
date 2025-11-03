import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing-module';
import { App } from './app';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { CoreModule } from './core/core-module';
import { CategoryModule } from './category/category-module';
import { AuthorModule } from './author/author-module';
import { GameModule } from './game/game-module';
import { ClientModule } from './client/client-module';
import { LoanModule } from './loan/loan-module';

@NgModule({
    declarations: [
        App
    ],
    imports: [
        BrowserModule,
        AppRoutingModule,
        BrowserAnimationsModule,
        CoreModule,
        CategoryModule,
        AuthorModule,
        GameModule,
        ClientModule,
        LoanModule,
        
    ],
    providers: [],
    bootstrap: [App]
})
export class AppModule { }
