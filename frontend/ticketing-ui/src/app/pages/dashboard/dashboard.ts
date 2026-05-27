import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-dashboard',
  imports: [CommonModule],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css'
})
export class Dashboard {
  stats = [
    { title: 'Total Tickets', count: 24 },
    { title: 'Open Tickets', count: 8 },
    { title: 'In Progress', count: 10 },
    { title: 'Closed Tickets', count: 6 }
  ];

  recentTickets = [
    {
      id: 1,
      employee: 'Rahul Sharma',
      requestType: 'Laptop Request',
      department: 'IT',
      status: 'Open'
    },
    {
      id: 2,
      employee: 'Sneha Kapoor',
      requestType: 'Leave Request',
      department: 'HR',
      status: 'Closed'
    },
    {
      id: 3,
      employee: 'Anjali Nair',
      requestType: 'Reimbursement Request',
      department: 'Finance',
      status: 'In Progress'
    }
  ];
}