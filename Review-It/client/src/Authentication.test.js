import { render, screen } from '@testing-library/react';
import { Auth0Provider } from '@auth0/auth0-react';
import { BrowserRouter as Router } from 'react-router-dom';
import Home from './Home';

test('user can log in and see profile', async () => {
  render(
    <Router>
      <Auth0Provider>
        <Home />
      </Auth0Provider>
    </Router>
  );
  
  // Assuming user logs in and is redirected to home
  const loginButton = screen.getByText(/Log in/i);
  
  // Simulate login
  loginButton.click();
  
  // Mock the result of login
  const profileButton = await screen.findByText(/Profile/i);
  
  expect(profileButton).toBeInTheDocument();
});
