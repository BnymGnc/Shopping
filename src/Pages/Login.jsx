import React, { useState } from 'react';

import "../css/Login.css";


function Login() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [message, setMessage] = useState('');

  const handleLogin = async (e) => {
    e.preventDefault();
    setMessage('');
    try {
      const res = await fetch('http://localhost:8080/users/allUsers');
      if (!res.ok) throw new Error('Could not fetch users');
      const users = await res.json();
      const user = users.find(
        (u) => u.username === username && u.password === password
      );

      if (user) {
        // if(user.role.id === 1) {
        //   navigate('/addProduct');
        // } else {
        //   navigate('/');
        // }
        setMessage('Login successful!');


      } else {
        setMessage('Incorrect username or password.');
      }
    } catch {
      setMessage('Login error. Please try again.');
    }
  };

  return (
    <>
      <div className="Login">
        <form className="login-form" onSubmit={handleLogin}>
          <h2>Login</h2>
          <input
            className='Log-input'
            type="text"
            placeholder="Username"
            value={username}
            onChange={e => setUsername(e.target.value)}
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
          <button type="submit" className='Log-button'>Login</button>
          <p>
            Not a user?{' '}
            <a
            href='http://localhost:5173/register '
              className="register-link"
              style={{ cursor: "pointer" }}
              // onClick={() => navigate('/register')}
            >
              Register
            </a>
          </p>
          {message && <div style={{ color: "#005bea", marginTop: "8px" }}>{message}</div>}
        </form>
      </div>
    </>
  );
}

export default Login;