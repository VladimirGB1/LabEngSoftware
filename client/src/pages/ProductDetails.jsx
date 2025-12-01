import { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import axios from 'axios';
import { toast } from 'react-toastify';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';

export default function ProductDetails() {
  const { id } = useParams();
  const { user } = useAuth();
  const { addToCart } = useCart();
  const navigate = useNavigate();
  const [product, setProduct] = useState(null);
  const [targetPrice, setTargetPrice] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadProduct();
  }, [id]);

  const loadProduct = async () => {
    try {
      const response = await axios.get(`/api/products/${id}`);
      setProduct(response.data);
    } catch (error) {
      toast.error('Erro ao carregar produto');
    } finally {
      setLoading(false);
    }
  };

  const handleBuy = () => {
    if (!user) {
      toast.error('Faça login para comprar');
      navigate('/login');
      return;
    }
    addToCart(product);
    navigate(`/checkout/${id}`);
  };

  const handleSetAlert = async () => {
    if (!user) {
      toast.error('Faça login para criar alertas');
      navigate('/login');
      return;
    }

    if (!targetPrice || parseFloat(targetPrice) <= 0) {
      toast.error('Digite um preço válido');
      return;
    }

    try {
      await axios.post('/api/alerts', {
        product_id: id,
        target_price: parseFloat(targetPrice)
      });
      toast.success('Alerta criado com sucesso!');
      setTargetPrice('');
    } catch (error) {
      toast.error('Erro ao criar alerta');
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-xl text-gray-600">Carregando...</div>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-xl text-gray-600">Produto não encontrado</div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
        <div>
          <img 
            src={product.image_url} 
            alt={product.name}
            className="w-full rounded-lg shadow-lg"
          />
        </div>

        <div>
          <div className="text-sm text-gray-500 mb-2">{product.brand}</div>
          <h1 className="text-4xl font-bold text-gray-900 mb-4">{product.name}</h1>
          <p className="text-gray-600 mb-6">{product.description}</p>
          
          <div className="mb-8">
            <span className="text-4xl font-bold text-primary">
              R$ {product.current_price?.toFixed(2)}
            </span>
          </div>

          <div className="space-y-4 mb-8">
            <button
              onClick={handleBuy}
              className="w-full bg-primary text-white py-3 px-6 rounded-lg hover:bg-green-600 transition text-lg font-semibold"
            >
              Comprar Agora
            </button>
            
            <Link
              to={`/price-history/${id}`}
              className="w-full bg-secondary text-white py-3 px-6 rounded-lg hover:bg-blue-600 transition text-lg font-semibold block text-center"
            >
              Ver Histórico de Preços
            </Link>
          </div>

          <div className="bg-gray-50 p-6 rounded-lg">
            <h3 className="text-lg font-semibold mb-4">Definir Alerta de Preço</h3>
            <p className="text-sm text-gray-600 mb-4">
              Receba uma notificação quando o preço atingir o valor desejado
            </p>
            <div className="flex gap-2">
              <input
                type="number"
                step="0.01"
                placeholder="Ex: 999.99"
                value={targetPrice}
                onChange={(e) => setTargetPrice(e.target.value)}
                className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-primary focus:border-primary"
              />
              <button
                onClick={handleSetAlert}
                className="bg-secondary text-white px-6 py-2 rounded-lg hover:bg-blue-600 transition"
              >
                Criar Alerta
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
