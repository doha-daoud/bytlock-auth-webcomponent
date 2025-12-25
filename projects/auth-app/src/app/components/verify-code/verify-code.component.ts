import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';

@Component({
  selector: 'verify-code-component',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './verify-code.component.html',
  styleUrls: ['./verify-code.component.scss']
})
export class VerifyCodeComponent {
  form: FormGroup;
  isLoading: boolean = false;

  constructor(private fb: FormBuilder, private router: Router) {
    this.form = this.fb.group({
      code: ['', [Validators.required, Validators.minLength(6), Validators.maxLength(6)]]
    });
  }

  onSubmit() {
    if (this.form.valid) {
      this.isLoading = true;
      console.log('Verification code:', this.form.value.code);

      // Simulate API call
      setTimeout(() => {
        this.isLoading = false;
        this.router.navigate(['/create-password']); // Navigate after success
      }, 1500); // 1.5 seconds fake loading
    }
  }

  resendCode() {
    console.log('Resend verification code clicked.');
    // TODO: Call backend to resend code
  }
}
