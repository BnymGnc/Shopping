
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { BrowserRouter as Router } from 'react-router-dom';
import Navbar from './Components/Navbar.jsx';
import { Provider } from 'react-redux';
import { store } from './Redux/store.jsx';
createRoot(document.getElementById('root')).render(
  
  <Router>
  
    <Navbar/>
  <Provider store={store}>
     <App />
    </Provider>
  </Router>
    
  
)
