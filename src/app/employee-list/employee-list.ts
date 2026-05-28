import { Component, EventEmitter, Input, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { DepartmentFilterPipe } from '../pipes/department-filter-pipe';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-employee-list',
  standalone: true,
  imports: [CommonModule, DepartmentFilterPipe,FormsModule],
  templateUrl: './employee-list.html',
  styleUrls: ['./employee-list.css']
})
export class EmployeeListComponent {

  @Input() employees: any[] = [];

  @Output() delete = new EventEmitter<number>();

  @Output() edit = new EventEmitter<any>();

  selectedDepartment: string = '';

  onDelete(index: number) {
    this.delete.emit(index);
  }

  onEdit(employee: any, index: number) {
    this.edit.emit({ employee, index });
  }
}