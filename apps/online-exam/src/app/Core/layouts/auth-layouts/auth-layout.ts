
import { LucideAngularModule } from 'lucide-angular';
import {  RouterOutlet } from '@angular/router';
import { ChangeDetectionStrategy, Component } from '@angular/core';


@Component({
  selector: 'app-auth-layout',
  imports: [LucideAngularModule, RouterOutlet],
  templateUrl: './auth-layout.html',
  styleUrl: './auth-layout.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AuthLayout {}
