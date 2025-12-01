const express = require('express');
const { getDatabase, saveDatabase } = require('../database');
const { authenticateToken } = require('./auth');

const router = express.Router();

router.get('/', authenticateToken, (req, res) => {
  try {
    const db = getDatabase();
    const userAlerts = db.alerts
      .filter(a => a.user_id === req.user.userId)
      .map(alert => {
        const product = db.products.find(p => p.id === alert.product_id);
        return {
          ...alert,
          product_name: product?.name,
          current_price: product?.current_price,
          image_url: product?.image_url
        };
      })
      .sort((a, b) => new Date(b.created_at) - new Date(a.created_at));

    res.json(userAlerts);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

router.post('/', authenticateToken, (req, res) => {
  try {
    const { product_id, target_price } = req.body;
    const db = getDatabase();

    const newAlert = {
      id: db.alerts.length + 1,
      user_id: req.user.userId,
      product_id: parseInt(product_id),
      target_price: parseFloat(target_price),
      active: true,
      created_at: new Date().toISOString()
    };

    db.alerts.push(newAlert);
    saveDatabase();

    console.log(`[ALERTA] Novo alerta criado - Produto ID: ${product_id}, Preço alvo: R$ ${target_price}`);

    res.json({ id: newAlert.id, message: 'Alerta criado com sucesso' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

router.delete('/:id', authenticateToken, (req, res) => {
  try {
    const db = getDatabase();
    const alertIndex = db.alerts.findIndex(a => a.id === parseInt(req.params.id) && a.user_id === req.user.userId);
    
    if (alertIndex === -1) {
      return res.status(404).json({ error: 'Alerta não encontrado' });
    }

    db.alerts.splice(alertIndex, 1);
    saveDatabase();

    res.json({ message: 'Alerta removido com sucesso' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

router.patch('/:id/toggle', authenticateToken, (req, res) => {
  try {
    const db = getDatabase();
    const alert = db.alerts.find(a => a.id === parseInt(req.params.id) && a.user_id === req.user.userId);
    
    if (!alert) {
      return res.status(404).json({ error: 'Alerta não encontrado' });
    }

    alert.active = !alert.active;
    saveDatabase();

    res.json({ message: 'Alerta atualizado', active: alert.active });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;
