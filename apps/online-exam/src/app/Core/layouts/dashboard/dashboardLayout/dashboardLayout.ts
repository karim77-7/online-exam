import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { SideBar } from './../sideBar/sideBar';
@Component({
  selector: 'app-dashboard-layout',
  imports: [RouterOutlet , SideBar],
  templateUrl: './dashboardLayout.html',
  styleUrl: './dashboardLayout.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class DashboardLayout {}
