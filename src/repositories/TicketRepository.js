import Ticket from '../models/Ticket.js';

class TicketRepository {
  create(data) { return Ticket.create(data); }
}
export const ticketRepository = new TicketRepository();

