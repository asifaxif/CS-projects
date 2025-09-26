import React, { useEffect } from 'react';
import { useAuth0 } from '@auth0/auth0-react';
import { useNavigate } from 'react-router-dom';
import Header from './Header';
import Footer from './Footer';

export default function LoginRegister() {
  const { loginWithRedirect, isAuthenticated } = useAuth0();
  const navigate = useNavigate();

  useEffect(() => {
    if (!isAuthenticated) {
      navigate('/profile'); // Redirect to profile if already authenticated
    }
  }, [isAuthenticated, navigate]);

  return (
    <div className="flex justify-center items-center h-screen p-4">
      <Header />
      <h1>Login/Register</h1>
      <button onClick={loginWithRedirect} className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded">Log In / Register</button>
      <Footer />
    </div>
  );
}
