import { Routes } from '@angular/router';
import { Registro } from './shared/registro/registro';
import { Login } from './shared/login/login';
import { Staff } from './features/staff/staff';
import { authGuard } from './guards/auth-guard';

export const routes: Routes = [
    { path: 'registro', component: Registro },
    { path: 'login', component: Login },
    { path: 'staff', component: Staff, canActivate: [authGuard] },
    { path: '', redirectTo: 'login', pathMatch: 'full' }
];
