import { HttpErrorResponse } from '@angular/common/http';
import { Component, computed, inject, input, signal } from '@angular/core';
import { toSignal, toObservable } from '@angular/core/rxjs-interop';
import { Metadata } from 'apps/online-exam/src/app/Core/models/dashboard/metaData/metadata';
import { IExam } from 'apps/online-exam/src/app/Core/models/exams/iexam';
import { DashboardService } from 'apps/online-exam/src/app/shared/services/Dashboard/dashboard-service';
import { ExamService } from 'apps/online-exam/src/app/shared/services/examservice/exam-service';
import { switchMap, catchError, EMPTY, finalize, scan, tap } from 'rxjs';
import { HeadingPage } from 'apps/online-exam/src/app/shared/components/headings/headingPage';
import { LucideAngularModule } from 'lucide-angular';
import { ExamCard } from '../examCard/examCard';
import { RouterLink } from '@angular/router';
type State = { exams: IExam[]; metadata: Metadata | null };
@Component({
  selector: 'app-exam',
  imports: [HeadingPage, LucideAngularModule, ExamCard , RouterLink],
  templateUrl: './exam.html',
  styleUrl: './exam.css',
})
export class Exam {
  private readonly examService = inject(ExamService);
  private readonly dashboardService = inject(DashboardService);

  readonly id = input.required<string>();

  private readonly LIMIT = 6;
  private readonly page = signal(1);
  private readonly attempt = signal(0);

  protected readonly loading = signal(true);
  protected readonly error = signal<string | null>(null);

  // 1) اسم الدبلومة للعنوان والـ breadcrumb
  private readonly diploma = toSignal(
    toObservable(this.id).pipe(
      switchMap((id) =>
        this.dashboardService.getDiplomaById(id).pipe(catchError(() => EMPTY)),
      ),
    ),
  );

  protected readonly diplomaTitle = computed(
    () => this.diploma()?.payload.diploma.title ?? '',
  );


  private readonly request = computed(() => ({
    id: this.id(),
    page: this.page(),
    attempt: this.attempt(),
  }));

  private readonly state = toSignal(
    toObservable(this.request).pipe(
      tap(() => {
        this.loading.set(true);
        this.error.set(null);
      }),
      switchMap(({ id, page }) =>
        this.examService.getAllExams({ diplomaId: id, page, limit: this.LIMIT }).pipe(
          catchError((err: HttpErrorResponse) => {
            this.error.set(err.error?.message ?? 'Something went wrong');
            return EMPTY;
          }),
          finalize(() => this.loading.set(false)),
        ),
      ),
      scan(
        (acc: State, res) => ({
          exams:
            res.payload.metadata.page === 1
              ? res.payload.data
              : [...acc.exams, ...res.payload.data],
          metadata: res.payload.metadata,
        }),
        { exams: [], metadata: null } as State,
      ),
    ),
    { initialValue: { exams: [], metadata: null } as State },
  );

  protected readonly exams = computed(() => this.state().exams);

  protected readonly hasMore = computed(() => {
    const m = this.state().metadata;
    return !!m && m.page < m.totalPages;
  });

  protected readonly isEmpty = computed(
    () => !this.loading() && !this.error() && this.exams().length === 0,
  );

  protected loadMore(): void {
    if (this.loading() || this.error() || !this.hasMore()) return;
    this.page.update((p) => p + 1);
  }

  protected retry(): void {
    this.attempt.update((a) => a + 1);
  }
}
