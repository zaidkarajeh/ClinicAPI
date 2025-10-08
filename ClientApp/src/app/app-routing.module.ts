import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { DashbordComponent } from './dashbord/dashbord.component';
import { DepartmentComponent } from './department/department.component';
import { DoctorsComponent } from './doctors/doctors.component';
import { HomeComponent } from './home/home.component';
import { AboutComponent } from './about/about.component';
import { AppointmentComponent } from './appointment/appointment.component';
import { ContactComponent } from './contact/contact.component';

const routes: Routes = [
  {path:'',component:DashbordComponent,children:[
    {path:'Home',component:HomeComponent},
    {path:'department',component:DepartmentComponent},
    {path:'doctors',component:DoctorsComponent},
    {path:'About',component:AboutComponent},
    {path:'Appointment',component:AppointmentComponent},
    {path:'Contact',component:ContactComponent},
    { path: '', redirectTo: 'sections', pathMatch: 'full' } 
  ]},
    { path: '', redirectTo: 'dashboard', pathMatch: 'full' }

];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
