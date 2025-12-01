const fs = require('fs');
const path = require('path');

const DB_FILE = path.join(__dirname, 'db.json');

let db = {
  users: [],
  products: [],
  priceHistory: [],
  alerts: [],
  orders: []
};

function initDatabase() {
  if (fs.existsSync(DB_FILE)) {
    const data = fs.readFileSync(DB_FILE, 'utf8');
    db = JSON.parse(data);
  } else {
    const sampleProducts = [
      { id: 1, name: 'Jordan 1 Retro Low OG SP', description: 'O Jordan 1 Retro Low OG SP Travis Scott Medium Olive, lançado em 28 de setembro de 2024 por US$150, traz o icônico swoosh invertido e mistura verde oliva, preto e sail em um design de couro e camurça premium. A colaboração entre Travis Scott e Jordan Brand mantém seu impacto na cultura sneaker, unindo estilo retrô e streetwear moderno', current_price: 2340.59, image_url: 'https://images.soleretriever.com/sb/products/-1759974587198.webp?width=740&quality=75&fit=contain', brand: 'Nike', created_at: new Date().toISOString() },
      { id: 2, name: 'adidas Yeezy Boost 350 V2', description: 'Lançado em fevereiro de 2017 por US$220, o adidas Yeezy Boost 350 V2 Zebra é um dos modelos mais icônicos da linha Yeezy. Possui cabedal Primeknit preto e branco com listras e o texto vermelho “SPLY-350”, além da entressola Boost, que garante conforto e amortecimento.', current_price: 680.18, image_url: 'https://lksneakers.com.br/cdn/shop/products/tenis-yeezy-boost-350-v2-zebra-branco-598900.jpg?v=1710449807&width=713', brand: 'Adidas', created_at: new Date().toISOString() },
      { id: 3, name: 'Nike Dunk Low', description: 'O Nike Dunk Low Off-White x Futura UNC combina o estilo de Virgil Abloh com a arte de Futura, trazendo tons de azul e branco inspirados na University of North Carolina. O tênis se destaca pelos cadarços duplos em laranja, detalhes gráficos únicos e design limitado, sendo uma peça rara e muito valorizada entre colecionadores.', current_price: 16477.19, image_url: 'https://image.goat.com/transform/v1/attachments/product_template_additional_pictures/images/094/896/354/original/743330_01.jpg.jpeg?width=750', brand: 'Nike', created_at: new Date().toISOString() },
      { id: 4, name: 'Jordan 1 Retro Low', description: 'O Jordan 1 Retro Low Dior, lançado em abril de 2020 por US$2.000, marcou a primeira colaboração entre a Jordan Brand e a Dior. Produzido na Itália com materiais premium, traz cabedal em branco e cinza, swoosh com monograma Dior, solado translúcido e detalhes luxuosos. Apenas 4.700 pares foram lançados, tornando-o extremamente exclusivo.', current_price: 33813.83, image_url: 'https://dcdn-us.mitiendanube.com/stores/002/008/453/products/1-611-d2e1bb4dbd706550b216426349989448-640-0.webp', brand: 'Nike', created_at: new Date().toISOString() },
      { id: 5, name: 'Jordan 1 Retro High', description: 'O Off-White x Air Jordan 1 Retro High OG “The 10”, lançado em 2017 por US$190, marcou a primeira parceria entre Virgil Abloh e a Jordan Brand. Inspirado nas cores originais de Chicago, o modelo traz um design desconstruído com Swoosh deslocado, inscrições “AIR” e “SHOELACES”, além de detalhes únicos como o número “85” no colarinho. Extremamente limitado, tornou-se um dos tênis mais icônicos e cobiçados da história dos sneakers.', current_price: 15770.65, image_url: 'https://streetbear.com.br/wp-content/uploads/2022/11/d80edc4e.jpg', brand: 'Nike', created_at: new Date().toISOString() },
      { id: 6, name: 'Converse Chuck Taylor All Star 70 Hi', description: 'O Converse Chuck Taylor All-Star 70s Hi Comme des Garçons PLAY Black, lançado em março de 2019 por US$125, é fruto da colaboração entre Rei Kawakubo (Comme des Garçons) e Converse. Inspirado no estilo clássico dos anos 70, o modelo traz cano alto, cabedal preto, cadarços e sola brancos, além do icônico logo do coração com olhos criado por Filip Pagowski — símbolo marcante da linha CDG PLAY', current_price: 1576.54, image_url: 'https://lksneakers.com.br/cdn/shop/files/tenis-converse-chuck-70-high-x-comme-des-garcons-play-preto-lk-sneakers-150204c-150747.jpg?v=1725697991', brand: 'Converse', created_at: new Date().toISOString() }
    ];

    db.products = sampleProducts;

    sampleProducts.forEach(product => {
      const days = 30;
      for (let i = days; i >= 0; i--) {
        const variance = Math.random() * 200 - 100;
        const historicalPrice = product.current_price + variance;
        const date = new Date();
        date.setDate(date.getDate() - i);
        
        db.priceHistory.push({
          id: db.priceHistory.length + 1,
          product_id: product.id,
          price: historicalPrice,
          recorded_at: date.toISOString()
        });
      }
    });

    saveDatabase();
  }
  
  console.log('✅ Banco de dados inicializado com sucesso');
  return db;
}

function saveDatabase() {
  fs.writeFileSync(DB_FILE, JSON.stringify(db, null, 2));
}

function getDatabase() {
  return db;
}

module.exports = { initDatabase, getDatabase, saveDatabase };
