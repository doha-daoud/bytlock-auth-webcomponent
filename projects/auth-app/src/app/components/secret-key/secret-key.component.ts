import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup } from '@angular/forms';
import { Router } from '@angular/router';

@Component({
  selector: 'secret-key-component',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './secret-key.component.html',
  styleUrls: ['./secret-key.component.scss']
})
export class SecretKeyComponent {
  secretKey = 'mhL9OvZjTjE4Q...yourSecretKeyGoesHere...tNR';
  confirmForm: FormGroup;

  constructor(private fb: FormBuilder, private router: Router) {
    this.confirmForm = this.fb.group({
      confirmed: [false]
    });
  }

  downloadKey() {
    const blob = new Blob([this.secretKey], { type: 'text/plain' });
    const link = document.createElement('a');
    link.href = window.URL.createObjectURL(blob);
    link.download = 'bytlock-secret-key.txt';
    link.click();
    window.URL.revokeObjectURL(link.href);
  }

  onProceed() {
    if (this.confirmForm.value.confirmed) {
      this.router.navigate(['/2fa-auth']); // ✅ Match your actual route path
    } else {
      alert('Please confirm you have securely stored your secret key.');
    }
  }
  
  
}
