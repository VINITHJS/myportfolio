import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { HomeComponent } from './home/home.component';
import { HeaderComponent } from './header/header.component';
import { FooterrComponent } from './footerr/footerr.component';
import { FormsComponent } from './forms/forms.component';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet ,HeaderComponent, FooterrComponent,FormsComponent],

  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  title = 'portfolio';
}
