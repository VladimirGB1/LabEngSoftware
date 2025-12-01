const express = require('express');
const { getDatabase, saveDatabase } = require('../database');

const router = express.Router();

router.get('/', (req, res) => {
  try {
    const db = getDatabase();
    res.json(db.products);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

router.get('/:id', (req, res) => {
  try {
    const db = getDatabase();
    const product = db.products.find(p => p.id === parseInt(req.params.id));
    
    if (!product) {
      return res.status(404).json({ error: 'Produto não encontrado' });
    }

    res.json(product);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

router.get('/:id/price-history', (req, res) => {
  try {
    const db = getDatabase();
    const history = db.priceHistory
      .filter(h => h.product_id === parseInt(req.params.id))
      .sort((a, b) => new Date(a.recorded_at) - new Date(b.recorded_at));
    
    res.json(history);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

router.post('/', (req, res) => {
  try {
    const { name, description, current_price, image_url, brand } = req.body;
    const db = getDatabase();

    const newProduct = {
      id: db.products.length + 1,
      name,
      description,
      current_price,
      image_url,
      brand,
      created_at: new Date().toISOString()
    };

    db.products.push(newProduct);
    
    db.priceHistory.push({
      id: db.priceHistory.length + 1,
      product_id: newProduct.id,
      price: current_price,
      recorded_at: new Date().toISOString()
    });

    saveDatabase();

    res.json({ id: newProduct.id, message: 'Produto criado com sucesso' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Atualizar um produto existente
router.put('/:id', (req, res) => {
  try {
    const db = getDatabase();
    const productIndex = db.products.findIndex(p => p.id === parseInt(req.params.id));

    if (productIndex === -1) {
      return res.status(404).json({ error: 'Produto não encontrado' });
    }

    // Atualiza apenas os campos enviados no body
    const updatedFields = req.body;
    const oldProduct = db.products[productIndex];
    const updatedProduct = { ...oldProduct, ...updatedFields, updated_at: new Date().toISOString() };

    db.products[productIndex] = updatedProduct;

    // Se o preço mudou, adiciona um novo registro no histórico
    if (
      updatedFields.current_price &&
      updatedFields.current_price !== oldProduct.current_price
    ) {
      db.priceHistory.push({
        id: db.priceHistory.length + 1,
        product_id: updatedProduct.id,
        price: updatedFields.current_price,
        recorded_at: new Date().toISOString()
      });
    }

    saveDatabase();

    res.json({ message: 'Produto atualizado com sucesso', product: updatedProduct });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});


// Deletar um produto
router.delete('/:id', (req, res) => {
  try {
    const db = getDatabase();
    const productIndex = db.products.findIndex(p => p.id === parseInt(req.params.id));

    if (productIndex === -1) {
      return res.status(404).json({ error: 'Produto não encontrado' });
    }

    const deletedProduct = db.products.splice(productIndex, 1)[0];

    // Remove também o histórico de preços do produto
    db.priceHistory = db.priceHistory.filter(h => h.product_id !== deletedProduct.id);

    saveDatabase();

    res.json({ message: 'Produto deletado com sucesso', deletedProduct });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;
