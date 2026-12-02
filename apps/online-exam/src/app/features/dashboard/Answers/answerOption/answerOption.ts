import { Component, input } from '@angular/core';

@Component({
  selector: 'app-answer-option',
  imports: [],
  templateUrl: './answerOption.html',
  styleUrl: './answerOption.css',
})
export class AnswerOption {
  readonly text = input.required<string>();
  readonly status = input.required<'correct' | 'wrong'>();
  readonly selected = input(false);
}
