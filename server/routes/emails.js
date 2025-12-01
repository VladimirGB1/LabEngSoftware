const express = require('express');
const { getDatabase } = require('../database');

const router = express.Router();

router.post('/send-alert', (req, res) => {
  try {
    const { user_email, product_name, current_price, target_price } = req.body;

    console.log('\n========== EMAIL DE ALERTA ==========');
    console.log(`Para: ${user_email}`);
    console.log(`Assunto: 🔔 Alerta de Preço - ${product_name}`);
    console.log(`\nMensagem:`);
    console.log(`Olá!`);
    console.log(`\nO produto "${product_name}" atingiu o preço desejado!`);
    console.log(`\nPreço atual: R$ ${current_price}`);
    console.log(`Preço alvo: R$ ${target_price}`);
    console.log(`\nAcesse agora: http://localhost:5000/product/${req.body.product_id}`);
    console.log('=====================================\n');

    res.json({ message: 'Email enviado com sucesso (simulado no console)' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

router.post('/send-order-confirmation', (req, res) => {
  try {
    const { user_email, product_name, order_id, price } = req.body;

    console.log('\n========== CONFIRMAÇÃO DE PEDIDO ==========');
    console.log(`Para: ${user_email}`);
    console.log(`Assunto: ✅ Pedido Confirmado #${order_id}`);
    console.log(`\nMensagem:`);
    console.log(`Olá!`);
    console.log(`\nSeu pedido foi confirmado com sucesso!`);
    console.log(`\nProduto: ${product_name}`);
    console.log(`Valor: R$ ${price}`);
    console.log(`Número do pedido: #${order_id}`);
    console.log(`\nEm breve você receberá as informações de envio.`);
    console.log('==========================================\n');

    res.json({ message: 'Email de confirmação enviado com sucesso (simulado no console)' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;
