import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { Router } from '@angular/router';

@Component({
  selector: 'create-password-component',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './create-password.component.html',
  styleUrls: ['./create-password.component.scss']
})
export class CreatePasswordComponent {
  form: FormGroup;
  isLoading: boolean = false;

  constructor(private fb: FormBuilder, private router: Router) {
    this.form = this.fb.group({
      newPassword: ['', [Validators.required, Validators.minLength(8)]],
      confirmPassword: ['', [Validators.required]]
    }, { validators: this.passwordsMatchValidator });
  }

  passwordsMatchValidator(group: FormGroup) {
    const password = group.get('newPassword')?.value;
    const confirm = group.get('confirmPassword')?.value;
    return password === confirm ? null : { mismatch: true };
  }

  get passwordsMismatch() {
    return this.form.errors?.['mismatch'];
  }

  onSubmit() {
    if (this.form.valid) {
      this.isLoading = true;
      console.log('Password saved:', this.form.value.newPassword);
  
      setTimeout(() => {
        this.isLoading = false;
        this.router.navigate(['/secret-key']); // ✅ Navigate to secret-key page
      }, 1500);
    }
  }
  
}
