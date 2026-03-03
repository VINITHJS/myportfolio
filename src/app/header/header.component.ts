import { Component } from '@angular/core';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [RouterModule],
  templateUrl: './header.component.html',
  styleUrls: ['./header.component.css']
})
export class HeaderComponent {
  downloadCV(): void {
    const link = document.createElement('a');
    link.href = 'assets/resume 2.pdf';  
    link.download = 'resume.pdf';
    link.click();
  }
}
