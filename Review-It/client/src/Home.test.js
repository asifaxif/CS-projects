import { render, screen } from '@testing-library/react';
import Home from './Home';

test('renders all products on home page', async () => {
  render(<Home />);
  
  // Assuming you have a mock of fetch that returns product data
  const productName = await screen.findByText(/Product Name/i);
  const productDescription = screen.getByText(/Product Description/i);
  const productPrice = screen.getByText(/\$Price/i);
  const productImage = screen.getByAltText(/Product Name/i);

  expect(productName).toBeInTheDocument();
  expect(productDescription).toBeInTheDocument();
  expect(productPrice).toBeInTheDocument();
  expect(productImage).toBeInTheDocument();
});
