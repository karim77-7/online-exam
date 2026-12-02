import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { LucideAngularModule } from 'lucide-angular';

@Component({
  selector: 'app-side-bar',
  imports: [RouterLink, RouterLinkActive, LucideAngularModule],
  templateUrl: './sideBar.html',
  styleUrl: './sideBar.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SideBar {
  protected readonly links = [
    { label: 'Diplomas', path: '/dashboard/diplomas', icon: 'graduation-cap' },
    { label: 'Account Settings', path: '/dashboard/account', icon: 'user-round' },
  ];

  protected readonly menuOpen = signal(false);

  // Static user for the design phase only.
  protected readonly user = {
    firstName: 'Firstname',
    email: 'user-email@example.com',
    avatar: 'images/avatar-1.png',
  };
}
