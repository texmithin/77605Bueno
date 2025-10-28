// src/services/PurchaseService.js
import { v4 as uuidv4 } from 'uuid';
import { cartRepository } from '../repositories/CartRepository.js';
import { productRepository } from '../repositories/ProductRepository.js';
import { ticketRepository } from '../repositories/TicketRepository.js';

class PurchaseService {
  async purchase(cartId, purchaserEmail) {
    const cart = await cartRepository.findById(cartId, { populate: true });
    if (!cart) throw new Error('Carrito no encontrado');

    const purchasedItems = [];
    const unavailable = [];
    let total = 0;

    for (const line of cart.products) {
      const prod = await productRepository.getById(line.product._id);
      if (!prod || !prod.status) {
        unavailable.push({ product: line.product._id, reason: 'no-status' });
        continue;
      }

      if (prod.stock >= line.quantity) {
        const newStock = prod.stock - line.quantity;
        await productRepository.update(prod._id, { stock: newStock });

        const subtotal = prod.price * line.quantity;
        total += subtotal;
        purchasedItems.push({
          product: prod._id,
          quantity: line.quantity,
          unitPrice: prod.price,
          subtotal
        });
      } else {
        unavailable.push({
          product: prod._id,
          available: prod.stock,
          requested: line.quantity
        });
      }
    }

    // Deja en el carrito solo lo que no se pudo comprar
    cart.products = cart.products.filter(
      (line) => unavailable.some(u => u.product.toString() === line.product._id.toString())
    );
    await cartRepository.save(cart);

    let ticket = null;
    if (purchasedItems.length > 0) {
      ticket = await ticketRepository.create({
        code: uuidv4(),
        amount: total,
        purchaser: purchaserEmail,
        items: purchasedItems
      });
    }

    return { ticket, unavailable };
  }
}

export const purchaseService = new PurchaseService();



