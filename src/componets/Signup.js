

import React,{useState} from 'react';



import  { Link, useNavigate } from 'react-router-dom';

const Signup=()=>{
    const[formData,setFormData]=useState({ name: '', email: '', password: '' });
    const navigate=useNavigate();
     const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };
     

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await fetch(`${process.env.REACT_APP_API_URL}/api/insertSignup`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });
  
      if (!res.ok) {
        throw new Error('Signup failed');
      }
  
      const data = await res.json();
      localStorage.setItem('userInfo', JSON.stringify(data));
      alert('Signup successful!');
      navigate('/'); // after signup, redirect home or dashboard
    } catch (err) {
      console.error(err);
      alert('Signup failed!');
    }
  };
  
  return (
    <div style={styles.container}>
      <h2>Signup</h2>
      <form onSubmit={handleSubmit} style={styles.form}>
        <input type="text" name="name" placeholder="Name" onChange={handleChange} required style={styles.input} />
        <input type="email" name="email" placeholder="Email" onChange={handleChange} required style={styles.input} />
        <input type="password" name="password" placeholder="Password" onChange={handleChange} required style={styles.input} />
        <button type="submit" style={styles.button}>Signup</button>
      </form>
      <p>Existing User? <Link to="/UserLogin">Login</Link></p>
    </div>
  );
};

const styles = {
  container: { maxWidth: '400px', margin: '50px auto', textAlign: 'center' },
  form: { display: 'flex', flexDirection: 'column', gap: '10px' },
  input: { padding: '10px', fontSize: '16px' },
  button: { padding: '10px', backgroundColor: '#007bff', color: '#fff', border: 'none', cursor: 'pointer' }
};

export default Signup;

