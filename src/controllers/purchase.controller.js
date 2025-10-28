import { purchaseService } from '../services/PurchaseService.js';

export const purchaseCart = async (req, res, next) => {
  try {
    const { cid } = req.params;

    // Seguridad extra (además de middlewares): solo user y dueño del carrito
    if (req.user.role !== 'user' || req.user.cart?.toString() !== cid) {
      return res.status(403).json({ error: 'No autorizado a comprar este carrito' });
    }

    const result = await purchaseService.purchase(cid, req.user.email);
    res.json(result); // { ticket, unavailable }
  } catch (e) {
    next(e);
  }
};

