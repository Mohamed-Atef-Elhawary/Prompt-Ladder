// login.component.ts
import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './login-component.html',
  styleUrls: ['./login-component.css'],
})
export class LoginComponent implements OnInit {
  loginForm!: FormGroup;
  submitted = false;
  errorMessage: string | null = null;

  constructor(private fb: FormBuilder) {}

  ngOnInit(): void {
    this.loginForm = this.fb.group({
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required, Validators.minLength(6)]],
    });
  }

  // Easy getter for easy access to form fields in the HTML template
  get f() {
    return this.loginForm.controls;
  }

  onSubmit(): void {
    this.submitted = true;

    // Stop here if the form is invalid
    if (this.loginForm.invalid) {
      return;
    }

    const { email, password } = this.loginForm.value;

    // Simulate an API login call
    console.log('Logging in with:', email, password);

    // Here you would typically call your AuthService:
    // this.authService.login(email, password).subscribe({
    //   next: (res) => this.router.navigate(['/dashboard']),
    //   error: (err) => this.errorMessage = 'Invalid email or password.'
    // });
  }
}

/**
  
 import { ReactiveFormsModule } from '@angular/forms';

@NgModule({
  imports: [
    // ... other imports
    ReactiveFormsModule
  ]
})
export class AppModule { }
 */
