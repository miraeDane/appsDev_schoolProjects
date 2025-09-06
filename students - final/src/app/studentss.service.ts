import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Student } from './Models/Students';
import { College } from './Models/College';
import { Program } from './Models/Program';

@Injectable({
  providedIn: 'root'
})
export class StudentService {

  baseURL: string = 'http://localhost:8000/sp_elec_web/student%20data%20entry/get-data.php';


 
  constructor(private http: HttpClient) { }

  getStudents(): Observable<Student[]> {
    return this.http.get<Student[]>(this.baseURL);
  }
  getColleges(): Observable<College[]> {
    return this.http.get<College[]>(this.baseURL);
  }
  getPrograms(): Observable<Program[]> {
    return this.http.get<Program[]>     
     (`${this.baseURL}/programs`);

  }

 

}
