import { Component, OnInit } from '@angular/core';
import { BusService } from '../../services/bus.service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-route-details',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './route-details.component.html',
  styleUrl: './route-details.component.css'
})
export class RouteDetailsComponent implements OnInit {
  stops: any[] = [];

  constructor(private busService: BusService) {}

  ngOnInit(): void{
    this.busService.getRouteDetails().subscribe((stops: any[]) => {
      this.stops = stops;
    });
  }

}
