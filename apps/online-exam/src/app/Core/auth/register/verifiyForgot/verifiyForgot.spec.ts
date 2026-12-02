import { ComponentFixture, TestBed } from '@angular/core/testing';
import { VerifiyForgot } from './verifiyForgot';

describe('VerifiyForgot', () => {
  let component: VerifiyForgot;
  let fixture: ComponentFixture<VerifiyForgot>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [VerifiyForgot],
    }).compileComponents();

    fixture = TestBed.createComponent(VerifiyForgot);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
