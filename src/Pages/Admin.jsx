import React from 'react'
import AddProduct from '../Components/AddProduct'
import AddCategory from '../Components/AddCategory'
import "../css/Admin.css";
function Admin() {
  return (
    <div className="Admin">
        <h1>Admin Page</h1>     
            <AddProduct />
            <AddCategory />
      
    </div>
  )
}

export default Admin
