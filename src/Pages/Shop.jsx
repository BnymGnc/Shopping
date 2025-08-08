import React, { useEffect, useState } from "react";
import "../css/Shop.css";
import Filter from '../Components/Filter';
import axios from 'axios'; 
import { useDispatch } from 'react-redux';
import { addToCart } from '../Redux/productSlice'; 




function Shop() {
  const dispatch = useDispatch();

  
  const [products, setProducts] = useState([]);
 

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const res = await axios.get('http://localhost:8080/product/allProduct');
        setProducts(res.data);
      } catch (error) {
        console.error('Error fetching products:', error);
      }
    };
    fetchProducts();
  }, []);

  const handleAddToCart = (product) => {
    dispatch(addToCart(product));
    console.log('Product added to cart:', product);
  };
  return (
    <>
      <Filter />
      <div className="Shop">
        {products.map((e) => (
          <div key={e.id} className="Product"> 
            <img src={e.imageUrl} className="product-image" alt={e.name} />
            <h3>{e.name}</h3>
            <p className="product-paragraf">{e.explanation}</p>
            <p className="product-paragraf">{e.price} TL</p>
            <button className="button-buy" onClick={() => handleAddToCart(e)}>buy</button> 
          </div>
        ))}
       
      </div>
    </>
  );
}

export default Shop;
