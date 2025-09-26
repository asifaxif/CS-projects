import { useEffect } from "react";
import { useAuthToken } from "../AuthTokenContext";
import { useNavigate } from "react-router-dom";
import Header from './Header';
import Footer from './Footer';

export default function VerifyUser() {
  const navigate = useNavigate();
  const { accessToken } = useAuthToken();

  useEffect(() => {
    async function verifyUser() {
      const data = await fetch(`${process.env.REACT_APP_API_URL}/verify-user`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${accessToken}`,
        },
      });
      const user = await data.json();

      console.log(accessToken);

      if (user.auth0Id) {
        navigate("/");
      }
    }

    if (accessToken) {
      verifyUser();
    }
  }, [accessToken, navigate]);

  return (
    <div className="flex flex-col justify-center items-center h-screen bg-gray-100 p-4">
      <Header />
      <h1 className="text-3xl font-bold mb-6">Loading...</h1>
      <p className="text-center text-gray-700 mb-4">
        If you keep seeing this message after logging in, please verify your
        Network tab in the browser's Developer Tools to see if there are any
        errors.
      </p>
      <p className="text-center text-gray-700">
        Check also your api terminal for any errors in the POST /verify-user
        route.
      </p>
      <Footer />
    </div>
  );
}
