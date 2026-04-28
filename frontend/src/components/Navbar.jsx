import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <nav>
      <ul style={{ listStyle: 'none', display: 'flex', gap: '1rem' }}>
        <Link to="/">Home</Link>
        <Link to="/add-item">Add Item</Link>
      </ul>
    </nav>
  );
}