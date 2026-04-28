import ItemCard from "../components/ItemCard";
import { getItems, deleteItem } from "../api/itemApi";
import { useState, useEffect } from "react";


export default function HomePage() {

  const [items, setItems] = useState([]);

  

    useEffect(() => { 
      const fetchItems = async () => {
      try {
        const response = await getItems();
        setItems(response.data);
      } catch (error) {
        console.error('Error fetching items:', error);
        alert('Failed to load items. Please try again later.');
      }
    };
      fetchItems();
    }, []);

  const handleDelete = async (id) => { 
    try { 
      await deleteItem(id);
      const response = await getItems();
      setItems(response.data);
    } catch (error) {
      console.error('Error deleting item:', error);
      alert('Failed to delete item. Please try again later.');
    }
  }

  // const handleEdit = async (id, updatedData) => { 
  //   try { 
  //     await updateItem(id, updatedData); // Assume updatedData is defined
  //     const response = await getItems();
  //     setItems(response.data);
  //   }
  //   catch (error) {
  //     console.error('Error editing item:', error);
  //     alert('Failed to edit item. Please try again later.');
  //   }
  // }

  return (
    <div>
      <h2>Welcome to the Item Manager</h2>
      <p>Use the navigation links to manage your items.</p>
      
      { 
        items.length === 0 ? <p>No Items Available</p> : 
          items.map(
            (item) => { 
              return <ItemCard key={item._id} item={item} onDelete={handleDelete}/>
            }
          )
      }
    </div>
  );
}