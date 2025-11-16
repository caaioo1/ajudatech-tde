import { Injectable } from '@angular/core';
import { Ticket } from '../models.ts/ticket.model';

@Injectable({
  providedIn: 'root'
})
export class TicketService {

  private storageKey = 'tickets';

  constructor() {}

  private getTickets(): Ticket[] {
    return JSON.parse(localStorage.getItem(this.storageKey) || '[]');
  }

  private saveTickets(tickets: Ticket[]): void {
    localStorage.setItem(this.storageKey, JSON.stringify(tickets));
  }

    criarChamado(ticket: Ticket): string {
    const tickets = this.getTickets();

    ticket.id = (Math.random() * 1000000).toFixed(0); // id string como você usa
    ticket.criadoEm = new Date().toISOString();
    ticket.status = 'aberto';

    tickets.push(ticket);
    this.saveTickets(tickets);

    return ticket.id;
  }


  
  listarChamados(): Ticket[] {
    return this.getTickets();
  }

  getChamadoPorId(id: string): Ticket | undefined {
    return this.getTickets().find(t => t.id === id);
  }

  atualizarChamado(id: string, novo: Partial<Ticket>): void {
    const tickets = this.getTickets();
    const index = tickets.findIndex(t => t.id === id);

    if (index === -1) return;

    tickets[index] = { ...tickets[index], ...novo };
    this.saveTickets(tickets);
  }

  deletarChamado(id: string): boolean {
  const tickets = this.getTickets();
  const novoArray = tickets.filter(t => t.id !== id);

  const mudou = novoArray.length !== tickets.length;

  if (mudou) {
    this.saveTickets(novoArray);
    return true;
  }

  return false;
}
}