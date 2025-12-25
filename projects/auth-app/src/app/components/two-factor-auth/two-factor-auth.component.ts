import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import {
  ReactiveFormsModule,
  FormBuilder,
  FormGroup,
  FormControl,
  Validators,
  FormArray
} from '@angular/forms';
import { Router } from '@angular/router';

@Component({
  selector: 'two-factor-auth-component',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './two-factor-auth.component.html',
  styleUrls: ['./two-factor-auth.component.scss']
})
export class TwoFactorAuthComponent {
  form: FormGroup;

  constructor(private fb: FormBuilder, private router: Router) {
    this.form = this.fb.group({
      digits: this.fb.array(
        Array.from({ length: 6 }, () => new FormControl('', [Validators.required, Validators.pattern('[0-9]')])),
        Validators.required
      ),
      remember: [false]
    });
  }

  get digitControls(): FormControl[] {
    return (this.form.get('digits') as FormArray).controls as FormControl[];
  }

  onKeyUp(event: KeyboardEvent, index: number) {
    const input = event.target as HTMLInputElement;
    if (input.value.length === 1 && index < 5) {
      const nextInput = document.querySelectorAll<HTMLInputElement>('.digit-box')[index + 1];
      nextInput.focus();
    }
    if (input.value.length === 0 && event.key === 'Backspace' && index > 0) {
      const prevInput = document.querySelectorAll<HTMLInputElement>('.digit-box')[index - 1];
      prevInput.focus();
    }
  }

  onSubmit() {
    if (this.form.valid) {
      const code = this.digitControls.map(ctrl => ctrl.value).join('');
      console.log('2FA Code entered:', code);
      console.log('Remember device:', this.form.value.remember);
      
      // ✅ Simulate verification and move to dashboard
      this.router.navigate(['/dashboard']); // Replace with your next page
    }
  }
}
