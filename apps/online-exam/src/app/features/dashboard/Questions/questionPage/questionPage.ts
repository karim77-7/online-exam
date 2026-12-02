
import { Component, computed, effect, inject, input } from '@angular/core';
import { toObservable, toSignal } from '@angular/core/rxjs-interop';
import { RouterLink } from '@angular/router';
import { switchMap, catchError, of } from 'rxjs';

import { QuestionsStore } from 'apps/online-exam/src/app/shared/Stores/Questions.store';
import { DashboardService } from 'apps/online-exam/src/app/shared/services/Dashboard/dashboard-service';
import { HeadingPage } from 'apps/online-exam/src/app/shared/components/headings/headingPage';
import { LucideAngularModule } from 'lucide-angular';

@Component({
  selector: 'app-question-page',
  imports: [RouterLink, LucideAngularModule, HeadingPage],
  templateUrl: './questionPage.html',
  styleUrl: './questionPage.css',
})
export class QuestionPage {
  protected readonly store = inject(QuestionsStore);

  private readonly dashboardService = inject(DashboardService);
  readonly examId = input.required<string>();
  readonly diplomaId = input.required<string>();
  readonly examTitle = input('');

  private readonly diploma = toSignal(
    toObservable(this.diplomaId).pipe(
      switchMap((id) =>
        this.dashboardService.getDiplomaById(id).pipe(
          catchError(() => of(null)),
        ),
      ),
    ),
    { initialValue: null },
  );

  protected readonly diplomaTitle = computed(
    () => this.diploma()?.payload.diploma.title ?? '',
  );

  constructor() {
    effect(() => {
      this.store.load(this.examId());
    });
  }
}
