import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IonicModule } from '@ionic/angular';
import { BottomNavComponent } from 'src/app/shared/components/bottom-nav/bottom-nav.component';
import { HeaderBarComponent } from 'src/app/shared/components/header-bar/header-bar.component';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [IonicModule, CommonModule, BottomNavComponent, HeaderBarComponent],
  templateUrl: './home.page.html',
  styleUrls: ['./home.page.scss'],
})
export class HomePage {

  constructor() { }

}
