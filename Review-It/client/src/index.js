import React from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter as Router, Route, Routes, Navigate } from 'react-router-dom';
import Home from './components/Home';
import LoginRegister from './components/LoginRegister';
import Profile from './components/Profile';
import ProductDetails from './components/ProductDetails';
import { AuthTokenProvider } from './AuthTokenContext';
import { Auth0Provider, useAuth0 } from '@auth0/auth0-react';
import './tailwind.css';


const requestedScopes = ["profile", "email"];


// ProtectedRoute component to handle authentication and route protection
function ProtectedRoute({ children }) {
  const { isAuthenticated, isLoading } = useAuth0();

  // Show a loading state while Auth0 is determining if the user is authenticated
  if (isLoading) {
    return <div>Loading...</div>;
  }

  return isAuthenticated ? children : <Navigate to="/login" />;
}

// Find the root element
const rootElement = document.getElementById('root');
const root = createRoot(rootElement);

// Render the app using createRoot
root.render(
  <React.StrictMode>
    <Auth0Provider
      domain={process.env.REACT_APP_AUTH0_DOMAIN}
      clientId={process.env.REACT_APP_AUTH0_CLIENT_ID}
      authorizationParams={{
        redirect_uri: window.location.origin,
        audience: process.env.REACT_APP_AUTH0_AUDIENCE,
        scope: requestedScopes.join(" "),
      }}
    >
      <AuthTokenProvider>
        <Router>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/login" element={<LoginRegister />} />
            <Route
              path="/profile"
              element={
                <ProtectedRoute>
                  <Profile />
                </ProtectedRoute>
              }
            />
            <Route path="/products/:id" element={<ProductDetails />} />
          </Routes>
        </Router>
      </AuthTokenProvider>
    </Auth0Provider>
  </React.StrictMode>
  
);
