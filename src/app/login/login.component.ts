import { Component, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';

const EMAIL_PATTERN = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;

@Component({
  selector: 'app-login',
  imports: [ReactiveFormsModule],
  templateUrl: './login.component.html',
})
export class LoginComponent {
  private readonly fb = inject(FormBuilder);

  submitted = false;

  readonly loginForm = this.fb.nonNullable.group({
    email: ['', [Validators.required, Validators.pattern(EMAIL_PATTERN)]],
    password: ['', [Validators.required, Validators.minLength(8), Validators.maxLength(20)]],
  });

  onSubmit(): void {
    this.submitted = true;
    this.loginForm.markAllAsTouched();

    if (this.loginForm.invalid) {
      return;
    }

    // Handle successful login here.
  }

  shouldShowError(controlName: 'email' | 'password'): boolean {
    const control = this.loginForm.get(controlName);
    if (!control) {
      return false;
    }

    return (this.submitted || control.touched) && control.invalid;
  }

  getEmailError(): string | null {
    const control = this.loginForm.get('email');
    if (!control || !this.shouldShowError('email')) {
      return null;
    }

    if (control.hasError('required')) {
      return 'the email is required';
    }

    if (control.hasError('pattern')) {
      return 'email formated is incorrectly';
    }

    return null;
  }

  getPasswordError(): string | null {
    const control = this.loginForm.get('password');
    if (!control || !this.shouldShowError('password')) {
      return null;
    }

    if (control.hasError('required')) {
      return 'password is required';
    }

    if (control.hasError('minlength') || control.hasError('maxlength')) {
      return 'the password formated incorrectly';
    }

    return null;
  }
}
