import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators, AbstractControl, ValidationErrors, ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { StudentListComponent } from '../student-list/student-list';
import { Student } from '../../models/student.model';

@Component({
  selector: 'app-admission-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, StudentListComponent],
  templateUrl: './admission-form.html',
  styleUrls: ['./admission-form.css']
})
export class AdmissionFormComponent {
  admissionForm: FormGroup;
  students: Student[] = [];

  countries = ['India', 'USA', 'UK'];
  states: any = {
    'India': ['Kerala', 'Karnataka', 'Tamil Nadu'],
    'USA': ['California', 'New York', 'Texas'],
    'UK': ['London', 'Manchester', 'Liverpool']
  };

  classes = ['Nursery','KG','Grade 1','Grade 2','Grade 3','Grade 4','Grade 5','Grade 6','Grade 7','Grade 8','Grade 9','Grade 10','Grade 11','Grade 12'];
  streams = ['Science','Commerce','Arts'];

  constructor(private fb: FormBuilder) {
    // Load students from localStorage if exists
    const savedStudents = localStorage.getItem('students');
    if(savedStudents) {
      this.students = JSON.parse(savedStudents);
    }

    this.admissionForm = this.fb.group({
      fullName: ['', [Validators.required, Validators.minLength(3)]],
      dob: ['', [Validators.required, this.ageValidator]],
      gender: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      phone: ['', [Validators.required, Validators.pattern(/^\d{10}$/)]],
      country: ['', Validators.required],
      state: ['', Validators.required],
      city: ['', Validators.required],
      pincode: ['', [Validators.required, Validators.pattern(/^\d{6}$/)]],
      studentClass: ['', Validators.required],
      preferredStream: [''],
      previousSchoolName: [''],
      parentName: ['', Validators.required],
      parentRelation: ['', Validators.required],
      parentPhone: ['', [Validators.required, Validators.pattern(/^\d{10}$/)]],
      priorSchooling: [false],
      previousSchoolDetails: this.fb.group({
        schoolName: [''],
        lastGrade: ['']
      })
    });

    // Conditional validators for Class selection
    this.admissionForm.get('studentClass')?.valueChanges.subscribe(value => {
      const streamControl = this.admissionForm.get('preferredStream');
      const prevSchoolControl = this.admissionForm.get('previousSchoolName');

      if(value === 'Grade 11' || value === 'Grade 12') {
        streamControl?.setValidators([Validators.required]);
        prevSchoolControl?.clearValidators();
      } else if(['Grade 1','Grade 2','Grade 3','Grade 4','Grade 5'].includes(value)) {
        prevSchoolControl?.clearValidators();
        streamControl?.clearValidators();
      } else {
        streamControl?.clearValidators();
        prevSchoolControl?.clearValidators();
      }

      streamControl?.updateValueAndValidity();
      prevSchoolControl?.updateValueAndValidity();
    });

    // Conditional validators for prior schooling
    this.admissionForm.get('priorSchooling')?.valueChanges.subscribe(value => {
      const prevGroup = this.admissionForm.get('previousSchoolDetails') as FormGroup;
      if(value) {
        prevGroup.get('schoolName')?.setValidators([Validators.required]);
        prevGroup.get('lastGrade')?.setValidators([Validators.required]);
      } else {
        prevGroup.get('schoolName')?.clearValidators();
        prevGroup.get('lastGrade')?.clearValidators();
      }
      prevGroup.get('schoolName')?.updateValueAndValidity();
      prevGroup.get('lastGrade')?.updateValueAndValidity();
    });
  }

  // Custom Age Validator
  ageValidator(control: AbstractControl): ValidationErrors | null {
    if(!control.value) return null;
    const dob = new Date(control.value);
    const age = new Date().getFullYear() - dob.getFullYear();
    if(age < 5) return { ageInvalid: true };
    return null;
  }

  onSubmit() {
    if(this.admissionForm.valid) {
      // Save to students array
      this.students.push(this.admissionForm.value);

      // Save to localStorage
      localStorage.setItem('students', JSON.stringify(this.students));

      // Reset the form
      this.admissionForm.reset();
    } else {
      this.admissionForm.markAllAsTouched();
    }
  }
}