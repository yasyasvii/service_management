import { Routes } from '@angular/router';
import { Dashboard } from './pages/dashboard/dashboard';
import { Departments } from './pages/departments/departments';
import { Employees } from './pages/employees/employees';
import { Tickets } from './pages/tickets/tickets';
import { RequestTypes } from './pages/request-types/request-types';
import { RaiseTicket } from './pages/raise-ticket/raise-ticket';

export const routes: Routes = [
 { path: '', redirectTo: 'dashboard', pathMatch: 'full' },
  { path: 'dashboard', component: Dashboard },
  { path: 'departments', component: Departments },
  { path: 'employees', component: Employees },
  { path: 'tickets', component: Tickets },
  { path: 'request-types', component: RequestTypes },
  { path: 'raise-ticket', component: RaiseTicket }
];

