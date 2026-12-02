import { Component, DestroyRef, ElementRef, computed, effect, inject, signal, viewChild } from '@angular/core';
import { toSignal , toObservable } from '@angular/core/rxjs-interop';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { ArcElement, Chart, DoughnutController, Tooltip } from 'chart.js';
import { LucideAngularModule } from 'lucide-angular';
import { ResultsStore } from 'apps/online-exam/src/app/shared/Stores/Result.store';
import { HeadingPage } from 'apps/online-exam/src/app/shared/components/headings/headingPage';
import { AnswerOption } from '../answerOption/answerOption';
import { catchError, of, switchMap } from 'rxjs';
import { DashboardService } from 'apps/online-exam/src/app/shared/services/Dashboard/dashboard-service';


Chart.register(DoughnutController, ArcElement, Tooltip);

@Component({
  selector: 'app-answer-page',
  imports: [RouterLink, LucideAngularModule, HeadingPage, AnswerOption],
  templateUrl: './answerPage.html',
})
export class AnswerPage {
  protected readonly store = inject(ResultsStore);

  private readonly params = toSignal(inject(ActivatedRoute).paramMap, { requireSync: true });
  readonly diplomaId = computed(() => this.params().get('diplomaId') ?? '');
  readonly examId = computed(() => this.params().get('examId') ?? '');
  private readonly submissionId = computed(() => this.params().get('submissionId') ?? '');

  readonly examTitle = this.store.examTitle;
  readonly total = this.store.total;
  readonly correct = this.store.correct;
  readonly incorrect = this.store.incorrect;
  readonly analytics = this.store.analytics;

  private readonly dashboardService = inject(DashboardService);

private readonly diploma = toSignal(
  toObservable(this.diplomaId).pipe(
    switchMap((id) =>
      this.dashboardService.getDiplomaById(id).pipe(catchError(() => of(null))),
    ),
  ),
  { initialValue: null },
);

readonly diplomaTitle = computed(() => this.diploma()?.payload.diploma.title ?? '');

  private readonly canvas = viewChild<ElementRef<HTMLCanvasElement>>('canvas');
  private chart?: Chart<'doughnut'>;

  constructor() {
    this.store.load(this.submissionId);

    effect(() => {
      const canvas = this.canvas();
      if (!canvas) {
        this.chart?.destroy();
        this.chart = undefined;
        return;
      }

      const data = [this.correct(), this.incorrect()];

      if (this.chart) {
        this.chart.data.datasets[0].data = data;
        this.chart.update();
        return;
      }

      this.chart = new Chart(canvas.nativeElement, {
        type: 'doughnut',
        data: {
          labels: ['Correct', 'Incorrect'],
          datasets: [{ data, backgroundColor: ['#00bc7d', '#ef4444'], borderWidth: 0 }],
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          cutout: '60%',
          plugins: { legend: { display: false } },
        },
      });
    });

    inject(DestroyRef).onDestroy(() => this.chart?.destroy());
  }
}