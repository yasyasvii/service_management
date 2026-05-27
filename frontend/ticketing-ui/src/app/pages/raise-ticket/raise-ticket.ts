import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-raise-ticket',
  imports: [CommonModule, FormsModule],
  templateUrl: './raise-ticket.html',
  styleUrl: './raise-ticket.css'
})
export class RaiseTicket {
  departments = ['IT', 'HR', 'Finance', 'Admin', 'Operations'];

  requestTypes = [
    'Laptop Request',
    'Mouse Request',
    'Software Installation',
    'Leave Request',
    'Reimbursement Request',
    'Transport Request'
  ];

  selectedDepartment = '';
  selectedRequestType = '';

  ticket = {
    description: '',
    priority: ''
  };

  submitTicket() {
    console.log('Ticket submitted:', {
      department: this.selectedDepartment,
      requestType: this.selectedRequestType,
      description: this.ticket.description,
      priority: this.ticket.priority
    });

    alert('Static ticket submitted successfully!');
  }
}