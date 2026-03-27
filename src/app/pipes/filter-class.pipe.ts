import { Pipe, PipeTransform } from '@angular/core';
import { Student } from '../models/student.model';

@Pipe({
  name: 'filterClass',
  standalone: true
})
export class FilterClassPipe implements PipeTransform {
  transform(students: Student[], classFilter: string): Student[] {
    if (!students || !classFilter) return students;
    return students.filter(s => s.studentClass === classFilter);
  }
}