import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Router } from '@angular/router';
import { of } from 'rxjs';
import { UserService } from '../services/user.service';
import { LoginComponent } from './login';

describe('LoginComponent', () => {
  let component: LoginComponent;
  let fixture: ComponentFixture<LoginComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [LoginComponent],
      providers: [
        { provide: Router, useValue: { navigate: () => {} } },
        {
          provide: UserService,
          useValue: {
            login: () => of({ user: { id: 1 } }),
            saveUserLocally: () => {}
          }
        }
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(LoginComponent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should reject passwords that are not exactly 6 digits', () => {
    component.credentials.email = 'test@example.com';
    component.credentials.password = 'abc123';

    component.login();

    expect(component.errorMsg()).toBe('Password must be exactly 6 digits');
  });
});
