import { Routes } from '@angular/router';
import { SignupComponent } from './components/signup/signup.component';
import { VerifyCodeComponent } from './components/verify-code/verify-code.component';
import { CreatePasswordComponent } from './components/create-password/create-password.component';
import { SecretKeyComponent } from './components/secret-key/secret-key.component';
import { TwoFactorAuthComponent } from './components/two-factor-auth/two-factor-auth.component';
import { LoginComponent } from './components/login/login.component'; // 👈 Add this line

export const routes: Routes = [
  { path: '', redirectTo: 'signup', pathMatch: 'full' },
  { path: 'signup', component: SignupComponent },
  { path: 'login', component: LoginComponent }, // 👈 Add this line
  { path: 'verify', component: VerifyCodeComponent },
  { path: 'create-password', component: CreatePasswordComponent },
  { path: 'secret-key', component: SecretKeyComponent },
  { path: '2fa-auth', component: TwoFactorAuthComponent }
];
