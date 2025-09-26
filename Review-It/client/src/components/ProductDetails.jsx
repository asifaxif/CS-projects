import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { useAuth0 } from '@auth0/auth0-react';
import { GoogleMap, LoadScript, Marker } from '@react-google-maps/api';
import Header from './Header';
import Footer from './Footer';
import { useAuthToken } from "../AuthTokenContext";
import useReviews from "../hooks/useReviews";
import { useNavigate } from 'react-router-dom';



const mapContainerStyle = {
  width: '100%',
  height: '100%', 
};


const ProductDetails = () => {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [shops, setShops] = useState([]);
  const [reviews, setReviews] = useReviews(id);
  const [newReview, setNewReview] = useState('');
  const [rating, setRating] = useState(0);
  const { isAuthenticated, loginWithRedirect, getAccessTokenSilently, logout } = useAuth0();
  const { accessToken } = useAuthToken();
  const navigate = useNavigate();

  useEffect(() => {
    const fetchProductDetails = async () => {
      try {
        const response = await fetch(`${process.env.REACT_APP_API_URL}/products/${id}`);
        if (response.ok) {
          const data = await response.json();
          setProduct(data);
        } else {
          console.error('Error fetching product details:', response.statusText);
        }
      } catch (error) {
        console.error('Error fetching product details:', error);
      }
    };

    const fetchShops = async () => {
      try {
        const response = await fetch(`${process.env.REACT_APP_API_URL}/shops?productId=${id}`);
        if (response.ok) {
          const data = await response.json();
          setShops(data);
        } else {
          console.error('Error fetching shops:', response.statusText);
        }
      } catch (error) {
        console.error('Error fetching shops:', error);
      }
    };

    /*
    const fetchReviews = async () => {
      try {
        const response = await fetch(`${process.env.REACT_APP_API_URL}/products/${id}/reviews`);
        if (response.ok) {
          const data = await response.json();
          setReviews(data);
        } else {
          console.error('Error fetching reviews:', response.statusText);
        }
      } catch (error) {
        console.error('Error fetching reviews:', error);
      }
        
    };
    */

    

    fetchProductDetails();
    fetchShops();
  }, [id]);

  /*
  const handleReviewSubmit = async (e) => {
    e.preventDefault();
    const response = await fetch(`${process.env.REACT_APP_API_URL}/products/${id}/reviews`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${accessToken}`,
      },
      body: JSON.stringify({
        content: newReview,
        rating
      }),
    });
    if (response.ok) {
      const addedReview = await response.json();
      setReviews((prevReviews) => [...prevReviews, addedReview]);
      setNewReview('');
      setRating(0);
    }
    else {
      const errorData = await response.json();
      console.error('Error submitting review:', errorData.message || response.statusText);
    }
  };
  */
  
  const handleReviewSubmit = async (e) => {
    e.preventDefault();
    try {
      // Validate that a rating between 1 and 5 is selected
    if (rating === null || rating < 1 || rating > 5) {
      console.error('Invalid rating:', rating);
      alert('Please select a rating between 1 and 5.');
      return;
    }
      console.log("Submitting review with content:", newReview);
      console.log("Submitting review with rating:", rating);
      const response = await fetch(`${process.env.REACT_APP_API_URL}/products/${id}/reviews`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${accessToken}`,
        },
        body: JSON.stringify({
          content: newReview,
          rating
        }),
      });
      
      if (response.ok) {
        const addedReview = await response.json();
        setReviews((prevReviews) => [...prevReviews, addedReview]);
        setNewReview('');
        setRating(0);
      } else {
        const errorData = await response.json(); // Parsing the error response body
        console.error('Error submitting review:', errorData.message || response.statusText);
      }
    } catch (error) {
      console.error('Error submitting review:', error);
    }
  };
  
  



    /*
    try {
      const token = await getAccessTokenSilently();
      const response = await fetch(`${process.env.REACT_APP_API_URL}/products/${id}/reviews`, {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${token}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          content: newReview,
          rating,
        }),
      });
      if (response.ok) {
        const addedReview = await response.json();
        setReviews((prevReviews) => [...prevReviews, addedReview]);
        setNewReview('');
        setRating(0);
      } else {
        console.error('Error submitting review:', response.statusText);
      }
    } catch (error) {
      console.error('Error submitting review:', error);
    }
      */
  

  if (!product) {
    return <div>Loading...</div>;
  }

  const defaultCenter = shops.length > 0 ? { lat: shops[0].latitude, lng: shops[0].longitude } : { lat: 0, lng: 0 };

  const handleHome = () => {
    navigate('/');
  };

  

  return (
    <div className="container mx-auto p-4">
      <Header />
      <div className="flex justify-start mb-4">
        <button
        onClick={handleHome}
        className="bg-gray-500 hover:bg-gray-700 text-white font-bold py-2 px-4 rounded">
          Go to Home
        </button>
      </div>
      <h1 className="text-3xl font-bold text-center my-8">{product.name}</h1>
      <img src={product.imageUrl} alt={product.name} className="mx-auto mb-8 w-full max-w-md rounded-lg shadow-md" />
      <p className="text-center text-gray-600 mb-8">{product.description}</p>
      <p className="text-center text-lg font-semibold mb-8">Price: ${product.price}</p>
  
      <div className="map mb-8">
        <div className="w-full h-64 bg-gray-200">
          <LoadScript googleMapsApiKey={process.env.REACT_APP_GOOGLE_MAPS_API_KEY}>
            <GoogleMap
            mapContainerStyle={mapContainerStyle}
            center={defaultCenter}
            zoom={12.5}
          >
            {shops.map((shop, index) => (
              <Marker key={index} position={{ lat: shop.latitude, lng: shop.longitude }} />
            ))}
            </GoogleMap>
          </LoadScript>
        </div>
      </div>
      <div className="reviews mb-8">
        <h2 className="text-2xl font-bold mb-4 text-center">Reviews</h2>
        {!isAuthenticated ? (
          <button onClick={loginWithRedirect} className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded block mx-auto">Log in to see and give reviews</button>
        ) : (
          <div>
            {reviews.length === 0 ? (
              <p className="text-center text-gray-600">No reviews yet. Be the first to review!</p>
            ) : (
              reviews.map((review) => (
                <div key={review.id} className="mb-4 p-4 bg-gray-100 rounded-lg shadow-md">
                  <p className="text-gray-700">{review.content}</p>
                  <small className="text-gray-500">Rating: {review.rating}</small>
                </div>
              ))
            )}
            <form onSubmit={handleReviewSubmit} className="mt-4">
              <textarea
                className="w-full p-2 mb-4 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                value={newReview}
                onChange={(e) => setNewReview(e.target.value)}
                placeholder="Write your review here"
                required
              />
              <div className="mb-4">
                <label className="block text-gray-700 mb-2">Rating: </label>
                <select 
                className="w-full p-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                value={rating} 
                onChange={(e) => {
                  const selectedRating = Number(e.target.value);
                  console.log("Selected rating:", selectedRating);
                  setRating(selectedRating);
                }

                } required >
                  <option value="" disabled>Select rating</option>
                  <option value="1">1</option>
                  <option value="2">2</option>
                  <option value="3">3</option>
                  <option value="4">4</option>
                  <option value="5">5</option>
                </select>
              </div>
              <button type="submit" className="w-full bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded">Submit Review</button>
            </form>
          </div>
        )}
      </div>
      <Footer />
    </div>
  );
};

export default ProductDetails;
