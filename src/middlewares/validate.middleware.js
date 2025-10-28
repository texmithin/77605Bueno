import { validationResult } from 'express-validator';

export const validate = (req, res, next) => {
  const errors = validationResult(req);
  if (errors.isEmpty()) return next();
  return res.status(400).json({
    error: 'Validation error',
    details: errors.array().map(e => ({ field: e.path, msg: e.msg }))
  });
};
