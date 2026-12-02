import { ComponentFixture, TestBed } from '@angular/core/testing';
import { QuestionPage } from './questionPage';

describe('QuestionPage', () => {
  let component: QuestionPage;
  let fixture: ComponentFixture<QuestionPage>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [QuestionPage],
    }).compileComponents();

    fixture = TestBed.createComponent(QuestionPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
