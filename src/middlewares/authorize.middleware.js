
export const authorize = (role) => (req, res, next) => {
  if (!req.user) return res.status(401).json({ error: 'No autenticado' });

  if (req.user.role !== role) {
    return res.status(403).json({ error: 'No autorizado' });
  }
  next();
};

export const ensureOwnCart = (paramName = 'cid') => (req, res, next) => {
  if (!req.user) return res.status(401).json({ error: 'No autenticado' });

  const cartIdFromUser = req.user.cart?.toString?.() || String(req.user.cart);
  const cartIdFromParams = req.params[paramName];

  if (!cartIdFromUser || !cartIdFromParams) {
    return res.status(400).json({ error: 'Carrito no especificado' });
  }

  if (cartIdFromUser !== cartIdFromParams) {
    return res.status(403).json({ error: 'No autorizado a operar sobre este carrito' });
  }

  next();
};
