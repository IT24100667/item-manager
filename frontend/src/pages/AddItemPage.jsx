import ItemForm from '../components/ItemForm';
import { createItem } from '../api/itemApi';
import { useNavigate } from 'react-router-dom';

export default function AddItemPage() {

  const navigate = useNavigate();

  const  handleAddItem = async (itemData) => { 
    try {
      await createItem(itemData);
      navigate('/');
    } catch (error) {
      console.error('Error adding item:', error);
      alert('Failed to add item. Please try again.');
    }
  }

  return (
    <div>
      <h2>Add New Item</h2>
      <p>Fill in the details to add a new item to the manager.</p>
      <ItemForm onSubmit={handleAddItem} submitText="Add Item" />
    </div>
  );
}