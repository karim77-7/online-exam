import { ComponentFixture, TestBed } from '@angular/core/testing';
import { HeadingPage } from './headingPage';

describe('HeadingPage', () => {
  let component: HeadingPage;
  let fixture: ComponentFixture<HeadingPage>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [HeadingPage],
    }).compileComponents();

    fixture = TestBed.createComponent(HeadingPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
