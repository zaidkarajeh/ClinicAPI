import { Component } from '@angular/core';
import lottie from 'lottie-web';

@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.css']
})
export class HomeComponent {
 ngAfterViewInit() {
    lottie.loadAnimation({
      container: document.getElementById('lottie-bg') as HTMLElement,
      renderer: 'svg',
      loop: true,
      autoplay: true,
      path: 'assets/lottie/doctors.json' // Path to your Lottie animation JSON file
    });
  }

  scrollTo(sectionId: string) {
  const element = document.getElementById(sectionId);
  if (element) {
    element.scrollIntoView({ behavior: 'smooth' });
  }
}
}