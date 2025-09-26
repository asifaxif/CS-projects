import React, { useState, useEffect } from 'react';
import { useAuth0 } from '@auth0/auth0-react';
import Header from './Header';
import Footer from './Footer';
import { useNavigate } from 'react-router-dom'

export default function Profile() {
  const { user, isAuthenticated, getAccessTokenSilently, logout } = useAuth0();
  const { name, email} = user;
  const [profile, setProfile] = useState(null);
  const navigate = useNavigate();
  

  useEffect(() => {
    console.log("isAuthenticated:", isAuthenticated);
    if (isAuthenticated) {
      setProfile(user);
    }
  }, [isAuthenticated, user]);

  if (!isAuthenticated) {
    return <div>Please log in to view your profile.</div>;
  }

  const handleChange = (e) => {
    const { name, value } = e.target;
    setProfile({ ...profile, [name]: value });
  };

  const handleSave = async () => {
    const token = await getAccessTokenSilently();
    await fetch(`${process.env.REACT_APP_API_URL}/profile`, {
      method: 'PUT',
      headers: {
        Authorization: `Bearer ${token}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(profile),
    });
  };

  const handleHome = () => {
    navigate('/');
  };

  const handleLogout = () => {
    logout({ returnTo: window.location.origin });
  };

  return (
    <div className="profile container mx-auto p-4">
      <Header />
      <div className="flex justify-start mb-4">
        <button
        onClick={handleHome}
        className="bg-gray-500 hover:bg-gray-700 text-white font-bold py-2 px-4 rounded">
          Go to Home
        </button>
      </div>
      <h1 className="text-3xl font-bold text-center my-8">Your Profile</h1>
      {profile && (
        <>
          <div className="mb-4">
            <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="name">
              Name
            </label>
            <input
              className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
              type="text"
              name="name"
              value={name || ''}
              onChange={handleChange}
              placeholder="Enter your name"
            />
          </div>

          <div className="mb-4">
            <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="email">
              Email
            </label>
            <input
              className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
              type="email"
              name="email"
              value={email || ''}
              readOnly
              placeholder="Your email address"
            />
          </div>

          <div className="text-center">
            <button
              onClick={handleSave}
              className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded focus:outline-none focus:shadow-outline"
            >
              Save
            </button>
          </div>
        </>
      )}
      <div className="flex justify-center mt-8">
      <button
        onClick={handleLogout}
        className="bg-red-500 hover:bg-red-700 text-white font-bold py-2 px-4 rounded"
      >
        Log Out
      </button>
    </div>
      <Footer />
    </div>
  );
}
