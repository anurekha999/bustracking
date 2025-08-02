import { Component, OnInit } from '@angular/core';
import { BusService } from '../../services/bus.service';

@Component({
  selector: 'app-bus-tracker',
  imports: [],
  templateUrl: './bus-tracker.component.html',
  styleUrl: './bus-tracker.component.css'
})
export class BusTrackerComponent implements OnInit {
  bus: any;

  constructor(private busService: BusService) {}

  ngOnInit(): void{
    this.fetchBus();
  }

  fetchBus(): void{
    this.busService.getBusLocation().subscribe((bus: any) => {
      this.bus = bus;
    });
  }
}
