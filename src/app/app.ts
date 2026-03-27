import { Component } from '@angular/core';
import { AdmissionFormComponent } from './components/admission-form/admission-form';


@Component({
  selector: 'app-root',
  standalone: true,
  imports: [AdmissionFormComponent], // Import your form component
  template: `<app-admission-form></app-admission-form>`, // Render form and list in single page
  styleUrls: ['./app.css']
})
export class AppComponent {}