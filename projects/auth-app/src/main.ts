import { bootstrapApplication } from '@angular/platform-browser';
import { importProvidersFrom, Injector } from '@angular/core';
import { createCustomElement } from '@angular/elements';
import { BrowserModule } from '@angular/platform-browser';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { provideRouter } from '@angular/router';
import { provideAnimations } from '@angular/platform-browser/animations';
import { provideHttpClient } from '@angular/common/http';

import { AppComponent } from './app/app.component';
import { LoginComponent } from './app/components/login/login.component';
import { routes } from './app/app.routes';

bootstrapApplication(AppComponent, {
  providers: [
    provideRouter(routes),
    provideAnimations(),
    importProvidersFrom(BrowserModule, FormsModule, ReactiveFormsModule),
    provideHttpClient()
  ]
}).then(appRef => {
  const injector: Injector = appRef.injector;
  const loginElement = createCustomElement(LoginComponent, { injector });
  customElements.define('bytlock-login', loginElement); // <bytlock-login></bytlock-login>
});
