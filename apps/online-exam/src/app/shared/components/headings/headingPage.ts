import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { LucideAngularModule } from 'lucide-angular';

@Component({
  selector: 'app-heading-page',
  imports: [RouterLink, LucideAngularModule],
  templateUrl: './headingPage.html',
  styleUrl: './headingPage.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class HeadingPage {
  readonly heading = input.required<string>();

  readonly icon = input.required<string>();

  
  readonly backLink = input<string>();
}
