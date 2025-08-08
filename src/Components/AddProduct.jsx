import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios'; 
import "../css/AddProduct.css";

function AddProduct() {
  const [name, setName] = useState('');
  const [price, setPrice] = useState('');
  const [categoryid, setCategoryid] = useState('');
  const [explanation, setExplanation] = useState('');
   const [imageUrl, setImageUrl] = useState('');
  const [message, setMessage] = useState('');
  const [categories, setCategories] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const res = await axios.get('http://localhost:8080/category/allCategory');
        setCategories(res.data);
      } catch (error) {
        console.error('Error fetching categories:', error);
      }
    };
    fetchCategories();
  }, []);

  const addingProduct = async (e) => {
    e.preventDefault();
    setMessage('');
    try {
      const res = await axios.post('http://localhost:8080/product/save', {
        name,
        price,
        category: { id: categoryid },
        explanation,
        imageUrl,
      });
      if (res.status === 200 || res.status === 201) {
        setMessage('Product added successfully!');
        navigate('/');
      } else {
        setMessage('Adding failed.');
      }
    } catch {
      setMessage('Adding error.');
    }
  };

  return (
    <>
      <div  className='AddProduct'>
        <form className="Product-form" onSubmit={addingProduct}>
          <h2>Add Product</h2>
          <input
            className='Log-input'
            type="text"
            placeholder="Product Name"
            value={name}
            onChange={e => setName(e.target.value)}
            required
          />
          <input
            className='Log-input'
            type="number"
            placeholder="Price"
            value={price}
            onChange={e => setPrice(e.target.value)}
            required
          />
          <select
            className='Add-Product'
            value={categoryid}
            onChange={e => setCategoryid(e.target.value)}
            required
          >
            <option value="" >Select Category</option>
            {categories.map(e => (
              <option key={e.id} value={e.id}>{e.name}</option>
            ))}
          </select>
          <input 
            className='Log-input'
            type="text"
            placeholder="Image URL"
            value={ imageUrl}
            onChange={e =>  setImageUrl(e.target.value)}
            required
          />
          <input 
            className='Log-input'
            type="text"
            placeholder="Description"
            value={explanation}
            onChange={e => setExplanation(e.target.value)}
            required
          />
          <button type="submit" className='Add-button'>Add Product</button>
         
          {message && <div style={{ color: "#005bea", marginTop: "8px" }}>{message}</div>}
        </form>
      </div>
    </>
  );
}

export default AddProduct;