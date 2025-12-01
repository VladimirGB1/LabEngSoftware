import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import { toast } from 'react-toastify';

export default function Alerts() {
  const [alerts, setAlerts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadAlerts();
  }, []);

  const loadAlerts = async () => {
    try {
      const response = await axios.get('/api/alerts');
      setAlerts(response.data);
    } catch (error) {
      toast.error('Erro ao carregar alertas');
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (alertId) => {
    try {
      await axios.delete(`/api/alerts/${alertId}`);
      toast.success('Alerta removido');
      loadAlerts();
    } catch (error) {
      toast.error('Erro ao remover alerta');
    }
  };

  const handleToggle = async (alertId) => {
    try {
      await axios.patch(`/api/alerts/${alertId}/toggle`);
      toast.success('Alerta atualizado');
      loadAlerts();
    } catch (error) {
      toast.error('Erro ao atualizar alerta');
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-xl text-gray-600">Carregando...</div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <h1 className="text-3xl font-bold text-gray-900 mb-8">Meus Alertas de Preço</h1>

      {alerts.length === 0 ? (
        <div className="bg-white p-12 rounded-lg shadow-md text-center">
          <p className="text-gray-600 mb-4">Você ainda não tem alertas configurados</p>
          <Link to="/" className="text-primary hover:text-green-600 font-medium">
            Explorar produtos
          </Link>
        </div>
      ) : (
        <div className="space-y-4">
          {alerts.map(alert => (
            <div key={alert.id} className="bg-white p-6 rounded-lg shadow-md flex items-center gap-6">
              <img 
                src={alert.image_url} 
                alt={alert.product_name}
                className="w-24 h-24 object-cover rounded"
              />
              
              <div className="flex-1">
                <h3 className="text-xl font-semibold mb-1">{alert.product_name}</h3>
                <div className="text-sm text-gray-600 space-y-1">
                  <p>Preço atual: <span className="font-semibold">R$ {alert.current_price?.toFixed(2)}</span></p>
                  <p>Preço alvo: <span className="font-semibold text-primary">R$ {alert.target_price?.toFixed(2)}</span></p>
                  <p>Status: <span className={`font-semibold ${alert.active ? 'text-green-600' : 'text-gray-400'}`}>
                    {alert.active ? 'Ativo' : 'Inativo'}
                  </span></p>
                </div>
              </div>

              <div className="flex flex-col gap-2">
                <button
                  onClick={() => handleToggle(alert.id)}
                  className={`px-4 py-2 rounded-lg transition ${
                    alert.active 
                      ? 'bg-yellow-500 text-white hover:bg-yellow-600' 
                      : 'bg-green-500 text-white hover:bg-green-600'
                  }`}
                >
                  {alert.active ? 'Desativar' : 'Ativar'}
                </button>
                <button
                  onClick={() => handleDelete(alert.id)}
                  className="bg-red-500 text-white px-4 py-2 rounded-lg hover:bg-red-600 transition"
                >
                  Excluir
                </button>
                <Link
                  to={`/product/${alert.product_id}`}
                  className="bg-secondary text-white px-4 py-2 rounded-lg hover:bg-blue-600 transition text-center"
                >
                  Ver Produto
                </Link>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
