import { Component } from '@angular/core';

@Component({
  selector: 'app-dashbord',
  templateUrl: './dashbord.component.html',
  styleUrls: ['./dashbord.component.css']
})
export class DashbordComponent  {
  
scrollTo(section: string) {
  // تمرير سلس إلى القسم المحدد
  const element = document.getElementById(section);
  if (element) {
    const yOffset = -100; // إذا عندك Navbar ثابت
    const y = element.getBoundingClientRect().top + window.pageYOffset + yOffset;
    window.scrollTo({ top: y, behavior: 'smooth' });
  }

  // إغلاق الـ Navbar على الهاتف / iPad إذا كانت مفتوحة
  const navBar = document.getElementById('navbarTogglerDemo02');
  if (navBar && navBar.classList.contains('show')) {
    navBar.classList.remove('show');
  }
}


}
