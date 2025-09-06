import { Component, OnInit } from '@angular/core';
import { StudentService } from '../studentss.service';
import { Student } from '../Models/Students';
import { Program } from '../Models/Program';
import { College } from '../Models/College';

@Component({
 selector: 'app-student-component',
 templateUrl: './student-component.component.html',
 styleUrls: ['./student-component.component.css']
})
export class StudentComponentComponent implements OnInit {

 title = 'studentdb';
 loading: boolean = false;
 errorMessage: string = '';
 response: any;
 showStudentsList: Boolean = false;
 showProgramList: Boolean = false;

 selectedprogid: number = 0;
 selectedstudentID: number = 0;
 selectedcollid: number = 0;

 studentSummary: Student = {
    studID: 0,
    studFirstName: '',
    studLastName: '',
    studMidName: '',
    studProgId: 0,
    studCollId: 0,
    studYear: 0,
 };

 progSummary: Program = {
    progid: 0,
    progfullname: '',
    progshortname: '',
    progcollid: 0,
    progcolldeptid: 0,
    
 };

 collegeSummary: College = {
    collid: 0,
    collfullname: '',
    collshortname: '',
   
 };

 studentCollection: Array<Student> = [];
 progCollection: Array<Program> = [];
 collegeCollection: Array<College> = [];

 constructor(private studentService: StudentService) { }
  
 ngOnInit(): void {
    this.getData();
 }

 public getData() {
    this.loading = true;
    this.studentService.getStudents().subscribe(
      (data) => {
        this.studentCollection = data;
        this.loading = false;
      },
      (error) => {
        console.error('Error fetching data:', error);
        this.errorMessage = error.message;
        this.loading = false;
      }
    );

    this.studentService.getPrograms().subscribe(
      (data) => {
        this.progCollection = data;
      },
      (error) => {
        console.error('Error fetching data:', error);
        this.errorMessage = error.message;
      }
    );

    this.studentService.getColleges().subscribe(
      (data) => {
        this.collegeCollection = data;
      },
      (error) => {
        console.error('Error fetching data:', error);
        this.errorMessage = error.message;
      }
    );
 }
}