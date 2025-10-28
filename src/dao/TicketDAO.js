import { Ticket } from '../models/Ticket.js';
export class TicketDAO { create(data){ return Ticket.create(data); } }
export const ticketDAO = new TicketDAO();
