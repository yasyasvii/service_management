import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-request-types',
  imports: [CommonModule],
  templateUrl: './request-types.html',
  styleUrl: './request-types.css'
})
export class RequestTypes {
  requestTypes = [
    { id: 1, name: 'Laptop Request', department: 'IT' },
    { id: 2, name: 'Mouse Request', department: 'IT' },
    { id: 3, name: 'Software Installation', department: 'IT' },
    { id: 4, name: 'Leave Request', department: 'HR' },
    { id: 5, name: 'Salary Slip Request', department: 'HR' },
    { id: 6, name: 'Reimbursement Request', department: 'Finance' },
    { id: 7, name: 'Stationery Request', department: 'Admin' },
    { id: 8, name: 'Transport Request', department: 'Operations' }
  ];
}