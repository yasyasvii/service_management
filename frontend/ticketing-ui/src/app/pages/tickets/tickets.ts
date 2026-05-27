import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-tickets',
  imports: [CommonModule],
  templateUrl: './tickets.html',
  styleUrl: './tickets.css'
})
export class Tickets {
  tickets = [
    { id: 1, employee: 'Rahul Sharma', requestType: 'Laptop Request', department: 'IT', assignedTo: 'Priya Mehta', status: 'Open' },
    { id: 2, employee: 'Sneha Kapoor', requestType: 'Leave Request', department: 'HR', assignedTo: 'Rohan Patil', status: 'Closed' },
    { id: 3, employee: 'Anjali Nair', requestType: 'Reimbursement Request', department: 'Finance', assignedTo: 'Not Assigned', status: 'In Progress' },
    { id: 4, employee: 'Meera Joshi', requestType: 'Transport Request', department: 'Operations', assignedTo: 'Karan Singh', status: 'Open' }
  ];
}