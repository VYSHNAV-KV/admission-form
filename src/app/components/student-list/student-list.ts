// import { Component } from '@angular/core';

// @Component({
//   selector: 'app-student-list',
//   imports: [],
//   templateUrl: './student-list.html',
//   styleUrl: './student-list.css',
// })
// export class StudentList {

// }

import { Component, Input } from '@angular/core';
import { Student } from '../../models/student.model';
import { CommonModule } from '@angular/common';
import { SearchPipe } from '../../pipes/search.pipe';
import { FilterClassPipe } from '../../pipes/filter-class.pipe';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-student-list',
  standalone: true,
  imports: [CommonModule, FormsModule, SearchPipe, FilterClassPipe],
  templateUrl: './student-list.html',
  styleUrls: ['./student-list.css']
})
export class StudentListComponent {
  @Input() students: Student[] = [];

  searchText: string = '';
  classFilter: string = '';

  classes = ['Nursery','KG','Grade 1','Grade 2','Grade 3','Grade 4','Grade 5','Grade 6','Grade 7','Grade 8','Grade 9','Grade 10','Grade 11','Grade 12'];

  // Optional: sort by name or class
  sortKey: string = '';
  sortAsc: boolean = true;

  sortStudents(key: string) {
    if(this.sortKey === key) this.sortAsc = !this.sortAsc;
    else {
      this.sortKey = key;
      this.sortAsc = true;
    }

    this.students.sort((a:any, b:any) => {
      if(a[key] < b[key]) return this.sortAsc ? -1 : 1;
      if(a[key] > b[key]) return this.sortAsc ? 1 : -1;
      return 0;
    });
  }
}
