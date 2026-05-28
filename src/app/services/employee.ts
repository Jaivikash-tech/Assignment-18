import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class EmployeeService {

  employees: any[] = [
    {
      id: 1,
      name: 'John',
      department: 'IT',
      salary: 50000,
      email: 'john@gmail.com'
    },
    {
      id: 2,
      name: 'David',
      department: 'HR',
      salary: 40000,
      email: 'david@gmail.com'
    }
  ];

  getEmployees() {
    return this.employees;
  }

  addEmployee(employee: any) {
    this.employees.push(employee);
  }

  deleteEmployee(index: number) {
    this.employees.splice(index, 1);
  }

  updateEmployee(index: number, employee: any) {
    this.employees[index] = employee;
  }
}