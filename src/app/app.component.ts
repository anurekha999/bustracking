import { Component } from '@angular/core';
import { BusTrackerComponent } from './components/bus-tracker/bus-tracker.component';
import { RouteDetailsComponent } from './components/route-details/route-details.component';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [BusTrackerComponent, RouteDetailsComponent, CommonModule],
  templateUrl: './app.component.html',
  
})

export class AppComponent {
  title = 'smart-bus-tracking';
}
