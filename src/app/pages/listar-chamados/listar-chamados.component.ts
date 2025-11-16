import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { TicketService } from '../../services.ts/ticket.service';
import { Ticket } from '../../models.ts/ticket.model';

@Component({
  selector: 'app-listar-chamados',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './listar-chamados.component.html',
  styleUrls: ['./listar-chamados.component.css']
})
export class ListarChamadosComponent {
  tickets: Ticket[] = [];
  carregando = false;
  mensagem: string | null = null;

  // se você usou userId fixo '1' antes, mantemos assim para o trabalho
  readonly userId = '1';

  constructor(
    private ticketService: TicketService,
    private router: Router
  ) {}

  ngOnInit() {
    this.carregar();
  }

  carregar() {
    this.carregando = true;
    // tenta método listarChamadosPorUsuario, senão tenta getAll/listarChamados
    // ajuste se o nome do método for diferente no seu service
    if ((this.ticketService as any).listarChamadosPorUsuario) {
      this.tickets = (this.ticketService as any).listarChamadosPorUsuario(this.userId);
    } else if ((this.ticketService as any).getAll) {
      this.tickets = (this.ticketService as any).getAll().filter((t: Ticket) => t.userId === this.userId);
    } else if ((this.ticketService as any).listarChamados) {
      this.tickets = (this.ticketService as any).listarChamados().filter((t: Ticket) => t.userId === this.userId);
    } else {
      // último recurso: ler localStorage direto (apenas para compatibilidade)
      const raw = localStorage.getItem('tickets') || '[]';
      this.tickets = JSON.parse(raw).filter((t: Ticket) => t.userId === this.userId);
    }
    this.carregando = false;
  }

  editar(id: string) {
    // navega para a rota de edição; ajuste se a sua rota for outra
    this.router.navigate(['/editar', id]);
  }

  excluir(id: string) {
    if (!confirm('Tem certeza que deseja excluir este chamado?')) return;

    const sucesso = (this.ticketService as any).deletarChamado
      ? (this.ticketService as any).deletarChamado(id)
      : (this.ticketService as any).delete
      ? (this.ticketService as any).delete(id)
      : false;

    if (sucesso) {
      this.mensagem = 'Chamado excluído com sucesso.';
      // recarrega lista
      this.carregar();
    } else {
      alert('Erro ao excluir. Verifique console.');
      console.error('Falha ao deletar chamado id=', id);
    }
  }
}
