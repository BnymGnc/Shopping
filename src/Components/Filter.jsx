import React, { useEffect, useState } from "react";
import "../css/Filter.css";

function Filter() {
  const [categories, setCategories] = useState([]);

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const res = await fetch('http://localhost:8080/category/allCategory');
        if (!res.ok) throw new Error('Could not fetch categories');
        const data = await res.json();
        setCategories(data);
      } catch (error) {
        console.error('Error fetching categories:', error);
      }
    };
    fetchCategories();
  }, []);

  return (
    <div className="Filter">
      <h2>Categories</h2><hr style={{marginBottom:"30px"}}/>
      <form>
        {categories.map((e) => (
          
          <div key={e.id } className="Filter-item">
            <label  htmlFor={e.id } className="Label-filter">{e.name}</label>
            
            <input  type="checkbox" id={e.id } name="category" value={e.name} className="Chech-box" />
            <hr />
          </div>
        ))}
      </form>
    </div>
  );
}

export default Filter;