import { ComponentFixture, TestBed } from '@angular/core/testing';
import { AnswerPage } from './AnswerPage';

describe('AnswerPage', () => {
  let component: AnswerPage;
  let fixture: ComponentFixture<AnswerPage>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AnswerPage],
    }).compileComponents();

    fixture = TestBed.createComponent(AnswerPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
