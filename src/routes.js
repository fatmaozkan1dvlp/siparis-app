const express = require('express');
const router = express.Router();
const supabase = require('./supabase');

// Siparişleri getir
router.get('/orders', async (req, res) => {
  const { data, error } = await supabase
    .from('orders')
    .select('*')
    .order('created_at', { ascending: false });

  if (error) {
    return res.status(400).json({ error: error.message });
  }

  res.json(data);
});

// Sipariş ekle
router.post('/orders', async (req, res) => {
  const { title, orderType, logo, colors, notes } = req.body;

  const { error } = await supabase
    .from('orders')
    .insert([{ title, orderType, logo, colors, notes }]);

  if (error) {
    return res.status(400).json({ error: error.message });
  }

  res.json({ success: true });
});

// Sipariş tamamlandı → sil
router.delete('/orders/:id', async (req, res) => {
  const { id } = req.params;

  const { error } = await supabase
    .from('orders')
    .delete()
    .eq('id', id);

  if (error) {
    return res.status(400).json({ error: error.message });
  }

  res.json({ success: true });
});

module.exports = router;
