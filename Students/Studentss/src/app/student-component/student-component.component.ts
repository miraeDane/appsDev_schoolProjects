import { Component } from '@angular/core';
import { FormControl, Validators } from '@angular/forms';


type College = {
    colID: number;
    colShortName: string;
    colFullName: string;
}

type Program = {
    progID: number;
    progShortName: string;
    progFullName: string;
    progCollege: number;    
}

type Student = {
    studID: number;
    studFirstName: string;
    studLastName: string;
    studMidName?: string;
    studProgram: Program;
    studCollege: College;
    studYear: number;
}

@Component({
  selector: 'app-student-component',
  templateUrl: './student-component.component.html',
  styleUrls: ['./student-component.component.css']
})



export class StudentComponentComponent {

     colleges: Array<College> = [
          {colID: 100, colShortName: 'SCS', colFullName: 'School of Computer Studies'},
          {colID: 101, colShortName: 'SBM', colFullName: 'School of Business and Management'},
          {colID: 102, colShortName: 'SAS', colFullName: 'School of Arts and Sciences'},
          {colID: 103, colShortName: 'SOENG', colFullName: 'School of Engineering'},
          {colID: 104, colShortName: 'SED', colFullName: 'School of Education'},
          {colID: 105, colShortName: 'SAMS', colFullName: 'School of Allied Medical Sciences'}
     ];

     programs: Array<Program> = [
          {progID: 100001, progShortName: 'BSCS', progFullName: 'Bachelor of Science in Computer Science', progCollege: 100},
          {progID: 100002, progShortName: 'BSIT', progFullName: 'Bachelor of Science in Information Technology', progCollege: 100},
          {progID: 100003, progShortName: 'BSEMC', progFullName: 'Bachelor of Science in Entertainment and Multimedia Computing', progCollege: 100},
          {progID: 100004, progShortName: 'BSIS', progFullName: 'Bachelor of Science in Information Systems', progCollege: 100},
          {progID: 101001, progShortName: 'BSA', progFullName: 'Bachelor of Science in Accountance', progCollege: 101},
          {progID: 101002, progShortName: 'BSMA', progFullName: 'Bachelor of Science in Management Accounting', progCollege: 101},
          {progID: 101003, progShortName: 'BSBA', progFullName: 'Bachelor of Science in Business Administration', progCollege: 101},
          {progID: 101004, progShortName: 'BSFM', progFullName: 'Bachelor of Science in Financial Management', progCollege: 101},
          {progID: 101001, progShortName: 'BAPsych', progFullName: 'Bachelor of Arts in Psychology', progCollege: 102},
          {progID: 101002, progShortName: 'BAPolSci', progFullName: 'Bachelor of Arts in Political Science', progCollege: 102},
          {progID: 101001, progShortName: 'BSECE', progFullName: 'Bachelor of Science Electronics and Communication Engineering', progCollege: 103},
          {progID: 101002, progShortName: 'BSEE', progFullName: 'Bachelor of Science in Electrical Engineering', progCollege: 103},
          {progID: 101003, progShortName: 'BSCE', progFullName: 'Bachelor of Science in Civil Engineering', progCollege: 103},
          {progID: 101004, progShortName: 'BSCpE', progFullName: 'Bachelor of Science in Computer Engineering', progCollege: 103},
          {progID: 101001, progShortName: 'BSSPED', progFullName: 'Bachelor of Science in Special Education', progCollege: 104},
          {progID: 101002, progShortName: 'BSGenEd', progFullName: 'Bachelor of Science in General Education', progCollege: 104},
          {progID: 101001, progShortName: 'BSN', progFullName: 'Bachelor of Science in Nursing', progCollege: 105},
          {progID: 101002, progShortName: 'BSMT', progFullName: 'Bachelor of Science in Medical Technology', progCollege: 105},

     ]

     filteredPrograms: Array<Program> = [];


     studID: number = null;
     studFirstName: string = '';
     studLastName: string = '';
     studMidName: string = '';
     studYear: number = null;

     selectedCollege: College = null;
     selectedProgram: Program = null;

     studentCollection: Array<Student> = [];

     printable: boolean = false;

     public saveStudentInfo(): void {

        let studRegex: RegExp = /[0-9]{10}/;
        let studNameRegex: RegExp = /^[a-zA-Z\s]+$/;
        let studYrRegex: RegExp = /^[1,2,3,4]$/;
        

           
        if(!studRegex.test(String(this.studID))){
            alert("Invalid Student ID. Please enter 10 digits and number only!");
            return;
        } 
        if(!studNameRegex.test(this.studFirstName)){
            alert("Invalid First Name. Please input letters only");
            return;
        }
        if(!studNameRegex.test(this.studLastName)){
            alert("Invalid Last Name. Please input letters only");
            return;
        }  
        if(!studNameRegex.test(this.studMidName)){
            alert("Invalid Middle Name. Please input letters only");
            return;
        }  
        if(!studYrRegex.test(String(this.studYear))){
            alert("Invalid Year Level. Please input 1,2,3,4 only");
            return;
        }  



        let studData: Student;

        studData = {
            studID: this.studID,
            studFirstName: this.studFirstName,
            studMidName: this.studMidName,
            studLastName: this.studLastName,
            studProgram: this.selectedProgram,
            studCollege: this.selectedCollege,
            studYear: this.studYear,
        }
        console.log(studData)

        this.studentCollection.push(studData);
        this.clearEntries();

     
     }

     public onChange(event: College): void {

        if(this.filteredPrograms.length > 0)
            this.filteredPrograms.splice(0, this.filteredPrograms.length);

            for(let program of this.programs){
                if(event.colID === program.progCollege){
                    this.filteredPrograms.push(program);
                }
            
        }
           

     }
     public getProgramName(progID: number, short: boolean = null): string{
        let foundName = this.programs.find(element =>
            element.progID === progID
            );

        short = short ?? true;
        return short ? foundName.progShortName : foundName.progFullName;
     }

     public getCollegeName(colID: number, short: boolean = null): string{
        let foundName = this.colleges.find(element =>
            element.colID === colID
            );

        short = short ?? true;
        return short ? foundName.colShortName : foundName.colFullName;

     }

     public clearEntries(): void {
        this.studID = null;
        this.studFirstName = '';
        this.studMidName = '';
        this.studLastName = '';
        this.selectedProgram = null;
        this.selectedCollege = null;
        this.studYear = null;
        this.printable = false;
     }

     public printStudentEntries(): void {
        this.printable = true;
     }

     public destroyCollection(): void {
        if(this.printable){
            this.printable = false;
        }
        this.studentCollection = [];
     }
  
}
