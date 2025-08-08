import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios'; // axios import edildi
import "../css/Login.css";


function Register() {
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [message, setMessage] = useState('');
  const navigate = useNavigate();

  const handleRegister = async (e) => {
    e.preventDefault();
    setMessage('');
    try {
      const res = await axios.post('http://localhost:8080/users/save', {
        username,
        email,
        password,
        role: { id: 1 }
      });
      if (res.status === 200 || res.status === 201) {
        setMessage('Registration successful! Redirecting to login...');
        setTimeout(() => navigate('/login'), 1500);
      } else {
        setMessage('Registration failed.');
      }
    } catch {
      setMessage('Registration error.');
    }
  };

  return (
    <>
      <div className="Login">
        <form className="login-form" onSubmit={handleRegister}>
          <h2>Register</h2>
          <input
            type="text"
            className='Log-input'
            placeholder="Username"
            value={username}
            onChange={e => setUsername(e.target.value)}
            required
          />
          <input
            type="email"
            placeholder="Email"
            className='Log-input'
            value={email}
            onChange={e => setEmail(e.target.value)}
            required
          />
          <input
            type="password"
            placeholder="Password"
            className='Log-input'
            value={password}
            onChange={e => setPassword(e.target.value)}
            required
          />
          <button type="submit" className='Log-button'>Register</button>
          <p>
            Already a user?{' '}
            <a
              href='http://localhost:5173/login'
              className="register-link"
              style={{ cursor: "pointer" }}
              onClick={() => navigate('/login')}
            >
              Login
            </a>
          </p>
          {message && <div style={{ color: "#005bea", marginTop: "8px" }}>{message}</div>}
        </form>
      </div>
    </>
  );
}

export default Register;