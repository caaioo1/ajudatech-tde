import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { TicketService } from '../../services.ts/ticket.service';
import { Ticket } from '../../models.ts/ticket.model';

@Component({
  selector: 'app-abrir-chamado',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './abrir-chamado.component.html',
  styleUrl: './abrir-chamado.component.css'
})
export class AbrirChamadoComponent {

  nome = '';
  telefone = '';
  email = '';
  descricao = '';

  mensagem: string | null = null;

  constructor(private ticketService: TicketService) {}

  enviarChamado() {
    if (!this.nome || !this.telefone || !this.email || !this.descricao) {
      this.mensagem = 'Por favor, preencha todos os campos.';
      return;
    }

    const ticket: Ticket = {
      id: '',
      userId: '1', // usuário simples fixo
      nome: this.nome,
      telefone: this.telefone,
      email: this.email,
      descricao: this.descricao,
      status: 'aberto',
      criadoEm: ''
    };

    const idGerado = this.ticketService.criarChamado(ticket);
    this.mensagem = `Chamado criado com sucesso! Número do chamado: ${idGerado}`;

    // limpa formulário
    this.nome = '';
    this.telefone = '';
    this.email = '';
    this.descricao = '';
  }
}
