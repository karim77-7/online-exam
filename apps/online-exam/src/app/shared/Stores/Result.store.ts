import { HttpErrorResponse } from '@angular/common/http';
import { computed, inject } from '@angular/core';
import { tapResponse } from '@ngrx/operators';
import { patchState, signalStore, withComputed, withMethods, withState } from '@ngrx/signals';
import { rxMethod } from '@ngrx/signals/rxjs-interop';
import { pipe, switchMap, tap } from 'rxjs';
import { ISubmitExamPayload } from '../../Core/models/Submissions/isubmission';
import { SubmissionsService } from '../services/SubmissionsService/submissions-service';

interface ResultsState {
  result: ISubmitExamPayload | null;
  loading: boolean;
  error: string | null;
}

const initialState: ResultsState = {
  result: null,
  loading: false,
  error: null,
};

export const ResultsStore = signalStore(
  { providedIn: 'root' },
  withState(initialState),

  withComputed(({ result }) => ({
    examTitle: computed(() => result()?.submission.examTitle ?? ''),
    total: computed(() => result()?.submission.totalQuestions ?? 0),
    correct: computed(() => result()?.submission.correctAnswers ?? 0),
    incorrect: computed(() => result()?.submission.wrongAnswers ?? 0),
    analytics: computed(() => result()?.analytics ?? []),
  })),

  withMethods((store, service = inject(SubmissionsService)) => ({
    load: rxMethod<string>(
      pipe(
        tap(() => patchState(store, initialState, { loading: true })),
        switchMap((id) =>
          service.getSubmission(id).pipe(
            tapResponse({
              next: (res) => patchState(store, { result: res.payload, loading: false }),
              error: (err: HttpErrorResponse) =>
                patchState(store, {
                  loading: false,
                  error: err.error?.message ?? 'Something went wrong',
                }),
            }),
          ),
        ),
      ),
    ),
  })),
);