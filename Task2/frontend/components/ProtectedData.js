// frontend/src/components/ProtectedData.js
import React, { useEffect, useState } from 'react';
import axios from 'axios';

function ProtectedData() {
  const [data, setData] = useState([]);
  const [error, setError] = useState(null);
  const [itemName, setItemName] = useState(''); // New state for form
  const [itemDescription, setItemDescription] = useState(''); // New state for form

  // Function to fetch data from the backend
  const fetchData = async () => {
    try {
      const token = localStorage.getItem('token');
      const response = await axios.get('http://localhost:5000/api/data', {
        headers: { Authorization: `Bearer ${token}` },
      });
      setData(response.data);
    } catch (err) {
      setError('Failed to fetch data. Please log in.');
    }
  };

  useEffect(() => {
    fetchData(); // Fetch data when the component loads
  }, []);

  // New function to handle form submission
  const handleAddItem = async (e) => {
    e.preventDefault();
    try {
      const token = localStorage.getItem('token');
      await axios.post('http://localhost:5000/api/data', {
        name: itemName,
        description: itemDescription
      }, {
        headers: { Authorization: `Bearer ${token}` },
      });
      // Clear form and fetch updated data
      setItemName('');
      setItemDescription('');
      fetchData(); // Call fetchData again to update the dashboard
      alert('Item added successfully!');
    } catch (error) {
      alert('Failed to add item!');
    }
  };

  if (error) return <div>{error}</div>;

  return (
    <div>
      <h2>Add a New Item</h2>
      <form onSubmit={handleAddItem}>
        <input 
          type="text" 
          placeholder="Item Name" 
          value={itemName} 
          onChange={(e) => setItemName(e.target.value)} 
          required 
        />
        <input 
          type="text" 
          placeholder="Item Description" 
          value={itemDescription} 
          onChange={(e) => setItemDescription(e.target.value)} 
          required 
        />
        <button type="submit">Add Item</button>
      </form>

      <hr style={{ marginTop: '20px', marginBottom: '20px' }}/>

      <h2>Items from Backend</h2>
      {data.length === 0 ? (
        <p>No items found. Add some using the form above!</p>
      ) : (
        <ul>
          {data.map(item => (
            <li key={item.id}>
              <strong>{item.name}</strong>: {item.description}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default ProtectedData;