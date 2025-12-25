import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, Validators, FormControl, FormsModule, ReactiveFormsModule } from '@angular/forms';
import { HttpClient } from '@angular/common/http';
import * as bcrypt from 'bcryptjs';

import { NzInputModule } from 'ng-zorro-antd/input';
import { NzFormModule } from 'ng-zorro-antd/form';
import { NzButtonModule } from 'ng-zorro-antd/button';
import { NzAlertModule } from 'ng-zorro-antd/alert';

@Component({
  selector: 'login-component',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    ReactiveFormsModule,
    NzFormModule,
    NzInputModule,
    NzButtonModule,
    NzAlertModule
  ],
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.scss']
})
export class LoginComponent {
  form: FormGroup;
  pinControls: FormControl[] = [];
  pinVerified = false;
  loginSuccess = false;
  loading = false;
  errorMsg = '';
  token = '';
  userID = '';
  showPassword = false;

  constructor(private fb: FormBuilder, private http: HttpClient) {
    this.form = this.fb.group({
      email: ['emily.johnson@fileswift.de', [Validators.required, Validators.email]],
      password: ['Passw0rd!', Validators.required]
    });

    for (let i = 0; i < 6; i++) {
      this.pinControls.push(new FormControl('', [Validators.required, Validators.pattern(/^[0-9]$/)]));
    }
  }

  togglePassword(): void {
    this.showPassword = !this.showPassword;
  }

  onSubmit(): void {
    if (this.form.invalid) return;

    this.errorMsg = '';
    this.loading = true;

    const email = this.form.value.email;
    const password = this.form.value.password;

    this.http.post<any>('https://betaapi.fileswift.de/GetSaltByUsername', { username: email })
      .subscribe({
        next: (res) => {
          const salt = res.salt;
          const hashedPassword = bcrypt.hashSync(password, salt);

          this.http.post<any>('https://betaapi.fileswift.de/GetToken', {
            username: email,
            password: hashedPassword,
            authId: 'fedd6061b0984a299365bc3162c4462e',
            authenticateAsTrustedDevice: false
          }).subscribe({
            next: (loginRes) => {
              this.token = loginRes.token;
              this.userID = String(loginRes.id); // ✅ Convert userID to string
              this.loginSuccess = true;
              this.loading = false;
            },
            error: () => {
              this.errorMsg = 'Invalid email or password.';
              this.loading = false;
            }
          });
        },
        error: () => {
          this.errorMsg = 'User not found or server error.';
          this.loading = false;
        }
      });
  }

  onKeyUp(event: KeyboardEvent, index: number): void {
    const input = event.target as HTMLInputElement;
    const value = input.value;

    if (value && index < this.pinControls.length - 1) {
      const next = document.querySelectorAll<HTMLInputElement>('.pin-input')[index + 1];
      if (next) next.focus();
    }

    if (event.key === 'Backspace' && !value && index > 0) {
      const prev = document.querySelectorAll<HTMLInputElement>('.pin-input')[index - 1];
      if (prev) prev.focus();
    }
  }

  get isPinIncomplete(): boolean {
    return this.pinControls.some(control => !control.value);
  }

  get fullPin(): string {
    return this.pinControls.map(c => c.value).join('');
  }

  verifyPin(): void {
    if (this.isPinIncomplete) {
      this.errorMsg = 'Please enter all 6 digits.';
      return;
    }

    this.loading = true;

    const payload = {
      pin: this.fullPin,
      userID: this.userID, // Now correctly passed as string
      token: this.token
    };

    this.http.post<any>('https://betaapi.fileswift.de/TwoFactorAuthentication/ConfirmToken', payload)
      .subscribe({
        next: (res) => {
          this.pinVerified = true;
          this.loading = false;
        },
        error: (err) => {
          this.errorMsg = 'Invalid or expired 2FA code.';
          this.loading = false;
        }
      });
  }

  close2FA(): void {
    this.loginSuccess = false;
    this.pinControls.forEach(ctrl => ctrl.setValue(''));
    this.errorMsg = '';
  }
}
