import { useState, useEffect } from "react";
import { useAuthToken } from "../AuthTokenContext";

// this is a custom hook that fetches the todos items from the API
// custom hooks are a way to share logic between components
export default function useReviews(id) {
  const [reviewItems, setReviewItems] = useState([]);
  const { accessToken } = useAuthToken();

  useEffect(() => {
    async function getReviewsFromApi() {
      // fetch the todos from the API, passing the access token in the Authorization header
      const data = await fetch(`${process.env.REACT_APP_API_URL}/products/${id}/reviews`, {
        method: "GET",
        headers: {
          Authorization: `Bearer ${accessToken}`,
        },
      });
      const reviewItems = await data.json();

      setReviewItems(reviewItems);
    }

    if (accessToken) {
      getReviewsFromApi();
    }
  }, [accessToken]);

  return [reviewItems, setReviewItems];
}