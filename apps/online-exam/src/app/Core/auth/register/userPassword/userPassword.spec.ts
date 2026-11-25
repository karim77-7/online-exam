import { ComponentFixture, TestBed } from '@angular/core/testing';
import { UserPassword } from './userPassword';

describe('UserPassword', () => {
  let component: UserPassword;
  let fixture: ComponentFixture<UserPassword>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [UserPassword],
    }).compileComponents();

    fixture = TestBed.createComponent(UserPassword);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
