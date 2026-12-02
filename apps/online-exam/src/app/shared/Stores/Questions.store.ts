import { HttpErrorResponse } from '@angular/common/http';
import { computed, inject } from '@angular/core';
import { Router } from '@angular/router';
import { tapResponse } from '@ngrx/operators';
import { patchState, signalStore, withComputed, withMethods, withState } from '@ngrx/signals';
import { rxMethod } from '@ngrx/signals/rxjs-interop';
import { exhaustMap, pipe, switchMap, tap } from 'rxjs';
import { IQuestion } from '../../Core/models/Questions/iquestion';
import { ISubmitExamPayload } from '../../Core/models/Submissions/isubmission';
import { ISubmitExamRequest } from '../../Core/models/Submissions/isubmit-exam-request';
import { QuestionsService } from '../services/QuestionsService/questions-service';
import { SubmissionsService } from '../services/SubmissionsService/submissions-service';

interface QuestionsState {
  questions: IQuestion[];
  currentIndex: number;
  selected: Record<string, string>; 
  loading: boolean;
  error: string | null;
  startedAt: string | null;
  submitting: boolean;
  submitError: string | null;

}

const initialState: QuestionsState = {
  questions: [],
  currentIndex: 0,
  selected: {},
  loading: false,
  error: null,
  startedAt: null,
  submitting: false,
  submitError: null,

};

export const QuestionsStore = signalStore(
  { providedIn: 'root' },
  withState(initialState),

  withComputed(({ questions, currentIndex, selected }) => {
    const current = computed(() => questions()[currentIndex()] ?? null);

    return {
      current,
      examTitle: computed(() => questions()[0]?.exam?.title ?? ''),
      total: computed(() => questions().length),
      progress: computed(() =>
        questions().length ? ((currentIndex() + 1) / questions().length) * 100 : 0,
      ),
      isFirst: computed(() => currentIndex() === 0),
      isLast: computed(() => currentIndex() === questions().length - 1),
      selectedAnswerId: computed(() => {
        const q = current();
        return q ? (selected()[q.id] ?? null) : null;
      }),
    };
  }),

  withMethods(
    (
      store,
      service = inject(QuestionsService),
      submissions = inject(SubmissionsService),
      router = inject(Router),
    ) => ({
      load: rxMethod<string>(
        pipe(
          tap(() => patchState(store, initialState, { loading: true })),
          switchMap((examId) =>
            service.getQuestionsByExam(examId).pipe(
              tapResponse({
                next: (res) =>
                  patchState(store, {
                    questions: res.payload.questions,
                    startedAt: new Date().toISOString(),
                    loading: false,
                  }),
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

      select(questionId: string, answerId: string) {
        patchState(store, (s) => ({ selected: { ...s.selected, [questionId]: answerId } }));
      },
      next() {
        patchState(store, (s) => ({
          currentIndex: Math.min(s.currentIndex + 1, s.questions.length - 1),
        }));
      },
      previous() {
        patchState(store, (s) => ({ currentIndex: Math.max(s.currentIndex - 1, 0) }));
      },

      submit: rxMethod<string>( // diplomaId
        pipe(
          tap(() => patchState(store, { submitting: true, submitError: null })),
          exhaustMap((diplomaId) => {
            const examId = store.questions()[0].examId;
            const body: ISubmitExamRequest = {
              examId,
              startedAt: store.startedAt() ?? new Date().toISOString(),
              answers: Object.entries(store.selected()).map(([questionId, answerId]) => ({
                questionId,
                answerId,
              })),
            };
      
            return submissions.submissions(body).pipe(
              tapResponse({
                next: (res) => {
                  patchState(store, { submitting: false });
                  router.navigate([
                    '/dashboard/diplomas',
                    diplomaId,
                    'exams',
                    examId,
                    'results',
                    res.payload.submission.id,
                  ]);
                },
                error: (err: HttpErrorResponse) =>
                  patchState(store, {
                    submitting: false,
                    submitError: err.error?.message ?? 'Something went wrong',
                  }),
              }),
            );
          }),
        ),
      ),
    }),
  ),
);