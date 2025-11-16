import { Routes } from '@angular/router';
import { HomeComponent } from './pages/home/home.component';
import { AbrirChamadoComponent } from './pages/abrir-chamado/abrir-chamado.component';
import { AcompanharChamadoComponent } from './pages/acompanhar-chamado/acompanhar-chamado.component';
import { ListarChamadosComponent } from './pages/listar-chamados/listar-chamados.component';
import { EditarChamadoComponent } from './pages/editar-chamado/editar-chamado.component';




export const routes: Routes = [
  { path: '', component: HomeComponent },
{ path: 'abrir-chamado', component: AbrirChamadoComponent },
{ path: 'acompanhar', component: AcompanharChamadoComponent },
{ path: 'listar', component: ListarChamadosComponent },
 { path: 'editar/:id', component: EditarChamadoComponent },

  { path: '**', redirectTo: '' }
];
