import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { EmployeeFormComponent } from './employee-form/employee-form';
import { EmployeeListComponent } from './employee-list/employee-list';
import { EmployeeService } from './services/employee';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    CommonModule,
    EmployeeFormComponent,
    EmployeeListComponent
  ],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {

  employees: any[] = [];

  employeeData: any = {};

  editIndex: number | null = null;

  constructor(private employeeService: EmployeeService) {
    this.employees = this.employeeService.getEmployees();
  }

  saveEmployee(employee: any) {

    if (this.editIndex !== null) {

      this.employeeService.updateEmployee(this.editIndex, employee);

      this.editIndex = null;

    } else {

      this.employeeService.addEmployee(employee);
    }

    this.employeeData = {};
  }

  deleteEmployee(index: number) {
    this.employeeService.deleteEmployee(index);
  }

  editEmployee(data: any) {

    this.employeeData = { ...data.employee };

    this.editIndex = data.index;
  }
}