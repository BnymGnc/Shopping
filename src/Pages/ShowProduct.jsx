import React from 'react';
import { useSelector } from 'react-redux';
import '../css/ShowProduct.css';

function ShowProduct() {
  const productsInCart = useSelector((state) => state.product.cart);

  return (
    <div className='ShowProduct'>
      <h2>Sepet Ürünleri</h2>
      {productsInCart.length === 0 ? (
        <p>Sepet boş</p>
      ) : (
        <ul>
          {productsInCart.map((item, index) => (
            <li key={index}>
              <strong>{item.name}</strong> - {item.price} TL
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default ShowProduct;

