import { getItemById, updateItem } from "../api/itemApi";
import ItemForm from "../components/ItemForm";
import { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";

export default function EditItemPage() {
  const navigate = useNavigate();
  const { id } = useParams();
  const [item, setItem] = useState(null);

  useEffect(() => {
    const fetchItem = async () => {
      try {
        const response = await getItemById(id);
        setItem(response.data);
      } catch (error) {
        console.error('Error fetching item:', error);
        alert('Failed to load item');
      }
    };
    fetchItem();
  }, [id]);

  const handleEdit = async (formData) => {
    try {
      await updateItem(id, formData);
      navigate('/');
    } catch (error) {
      console.error('Error updating item:', error);
      alert('Failed to update item');
    }
  };

  if (!item) return <p>Loading...</p>;   // special

  return (
    <div>
      <ItemForm 
        onSubmit={handleEdit} 
        submitText="Update Item" 
        initialData={item}
      />
    </div>
  );
}