import { useState, useEffect } from "react";
import axios from "axios";
import { toast } from "react-toastify";

export default function VendorDashboard() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [editingProduct, setEditingProduct] = useState(null);
  const [form, setForm] = useState({
    name: "",
    description: "",
    current_price: "",
    image_url: "",
    brand: "",
  });

  useEffect(() => {
    loadProducts();
  }, []);

  const loadProducts = async () => {
    try {
      const res = await axios.get("/api/products");
      setProducts(res.data);
    } catch (error) {
      toast.error("Erro ao carregar produtos");
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      if (editingProduct) {
        // Atualizar produto existente
        await axios.put(`/api/products/${editingProduct.id}`, form);
        toast.success("Produto atualizado com sucesso!");
      } else {
        // Criar novo produto
        await axios.post("/api/products", {
          ...form,
          current_price: parseFloat(form.current_price),
        });
        toast.success("Produto criado com sucesso!");
      }

      setForm({
        name: "",
        description: "",
        current_price: "",
        image_url: "",
        brand: "",
      });
      setEditingProduct(null);
      loadProducts();
    } catch (error) {
      toast.error("Erro ao salvar produto");
    }
  };

  const handleEdit = (product) => {
    setEditingProduct(product);
    setForm({
      name: product.name,
      description: product.description,
      current_price: product.current_price,
      image_url: product.image_url,
      brand: product.brand,
    });
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Tem certeza que deseja deletar este produto?")) return;

    try {
      await axios.delete(`/api/products/${id}`);
      toast.success("Produto deletado com sucesso!");
      loadProducts();
    } catch (error) {
      toast.error("Erro ao deletar produto");
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-xl text-gray-600">Carregando produtos...</div>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto px-4 py-12">
      <h1 className="text-4xl font-bold text-gray-900 mb-8">
        Gerenciar Produtos
      </h1>

      {/* Formulário de Criação/Edição */}
      <form
        onSubmit={handleSubmit}
        className="bg-white p-6 rounded-lg shadow-md mb-10"
      >
        <h2 className="text-2xl font-semibold mb-4">
          {editingProduct ? "Editar Produto" : "Cadastrar Novo Produto"}
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <input
            name="name"
            placeholder="Nome"
            value={form.name}
            onChange={handleChange}
            required
            className="border p-2 rounded w-full"
          />
          <input
            name="brand"
            placeholder="Marca"
            value={form.brand}
            onChange={handleChange}
            required
            className="border p-2 rounded w-full"
          />
          <input
            name="current_price"
            placeholder="Preço (R$)"
            value={form.current_price}
            onChange={handleChange}
            required
            className="border p-2 rounded w-full"
            type="number"
            step="0.01"
          />
          <input
            name="image_url"
            placeholder="URL da Imagem"
            value={form.image_url}
            onChange={handleChange}
            required
            className="border p-2 rounded w-full"
          />
        </div>

        <textarea
          name="description"
          placeholder="Descrição"
          value={form.description}
          onChange={handleChange}
          required
          className="border p-2 rounded w-full mt-4"
        ></textarea>

        <div className="mt-4 flex justify-end gap-4">
          {editingProduct && (
            <button
              type="button"
              onClick={() => {
                setEditingProduct(null);
                setForm({
                  name: "",
                  description: "",
                  current_price: "",
                  image_url: "",
                  brand: "",
                });
              }}
              className="bg-gray-400 text-white px-4 py-2 rounded hover:bg-gray-500"
            >
              Cancelar
            </button>
          )}
          <button
            type="submit"
            className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
          >
            {editingProduct ? "Salvar Alterações" : "Cadastrar Produto"}
          </button>
        </div>
      </form>

      {/* Lista de Produtos */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {products.map((product) => (
          <div
            key={product.id}
            className="bg-white rounded-lg shadow-md overflow-hidden"
          >
            <img
              src={product.image_url}
              alt={product.name}
              className="w-full h-56 object-cover"
            />
            <div className="p-6">
              <h3 className="text-xl font-semibold mb-2">{product.name}</h3>
              <p className="text-gray-600 mb-3">{product.brand}</p>
              <p className="text-lg font-bold mb-4">
                R$ {product.current_price?.toFixed(2)}
              </p>

              <div className="flex justify-between">
                <button
                  onClick={() => handleEdit(product)}
                  className="bg-yellow-500 text-white px-4 py-2 rounded hover:bg-yellow-600"
                >
                  Editar
                </button>
                <button
                  onClick={() => handleDelete(product.id)}
                  className="bg-red-600 text-white px-4 py-2 rounded hover:bg-red-700"
                >
                  Deletar
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
