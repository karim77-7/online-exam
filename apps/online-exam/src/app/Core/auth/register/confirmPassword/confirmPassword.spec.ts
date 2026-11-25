import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ConfirmPassword } from './confirmPassword';

describe('ConfirmPassword', () => {
  let component: ConfirmPassword;
  let fixture: ComponentFixture<ConfirmPassword>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ConfirmPassword],
    }).compileComponents();

    fixture = TestBed.createComponent(ConfirmPassword);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
