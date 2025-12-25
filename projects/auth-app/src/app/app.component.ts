import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'bytlock-auth', // ✅ Changed for Web Component
  standalone: true,          // ✅ Important for standalone components
  imports: [RouterOutlet],
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss'] // ✅ Correct spelling: styleUrls (array)
})
export class AppComponent {
  title = 'auth-app';
}
