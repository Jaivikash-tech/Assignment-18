import { Component, EventEmitter, Input, Output } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-employee-form',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './employee-form.html',
  styleUrls: ['./employee-form.css']
})
export class EmployeeFormComponent {

  @Input() employee: any = {};

  @Output() save = new EventEmitter();

  onSubmit() {
    this.save.emit(this.employee);

    this.employee = {
      id: '',
      name: '',
      department: '',
      salary: '',
      email: ''
    };
  }
}