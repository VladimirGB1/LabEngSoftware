import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import axios from 'axios';
import { toast } from 'react-toastify';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

export default function PriceHistory() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadData();
  }, [id]);

  const loadData = async () => {
    try {
      const [productRes, historyRes] = await Promise.all([
        axios.get(`/api/products/${id}`),
        axios.get(`/api/products/${id}/price-history`)
      ]);
      
      setProduct(productRes.data);
      setHistory(historyRes.data);
    } catch (error) {
      toast.error('Erro ao carregar histórico');
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-xl text-gray-600">Carregando...</div>
      </div>
    );
  }

  const chartData = history.map(item => ({
    date: new Date(item.recorded_at).toLocaleDateString('pt-BR'),
    price: item.price
  }));

  const minPrice = Math.min(...history.map(h => h.price));
  const maxPrice = Math.max(...history.map(h => h.price));

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <Link to={`/product/${id}`} className="text-primary hover:text-green-600 mb-6 inline-block">
        ← Voltar para o produto
      </Link>

      <h1 className="text-3xl font-bold text-gray-900 mb-2">{product?.name}</h1>
      <p className="text-gray-600 mb-8">Histórico de preços dos últimos 30 dias</p>

      <div className="bg-white p-6 rounded-lg shadow-md mb-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="text-center">
            <p className="text-sm text-gray-600 mb-1">Preço Atual</p>
            <p className="text-2xl font-bold text-primary">
              R$ {product?.current_price?.toFixed(2)}
            </p>
          </div>
          <div className="text-center">
            <p className="text-sm text-gray-600 mb-1">Menor Preço</p>
            <p className="text-2xl font-bold text-green-600">
              R$ {minPrice?.toFixed(2)}
            </p>
          </div>
          <div className="text-center">
            <p className="text-sm text-gray-600 mb-1">Maior Preço</p>
            <p className="text-2xl font-bold text-red-600">
              R$ {maxPrice?.toFixed(2)}
            </p>
          </div>
        </div>

        <ResponsiveContainer width="100%" height={400}>
          <LineChart data={chartData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis 
              dataKey="date" 
              tick={{ fontSize: 12 }}
              interval={Math.floor(chartData.length / 7)}
            />
            <YAxis 
              tick={{ fontSize: 12 }}
              domain={[minPrice * 0.95, maxPrice * 1.05]}
            />
            <Tooltip 
              formatter={(value) => `R$ ${value.toFixed(2)}`}
              labelStyle={{ color: '#000' }}
            />
            <Line 
              type="monotone" 
              dataKey="price" 
              stroke="#10b981" 
              strokeWidth={2}
              dot={{ r: 3 }}
              activeDot={{ r: 5 }}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>

      <div className="bg-white p-6 rounded-lg shadow-md">
        <h2 className="text-xl font-semibold mb-4">Detalhes do Histórico</h2>
        <div className="overflow-x-auto">
          <table className="min-w-full">
            <thead>
              <tr className="border-b">
                <th className="text-left py-2">Data</th>
                <th className="text-right py-2">Preço</th>
              </tr>
            </thead>
            <tbody>
              {history.slice().reverse().map((item, index) => (
                <tr key={index} className="border-b">
                  <td className="py-2">
                    {new Date(item.recorded_at).toLocaleDateString('pt-BR')} às{' '}
                    {new Date(item.recorded_at).toLocaleTimeString('pt-BR')}
                  </td>
                  <td className="text-right font-semibold">
                    R$ {item.price.toFixed(2)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
