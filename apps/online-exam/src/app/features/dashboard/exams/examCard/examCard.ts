  import { Component, computed, input, signal } from '@angular/core';
  import { RouterLink } from '@angular/router';
  import { IExam } from 'apps/online-exam/src/app/Core/models/exams/iexam';
  import { LucideAngularModule } from 'lucide-angular';

  @Component({
    selector: 'app-exam-card',
    imports: [LucideAngularModule , RouterLink],
    templateUrl: './examCard.html',
    styleUrl: './examCard.css',
  })
  export class ExamCard {
    readonly exam = input.required<IExam>();
    readonly diplomaId = input.required<string>();

    private readonly MAX = 250; 
    protected readonly expanded = signal(false);

    protected readonly isLong = computed(() => this.exam().description.length > this.MAX);

    protected readonly text = computed(() => {
      const d = this.exam().description;
      return this.expanded() || !this.isLong() ? d : d.slice(0, this.MAX).trimEnd() + '... ';
    });
    protected toggle(): void {
      this.expanded.update((v) => !v);
    }
  }
