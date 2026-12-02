
import { LucideAngularModule } from 'lucide-angular';
import { HeadingPage } from 'apps/online-exam/src/app/shared/components/headings/headingPage'; 
  import { DiplomaCard } from '../diplomaCard/diplomaCard';


import { DashboardService } from 'apps/online-exam/src/app/shared/services/Dashboard/dashboard-service';
import { IDiploma } from 'apps/online-exam/src/app/Core/models/dashboard/data/idiploma';
import { Metadata } from 'apps/online-exam/src/app/Core/models/dashboard/metaData/metadata';
import { Component, computed, inject, signal,ChangeDetectionStrategy } from '@angular/core';
import { toObservable, toSignal } from '@angular/core/rxjs-interop';
import { catchError, EMPTY, finalize, scan, switchMap, tap } from 'rxjs';
import { HttpErrorResponse } from '@angular/common/http';


type State = { diplomas: IDiploma[]; metadata: Metadata | null };
@Component({
  selector: 'app-diploma',
  imports: [HeadingPage, DiplomaCard, LucideAngularModule],
  templateUrl: './diploma.html',
  styleUrl: './diploma.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Diploma {
  private readonly dashboard = inject(DashboardService);

  private readonly LIMIT = 6;
  private readonly page = signal(1);
  private readonly attempt = signal(0); // بيتزوّد مع Retry عشان نعيد نفس الصفحة

  protected readonly loading = signal(true); // true من الأول عشان ما يظهرش "Empty" لحظة
  protected readonly error = signal<string | null>(null);
  protected readonly skeletons = [1, 2, 3, 4, 5, 6];

  private readonly request = computed(() => ({
    page: this.page(),
    attempt: this.attempt(),
  }));

  private readonly state = toSignal(
    toObservable(this.request).pipe(
      tap(() => {
        this.loading.set(true);
        this.error.set(null);
      }),
      switchMap(({ page }) =>
        this.dashboard.getAllDiplomas({ page, limit: this.LIMIT }).pipe(
          catchError((err: HttpErrorResponse) => {
            this.error.set(err.error?.message ?? 'Something went wrong');
            return EMPTY;
          }),
          finalize(() => this.loading.set(false)),
        ),
      ),
      scan(
        (acc: State, res) => ({
          diplomas: [...acc.diplomas, ...res.payload.data],
          metadata: res.payload.metadata,
        }),
        { diplomas: [], metadata: null } as State,
      ),
    ),
    { initialValue: { diplomas: [], metadata: null } as State },
  );

  protected readonly diplomas = computed(() => this.state().diplomas);

  protected readonly hasMore = computed(() => {
    const m = this.state().metadata;
    return !!m && m.page < m.totalPages;
  });

  protected readonly isEmpty = computed(
    () => !this.loading() && !this.error() && this.diplomas().length === 0,
  );

  protected loadMore(): void {
    if (this.loading() || this.error() || !this.hasMore()) return;
    this.page.update((p) => p + 1);
  }

  protected retry(): void {
    this.attempt.update((a) => a + 1);
  }
}
