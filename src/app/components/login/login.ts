import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ILogin } from '../../interfaces/ilogin';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './Login.html',
})
export class LoginComponent {
  model: ILogin = {
    email: '',
    password: '',
  };

  errors: Partial<Record<keyof ILogin, string>> = {};

  submit(): void {
    this.errors = {};

    if (!this.model.email.trim()) {
      this.errors.email = 'the email is required';
    } else if (!/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/.test(this.model.email)) {
      this.errors.email = 'the email is formated incorrectly';
    }

    if (!this.model.password.trim()) {
      this.errors.password = 'the password is required';
    } else if (this.model.password.length < 8 || this.model.password.length > 20) {
      this.errors.password = 'the password formatted incorrectly';
    }
  }
}
