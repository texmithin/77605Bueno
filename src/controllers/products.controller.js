import { productService } from '../services/ProductService.js';

export const listProducts = async (req,res,next)=>{ try{
  const products = await productService.list({});
  res.json({ products });
}catch(e){ next(e); } };

export const getProduct = async (req,res,next)=>{ try{
  const p = await productService.getById(req.params.pid);
  if(!p) return res.status(404).json({ error:'No encontrado' });
  res.json({ product: p });
}catch(e){ next(e); } };

export const createProduct = async (req,res,next)=>{ try{
  const p = await productService.create(req.body);
  res.status(201).json({ product: p });
}catch(e){ next(e); } };

export const updateProduct = async (req,res,next)=>{ try{
  const p = await productService.update(req.params.pid, req.body);
  res.json({ product: p });
}catch(e){ next(e); } };

export const deleteProduct = async (req,res,next)=>{ try{
  await productService.delete(req.params.pid);
  res.json({ message: 'Eliminado' });
}catch(e){ next(e); } };
