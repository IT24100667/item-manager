import { useState } from 'react'

export default function ItemForm({ onSubmit, submitText, initialData }) {

  const [formData, setFormData] = useState(
    initialData || {
      name: '',
      category: '',
      price: '',
      description: '',
      imageUrl: '',
      brandName: '',
    }
    
  );

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prevState => ({
      ...prevState,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
    onSubmit({
      ...formData, price: Number(formData.price)
    });
  }

  return (
    <form onSubmit={handleSubmit}>
      <label htmlFor="name">Name:</label>
      <input type="text" id="name" name="name" value={formData.name} placeholder="Name" required onChange={handleChange}/><br></br>

      <label htmlFor="category">Category:</label>
      <input type="text" id="category" name="category" value={formData.category} placeholder="Category" onChange={handleChange}/><br></br>

      <label htmlFor="price">Price:</label>
      <input type="number" id="price" name="price" value={formData.price} placeholder="Price" step="0.01" onChange={handleChange}/><br></br>  

      <label htmlFor="description">Description:</label>
      <textarea id="description" name="description" value={formData.description} placeholder="Description" onChange={handleChange}></textarea><br></br>
      
      <label htmlFor="imageUrl">Image URL:</label>
      <input type="url" id="imageUrl" name="imageUrl" value={formData.imageUrl} placeholder="Image URL" onChange={handleChange}/><br></br>

      <label htmlFor="brandName">Brand Name:</label>
      <input type="text" id="brandName" name="brandName" value={formData.brandName} placeholder="Brand Name" onChange={handleChange}/><br></br>

      <button type="submit">{submitText}</button>
    </form>
  );
}