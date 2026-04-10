import { Routes } from '@angular/router';
import {Signup} from './pages/signup/signup';
import {Signin} from './pages/signin/signin';
import {Dashboard} from './components/dashboard/dashboard';
import {authGuard} from '../guards/auth-guard';

export const routes: Routes = [
  {path:'signin' , component: Signin},
  {path:'signup' , component: Signup},
  {path: 'dashboard', component: Dashboard , canActivate: [authGuard]},
  { path: '', redirectTo: '/signin', pathMatch: 'full' }
];
