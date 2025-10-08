import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { AppointmentDTO } from '../Model/AppointmentDTO';
import { AppointmentService } from '../Services/AppointmentService';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-appointment',
  templateUrl: './appointment.component.html',
  styleUrls: ['./appointment.component.css']
})
export class AppointmentComponent implements OnInit {

  appointmentForm!:FormGroup
 
  constructor(private fromBuilder:FormBuilder,
    private appointmentService:AppointmentService
  ){}

  ngOnInit(): void {
   this.BuildForm()
  }

  BuildForm(){
     this.appointmentForm=this.fromBuilder.group({
      txtName:['',Validators.required],
      txtEmail:['',Validators.compose([Validators.required,Validators.email])],
      txtPhone:['',Validators.required],
      txtDOB:['',Validators.required],
      txtDepartment:['',Validators.required],
      txtMessage:['',Validators.required],
    })
  }


  Save(){
    debugger
    if(this.appointmentForm.valid){
      //fill object
      
      var newappointment = new AppointmentDTO();
      newappointment.name= this.appointmentForm.value['txtName'],
      newappointment.email= this.appointmentForm.value['txtEmail'],
      newappointment.phone= this.appointmentForm.value['txtPhone'],
      newappointment.dob= new Date(this.appointmentForm.value['txtDOB']),
      newappointment.department= this.appointmentForm.value['txtDepartment'],
      newappointment.message= this.appointmentForm.value['txtMessage'],
      //Save to Db
      
      this.appointmentService.Insert(newappointment).subscribe({
        next:()=>{
          Swal.fire({
           title: "Booking successful! Thank you, we’ll send the details soon",
              icon: "success",
           draggable: true
           
        });
         this.appointmentForm.reset();

        },
        error:()=>{
          console.log("error")
      
        }

      })
    }
  }
      
      
}
