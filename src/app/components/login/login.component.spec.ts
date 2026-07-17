import '@angular/compiler';
import { FormBuilder } from '@angular/forms';
import { beforeEach, describe, expect, it } from 'vitest';
import { LoginComponent } from './login.component';

describe('LoginComponent', () => {
  let component: LoginComponent;

  beforeEach(() => {
    component = new LoginComponent(new FormBuilder());
    component.ngOnInit();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should be invalid when the form is empty', () => {
    component.loginForm.setValue({ email: '', password: '' });

    expect(component.loginForm.invalid).toBeTruthy();
    expect(component.email?.errors?.['required']).toBeTruthy();
    expect(component.password?.errors?.['required']).toBeTruthy();
  });

  it('should show the invalid email error message for an incorrect format', () => {
    component.loginForm.patchValue({ email: 'invalid-email' });
    component.email?.markAsTouched();
    component.email?.markAsDirty();

    expect(component.email?.errors?.['pattern']).toBeTruthy();
  });

  it('should show the invalid password error message for an invalid length', () => {
    component.loginForm.patchValue({ password: 'short' });
    component.password?.markAsTouched();
    component.password?.markAsDirty();

    expect(component.password?.errors?.['minlength']).toBeTruthy();
  });
});
