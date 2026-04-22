import axios from 'axios';

const API_BASE_URL = 'http://localhost:5000/api/items';

const inventoryApi = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

export const fetchItems = async () => {
  try {
    const response = await inventoryApi.get('/');
    return response.data;
  } catch (error) {
    console.error('Error fetching items:', error);
    throw error;
  }
};

export const fetchItemById = async (id) => {
  try {
    const response = await inventoryApi.get(`/${id}`);
    return response.data;
  } catch (error) {
    console.error(`Error fetching item with id ${id}:`, error);
    throw error;
  }
};

export const addItem = async (item) => {
  try {
    const response = await inventoryApi.post('/', item);
    return response.data;
  } catch (error) {
    console.error('Error adding item:', error);
    throw error;
  }
};

export const updateItem = async (id, item) => {
  try {
    const response = await inventoryApi.put(`/${id}`, item);
    return response.data;
  } catch (error) {
    console.error(`Error updating item with id ${id}:`, error);
    throw error;
  }
};

export const deleteItem = async (id) => {
  try {
    await inventoryApi.delete(`/${id}`);
  } catch (error) {
    console.error(`Error deleting item with id ${id}:`, error);
    throw error;
  }
};
