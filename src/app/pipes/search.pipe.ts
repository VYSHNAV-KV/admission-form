import { Pipe, PipeTransform } from '@angular/core';
import { Student } from '../models/student.model';

@Pipe({
  name: 'search',
  standalone: true
})
export class SearchPipe implements PipeTransform {
  transform(students: Student[], searchText: string): Student[] {
    if (!students || !searchText) return students;
    searchText = searchText.toLowerCase();
    return students.filter(s => s.fullName.toLowerCase().includes(searchText));
  }
}