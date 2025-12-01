const express = require('express');
const { getDatabase, saveDatabase } = require('../database');
const { authenticateToken } = require('./auth');

const router = express.Router();

router.get('/', authenticateToken, (req, res) => {
  try {
    const db = getDatabase();
    const userOrders = db.orders
      .filter(o => o.user_id === req.user.userId)
      .map(order => {
        const product = db.products.find(p => p.id === order.product_id);
        return {
          ...order,
          product_name: product?.name,
          price: product?.current_price,
          image_url: product?.image_url
        };
      })
      .sort((a, b) => new Date(b.created_at) - new Date(a.created_at));

    res.json(userOrders);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

router.post('/', authenticateToken, (req, res) => {
  try {
    const { product_id } = req.body;
    const db = getDatabase();

    const product = db.products.find(p => p.id === parseInt(product_id));
    if (!product) {
      return res.status(404).json({ error: 'Produto não encontrado' });
    }

    const newOrder = {
      id: db.orders.length + 1,
      user_id: req.user.userId,
      product_id: parseInt(product_id),
      status: 'confirmed',
      created_at: new Date().toISOString()
    };

    db.orders.push(newOrder);
    saveDatabase();

    res.json({ id: newOrder.id, message: 'Pedido realizado com sucesso', status: 'confirmed' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

router.get('/:id', authenticateToken, (req, res) => {
  try {
    const db = getDatabase();
    const order = db.orders.find(o => o.id === parseInt(req.params.id) && o.user_id === req.user.userId);
    
    if (!order) {
      return res.status(404).json({ error: 'Pedido não encontrado' });
    }

    const product = db.products.find(p => p.id === order.product_id);

    res.json({
      ...order,
      product_name: product?.name,
      description: product?.description,
      price: product?.current_price,
      image_url: product?.image_url
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;
