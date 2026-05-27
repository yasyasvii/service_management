import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-employees',
  imports: [CommonModule],
  templateUrl: './employees.html',
  styleUrl: './employees.css'
})
export class Employees {
  employees = [
    { id: 1, name: 'Rahul Sharma', email: 'rahul@company.com', role: 'EMPLOYEE', department: 'IT' },
    { id: 2, name: 'Priya Mehta', email: 'priya@company.com', role: 'DEPARTMENT_EMPLOYEE', department: 'IT' },
    { id: 3, name: 'Amit Verma', email: 'amit@company.com', role: 'DEPARTMENT_HEAD', department: 'IT' },
    { id: 4, name: 'Sneha Kapoor', email: 'sneha@company.com', role: 'EMPLOYEE', department: 'HR' },
    { id: 5, name: 'Rohan Patil', email: 'rohan@company.com', role: 'DEPARTMENT_EMPLOYEE', department: 'HR' },
    { id: 6, name: 'Anjali Nair', email: 'anjali@company.com', role: 'EMPLOYEE', department: 'Finance' },
    { id: 7, name: 'Karan Singh', email: 'karan@company.com', role: 'DEPARTMENT_EMPLOYEE', department: 'Admin' },
    { id: 8, name: 'Meera Joshi', email: 'meera@company.com', role: 'EMPLOYEE', department: 'Operations' },
    { id: 9, name: 'Yash Deshmukh', email: 'yash@company.com', role: 'ADMIN', department: 'Admin' }
  ];
}