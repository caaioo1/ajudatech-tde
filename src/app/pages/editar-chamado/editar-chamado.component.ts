import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { TicketService } from '../../services.ts/ticket.service';
import { Ticket } from '../../models.ts/ticket.model';

@Component({
  selector: 'app-editar-chamado',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './editar-chamado.component.html',
  styleUrls: ['./editar-chamado.component.css']
})
export class EditarChamadoComponent implements OnInit {

  ticket: Ticket | null = null;
  erro: string | null = null;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private ticketService: TicketService
  ) {}

  ngOnInit() {
    const id = this.route.snapshot.paramMap.get('id');
    if (!id) {
      this.erro = 'ID inválido';
      return;
    }

    const encontrado = this.ticketService.getChamadoPorId(id);
    if (!encontrado) {
      this.erro = 'Chamado não encontrado!';
      return;
    }

    this.ticket = { ...encontrado };
  }

  salvar() {
    if (!this.ticket) return;

    this.ticketService.atualizarChamado(this.ticket.id, this.ticket);
    alert('Chamado atualizado com sucesso!');
    this.router.navigate(['/listar']);
  }
}
