import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

function Signup() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const navigate = useNavigate();

  // frontend/src/components/Signup.js

const handleSubmit = async (e) => {
  e.preventDefault();
  try {
    // This is where you send the data
    await axios.post('http://localhost:5000/api/auth/signup', { 
      email: email, 
      password: password 
    });
    alert('Registration successful!');
    navigate('/login');
  } catch (error) {
    alert('Registration failed!'); // This will be triggered on a 400 or 500 error
  }
};

  return (
    <form onSubmit={handleSubmit}>
      <h2>Signup</h2>
      <input type="email" placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} required />
      <input type="password" placeholder="Password" value={password} onChange={(e) => setPassword(e.target.value)} required />
      <button type="submit">Sign Up</button>
    </form>
  );
}

export default Signup;