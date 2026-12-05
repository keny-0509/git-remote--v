import { Routes } from '@angular/router';
import { Main } from './estructura/main'; 
import { Ventas } from './modulos/ventas/ventas';
import { Inventario } from './modulos/inventario/inventario';
import { Compras } from './modulos/compras/compras';
import { Login } from './modulos/login/login';

export const routes: Routes = [
  {
    path: '', 
    component: Main,
    children: [
      { path: 'ventas', component: Ventas },
      { path: 'inventario', component: Inventario },
      { path: 'compras', component: Compras },
      { path: '', redirectTo: 'ventas', pathMatch: 'full' }
    ]
  },
  { path: 'login', component: Login } 
];

