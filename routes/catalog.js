const express = require('express');
const router = express.Router();
const Product = require('../models/Product');
const CatalogItem = require('../models/CatalogItem');

// Health
router.get('/health', (_req, res) => {
  res.json({ ok: true, service: 'catalog', ts: Date.now() });
});

// ---------- Products ----------
router.post('/products', async (req, res, next) => {
  try { const doc = await Product.create(req.body); res.status(201).json(doc); }
  catch (err) { next(err); }
});

router.get('/products', async (req, res, next) => {
  try {
    const { q, category, minPrice, maxPrice } = req.query;
    const filter = {};
    if (q) filter.name = { $regex: q, $options: 'i' };
    if (category) filter.category = category;
    if (minPrice || maxPrice) {
      filter.price = {
        ...(minPrice ? { $gte: Number(minPrice) } : {}),
        ...(maxPrice ? { $lte: Number(maxPrice) } : {})
      };
    }
    res.json(await Product.find(filter).lean());
  } catch (err) { next(err); }
});

router.get('/products/:id', async (req, res, next) => {
  try {
    const doc = await Product.findById(req.params.id);
    if (!doc) return res.status(404).json({ message: 'No encontrado' });
    res.json(doc);
  } catch (err) { next(err); }
});

router.put('/products/:id', async (req, res, next) => {
  try {
    const doc = await Product.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );
    if (!doc) return res.status(404).json({ message: 'No encontrado' });
    res.json(doc);
  } catch (err) { next(err); }
});

router.delete('/products/:id', async (req, res, next) => {
  try {
    const doc = await Product.findByIdAndDelete(req.params.id);
    if (!doc) return res.status(404).json({ message: 'No encontrado' });
    res.status(204).end();
  } catch (err) { next(err); }
});

// ---------- Catalog Items (opcional) ----------
router.post('/items', async (req, res) => {
  try { const saved = await new CatalogItem(req.body).save(); res.status(201).json(saved); }
  catch (err) { res.status(400).json({ error: err.message }); }
});

router.get('/items', async (_req, res) => {
  try { res.json(await CatalogItem.find().lean()); }
  catch (err) { res.status(500).json({ error: err.message }); }
});

router.get('/items/:id', async (req, res) => {
  try {
    const item = await CatalogItem.findById(req.params.id);
    if (!item) return res.status(404).json({ message: 'Item not found' });
    res.json(item);
  } catch (err) { res.status(500).json({ error: err.message }); }
});

router.put('/items/:id', async (req, res) => {
  try {
    const updated = await CatalogItem.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
    if (!updated) return res.status(404).json({ message: 'Item not found' });
    res.json(updated);
  } catch (err) { res.status(400).json({ error: err.message }); }
});

router.delete('/items/:id', async (req, res) => {
  try {
    const deleted = await CatalogItem.findByIdAndDelete(req.params.id);
    if (!deleted) return res.status(404).json({ message: 'Item not found' });
    res.json({ message: 'Item deleted successfully' });
  } catch (err) { res.status(500).json({ error: err.message }); }
});

module.exports = router;
