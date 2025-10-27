import { Component, Input } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-small-card',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './small-card.html',
  styleUrl: './small-card.css'
})
export class SmallCardComponent {
  @Input() id: string = '0';
  @Input() photoCover: string = '';
  @Input() cardTitle: string = '';
  @Input() cardCategory: string = '';
}
