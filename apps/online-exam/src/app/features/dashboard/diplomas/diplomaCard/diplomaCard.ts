import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { IDiploma } from 'apps/online-exam/src/app/Core/models/dashboard/data/idiploma';  
import { RouterLink } from '@angular/router';
@Component({
  selector: 'app-diploma-card',
  imports: [RouterLink],
  templateUrl: './diplomaCard.html',
  styleUrl: './diplomaCard.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class DiplomaCard {
  readonly diploma = input.required<IDiploma>();
}
