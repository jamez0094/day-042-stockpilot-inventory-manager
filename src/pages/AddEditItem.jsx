import React, { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import ItemForm from '../components/ItemForm';
import { addItem, updateItem, fetchItemById } from '../api/inventoryApi';

const AddEditItem = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [initialData, setInitialData] = useState(null);
  const [loading, setLoading] = useState(id ? true : false);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (id) {
      const loadItem = async () => {
        try {
          const data = await fetchItemById(id);
          setInitialData(data);
        } catch (err) {
          console.error("Failed to fetch item for edit:", err);
          setError('Failed to load item for editing.');
        } finally {
          setLoading(false);
        }
      };
      loadItem();
    }
  }, [id]);

  const handleSubmit = async (itemData) => {
    try {
      if (id) {
        await updateItem(id, itemData);
      } else {
        await addItem(itemData);
      }
      navigate('/');
    } catch (err) {
      console.error(`Failed to ${id ? 'update' : 'add'} item:`, err);
      setError(`Failed to ${id ? 'update' : 'add'} item.`);
    }
  };

  const handleCancel = () => {
    navigate('/');
  };

  if (loading) return <p className="text-center text-lg mt-8">Loading item details...</p>;
  if (error) return <p className="text-center text-red-500 text-lg mt-8">Error: {error}</p>;

  return (
    <div className="my-8">
      <h2 className="text-3xl font-semibold text-gray-800 mb-6 text-center">
        {id ? 'Edit Inventory Item' : 'Add New Inventory Item'}
      </h2>
      <ItemForm
        initialData={initialData || { name: '', description: '', quantity: 0, price: 0.00 }}
        onSubmit={handleSubmit}
        onCancel={handleCancel}
      />
    </div>
  );
};

export default AddEditItem;
