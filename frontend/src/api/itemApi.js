import axios from "axios";

const API_URL = import.meta.env.VITE_API_URL;

const API = axios.create({
  baseURL: API_URL || 'http://localhost:5000/api',
})

const getItems = () => API.get('/items');
const getItemById = (id) => API.get(`/items/${id}`);
const createItem = (itemData) => API.post('/items', itemData);
const updateItem = (id, itemData) => API.put(`/items/${id}`, itemData);
const deleteItem = (id) => API.delete(`/items/${id}`);

export  { getItems, getItemById, createItem, updateItem, deleteItem };