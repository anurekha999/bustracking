import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { AppComponent } from './app.component';
import { BusTrackerComponent } from './components/bus-tracker/bus-tracker.component';
import { RouteDetailsComponent } from './components/route-details/route-details.component';

@NgModule({
  imports: [
    BrowserModule,
    AppComponent,
    BusTrackerComponent,
    RouteDetailsComponent
  ],

})
export class AppModule { }
