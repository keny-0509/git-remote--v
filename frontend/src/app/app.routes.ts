import { Routes } from '@angular/router';
import { Main } from './estructura/main'; 
import { Dashboard } from './modulos/dashboard/dashboard';
import { Inventario } from './modulos/inventario/inventario';
import { Compras } from './modulos/compras/compras';
import { Login } from './modulos/login/login';

export const routes: Routes = [
  {
    path: '', 
    component: Main,
    children: [
      { path: 'dashboard', component: Dashboard },
      { path: 'inventario', component: Inventario },
      { path: 'compras', component: Compras },
      { path: '', redirectTo: 'dashboard', pathMatch: 'full' }
    ]
  },
  { path: 'login', component: Login } 
];

