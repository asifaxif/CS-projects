import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth0 } from '@auth0/auth0-react';
import Header from './Header';
import Footer from './Footer';


export default function Home() {
  const [products, setProducts] = useState([]);
  const { isAuthenticated, loginWithPopup } = useAuth0();
  const navigate = useNavigate();


  useEffect(() => {
    async function fetchProducts() {
      const response = await fetch(`${process.env.REACT_APP_API_URL}/products`);
      const data = await response.json();
      setProducts(data);
    }
    fetchProducts();
  }, []);

  const handleProfileClick = () => {
    if (isAuthenticated) {
      navigate('/profile');
    } else {
      loginWithPopup();
    }
  };

  return (
    <div className="home container mx-auto p-4 relative flex flex-col min-h-screen">
      <Header />
      <h1 className="text-3xl font-bold text-center my-8">Products</h1>
      <button onClick={handleProfileClick} className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded mt-4 self-end">
        {isAuthenticated ? 'Go to Profile' : 'Log In to View Profile'}
      </button>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 flex-grow mb-8">
        {products.map(product => (
          <div key={product.id} className="product-item bg-white p-4 rounded shadow-md">
            <img src={product.imageUrl} alt={product.name} className="w-full h-auto object-cover rounded-t" />
            <h2 className="text-xl font-semibold mt-4">{product.name}</h2>
            <p className="text-gray-600">{product.description}</p>
            <p>Price: ${product.price}</p> 
            <Link to={`/products/${product.id}`} className="text-blue-500 hover:underline mt-2 block">View Details</Link>
          </div>
        ))}
      </div>
      <Footer className="mt-8"/>
    </div>
  );
}
