import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ForgotPassord } from './forgotPassord';

describe('ForgotPassord', () => {
  let component: ForgotPassord;
  let fixture: ComponentFixture<ForgotPassord>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ForgotPassord],
    }).compileComponents();

    fixture = TestBed.createComponent(ForgotPassord);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
