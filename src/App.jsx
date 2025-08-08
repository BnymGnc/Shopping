
import './App.css'
import Register from './Pages/Register';
import Login from './Pages/Login'
import Shop from './Pages/Shop';
import { Routes, Route } from 'react-router-dom';
import ShowProduct from './Pages/ShowProduct';
import AddProduct from './Components/AddProduct';
import AddCategory from './Components/AddCategory';
import Admin from './Pages/Admin';
function App() {


  return (
     <Routes>
        <Route path="/" element={<Shop />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/admin" element={<Admin />} />
        <Route path="/showProduct" element={<ShowProduct/>} />

      </Routes>
  )
}

export default App