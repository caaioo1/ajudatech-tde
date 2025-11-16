export interface Ticket {
  id: string;
userId: string;
  nome: string;
  telefone: string;
  email: string;
  descricao: string;
  status: 'aberto' | 'em andamento' | 'resolvido';
  criadoEm: string; // ISO date
}
