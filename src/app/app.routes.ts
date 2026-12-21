import { Routes } from '@angular/router';
import { Home } from './components/home/home';
import { Login } from './components/login/login';

export const routes: Routes = [
  { path: '', component: Home },
  { path: 'login', component: Login },
  {
    path: 'equipos',
    loadComponent: () => import('./pages/equipos/equipos').then(m => m.Equipos)
  },
  {
    path: 'jugadores',
    loadComponent: () => import('./pages/jugadores/jugadores').then(m => m.Jugadores)
  },
  {
    path: 'partidos',
    loadComponent: () => import('./pages/partidos/partidos').then(m => m.Partidos)
  },
  {
    path: 'goleadores',
    loadComponent: () => import('./pages/goleadores/goleadores').then(m => m.Goleadores)
  },
  { path: '**', redirectTo: '' }
];