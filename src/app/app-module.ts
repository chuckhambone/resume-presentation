import { NgModule, provideBrowserGlobalErrorListeners } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing-module';
import { App } from './app';
import { First } from './first/first';
import { Second } from './second/second';
import { SecondChild1 } from './second-child1/second-child1';
import { SecondChild2 } from './second-child2/second-child2';

@NgModule({
  declarations: [
    App,
    First,
    Second,
    SecondChild1,
    SecondChild2
  ],
  imports: [
    BrowserModule,
    AppRoutingModule
  ],
  providers: [
    provideBrowserGlobalErrorListeners()
  ],
  bootstrap: [App]
})
export class AppModule { }
