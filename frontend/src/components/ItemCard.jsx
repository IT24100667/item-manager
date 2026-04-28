import { Link } from "react-router-dom";

export default function ItemCard({ item, onDelete }) { 
  return (
    <>
      <div>
        <h3>{item.name}</h3>
        <p><strong>Category:</strong> {item.category}</p>
        <p><strong>Price:</strong> ${item.price.toFixed(2)}</p>
        <p><strong>Brand:</strong> {item.brandName}</p>
        <p>{item.description}</p>
        {item.imageUrl && <img src={item.imageUrl} alt={item.name} style={{ maxWidth: '100%' }} />}

        <div style={{ marginTop: '10px' }}>
          <Link to={`/edit-item/${item._id}`}>Edit Item</Link> <br></br>
          <button onClick={() => onDelete(item._id)}>Delete Item</button>
        </div>
      </div>
    </>
  )
}