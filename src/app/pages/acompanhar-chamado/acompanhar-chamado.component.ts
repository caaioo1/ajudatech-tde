import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { TicketService } from '../../services.ts/ticket.service';
import { Ticket } from '../../models.ts/ticket.model';
import { Router } from '@angular/router';

@Component({
  selector: 'app-acompanhar-chamado',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './acompanhar-chamado.component.html',
  styleUrl: './acompanhar-chamado.component.css'
})
export class AcompanharChamadoComponent {

  idBusca = '';
  ticketEncontrado: Ticket | null = null;
  erro: string | null = null;

  constructor(
    private ticketService: TicketService,
    private router: Router
  ) {}

  buscar() {
    const chamado = this.ticketService.getChamadoPorId(this.idBusca);

    if (!chamado) {
      this.ticketEncontrado = null;
      this.erro = 'Chamado não encontrado. Verifique o número digitado.';
      return;
    }

    this.erro = null;
    this.ticketEncontrado = chamado;
  }

  editar(id: string) {
    this.router.navigate(['/editar', id]);
  }

  deletar(id: string) {
    if (!confirm('Tem certeza que deseja excluir este chamado?')) return;

    this.ticketService.deletarChamado(id);
    this.ticketEncontrado = null;
    alert('Chamado excluído com sucesso!');
  }
}
