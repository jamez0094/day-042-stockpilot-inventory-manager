import React, { useEffect, useState } from 'react';
import ItemTable from '../components/ItemTable';
import { fetchItems, deleteItem } from '../api/inventoryApi';
import { useNavigate } from 'react-router-dom';

const InventoryList = () => {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  const loadItems = async () => {
    setLoading(true);
    try {
      const data = await fetchItems();
      setItems(data);
      setError(null);
    } catch (err) {
      console.error("Failed to fetch items:", err);
      setError('Failed to load inventory items.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadItems();
  }, []);

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this item?')) {
      try {
        await deleteItem(id);
        setItems(items.filter((item) => item.id !== id));
      } catch (err) {
        console.error("Failed to delete item:", err);
        alert('Failed to delete item.');
      }
    }
  };

  if (loading) return <p className="text-center text-lg mt-8">Loading inventory...</p>;
  if (error) return <p className="text-center text-red-500 text-lg mt-8">Error: {error}</p>;

  return (
    <div className="my-8">
      <h2 className="text-3xl font-semibold text-gray-800 mb-6">Current Inventory</h2>
      <ItemTable items={items} onDelete={handleDelete} />
    </div>
  );
};

export default InventoryList;
