import { ComponentFixture, TestBed } from '@angular/core/testing';
import { RegisterEmail } from './registerEmail';

describe('RegisterEmail', () => {
  let component: RegisterEmail;
  let fixture: ComponentFixture<RegisterEmail>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [RegisterEmail],
    }).compileComponents();

    fixture = TestBed.createComponent(RegisterEmail);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
