import { render, screen, fireEvent } from '@testing-library/react';
import ProductDetails from './ProductDetails';
import { Auth0Provider } from '@auth0/auth0-react';
import { BrowserRouter as Router } from 'react-router-dom';

test('user can submit a review', async () => {
  render(
    <Router>
      <Auth0Provider>
        <ProductDetails />
      </Auth0Provider>
    </Router>
  );
  
  // Simulate filling out and submitting the review form
  const reviewInput = screen.getByPlaceholderText(/Write your review here/i);
  const ratingSelect = screen.getByLabelText(/Rating:/i);
  const submitButton = screen.getByText(/Submit Review/i);
  
  fireEvent.change(reviewInput, { target: { value: 'Great product!' } });
  fireEvent.change(ratingSelect, { target: { value: '5' } });
  fireEvent.click(submitButton);
  
  // Check if the new review appears
  const newReview = await screen.findByText(/Great product!/i);
  expect(newReview).toBeInTheDocument();
});
