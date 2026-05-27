import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-departments',
  imports: [CommonModule],
  templateUrl: './departments.html',
  styleUrl: './departments.css'
})
export class Departments {

  departments = [
    {
      id: 1,
      name: 'IT',
      createdAt: '24 May 2026'
    },

    {
      id: 2,
      name: 'HR',
      createdAt: '24 May 2026'
    },

    {
      id: 3,
      name: 'Finance',
      createdAt: '24 May 2026'
    },

    {
      id: 4,
      name: 'Admin',
      createdAt: '24 May 2026'
    },

    {
      id: 5,
      name: 'Operations',
      createdAt: '24 May 2026'
    }
  ];

}