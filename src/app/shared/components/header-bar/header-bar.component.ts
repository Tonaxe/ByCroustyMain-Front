import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IonicModule } from '@ionic/angular';

@Component({
  selector: 'app-header-bar',
  standalone: true,
  imports: [IonicModule, CommonModule],
  templateUrl: './header-bar.component.html',
  styleUrls: ['./header-bar.component.scss'],
})
export class HeaderBarComponent {
  @Input() title: string = '';
  @Input() points: number | null = null;
  @Input() showPoints: boolean = true;
}
