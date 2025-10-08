import { HttpClient } from "@angular/common/http";
import { Injectable } from "@angular/core";
import { AppointmentDTO } from "../Model/AppointmentDTO";
import { Observable } from "rxjs";

@Injectable({
    providedIn:'root'
})
export class AppointmentService{
    constructor(private httpClient :HttpClient){}


    Insert(appointment:AppointmentDTO):Observable<any>{
      return  this.httpClient.post('https://localhost:44363/api/Appointment',appointment)
    }
    
}