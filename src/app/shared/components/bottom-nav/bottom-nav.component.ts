import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IonicModule } from '@ionic/angular';
import { Router } from '@angular/router';

type TabKey = 'home' | 'qr' | 'rewards' | 'promos' | 'profile';

@Component({
  selector: 'app-bottom-nav',
  standalone: true,
  imports: [IonicModule, CommonModule],
  templateUrl: './bottom-nav.component.html',
  styleUrls: ['./bottom-nav.component.scss'],
})
export class BottomNavComponent {
  @Input() active: TabKey = 'home';

  constructor(private router: Router) {}

  goTo(tab: TabKey) {
    switch (tab) {
      case 'home':
        this.router.navigateByUrl('/home');
        break;
      case 'qr':
        this.router.navigateByUrl('/qr');
        break;
      case 'rewards':
        this.router.navigateByUrl('/rewards');
        break;
      case 'promos':
        this.router.navigateByUrl('/promos');
        break;
      case 'profile':
        this.router.navigateByUrl('/profile');
        break;
    }
  }
}
