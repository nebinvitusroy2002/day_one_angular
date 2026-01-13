import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-events',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './events.component.html'
})
export class EventsComponent {

  events = [
    {
      title: 'Angular Workshop',
      date: '10 Feb 2026',
      location: 'Bangalore'
    },
    {
      title: 'Spring Boot Conference',
      date: '05 Mar 2026',
      location: 'Chennai'
    },
    {
      title: 'Full Stack Meetup',
      date: '12 Apr 2026',
      location: 'Kochi'
    }
  ];
}
