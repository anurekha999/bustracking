import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class BusService {
  getBusLocation(): Observable<any> {
    // Mock GPS coordinates & stop name
    return of({ lat: 12.9716, lng: 77.5946, stop: 'Main Street Stop', busNumber: 15 });
  }

  getRouteDetails(): Observable<any[]> {
    return of([
      { number: 1, location: 'Main Street', eta: '7:30 AM' },
      { number: 2, location: 'Central Park', eta: '7:40 AM' },
      { number: 3, location: 'Sunrise Ave', eta: '7:50 AM' }
    ]);
  }
}
